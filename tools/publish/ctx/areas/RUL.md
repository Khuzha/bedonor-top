# Foundation extract: RUL — Eligibility Rules Engine (area)

_For the consistency pass and overview of area RUL — Eligibility Rules Engine (Platform (cross-cutting); features RUL-01, RUL-02, RUL-03, RUL-04, RUL-05, RUL-06). This file was generated from the five foundation documents in docs/foundations and contains only the sections that concern it. The full documents remain the source of truth: cite them by their own section numbers (for example [02 §7.1], [01 §3.2], [00 §4.6]) exactly as 00 §5.5 requires, and never cite this extract. For a term, state, parameter, role or rule that is not here, grep the full files and read only the matching section rather than reading them end to end (they are 20-50k words each): /Users/st/projects/bedonor/docs/foundations/00-glossary-and-roles.md, /Users/st/projects/bedonor/docs/foundations/01-domain-rules.md, /Users/st/projects/bedonor/docs/foundations/02-lifecycles.md, /Users/st/projects/bedonor/docs/foundations/03-uzbekistan-context.md, /Users/st/projects/bedonor/docs/foundations/04-open-decisions-register.md. Not included here: 00 §7 (index of shared names: every parameter, machine, state, timer, role, class and OD row with its section), 01 §18 (sources), glossary rows of other areas, machines owned by other features, 03-uzbekistan-context.md (read it directly when legal, regional, identity or phone-format facts are needed)._

## Sections included

- 00-glossary-and-roles.md: How to use this document; 1.3 Markers used in this document; 1.4 Language and spelling rules for this document; 2.1 People and parties (matching rows only); 2.3 Donations, donation types, products and documents (matching rows only); 2.4 Blood groups, phenotypes and compatibility (matching rows only); 2.5 Eligibility, screening, deferral and laboratory; 2.15 Rules, configuration and reference data; 2.17 Words to avoid; 3.1 How to use the personas; 3.2 Persona index; 3.9 P7 — Centre physician (screener); 3.11 P9 — Platform administrator; 4.1 How roles work; 4.2 Identity levels; 4.3 Role catalogue; 4.4 Designations; 4.5 Names used in the inventory and retired actor codes; 4.6 Permission matrix (rows and notes that mention RUL-01, RUL-02, RUL-03, RUL-04, RUL-05, RUL-06); 4.7 Segregation of duties and access safeguards; 5.1 Message sensitivity classes; 5.2 Channel matrix for DON PRDs; 5.3 Degraded connection and paper fallback for BCP PRDs; 5.4 Citing legal sources; 5.5 Referencing open decisions, parameters and lifecycle states; 5.6 Wording rules
- 01-domain-rules.md: How to use this document; 1. Conventions and sources; 2.2 Volume parameters; 3. Minimum intervals and annual limits; 4. Eligibility thresholds; 5. Temporary deferrals; 6. Permanent deferrals; 7. Pre-donation questionnaire; 9. Plasma quarantine and recall; 16 (rows for RUL-01, RUL-02, RUL-03, RUL-04, RUL-05, RUL-06); 17 Confirmation register (matching rows only)
- 02-lifecycles.md: How to use this document; 1. Conventions shared by all lifecycles; 2. Lifecycle index and object links; 4. Pledge (`pledge`, sub-lifecycle of the request; RSP-03, RSP-04, MOD-03); 6. Appointment and walk-in intent (`appointment`, `walk_in_intent`; APT, SCH); 7.1 Attendance (`attendance`, DNR-04 with DNR-01..DNR-03); 8.1 Donor status (`donor_status`, DPR-02, reading RUL-02, DEF-01, ACC and SAF-04); 8.2 Next-eligible-date derivation (RUL-02) as it affects status; 8.3 Deferral record (`deferral`, DEF-01; self-deferral ELG-01); 12.3 Regular donor status (`regular_donor_status`, GAM-07); 14.2 Shortage declaration (`shortage`, OUT-03 with CNT-03, CNT-05); 14.3 Broadcast, including shortage appeals (`broadcast`, NTF-05 with OUT-01); 15.1 Rules for every cascade; 16.2 Pledge (`pledge`, section 4.3); 16.4 Appointment and walk-in intent (`appointment`, `walk_in_intent`, section 6.4); 16.13 Rule-profile parameters that the machines read
- 03-uzbekistan-context.md: not included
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
| **First-time donor** (birinchi marta topshiruvchi donor / первичный донор) | A donor attending to donate who has no verified donation in the ledger and declared none made before joining. First-time rules apply: the first-time questionnaire variant, first-time age caps, over-60 first-timers only at fixed sites, express ABO/Rh typing at the first visit, and the blood-group reveal afterwards. | `RUL-04`, `RUL-05`, `DNR-03`, `DPR-05`, `LCY-03` |
| **Repeat donor** (takroriy donor / повторный донор) | A donor with at least one previous verified donation. Uses the regular ("since your last donation") questionnaire variant unless lapsed. | `RUL-05` |
| **Lapsed donor** (uzoq vaqt topshirmagan donor / выбывший донор) | A repeat donor whose last verified donation is older than the lapse threshold in `01-domain-rules` (`eligibility.lapsed_after_months` [01 §4.1]; the donor-status flag `lapsed` in `02-lifecycles`). Treated like a first-time donor for the questionnaire variant and targeted by win-back and recall campaigns. | `LCY-03`, `OUT-04`, `RUL-05` |

_(38 rows that do not concern this extract are omitted; see the full document)_


### 2.3 Donations, donation types, products and documents

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Under-collection** (to'liq olinmagan donatsiya / недобор) | A collection stopped below the minimum volume, or an apheresis procedure interrupted after venepuncture (`attendance.under_collected`). It starts intervals and counts toward caps (`interval.undercollected_counts_as_donation` [01 §3.3], CNF-12) but counts for no recognition except the attempted-donation badge. | `RUL-02`, `DNR-04` |
| **Self-reported donation** (donor bildirgan donatsiya / донация со слов донора) | A donation the donor adds (made before joining or at a centre not on Bedonor) with a certificate or photo. It is pending until verified and counts nowhere before that; self-reported donations extend the next-eligible date conservatively for alerts but never hard-block booking. | `GAM-01`, `RUL-02`, `DNR-08` |
| **Programme qualification** (dasturga ruxsat / допуск к программе) | A donor's time-limited eligibility for an apheresis programme: qualification steps, lab thresholds, periodic clearances and physician approval with a validity date. Expired qualification hides that donation type in booking. | `DEF-06`, `RUL-06` (V1) |
| **Periodic clearance** (davriy tibbiy ko'rik / периодическое обследование) | A time-limited medical clearance a programme donor needs, such as the six-monthly certificate on hepatitis contacts from the sanitary-epidemiological service or the annual chest X-ray and ECG under Regulation 2556 Arts. 30-33 (the inventory's "paragraph 46" is the plasma volume cap). Validity windows are the `clearance.*` parameters [01 §4.3]. | `RUL-06`, `DEF-06`; Regulation 2556 Arts. 30-33 |

_(40 rows that do not concern this extract are omitted; see the full document)_


### 2.4 Blood groups, phenotypes and compatibility

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Alloimmunisation** (alloimmunizatsiya / аллоиммунизация) | Antibodies a patient (or donor) forms against foreign blood-group antigens after transfusion or pregnancy. Alloimmunised chronic patients need phenotype-matched donors; alloantibodies in a donor are a deferral code. | `RUL-03`, `DEF-08`, `REQ-07` |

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


### 2.15 Rules, configuration and reference data

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Parameter** (parametr / параметр) | A named configurable value with a dotted lowercase name, a unit suffix, a default, its source and status, and an effective date. Medical, legal and recognition parameters live in `01-domain-rules`; lifecycle timers and limits live in `02-lifecycles` section 16. PRDs cite the name, never the value (section 5.5 RF-2). | [01 §1.3], [02 §16], section 7 |
| **Rule code** (qoida kodi / код правила) | The identifier of a rule: deferral codes (TD, TS, PD, PL), questionnaire codes (Q, PQ, D), rule families such as R-INT or R-SCR, result codes (R-01 to R-14), notification rules (N-01 to N-08) and matching rules (M-01 to M-08) in `01-domain-rules`; the machine rules R-1 to R-12, counting rules C-1 to C-12 and cascade rules CS-1 to CS-8 in `02-lifecycles`. | [01 §1], section 7.7 |
| **Rule strength** (qoida kuchi / сила правила) | The level of a rule in `01-domain-rules` §1.5: L1 legal hard stop, L2 legal with physician exception, L3 clinical default, L4 advisory. | [01 §1.5] |
| **Confirmation item** (tasdiqlanadigan band / пункт подтверждения) | A row (CNF-nn) of the confirmation register of `01-domain-rules` §17 that names a value the Ministry of Health, the RBTC or legal must confirm; PRDs assume its default until then. | [01 §17] |
| **Open decision** (ochiq qaror / открытое решение) | A row (OD-nn) of `04-open-decisions-register`: a policy unknown with an owner and the default that PRDs assume until the owner decides. | `04-open-decisions-register`, section 5.5 RF-1 |
| **Effective date** (kuchga kirish sanasi / дата вступления в силу) | The date from which a version of a rule, catalogue, text or constant applies; a change never applies retroactively unless its version says so. | `RUL-01`, `CFG-01`..`CFG-07`, `PRA-01` |
| **Seeded configuration** (boshlang'ich sozlamalar / начальная конфигурация) | Configuration loaded from versioned files at launch, such as the rule profile, translations, reason codes and milestone items, before its editor exists; MVP PRDs say which seed they assume. | Inventory working rule 6; `RUL-01`, `CFG-01` |
| **Simulation** (sinovli hisoblash / моделирование изменений) | Running a proposed rule-profile or badge change against sample donors before it is published. | `CFG-01` (V1), `GMA-01` |
| **Reason code** (sabab kodi / код причины) | A coded reason from the versioned, four-language catalogue that `CFG-07` owns (request rejection, transfer and closure, report reasons, suspension reasons, centre cancellations, pledge withdrawal, evidence rejection), with user-facing text, an internal-only flag and an analytics category. Every transition that ends, refuses or restricts something carries one. | `CFG-07`, [02 R-3] |
| **Legal constant** (huquqiy konstanta / правовая константа) | A state-set amount with an effective date from which Bedonor computes money values, currently the base calculation amount and the minimum wage (`constant.brv_uzs`, `constant.mrot_uzs`). Amounts are always computed, never typed into copy. | `CFG-03`, [01 §13] R-BEN-02, [03 §1] |
| **Base calculation amount** (bazaviy hisoblash miqdori / базовая расчётная величина) | The legal constant, abbreviated BRV, in which the Faxriy reward is set (`recognition.faxriy.reward_brv_multiple`, `constant.brv_uzs`). | [01 §12.2], [03 §1] |
| **Minimum wage** (mehnatga haq to'lashning eng kam miqdori / минимальный размер оплаты труда) | The legal constant, abbreviated MROT, on which the donor meal allowance is calculated (`benefit.meal_allowance_percent_of_mrot`, `constant.mrot_uzs`). | [01 §13], [03 §1] |
| **Holiday calendar** (bayramlar taqvimi / календарь праздничных дней) | The yearly calendar of public holidays and moved working days (Labor Code Art. 208), Ramadan and Eid dates and campaign days, kept in `CFG-03`; working-day timers and slot exceptions read it. | `CFG-03`, [03 §10], [02 R-5] |
| **Feature flag** (funksiya bayrog'i / флаг функции) | A switch that enables a feature per region or per centre for a staged launch. | `CFG-06` |
| **Kill switch** (favqulodda o'chirgich / аварийный выключатель) | An administrator switch that stops an abuse-prone surface at once (public request board, request fan-out, guest submissions, pledging). It blocks the transitions it covers but never moves objects between states. | `CFG-06`, [02 R-7], section 4.7 SG-7 |
| **Regional rollout** (hududlar bo'yicha bosqichma-bosqich ishga tushirish / поэтапный запуск по регионам) | Enabling Bedonor region by region, Tashkent and one or two regions first. Public donor registration opens in a region only after its centres that hold legacy registries finish exclusion import pass 1. | `CFG-06`, `DNR-07`, [02 §9.1] |
| **Reference data** (ma'lumotnoma ma'lumotlari / справочные данные) | The shared lists the platform reads: administrative geography, the donation-type and product catalogue, facility types, the hospital directory, legal constants and the holiday calendar. | `SHD-01`, `SHD-03`, `CFG-03`, `HOS-01` |
| **Region** (hudud / регион) | A first-level unit of Uzbekistan: the Republic of Karakalpakstan, one of the 12 viloyats or Tashkent city, 14 in all, keyed by ISO 3166-2 code with names in three scripts [03 §3]. In a role or feature, "regional" means one of these units. | `SHD-01`, [03 §3] |
| **Viloyat** (viloyat / область) | One of the 12 provinces; with the Republic of Karakalpakstan and Tashkent city they make the 14 regions. | `SHD-01`, [03 §3] |
| **District** (tuman yoki shahar / район или город) | The second-level unit below a region, a tuman or a city (shahar); the unit for donor addresses and request targeting, keyed by its national code [03 U4]. | `SHD-01`, [03 §3] |
| **Mahalla** (mahalla / махалля) | A neighbourhood community below the district: not an administrative tier but the main mobilisation channel. It is optional on profiles and a scope for teams and leaderboards with minimum sizes. | `SHD-01`, `GRW-02`, `GAM-05`, [03 §13] |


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


### 3.9 P7 — Centre physician (screener)

Dr Shoira, 47, is an examining physician (shifokor-terapevt) at the regional station of Samarqand viloyati. She screens dozens of donors on busy days, goes out with the mobile team, is physician in charge for the close-out on her days and talks to donors when a result needs a human conversation.

| Aspect | Detail |
|---|---|
| Goals | Safe decisions, quickly; questionnaire flags and rule suggestions she can trust; deferral codes whose donor-facing wording needs no rewriting; an override recorded once, with its justification; knowing whether another centre has deferred the donor; never leaking a donor's medical information. |
| Context | The rules engine is advisory and her decision is final ([02 R-11], `RUL-01`). Other centres see only the existence, class and end date of a deferral (`OD-05`). Bookings made on self-declared data arrive flagged "verify at desk" (`APT-02`). Legacy exclusions are imported before public registration opens (`DNR-07`). Two-stage screening is compulsory from 01.10.2026 (PP-19). Medical secrecy follows Health Law 265-I Art. 45. At a mobile session without connection a donor's deferral status may be unknown (`SCH-07`). |
| Channels | Blood Center Portal on the screening-room computer or tablet; the staff bot for quick confirmations; the paper questionnaire when the connection drops; a private conversation in person or by phone for sensitive results. |
| Pain points | Rule warnings that fire too often; recording on paper and on screen; unclear histories from other centres; donors arguing with a self-check result; time pressure; sensitive conversations; offline sessions. |
| Features touched | MVP: `DNR-02`, `DNR-03`, `DNR-04`, `DNR-09`, `DEF-01`, `RUL-03`, `RUL-04`, `RUL-05`, `LCY-02`, `RPT-05`. V1: `DNR-05`, `DEF-02`, `DEF-03`, `DEF-04`, `DEF-06`, `DEF-07`, `DEF-08`, `DEF-10`, `ELG-04`, `DPR-07`, `APT-05`, `SCH-07`. V2: `DEF-09`. |
| Roles | `centre_physician`, scoped to her site; the physician-in-charge designation (section 4.4). |
| Design cues | Every suggestion shows its source rule and never acts silently; one decision block per visit; confidential wording chosen by the deferral reason's class (section 5.1); offline status in plain words. |


### 3.11 P9 — Platform administrator

Aziza, 31, is a platform administrator in the operator's Tashkent team. She onboards centres region by region, keeps configuration and reference data current and runs the regional rollout. She works in English and Russian and reads Uzbek.

| Aspect | Detail |
|---|---|
| Goals | Onboarding centres without errors; every configuration change versioned, approved and dated; acting quickly when abuse calls for a kill switch; current legal constants (BRV, minimum wage) and holiday calendars; an audit trail that satisfies regulators and partners. |
| Context | At MVP the rule profile and translations are seeded from files and their editors arrive at V1 (`CFG-01`, `CFG-04`). Medical values change only after the sign-off named in the confirmation register [01 §17]. Rollout is enabled per region (`CFG-06`). Many stakeholders (RBTC, Ministry, centres, legal) and a small team. |
| Channels | Admin Portal on a laptop; Telegram for alerts; email with partners. |
| Pain points | Waiting for external confirmations; seeded configuration without editors; the harm a wrong threshold does to donors; role juggling at small centres; data imports. |
| Features touched | MVP: `CTR-01`, `CTR-02`, `CTR-05`, `CFG-02`, `CFG-03`, `CFG-05`, `CFG-06`, `CFG-07`, `RUL-01`, `USR-03`, `HOS-01`, `GMA-01`, `GMA-02`, `GMA-03`, `CNT-01`, `CNT-02`, `NTF-05`, `OPS-02`, `PRV-03`. V1: `CFG-01`, `CFG-04`, `CTR-03`, `CTR-04`, `HOS-02`, `USR-05`, `CNT-03`, `CNT-05`, `GMA-04`, `GMA-06`, `GMA-07`, `LOC-04`, `OPS-01`, `OPS-03`, `OPS-04`, `OPS-05`. V2: `GMA-05`. |
| Roles | `platform_admin`, national scope. |
| Design cues | Every editor shows the diff, the approver and the effective date; simulation before publishing where it exists (`CFG-01`); a kill switch is two clicks away and asks for a reason. |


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
| M17 | Questionnaire review, screener decision, health-data and testing consent (`DNR-02`, `RUL-05`) | none | none | none | none | none | none | read | full | none | none | none | none | none | none | none | none | none | none | none | none |
| M21 | Deferrals: apply, change, end, reinstate, physician override (`DEF-01`, `RUL-03`, `RUL-04`) | none | none | none | none | none | read | read | full | none | none | none | none | none | none | none | none | none | none | none | none |

_(23 rows that do not concern this extract are omitted; see the full document)_

**Admin Portal (ADM).** Capabilities of the platform operator, regional coordinators and centre administrators acting on national objects.

| Row | Capability (features) | `guest` | `donor` | `requester` | `org_lead` | `hospital_dept_user` | `centre_registrar` | `centre_nurse` | `centre_physician` | `centre_lab` | `centre_inventory` | `centre_moderator` | `centre_coordinator` | `centre_admin` | `regional_coordinator` | `super_admin` | `platform_admin` | `platform_moderator` | `support_agent` | `platform_analyst` | `compliance_officer` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M50 | Rules and catalogues: rule profiles, deferral catalogue, questionnaires, reference data and legal constants, reason codes, localisation (`RUL-01`, `CFG-01` V1, `CFG-02`, `CFG-03`, `CFG-04` V1, `CFG-07`) | none | none | none | none | none | none | none | read | none | none | none | none | read | none | read | full | none | none | none | read |

_(21 rows that do not concern this extract are omitted; see the full document)_

**Notes to the matrix.**

- M17: Nurses prepare the review; the decision block is the physician's ([02 R-11]).
- M21: Laboratory-driven codes are applied from results (`DEF-02`); other centres see existence, class and end date (`OD-05`); self-deferrals belong to the donor (`ELG-01`).
- M50: Medical values change only after the sign-off named in [01 §17]; centres tighten rules locally in their settings (M38, `ONB-05`).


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


### 5.2 Channel matrix for DON PRDs

Every DON PRD includes a channel matrix that states, step by step, what works in each channel at the PRD's priority and later, followed by an offline and low-literacy section. The five columns are fixed.

| Channel | What it is | How the person is identified | Notes |
|---|---|---|---|
| Web | The responsive web portal in a desktop or mobile browser | Phone and one-time code (`ACC-01`) or the Telegram Login Widget (`ACC-02`) | The complete feature set; low-bandwidth mode from V1 (`PUB-06`) |
| Telegram bot | Chat with the official bot: messages, inline buttons and commands | The linked chat (`BOT-01`) | Notifications and quick actions at MVP (`BOT-02`); conversational flows from V1 (`BOT-03`, `BOT-05`) |
| Telegram mini app | The donor portal opened inside Telegram from a bot deep link | Telegram launch data, without a separate login (`BOT-04`) | At MVP the responsive web portal inside Telegram; parity and the inbox from V1 |
| SMS | Text messages to the registered number | None for outbound messages; inbound keywords such as STOP (`NTF-02`) | Fallback for messages and codes; keyword access and USSD from V2 (`BOT-06`) |
| Desk | A centre's reception, screening room or mobile session, where staff act for the person | Identity document, QR card, or name and date of birth (`DNR-01`, `DPR-03`) | Staff use BCP features; the person needs no phone |

| Cell value | Meaning |
|---|---|
| Complete | The person can complete the step in this channel |
| Partial | A reduced version; the cell says what is missing ("Partial: view only") |
| Handoff | The step starts here and continues in another channel by deep link or QR code; the cell names the target ("Handoff → mini app") |
| Notify | The channel carries only messages about the step, with deep links |
| Assisted | Staff complete the step for the person (desk column, or support by phone) |
| None | Not available; the notes say what the person does instead |

A cell whose value changes in a later release lists each value with its release: "Handoff → mini app; Complete from V1 (`BOT-03`)". A value without a release holds from the PRD's own priority. The matrix always has rows for the entry points, the identification of the person and recovery when a step fails, besides one row per user step; the messages themselves sit in the message table of section 5.1.

Example, for `APT-07` (walk-in intent) at MVP:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: find a venue and its walk-in policy | Complete | Handoff → mini app; Complete from V1 (`BOT-03`) | Complete | None | Assisted (staff give the hours) |
| Declare the intent ("Kelaman") | Complete | Handoff → mini app; Complete from V1 (`BOT-03`) | Complete | None; keywords from V2 (`BOT-06`) | Assisted (staff-created intent, `SCH-03`) |
| Reminders and one-tap confirmation | Partial: inbox from V1 (`NTF-04`) | Complete (buttons, `BOT-02`) | Partial: inbox from V1 | Notify (reminder with a link) | None |
| Identification at check-in | Complete (QR card) | Partial: link to the card; card in chat from V1 (`BOT-03`) | Complete (QR card) | None | Assisted (lookup by PINFL, document, phone, or name and date of birth, `DNR-01`) |
| Cancel or change the date | Complete | Partial: reschedule from a reminder button (`BOT-02`), cancel through the mini app | Complete | None | Assisted |
| Recovery: the intent is no longer valid | Complete (current status shown, [02 R-4]) | Complete ("this is no longer possible" with the current status, `BOT-02`) | Complete | Notify | Assisted |

**Offline and low-literacy section.** After the matrix, every DON PRD answers these six questions for its feature:

- **OL-1 No connection.** What the person can still show or do: the QR card is readable by the centre without a connection (`DPR-03`); printed short codes and cards work at the desk.
- **OL-2 No smartphone.** The desk path, a printed card, name and date of birth at the desk (`DPR-03`), and proxy profiles from V1 (`DPR-09`).
- **OL-3 Shared phone.** What a family member could see: message content follows section 5.1, and a PIN lock protects the app (`ACC-05`).
- **OL-4 Low literacy.** Plain-language variants (`PUB-06`, V1), one action per message, icons with words, help at the desk, and voice from V2 (`NTF-07`).
- **OL-5 Language and script.** Uzbek Latin, Uzbek Cyrillic and Russian at MVP, Karakalpak and donor English from V1 (`LOC-01`, `LOC-04`), SMS in GSM-7 Latin.
- **OL-6 Data cost and slow networks.** What the feature loads and what it skips before the low-bandwidth mode arrives (`PUB-06`, V1).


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


## 2. Donation types, volumes and session durations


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


## 16. Where each feature uses these rules

| Feature | Sections and codes |
|---|---|
| RUL-01 Rule profiles | §1 and every parameter |
| RUL-02 Next-eligible-date calculator | §1.4, §3, §4.3, R-DEF-01 |
| RUL-03 Deferral catalogue | §5, §6 |
| RUL-04 Screening thresholds | §4 |
| RUL-05 Questionnaire | §7 |
| RUL-06 Volume, apheresis and clearances | §2.2, §4.3, §9 |

_(38 rows that do not concern this extract are omitted; see the full document)_


## 17. Confirmation register

Every value marked "Confirm" above. Until the owner answers, PRDs assume the default and link the CNF row. Owners: MoH = Ministry of Health; RBTC = Republican Blood Transfusion Center; legal = Bedonor's legal counsel.

| ID | Item to confirm | Default assumed | Owner | Section | Related |
|---|---|---|---|---|---|
| CNF-03 | Apheresis volume and yield rules absent from Uzbek law | Plasma 10 mL/kg with 600 mL cap; red cells 200/400 mL; multicomponent 750 mL; granulocytes 10×10⁹; end-of-procedure platelets 100×10⁹/L | RBTC | §2.1, §2.2 | RUL-06, DNR-04 |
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
| CNF-26 | Appendix 2 item 1 terms: "tissue injury during vaccination" and "needle puncture" (does licensed acupuncture count) | Both defer 6 months | RBTC | TD-01b, TD-01f | RUL-03 |
| CNF-27 | Corneal and dura mater grafts and allogeneic stem cells listed as 6-month (not permanent) deferrals despite prion risk | 6 months as written | MoH | TD-01g to TD-01i | RUL-03; proposed OD |
| CNF-28 | Unlisted situations: miscarriage, inpatient surgery, non-extraction dental treatment, albumin received | Miscarriage 6 months (as abortion); the others physician review | RBTC | TD-01d, TD-01e, Q-07, Q-14, Q-15, Q-W2 | RUL-03, RUL-05 |
| CNF-31 | Durations for sexual risk, other sexually transmitted infections and shared needles (asked but not listed) | 6 months from the last exposure; other STIs 6 months after recovery | MoH + RBTC | Q-12, Q-16, Q-17, TS-19, TS-20 | RUL-03, RUL-05 |
| CNF-32 | Release from prison: how "examination and pre-donation infection testing" works in practice | Physician review plus a test sample before collection | RBTC | TD-22, Q-19 | RUL-03 |
| CNF-35 | Whether past hepatitis A or childhood jaundice falls under PD-06 or PD-09 | Physician review (no automatic permanent deferral) | RBTC | PD-06, PD-09, Q-05 | RUL-03 |
| CNF-36 | Ulcer, pancreatitis and colitis "in exacerbation" listed as permanent | Permanent as written | MoH | PD-08 | RUL-03 |
| CNF-37 | Wording of permanent item 6 (typhus; positive marker results) | As translated | MoH | PD-06 | RUL-03 |
| CNF-40 | Pre-filled drafts, a "since your last donation" variant and plain-language wording (Q-02 phrased negatively) | Allowed with the official text kept on the signed form | RBTC | R-QST-07, R-QST-08, Q-02 | RUL-05, APT-05 |

_(37 rows that do not concern this extract are omitted; see the full document)_

Proposed new rows for the open decisions register (IDs to be assigned by its owner):

| Decision | Owner | Default assumed | Affects | From |
|---|---|---|---|---|
| Whether UZ-REG Art. 48's one-month interval applies when plasmapheresis is followed by another donation type | RBTC + MoH | Yes | RUL-02, APT-02, RSP-01 | CNF-07 |
| Corneal, dura mater and stem-cell recipients deferred 6 months rather than permanently | MoH | As written (6 months) | RUL-03 | CNF-27 |

_(3 rows that do not concern this extract are omitted; see the full document)_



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


## 4. Pledge (`pledge`, sub-lifecycle of the request; RSP-03, RSP-04, MOD-03)

A pledge is a donor's commitment to give for one request. States apply to each **pledge visit**: a single-visit pledge has one visit; a multi-visit pledge for platelets, plasma or granulocytes has one visit per planned date, each credited separately (RSP-03). A visit is served by an appointment, a walk-in intent or an "expected arrival" with no booking (RSP-04). Happy path: `pledged → confirmed → arrived → credited`.

### 4.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Waitlisted / `waitlisted` | The request was `covered` when the donor pledged; the donor holds a numbered place and is offered a visit if coverage drops or an unconfirmed visit needs a stand-in. | Self; Requester (waitlist count only); Centre | → `pledged`: offer made and accepted within `pledge.waitlist_offer_accept_hours`. → `withdrawn`: donor leaves the waitlist. → `released`: request ended, or the offer was not needed by the planned date. | `system`, `donor` | Notify donor of the offer with one-tap accept [personal, T]; unanswered offers pass to the next place |
| Pledged / `pledged` | Committed for a planned date or slot, validated against intervals (RUL-02), the donor's other open pledges and appointments, and the open-pledge cap. Counts toward coverage. | Self; Requester (alias, tier and planned date per DPR-08; never a phone number); Pledged-donor list of the Centre (MOD-03); Other centres when the donor checks in there | → `confirmed`: one-tap confirmation from `pledge.confirm_request_hours_before`, or link to an appointment or intent that is itself confirmed. → `arrived`: check-in attaches the visit. → `withdrawn`: donor cancels. → `no_show`: arrival grace passed. → `released`: request ended, centre release, cascade (section 15) or a centre-recorded donation or deferral makes the date ineligible. | `donor`, `centre_registrar`, `system` | Masked contact relay through the bot opens (SAF-01, RSP-03); Notify requester (digest) [personal, T]; reminders follow APT-04 (section 4.3); Counter; a pledge on self-declared data is warned, never blocked ("verify at desk") |
| Confirmed / `confirmed` | The donor re-confirmed the visit (same meaning as `appointment.confirmed`). | As `pledged` | → `arrived`; → `withdrawn`; → `no_show`; → `released`. → `pledged`: the request was transferred to another centre after approval (re-confirmation needed). | `donor`, `system` | T-2h reminder with address, documents and checklist [personal, T] |
| Arrived / `arrived` | Checked in at a connected centre against this visit (QR, PINFL, intent or request code; MOD-03), at the responsible centre or another connected centre. | Self; Centre and crediting centre; Requester (counter "donor at the centre" without identity details); Platform | → `credited`: the attendance ends `completed` (or `under_collected` where the centre credits it) and the centre confirms the credit. → `released` (reason `could_not_donate`): attendance ends `deferred_at_screening`, `aborted`, `samples_only` or `left_without_donating`, or the centre refuses the credit (component mismatch, RSP-04). | `centre_registrar`, `system` | Attendance linked; case centre notified when the arrival is at another centre (RSP-04, OD-01); on release Notify requester "one donor could not donate today", no medical detail [personal, T] |
| Credited / `credited` | The visit's donation is credited to the request and, for replacement requests, to the case. | Self ("credited to request"); Requester (credited counter, donor shown per DPR-08); Centre and crediting centre; Hospital (V1, counts); Platform | → `released` (reason `credit_reversed`): only through an audited reversal of the donation or a credit moved to the correct request. Otherwise terminal. | `centre_registrar`, `centre_moderator`, `system` | Ledger: donation linked to request and case; Counter; Notify donor [personal, T] and requester [personal, T]; replacement-donation certificate available (MOD-02); request and case states recomputed |
| No-show / `no_show` | The planned date plus the arrival grace passed without check-in; set at close-out (RPT-05) or by staff (MOD-03). | Self (neutral message with a re-pledge option); Centre; Platform (reliability, SAF-04); Requester (generic "a donor could not come") | → `credited`: a retroactive claim for a donation made at a connected centre is confirmed within `pledge.retro_claim_window_days` of that donation. Otherwise terminal. | `system`, `centre_registrar`, `centre_moderator` | Counter; reliability event (SAF-04, V1) unless exempt; Notify donor [personal, T] |
| Withdrawn / `withdrawn` | The donor cancelled the visit before arrival; "late" when within `pledge.late_withdrawal_hours` of the planned date. | Self; Centre; Requester (only the generic "a donor cannot come", RSP-03) | → `credited`: retroactive claim as for `no_show`. Otherwise terminal. | `donor`, `support_agent` (on the donor's behalf) | Counter; waitlist offer if the request falls below target; late withdrawal is a reliability event (SAF-04, V1) |
| Released / `released` | Ended without donor fault: the request ended or was rejected, the waitlist place was not needed, the donor could not donate at the visit, the centre refused the credit, the credit was reversed, an account cascade applied, or the planned date became medically ineligible. | Self (reason in neutral words); Centre; Requester (counter only) | → `credited`: retroactive claim within the window when the donation actually happened. Otherwise terminal. | `system`, `centre_registrar`, `centre_moderator` | Notify donor [personal, T]: thanks when the request ended, neutral wording otherwise; never a reliability event |

### 4.2 Invariants

1. A donor holds at most `pledge.max_open_per_donor` open pledges (`waitlisted`, `pledged`, `confirmed`) across all requests, and all open pledge visits, appointments and intents are validated together against the RUL-02 intervals.
2. Validation warns on self-declared data and blocks only on centre-recorded donations and deferrals (RUL-02, APT-02).
3. A planned date lies between today and the request's search-until date; each visit of a multi-visit pledge has its own date, state and credit.
4. Group rules come from the request: replacement requests accept any group; group-specific requests accept the moderator's accepted groups and components, prefer centre-confirmed groups and warn donors whose group is self-declared (RSP-01, REQ-05).
5. Phone numbers stay masked: contact runs through the bot relay from `pledged` until `pledge.contact_relay_close_hours` after the visit ends, unless the donor opted in to share a number (SAF-01, RSP-03).
6. The requester never learns why a donor did not come or could not donate; "a donor cannot come" and "one donor could not donate today" are the only wordings (RSP-03, REQ-05).
7. One donation credits at most one pledge visit; a visit is credited at most once.
8. Only `no_show` and late `withdrawn` feed reliability scoring; centre-side cancellations, medical deferrals and pregnancy are exempt (SAF-04); `released` never counts.
9. In `pending_moderation` and `needs_changes` only invitation-link pledges exist; if the request is rejected they are released and the invitees are told (REQ-05).
10. Arrival at another connected centre is valid: that centre attaches the pledge or case at check-in and the responsible centre is notified (RSP-04, OD-01).

### 4.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Confirmation request (`pledge.confirm_request_hours_before`) | 48 hours before the planned date (APT-04) | One-tap Confirm or Reschedule; `pledged` stays until answered |
| Second nudge and waitlist offer (`pledge.second_nudge_hours_before`) | 24 hours before, if still unconfirmed and the request is `covered` | Waitlist offer sent; the unconfirmed visit stays valid |
| Final reminder (`pledge.final_reminder_hours_before`, `pledge.walk_in_reminder_time`) | 2 hours before a slot, or 08:00 on the planned date for walk-in visits | Address, documents to bring, checklist |
| Arrival grace (`pledge.arrival_grace_days`) | planned date + 1 day | After the next close-out → `no_show` |
| Late withdrawal threshold (`pledge.late_withdrawal_hours`) | within 24 hours of the planned date | Withdrawal marked late |
| Retroactive claim window (`pledge.retro_claim_window_days`) | 14 days after the donation (RSP-04, MOD-03, SHD-06) | No-show, withdrawn or released visits may become `credited` |
| Waitlist offer acceptance (`pledge.waitlist_offer_accept_hours`) | 4 hours | Offer passes to the next place |
| Contact relay closes (`pledge.contact_relay_close_hours`) | 48 hours after the visit ends | Bot relay stops |
| Open-pledge cap (`pledge.max_open_per_donor`) | 3 open pledges per donor across all requests (proposed) | A further pledge is refused |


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


## 8. Donor status, deferral and identity

Three machines describe what a donor may do now and how far the platform trusts who they are: the composite `donor_status` (section 8.1), which is derived and never set by hand; the `deferral` record (section 8.3); and the `identity_level` (section 8.4). Section 8.2 states how the next-eligible dates (RUL-02) feed the status.


### 8.1 Donor status (`donor_status`, DPR-02, reading RUL-02, DEF-01, ACC and SAF-04)

Donor status answers one question for the home screen (DPR-02), matching (RSP-01), booking (APT-02), segments (NTF-05), the staff record (DNR-09) and the deferral and interval-end notices (LCY-02): can this person be asked to donate now, and what are they told? It is a derived state (rule R-10) built from five dimensions:

| Dimension | Source | What it contributes |
|---|---|---|
| Donation history | `donation` records (section 7.2) | Whether a verified donation exists (`prospective` or not); the flags `first_time` and `lapsed` |
| Intervals and caps | Hard and soft next-eligible dates per donation type (section 8.2, RUL-02) | `waiting_period` and the per-type countdowns |
| Deferrals | `deferral` records (section 8.3), including self-declared ones | `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred`, `self_deferred` |
| Rule-profile eligibility | Age, clearances and programme qualification (01 §4; DEF-06, V1) | `age_limit_reached`; types hidden for a missing qualification; the flag `age_approval_needed` |
| Account and sanctions | `account` (section 10.1), `identity_level` (section 8.4), sanctions in force (section 13.2, SAF-04) | The flags `contact_restricted` and `pledge_restricted`; never a headline state |

**Headline precedence.** When several conditions hold, the headline is the first that applies in this order: `permanently_deferred`, `age_limit_reached`, `deferred_pending_review`, `temporarily_deferred`, `self_deferred`, `waiting_period`, `prospective`, `eligible`. A deferral that applies only to some donation types (01 R-DEF-02, for example TS-06 or TS-07) drives the headline only when it blocks every type the donor is able and willing to give (RSP-06 preferences; programme types only with a valid qualification); otherwise it shows on the dates of the types it covers. Per-type next-eligible dates are always shown next to the headline. Happy path for a new donor: `prospective → waiting_period → eligible → waiting_period → …`.

#### 8.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Eligible / `eligible` | At least one verified donation; no active deferral, self-deferral or age limit; today is on or after the soft next-eligible date (section 8.2) of at least one donation type the donor is able and willing to give. | Self ("you can donate", with per-type dates); Centre (check-in and DNR-09); Other centres (at check-in and in DNR-09 within their role); Platform (support sees only whether the donor can be contacted, PRV-02) | → `waiting_period`: a new hard or soft donation moves every willing type into the future. → `self_deferred`, `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred`: a deferral starts. → `age_limit_reached`: the upper age is passed. | `system` (recomputation, rule R-10) | Entry from a waiting period: interval-end notice "you can donate again" with one-tap intent or booking (LCY-02) [personal, B]; entry from a deferral: "eligible again" (LCY-02) [health, B]; availability for matching returns to the donor's own setting (RSP-06); included again in eligible segments (NTF-05) and recall (OUT-04) |
| Ready for a first donation / `prospective` | No verified donation yet (the glossary's prospective donor), no deferral or self-deferral, and no soft input that keeps every willing type in the future. First-time rules apply at the centre (01 §4.1, RUL-05). | Self ("never donated" home with the first-visit guide); Centre; Other centres (at check-in) | → `waiting_period`: the first donation, or a self-report that keeps every willing type in the future. → `eligible`: an outside or imported donation is verified and every interval has already ended. → deferral states and `self_deferred`: a deferral starts. → `age_limit_reached`. | `system` | Flag `first_time`; matched like `eligible` donors, with group-specific requests preferring confirmed groups (RSP-01) |
| Waiting period / `waiting_period` | Not eligible today for any willing type only because of intervals, caps or a plasma break (section 8.2). Not a deferral and never worded as one. The flag `soft_dates` marks a date held in the future only by soft inputs, shown as "based on what you told us; the centre checks on the day". | Self (per-type countdown, DPR-02); Centre (hard and soft dates with the rules that produced them, DNR-09); Other centres (at check-in, hard dates) | → `eligible`, or `prospective` when no record is verified: at 00:00 of the first date on which a willing type becomes eligible. → deferral states and `self_deferred`. → `age_limit_reached`. | `system` | Matched only for requests and appeals whose needed-by is on or after the date for the requested type (RSP-01); availability for general alerts switches off (RSP-06); plans before the hard date are refused and plans before the soft date are warned and flagged "verify at desk" (APT-02, APT-07, RSP-03) |
| Self-deferred / `self_deferred` | The donor recorded a self-deferral after a self-check or travel check (`deferral.self_declared`, TS-16); advisory only (level L4). | Self; Centre (as information at check-in and in DNR-09); Other centres (at check-in only) | → the state computed without it: the self-deferral ends or is withdrawn, or a physician accepts the donor at a visit. → `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred`: a centre deferral starts. → `age_limit_reached`. | `system` | Request alerts, appeals and recall paused (ELG-01); donor-facing dates extended; booking never blocked, but bookings and intents are flagged "verify at desk" (APT-02) |
| Temporarily deferred / `temporarily_deferred` | A centre-recorded deferral with a known end date blocks every willing type: a fixed duration, or until normalised with its minimum or retest date (01 §5.1; for example TD-03, TS-01). | Self as the deferral's confidentiality class allows (01 §5.4: class A reason and end date; class B "deferred until DATE, your centre can explain"; class C nothing until staff contact, then "please contact your centre"); Centre (DNR-09 per role, PRV-02); Other centres (existence, class and end date only; until OD-05 is settled, "deferred, contact issuing centre") | → `waiting_period`, `self_deferred`, `prospective` or `eligible`: the deferral ends at 00:00 of its end date, or is reinstated or cancelled (section 8.3). → `deferred_pending_review`, `permanently_deferred`: a stricter deferral starts. → `age_limit_reached`. | `system` | Request alerts, promotional messages, appeals and recall suppressed (LCY-02); future appointments, intents and pledge visits inside the deferral cancelled or released with reason `not_eligible_on_date` (section 6.3, invariant 7); reminder before the end for classes A and B (section 8.1.3) [health, B] |
| Deferred pending review / `deferred_pending_review` | A centre-recorded deferral without an end date blocks every willing type: until confirmed, pending review, event-based or indefinite (01 §5.1), or a deferral past its retest date that ends only with a recorded result (for example TS-09, TS-10, TS-11, TS-13, TS-14, TS-15, PL-05). | As `temporarily_deferred`, without an end date | → any less restrictive state: a recorded result or physician decision ends the deferral (section 8.3). → `temporarily_deferred`: the review sets a dated deferral. → `permanently_deferred`: a permanent deferral starts. → `age_limit_reached`. | `system` | As `temporarily_deferred`, without the end reminder; the review Task of the deferral stays open (section 8.3) |
| Age limit reached / `age_limit_reached` | The donor has passed the upper donation age of the rule profile (from the 66th birthday by default, `eligibility.age.physician_approval_max_years`; 01 §4.1, CNF-18). Not a medical deferral and never worded as one. | Self (a "thank you" home with history, documents and recognition); Centre; Other centres | → the state computed without the age rule: a corrected date of birth or a rule-profile change. Otherwise it stays. | `system` | One thank-you message [personal, T]; removed from matching, segments, recall and alerts; future appointments, intents and pledge visits cancelled or released with reason `not_eligible_on_date`; recognition, documents, teams and leaderboards unaffected |
| Permanently deferred / `permanently_deferred` | A permanent deferral is active: a statutory PD code or a laboratory-driven PL-01 to PL-04 or PL-07 (01 §6); always class C. | Self only "not able to donate, please contact your centre", shown after the physician has spoken to the donor (01 §6.1); Centre (the reason for the issuing physician, other roles per PRV-02); Other centres (existence, class and "permanent"; until OD-05 is settled, "deferred, contact issuing centre") | → the state computed without it: the permanent deferral is cancelled as an error with a second approval (01 R-PRM-01, section 8.3). Otherwise it stays. | `system` | Removed from matching, segments, recall, quarantine recall (01 R-QUA-05) and the rare-donor call list (DEF-08); future appointments, intents and pledge visits cancelled or released without medical wording; never any automated message (01 N-01); recognition unaffected except rule C-4 (section 7.5) |

**Flags on donor status.** `soft_dates`: a date is held in the future only by soft inputs (section 8.2). `first_time`: no verified donation, or `lapsed`; the first-time questionnaire variant and first-time age caps apply (RUL-04, RUL-05). `lapsed`: the last verified donation is older than `eligibility.lapsed_after_months`; feeds win-back and recall segments (LCY-03, OUT-04). `age_approval_needed`: aged 61 to 65 without a valid physician approval; booking and intents are allowed with "physician approval at the desk", and a first-time donor in this band is accepted only at fixed sites (01 §4.1). `review_before_next_donation`: set by an adverse reaction (01 R-ADV-04, section 7.4); shown at check-in. `contact_restricted`: the account may receive only transactional messages and is not matched (suspension, deletion pending, death or a dormant-number challenge; sections 10.1 and 15). `pledge_restricted`: a sanction in force limits pledging or booking (section 13.2, SAF-04, V1); the donor may still walk in. The home cards "results pending" and "plasma return due" come from section 7.3; they are not donor status states.

#### 8.1.2 Invariants

1. Donor status is derived only (rule R-10). Staff and donors change its inputs (record or reverse a donation, apply or end a deferral, save a self-deferral, correct a date of birth), never the state.
2. The headline precedence above is fixed; every state is recomputed when an input changes: a verified donation added or reversed; a deferral applied, ended, reinstated or cancelled; a self-deferral saved or withdrawn; a date reached; date of birth, sex or identity level changed; willing types changed; a programme qualification gained or expired (V1); a rule-profile change (CFG-01, V1).
3. The physician's decision on the day overrides any platform status (rule R-11): a donor shown `eligible` may be deferred at the desk, and a donor shown `self_deferred` or with `soft_dates` may be accepted.
4. Soft inputs never produce a centre deferral state and never hard-block; only verified donations and centre-recorded deferrals do (01 R-OVR-03).
5. Wording: a waiting period is never called a deferral; deferral wording follows the confidentiality class (01 §5.4); `age_limit_reached` is never worded as medical. Before staff contact a class C deferral is not shown to the donor: the headline keeps its previous wording, alerts and campaigns stop silently, and a booking or pledge attempt returns only the neutral "please contact your centre" (rule R-12).
6. "You can donate again" and "eligible again" are sent once per entry into `eligible` (or `prospective`), never when a deferral ends while a waiting period still applies. An entry caused by cancelling an erroneous deferral sends only a neutral correction notice, and only when the donor had been told of the deferral.
7. Requesters, invitees, hosts and the public never see donor status; matching shows them only donors who may be asked. Other centres see deferrals only in the minimised form (OD-05).
8. Account restrictions and sanctions are flags, never headline states: a suspended or sanctioned donor who walks in is served by the centre on medical grounds alone.
9. Under-18s have no donor status: donor registration is blocked under 18 (ACC-01) and pre-member accounts (LCY-05, V2) never enter this machine.

#### 8.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Daily recomputation | 00:00 every day (rule R-5) | Date-driven transitions take effect at the start of the date |
| Interval-end notice | morning of the first eligible date, outside quiet hours | LCY-02 message [personal, B] |
| Deferral-end reminder (`donor_status.deferral_end_reminder_days`) | 7 days before the end of a dated class A or B deferral (LCY-02) | Reminder [health, B] |
| Lapse (`eligibility.lapsed_after_months`) | 24 months after the last verified donation | Flag `lapsed` |
| Routine upper age (`eligibility.age.routine_max_years`) | from the 61st birthday | Flag `age_approval_needed` while no valid approval exists |
| Validity of the physician's age approval (`eligibility.age.physician_approval_validity_months`) | 12 months | Flag `age_approval_needed` returns |
| Upper age limit (`eligibility.age.physician_approval_max_years`) | from the 66th birthday | → `age_limit_reached` |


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


### 8.3 Deferral record (`deferral`, DEF-01; self-deferral ELG-01)

A deferral record says that a donor may not donate some or all donation types for a time or for life, for a coded reason from the deferral catalogue (RUL-03; 01 §5 and §6). Each record carries one code and its catalogue version, the duration type, start date, end rule and, when the duration type has one, end date, the donation types it covers, the confidentiality class, the issuing centre and physician, and the flag `donor_informed`. Centre deferrals come from the physician's screening decision (DNR-02, DNR-03), a later physician decision, laboratory results (DEF-02, DEF-03), an adverse-reaction rule (DNR-05), a look-back case (DEF-07) or the first pass of a legacy import (DNR-07). Self-declared deferrals come from the donor's self-check (ELG-01, ELG-03). Happy paths: centre deferral `active → ended`; self-deferral `self_declared → ended`.

#### 8.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Self-declared / `self_declared` | The donor recorded a self-deferral after a self-check or a travel, medication or vaccine check (TS-16, advisory level L4), with the code and end date the check produced; an unknown start date starts today (01 R-DATE-07). | Self (reason and end date); Centre (any centre where the donor checks in, as information for the physician, and DNR-09) | → `ended`: the end date arrives, a physician accepts the donor at a visit (reason `cleared_at_visit`), or a centre deferral replaces it (reason `superseded`). → `withdrawn`: the donor removes it. | `donor`, `centre_physician`, `system` | `donor_status` → `self_deferred` (section 8.1): alerts paused, donor-facing dates extended, booking never blocked |
| Active / `active` | A centre deferral in force. | Self as the class allows (01 §5.4) and only once `donor_informed` is set; Centre (the issuing physician: code, reason and notes; other roles of that centre per PRV-02); Other centres (existence, class and end date only, never the reason, each read logged; until OD-05 is settled, "deferred, contact issuing centre") | → `ended`: the end rule is met (a fixed or until-normalised end date reached at 00:00; a confirmatory or retest result clears it; a physician completes the review; the named event happens), or a new record with another code or end rule replaces it (reason `superseded`). → `reinstated`: a physician ends it early on medical grounds with a reason, only where the act allows (01 R-DEF-03); never for a permanent deferral. → `cancelled`: entered in error (wrong donor, sample mix-up, data-entry error) with a written reason; a permanent deferral also needs a second approval (01 R-PRM-01, CNF-39). Lengthening the end date of the same code is an audited edit that keeps the state. | `centre_physician`, `centre_lab` (recorded results that carry a laboratory-driven code, DEF-02, DEF-03), `centre_admin` (legacy import pass 1, DNR-07), `system` (end dates; adverse-reaction rule R-ADV-05; look-back TS-14) | On entry: donor status and next-eligible dates recomputed (sections 8.1, 8.2); future appointments and intents inside the deferral → `appointment.cancelled_by_centre` or `walk_in_intent.cancelled` (reason `not_eligible_on_date`) and pledge visits → `pledge.released` (section 6.3, invariant 7); alerts, appeals, recall and rare-donor call-ups suppressed (LCY-02, DEF-08); notice by class: A automated with reason and end date [health, T]; B automated without the reason [health, T], for laboratory-driven codes only after the physician confirms; C no automated notice, a staff-contact Task (01 N-02), and plan-cancellation notices say only "please contact your centre"; a type-limited deferral suspends that programme qualification (DEF-06); a PL-01 exclusion is reported by the centre to the Unified Donor Centre at close-out (01 N-07) |
| Ended / `ended` | The deferral ran its course or was replaced: end date reached, a result cleared it, the review was completed, the event happened, a self-deferral ended or was cleared at a visit, or a new record superseded it (linked). | Self (in history, as the class allows); Centre; Other centres (existence and dates only) | Terminal; a new deferral is a new record. | `system`, `centre_physician`, `centre_lab` | Donor status recomputed; "eligible again" only when the donor actually becomes eligible (section 8.1.2, invariant 6) [health, B]; a suspended programme qualification is restored if still valid (DEF-06) |
| Reinstated / `reinstated` | A physician ended a temporary or pending-review deferral before its rule would have ended it, with sign-off and a reason (DEF-01). | As `ended` | Terminal. | `centre_physician` | As `ended`; the physician and reason are audited (01 R-OVR-02) |
| Cancelled / `cancelled` | The record should never have existed: wrong donor, sample mix-up or data-entry error. | Self only when `donor_informed` was set; Centre (audit); removed from the view of other centres | Terminal. | `centre_physician` (with a second approval for a permanent deferral) | Donor status recomputed as if the record had never applied; a neutral correction notice when `donor_informed` was set [health, T]; plans cancelled because of it are not restored, and the donor is invited to plan again; a cancelled PL-01 is corrected with the Unified Donor Centre by the centre (01 N-07) |
| Withdrawn / `withdrawn` | The donor removed their own self-declared deferral. | Self; Centre (history at check-in) | Terminal. | `donor` | Donor status recomputed |

**Flags on a deferral record.** `donor_informed`: the donor has been told, automatically for classes A and B or by recorded staff contact for class C; until it is set the donor's view does not show the deferral (rule R-12). `imported`: loaded from a legacy registry (DNR-07); keeps the issuing centre and date (01 R-PRM-02). `type_limited`: applies only to the donation types it names (01 R-DEF-02).

#### 8.3.2 Invariants

1. Only authorised centre roles create centre deferrals (rule R-11): the physician at or after screening, the laboratory through recorded results that carry a laboratory-driven code, the import of the centre's own registry, and the configured reaction and look-back rules. Donors create only self-declared records, which never block.
2. Every active record has exactly one catalogue code with its version, a duration type, a start date, an end rule, an end date when the duration type has one, the donation types it covers, a confidentiality class and an issuing centre (RUL-03).
3. With several active deferrals the latest end applies and a permanent deferral overrides all others (01 R-DEF-01); each record keeps its own lifecycle.
4. A permanent deferral is never reinstated; it can only be cancelled as an error, with a written reason and a second approval (01 R-PRM-01). Indefinite deferrals end only by a recorded physician decision (01 R-PRM-03); until-normalised deferrals end at their minimum or retest date because the next visit measures again.
5. Class C deferrals never trigger an automated message of any kind (01 N-01, N-02), and no deferral message carries medical words by SMS (NTF-03).
6. Other centres see only existence, class and end date, never the reason; every cross-centre read is audited (PRV-03); until OD-05 is settled they see "deferred, contact issuing centre". Exclusion reports to the Unified Donor Centre are made by the centre, not by the platform (01 N-07).
7. Imported deferrals apply to the person keyed by PINFL or document number before any account exists; pass 1 of the import must be complete before public donor registration opens in the centre's region (DNR-07, section 9.1).
8. A medical deferral, pregnancy included, is never a reliability event, and plans it cancels are centre-side cancellations (SAF-04; sections 4 and 6).
9. A self-declared deferral never appears to other centres as a deferral, never counts in deferral KPIs (RPT-01) and never blocks booking, pledging or check-in.
10. Deferrals never change recognition, except rule C-4 of section 7.5.

#### 8.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Fixed end | 00:00 of the end date (01 §1.4) | → `ended` |
| Until-normalised minimum (`deferral.low_hb_min_days`, `deferral.apheresis_labs_min_days`, `deferral.alt_min_days`) | 30 days, giving the retest date | → `ended` at 00:00 of the retest date; the next visit measures again |
| Indeterminate-result retest (`result.indeterminate_retest_after_days`) | 120 days | Retest Task; the record stays `active` until the result (01 result R-05) |
| Alloantibody retest (`result.alloantibody_retest_after_days`) | 180 days | Retest Task; the record stays `active` until the result (01 result R-11) |
| Pending-review reminder (`deferral.review_due_working_days`) | 10 working days without a decision | Task to the issuing physician, repeated weekly |
| Class C staff contact (`result.positive_contact_task_due_working_days`) | 5 working days | Staff-contact Task escalated to the centre's medical lead |
| End reminder (`donor_status.deferral_end_reminder_days`) | 7 days before a dated class A or B end | Reminder [health, B] (section 8.1) |
| Self-declared default end (`deferral.self_declared_default_days`) | 30 days when the self-check gives no end date | → `ended`, with a prompt to repeat the self-check |


## 12. Recognition

Every recognition machine reads the verified donation ledger (SHD-05) through the counting rules of section 7.5 and 01 §12.4: only `donation.verified` records count, self-reported donations only once verified (GAM-01), paid donations never count toward tiers, leaderboards or Faxriy progress (OD-03), autologous donations never count, and replacement donations count as free donations (OD-02 default). Whether a donor qualifies is always derived (R-10) and recomputed at once whenever an input changes, including verification, reversal and merge; only the steps after qualifying are actions (claiming a badge, delivering an award, nominating for the title, finalising a period). Recognition never rewards donating more often than the intervals allow, never shows medical facts beyond the donor's visibility settings (DPR-08), and no tier, badge or list name uses the legal words "regular" (doimiy) or "honorary" (faxriy), which belong to the statuses of 12.3 and 12.4 (01 §12.3). Suspended, banned and deceased accounts keep their records, but nothing of theirs is public (section 10.1, section 15).


### 12.3 Regular donor status (`regular_donor_status`, GAM-07)

The legal status of PP-348 item 4(в): a donor with at least `recognition.regular_donor.min_donations_count` counted donations in the counting window (`recognition.regular_donor.window`) is a regular donor, and the donor and close relatives receive blood free of charge during inpatient treatment (01 §12.1). Counting follows 01 §12.1 and §12.4: free allogeneic donations count; replacement donations count (OD-02 default, flagged for review); paid and under-collected donations do not (CNF-53). The status end date is the day on which fewer than the minimum would remain in the window if the donor gave no more; the countdown shows it (01 §12.1). Happy path: `not_regular → regular → expiring → regular` (renewed by a new donation). MVP; the regular-donor proof (DNR-06) is V1.

#### 12.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Not regular / `not_regular` | Fewer counted donations in the window than the minimum, and never regular before (or the only regular period was removed by a correction). | Self (progress "N of M in the window" and the entitlement explainer); Centre (staff donor record, DNR-09); Platform | → `regular`: the count reaches the minimum. | `system` | Progress widget on the home dashboard (DPR-02) |
| Regular / `regular` | The count in the window meets the minimum, and the status end date lies beyond the renewal-notice period. | Self (status, end-date countdown, entitlement explainer); Centre; Platform; anyone shown a regular-donor proof can check its status on the verification page (PUB-10) | → `expiring`: the end date comes within the renewal-notice period. → `lapsed`: a reversal drops the count below the minimum. → `not_regular`: a correction shows the status never held. | `system` | On entry: Notify donor with the entitlement explainer [personal, T]; Doc: regular-donor proof issued on request by a centre (DNR-06, V1), stating its validity end date; flag `includes_replacement` when the minimum is reached only with replacement donations (OD-02) |
| Expiring / `expiring` | Still regular, but the end date is inside the renewal-notice period. | As `regular` | → `regular`: a new counted donation moves the end date beyond the period. → `lapsed`: the end date passes, or a reversal drops the count. | `system` | Renewal nudge with the next eligible date and a one-tap walk-in intent or booking [personal, B]; when no eligible date falls before the end date (waiting period or deferral, section 8.1), a single neutral note instead and no further nudges |
| Lapsed / `lapsed` | Was regular; fewer than the minimum counted donations remain in the window. No blame. | Self; Centre; Platform; the verification page shows any proof as ended (PUB-10) | → `regular`: the count reaches the minimum again. | `system` | Notify donor that the status ended and how to regain it [personal, B] |

#### 12.3.2 Invariants

1. Derived daily at 00:00 and on every ledger change (R-5, R-10); nobody sets it by hand.
2. The window and the counting rules are those of 01 §12.1 and §12.4 (rolling 12 months with the month arithmetic of R-DATE-03); if the Ministry confirms a calendar year instead (CNF-53), only the derivation changes, not the states.
3. If OD-02 is decided against counting replacement donations, every status flagged `includes_replacement` is recomputed and the donors affected are told neutrally.
4. A proof never outlives the status: its validity ends on the status end date, it shows "ended" after `lapsed` and "revoked" after a reversal that removes its basis (PUB-10).
5. Renewal nudges never invite a donation before the next eligible date (RUL-02).
6. The family explainer on request pages (REQ-04) is generic and never reveals any donor's status; the hospital honours the entitlement, and Bedonor only shows the status and issues the proof (01 §12.1).
7. "Regular" is used only for this status (01 §12.3); tiers, badges and copy never use it.

#### 12.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Daily recomputation | 00:00 Asia/Tashkent | The window moves; `expiring` and `lapsed` are entered on time |
| Renewal notice (`regular_donor_status.renewal_notice_days`) | 60 days before the end date (proposed) | `regular → expiring` |
| Second renewal nudge (`regular_donor_status.second_nudge_days`) | 21 days before the end date, only if the donor can still donate in time (proposed) | Notify donor [personal, B] |


## 14. Stock, shortage and broadcast

Supply signals move from a passive indicator to an active ask. The need level (14.1) is the per-group traffic light every visitor sees; a shortage declaration (14.2) is a decision by a centre, a region or the platform that the need is acute; a broadcast (14.3) is any message sent to a segment of donors, including shortage appeals and request alerts. A need level never messages donors by itself: only broadcasts do, under the contact budget (SHD-08).


### 14.2 Shortage declaration (`shortage`, OUT-03 with CNT-03, CNT-05)

A shortage declaration states that one or more blood groups or components are acutely short in an area, with a level and an expiry. Scopes: `centre` (OUT-03), `regional` (by the regional coordinator, V1) and `national` (the national shortage alert of CNT-03); the type `mass_casualty` is a declared regional emergency (CNT-05). Levels come from a scale configured with CNT-03 (proposed seed: three levels modelled on the NHSBT Pre-Amber, Amber and Red statuses described in the research report nhs-give-blood, §2.13). A declaration proposes capacity (extra slots or walk-in bands, SCH-01), publishes banners, starts capped appeals as broadcasts of purpose `shortage_appeal` (14.3), opens any attached badge windows (GAM-09, GMA-06) and tracks outcomes. A "shortage appeal" is a broadcast, never the `appeal` machine (section 1.2). Happy path: `draft → active → closed`. V1.

#### 14.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being prepared: scope, groups or components, level, area, expiry, proposed capacity changes, appeal template and audience. | Centre (the author's centre); Region (regional drafts); Platform (national drafts) | → `pending_approval`: submitted where the centre's outreach approval rule or the scope needs a second person. → `active`: declared directly where no approval is needed. → `cancelled`: discarded. | `centre_inventory`, `centre_coordinator`, `centre_admin`, `regional_coordinator`, `platform_admin` | Stock and need-level context shown (STK-01, STK-02) |
| Pending approval / `pending_approval` | Waiting for a second person: the centre admin under the per-centre rules (OUT-01), or two-person approval for national scope and mass-casualty emergencies (NTF-05). | As `draft` | → `active`: approved. → `draft`: returned with comments. → `cancelled`: refused, or not decided within the approval SLA. | `centre_admin`, `platform_admin`, `system` | Task for the approvers, with SLA |
| Active / `active` | Declared and in force until it is closed or expires. The level may be raised or lowered (`active → active`, audited); escalation to a higher scope creates a linked declaration there and sets the flag `escalated` here. | Public (banner on the pages of the covered sites and in regional channels, NTF-06; donor dashboards and needs feed, DPR-02, RSP-02; live challenge, GAM-09; national alerts and mass-casualty emergencies also on a public status page, CNT-05); Centre; Region; Hospital (the pre-agreed hospital actions of national alerts and emergencies, CNT-03, CNT-05); Platform | → `closed`: cleared by a person with a coded reason. → `expired`: the expiry passes without renewal. → `active`: level change, renewal (under the same approval rule) or escalation. | `system`, the declarers and approvers named above | Feed: banners and channel posts; Task: confirm the proposed extra slots or walk-in bands (SCH-01); broadcast of purpose `shortage_appeal` created for the area and groups (14.3), capped by the contact budget with own-group opt-in donors exempt (SHD-08); attached badge windows open (GMA-06); need-level floor (14.1, invariant 5); mass-casualty only: logged emergency override lifting caps for the named groups (SHD-08), staggered call-ups by group and district as broadcast stages, queue tickets (APT-08) and "do not all come at once, pick a time window" messaging (CNT-05) |
| Closed / `closed` | Cleared by a person: stock recovered, superseded by a broader declaration, declared in error, or stood down after an emergency. | Centre; Region; Platform; Public (banner removed; the status page shows "stood down" after an emergency) | → `active`: re-opened within the re-open window when closed in error. Otherwise terminal. | the declarers, `platform_admin` | Feed: banners removed and channel posts edited; `shortage_appeal` broadcasts not yet sending → `broadcast.cancelled` (reason `shortage_ended`), sending ones stop after the current stage; thank-you to responders [personal, B], or the stand-down message after an emergency [personal, T] (CNT-05); badge windows close and their claim deadlines run (12.1); unused extra capacity → Task to review (SCH-01); outcome tracking starts |
| Expired / `expired` | The expiry passed without renewal or closure. | As `closed` | → `active`: renewed within the re-open window. Otherwise terminal. | `system` | As for `closed`; Notify the declarer [personal, T] |
| Cancelled / `cancelled` | Never went live: a discarded draft, or a refused or unanswered approval. | Centre; Region; Platform | None (terminal). | the declarer, the approver, `system` | None |

#### 14.2.2 Invariants

1. A declaration is a human decision: no stock level declares one automatically (a `critical` need level only creates a Task, 14.1).
2. Every declaration has an expiry no later than its scope's maximum; a renewal repeats the approval rule.
3. Appeals under a declaration are broadcasts (14.3) and obey the contact budget; the only cap exemptions are donors who opted in for their own group (SHD-08, NTF-02) and the logged override of a mass-casualty emergency (CNT-05).
4. Overlapping declarations (a centre shortage and a national alert for the same group and area) stay separate objects; the contact budget keeps one donor from receiving both appeals.
5. Appeals reach only donors of the named groups or components in the area whose next eligible date (RUL-02) lets them come while the declaration lasts.
6. A mass-casualty emergency is declared only by the platform admin on the instruction of the responsible health authority (the RBTC or the regional health administration), with two-person approval (proposed), and it ends with a stand-down message and a report of donors mobilised against units needed (CNT-05).
7. Copy is non-emotive by default and says what to do: book, come in a given time window, or wait to be contacted (NTF-03, CNT-05).
8. A private plasma centre declares only when licensed for recruitment (CTR-05, OD-04).

#### 14.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Approval SLA (`shortage.approval_sla_hours`) | centre and regional scope 2 working hours; national scope and mass-casualty 2 hours at any time (proposed) | Unanswered → `cancelled` |
| Maximum duration (`shortage.max_duration_days`) | centre 7 days, regional 14 days, national 30 days, mass-casualty 3 days (proposed) | → `expired` unless renewed |
| Expiry reminder (`shortage.expiry_reminder_hours`) | 24 hours before the expiry | Notify the declarer [personal, T] |
| Escalation prompt (`shortage.escalation_prompt_hours`) | 48 hours at the highest level with responses below the target (proposed) | Task to the regional coordinator (V1) or the platform admin |
| Re-open window (`shortage.reopen_window_hours`) | 72 hours (proposed) | After it a new declaration is needed |
| Outcome tracking (`shortage.outcome_window_days`) | 14 days after the end (aligned with the attribution window, SHD-07) | Outcome report final |


### 14.3 Broadcast, including shortage appeals (`broadcast`, NTF-05 with OUT-01)

A broadcast is one send of one message to an audience built in the only audience builder (NTF-05): a saved or ad-hoc segment by blood group and Rh, phenotype, region or district, eligibility date, last donation, donation types, programme qualification, consent and availability. Purposes, each with its contact-budget class (SHD-08): `request_alert` (urgent request alerts; RSP-05), `shortage_appeal` (shortage appeals; OUT-03, CNT-03, CNT-05), `recall` (recall: lapsed donors, eligible again, plasma retest due, type-specific call-ups and rare-donor calls; OUT-04, DEF-08) and `campaign` (promotional: national campaigns and event invitations; CNT-03, GRW-05). Centres compose in OUT-01; regional coordinators and platform admins in NTF-05 and CNT-03. Each fan-out stage of an approved request is a system broadcast of purpose `request_alert` that starts in `sending` without composition or approval (section 3). Happy path: `draft → pending_approval → scheduled → sending → completed → archived`. MVP.

#### 14.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being composed: purpose, linked object (request, shortage, event, recall campaign, national campaign), audience, an approved template in four languages with its sensitivity class (NTF-03), channels and schedule. A test send to the seed list is allowed (NTF-05). | Centre (outreach staff and approvers of the author's centre); Region (regional broadcasts, V1); Platform (national broadcasts). Recipients never see the audience. | → `pending_approval`: submitted where an approval rule applies. → `scheduled`: no approval needed. → `cancelled`: discarded. | `centre_coordinator`, `centre_admin`, `regional_coordinator`, `platform_admin`, `system` (linked objects) | Audience size and budget forecast shown (reachable, capped, exempt) |
| Pending approval / `pending_approval` | Waiting for a second person: the per-centre approval rule (OUT-01), recipients above the two-person threshold or national scope (NTF-05), or an emergency override (SHD-08). The approver is never the author. | As `draft` | → `scheduled`: approved. → `draft`: returned with comments. → `rejected`. → `expired`: not decided by the approval deadline or the latest send time. → `cancelled`: withdrawn by the author, or the linked object ended. | `centre_admin`, `platform_admin`, `system` | Task for the approvers |
| Scheduled / `scheduled` | Approved and waiting for its send time, or for the end of quiet hours (SHD-08). The audience is evaluated again at send time. | As `draft` | → `sending`: the send time arrives. → `cancelled`: withdrawn, or the linked object ended. → `expired`: the latest send time passed (for example while a kill switch or a gateway outage held it). | `system`, author, approver | None |
| Sending / `sending` | Staged delivery: a first stage, a pause to check delivery, failure, complaint and response rates, then the next stages. For each recipient the contact budget applies (caps, quiet hours, digest, exemptions) and the NTF-01 cascade delivers. Request alerts add stages as the radius widens (RSP-05). | As `draft`, with live counts | → `completed`: all stages delivered or attempted. → `paused`: the author or approver pauses, or the system pauses at a failure threshold or on a gateway outage (OPS-02). → `cancelled`: aborted, or the linked object ended (a request leaving the live states, a shortage ending, an event cancelled). | `system`, author, approver, `platform_admin` | Messages [class, B] per purpose (transactional parts excepted); capped request-alert matches go to the centre's outreach list (OUT-02); SMS fallback stops when the centre's monthly SMS budget is spent (SHD-08, OPS-02); audit event with audience definition and counts (PRV-03) |
| Paused / `paused` | Delivery halted between stages. | As `draft` | → `sending`: resumed. → `cancelled`: aborted. → `expired`: not resumed before the latest send time. | author, approver, `system` | Notify author and approver [personal, T] |
| Completed / `completed` | All stages delivered or attempted. Responses (bookings, intents, pledges, answers to call-ups) are attributed during the response window and written to the donor contact log (OUT-01). | Centre; Region; Platform | → `archived`: after retention. | `system` | Report: delivered, failed, capped, responded; "answered call-up" behaviour input for badges (12.1); outcomes feed the linked shortage or request |
| Cancelled / `cancelled` | Stopped by a person, or by the system because the linked object ended, before or during delivery. Messages already delivered stay delivered and their counts are kept. | As `draft` | None (terminal). | author, approver, `system` | Audit entry with partial counts |
| Rejected / `rejected` | The approver refused, with a reason. | As `draft` | None (terminal). | approver | Notify author [personal, T] |
| Expired / `expired` | Not approved, started or resumed before its latest send time. | As `draft` | None (terminal). | `system` | Notify author [personal, T] |
| Archived / `archived` | Retention end state: recipient-level delivery records reduced to aggregates (PRV-04); the audit entry with audience definition and counts stays (PRV-03). | Platform | None (terminal). | `system` | Anonymisation |

#### 14.3.2 Invariants

1. NTF-05 is the only audience builder and SHD-08 the only cap rule; no feature sends to a segment outside a broadcast.
2. Two-person rule: above the recipient threshold, for national scope and for any emergency override, the approver is not the author (NTF-05). A `shortage_appeal` created by an approved declaration needs no further approval unless this rule applies.
3. Every recipient is checked at send time: consent and preferences (NTF-02); account and phone state (nothing to `deleted`, `deceased`, `merged`, `suspended` or `banned` accounts, only public-class content where the binding is `dormant`, nothing to numbers `marked_foreign`; sections 10.1 and 10.2); eligibility where the purpose needs it (RUL-02); and the budget.
4. Health-class content never appears in a message body and SMS never carries health terms (NTF-03); a message never reveals one donor's data to another.
5. Kill switches (CFG-06) block the transitions they cover without moving broadcasts between states: with request fan-out switched off, `request_alert` broadcasts neither start nor send further stages, and they continue where they were when it is switched back on (R-7).
6. When the linked object leaves its live state, the broadcast stops at once (section 3.4, invariant 8).
7. Templates are approved and versioned in four languages, with GSM-7-safe SMS variants (NTF-03, CFG-05).
8. A response is attributed once, to the latest broadcast whose link the donor used within the response window.

#### 14.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Approval deadline (`broadcast.approval_timeout_hours`) | 24 hours; 2 hours for shortage appeals and call-ups (proposed) | → `expired` |
| Stages (`broadcast.first_stage_percent`, `broadcast.stage_interval_minutes`) | first stage 10 % of the audience, then a stage every 30 minutes (proposed) | Next stage starts |
| Quiet hours and caps | SHD-08 values (CFG-05) | Delivery deferred or capped |
| Latest send time (`broadcast.latest_send_hours`) | 24 hours after the scheduled time unless the author sets an earlier one; a request alert ends with the request's live states (proposed) | `scheduled` or `paused` → `expired` |
| Response window (`broadcast.response_window_days`) | 14 days (aligned with the attribution window, SHD-07) | Attribution closes |
| Archive (`broadcast.archive_after_days`) | 180 days after `completed` (proposed; PRV-04) | → `archived` |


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


### 16.2 Pledge (`pledge`, section 4.3)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `pledge.confirm_request_hours_before` | 48 | One-tap Confirm or Reschedule | APT-04 |
| `pledge.second_nudge_hours_before` | 24 | Second nudge; waitlist offer when the request is `covered` | APT-04 |
| `pledge.final_reminder_hours_before` | 2 before a slot | Address, documents to bring, checklist | APT-04 |
| `pledge.walk_in_reminder_time` | 08:00 on the planned date | Final reminder for a walk-in visit | Product default |
| `pledge.arrival_grace_days` | 1 (the planned date plus one day) | After the next close-out `→ no_show` | Product default |
| `pledge.late_withdrawal_hours` | 24 | A withdrawal inside it is late | Product default |
| `pledge.retro_claim_window_days` | 14 after the donation | No-show, withdrawn or released visits may become `credited` | RSP-04, MOD-03, SHD-06 |
| `pledge.waitlist_offer_accept_hours` | 4 | Unanswered offer passes to the next place | Product default |
| `pledge.contact_relay_close_hours` | 48 after the visit ends | Bot relay stops | Product default |
| `pledge.max_open_per_donor` | 3 | Open pledges (`waitlisted`, `pledged`, `confirmed`) across all requests | Proposed (RSP-03) |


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
