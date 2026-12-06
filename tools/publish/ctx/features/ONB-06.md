# Foundation extract: ONB-06 — Staff Telegram bot (lite centre mode)

_For the PRD of feature ONB-06 (Staff Telegram bot (lite centre mode); area ONB — Centre Onboarding, Profile and Staff Channels; portal BCP; depends on ONB-04, BOT-01, MOD-01, DNR-04, STK-02, ACC-05). This file was generated from the five foundation documents in docs/foundations and contains only the sections that concern it. The full documents remain the source of truth: cite them by their own section numbers (for example [02 §7.1], [01 §3.2], [00 §4.6]) exactly as 00 §5.5 requires, and never cite this extract. For a term, state, parameter, role or rule that is not here, grep the full files and read only the matching section rather than reading them end to end (they are 20-50k words each): /Users/st/projects/bedonor/docs/foundations/00-glossary-and-roles.md, /Users/st/projects/bedonor/docs/foundations/01-domain-rules.md, /Users/st/projects/bedonor/docs/foundations/02-lifecycles.md, /Users/st/projects/bedonor/docs/foundations/03-uzbekistan-context.md, /Users/st/projects/bedonor/docs/foundations/04-open-decisions-register.md. Not included here: 00 §7 (index of shared names: every parameter, machine, state, timer, role, class and OD row with its section), 01 §18 (sources), glossary rows of other areas, machines owned by other features._

## Sections included

- 00-glossary-and-roles.md: How to use this document; 1.3 Markers used in this document; 1.4 Language and spelling rules for this document; 2.1 People and parties (matching rows only); 2.2 Blood requests, pledges and replacement donation (matching rows only); 2.3 Donations, donation types, products and documents (matching rows only); 2.4 Blood groups, phenotypes and compatibility (matching rows only); 2.7 Facilities and the blood service; 2.8 Stock, need and shortage (matching rows only); 2.11 Messages and channels (matching rows only); 2.13 Accounts, identity and access; 2.14 Trust, safety and moderation (matching rows only); 2.16 Portals, reporting and operations (matching rows only); 2.17 Words to avoid; 3.1 How to use the personas; 3.2 Persona index; 3.8 P6 — Desk registrar and centre moderator; 4.1 How roles work; 4.2 Identity levels; 4.3 Role catalogue; 4.4 Designations; 4.5 Names used in the inventory and retired actor codes; 4.6 Permission matrix (rows and notes that mention ONB-06, ONB-04, BOT-01, MOD-01, DNR-04, STK-02, ACC-05); 4.7 Segregation of duties and access safeguards; 5.1 Message sensitivity classes; 5.3 Degraded connection and paper fallback for BCP PRDs; 5.4 Citing legal sources; 5.5 Referencing open decisions, parameters and lifecycle states; 5.6 Wording rules; 6.2 Proposed items (matching rows only)
- 01-domain-rules.md: How to use this document; 1. Conventions and sources; 17 Confirmation register (matching rows only)
- 02-lifecycles.md: How to use this document; 1. Conventions shared by all lifecycles; 2. Lifecycle index and object links; 4. Pledge (`pledge`, sub-lifecycle of the request; RSP-03, RSP-04, MOD-03); 7.1 Attendance (`attendance`, DNR-04 with DNR-01..DNR-03); 9.1 Blood centre (`centre`, ONB-01 with CTR-02); 10.1 User account (`account`, ACC-01 with ACC-05, ACC-06, USR-04, USR-09); 10.2 Phone, Telegram and identity verification (`phone_verification`, `telegram_link`; sub-lifecycles of the account; ACC-02, ACC-05, reading ACC-03 and ACC-04); 10.3 Staff role assignment (`role_assignment`, ACC-08); 13.3 Appeal against a decision (`appeal`, SAF-04 with MOD-01 and TRS-02); 14.1 Need level (`need_level`, STK-02); 15.1 Rules for every cascade; 16.2 Pledge (`pledge`, section 4.3); 16.13 Rule-profile parameters that the machines read; 17 Open items (matching rows only)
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
| **Centre staff** (markaz xodimi / сотрудник центра) | A person holding at least one centre role (section 4) at a blood centre or one of its sites. Staff accounts are invited, accept a confidentiality undertaking and always use a second factor. | `ONB-04`, `ACC-08` |
| **Moderator** (moderator / модератор) | Ambiguous on its own; PRDs always qualify it. A centre moderator reviews blood requests addressed to the centre (role `centre_moderator`); a platform moderator works the operator's global moderation queue, oversees requests nationally and is the last after-hours escalation step (role `platform_moderator`). | `MOD-01`, `MOD-07`, `TRS-01`, `TRS-02` |
| **Treating physician** (davolovchi shifokor / лечащий врач) | The physician responsible for the patient's care. Moderators may call the treating physician's callback number from the hospital directory to verify a request; from V1 the treating physician can attest a department request. | `HOS-01`, `HOS-02`, `MOD-01` |

_(38 rows that do not concern this extract are omitted; see the full document)_


### 2.2 Blood requests, pledges and replacement donation

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Blood request** (qon so'rovi; colloquially "qon kerak" (research) / запрос на кровь (заявка на поиск доноров)) | A structured, moderated appeal for donors for a specific patient at a specific hospital: anonymised patient reference, hospital and department, component, accepted groups, units or donors needed, needed-by, search-until, replacement flag, instructions and contact person. Nothing reaches donors before a centre approves it. Its states are defined in `02-lifecycles` (request lifecycle, `SHD-04`). | `REQ-01`, `SHD-04`, `MOD-01` |
| **Replacement request** (o'rnini to'ldirish so'rovi / запрос на замещающую донацию) | A blood request with the replacement flag set and a linked replacement case. It accepts any blood group by default unless the centre sets a need profile, because the donated blood goes to general supply. | `REQ-05`, `SHD-06`, `MOD-01` |
| **Accepted groups and components** (qabul qilinadigan guruhlar va komponentlar / допустимые группы и компоненты) | The blood groups and components a centre moderator accepts for a request, set independently of the patient's own group. Matching uses these, never the patient's group directly. | `MOD-01`, `RSP-01` |
| **Request moderation** (so'rovni moderatsiya qilish / модерация запроса) | The centre's review of a request before publication: verification through the hospital directory callback and the requisition, a PII checklist, then approve, reject with a coded reason, transfer to another centre or ask for more information. Measured against a moderation SLA. | `MOD-01`, `CFG-07` |
| **Requisition** (talabnoma / требование на кровь) | A hospital document stating the patient's transfusion need, optionally uploaded by the requester and visible only to moderators; deleted after closure under the retention rules. | `REQ-01`, `MOD-01`, `PRV-04` |
| **Transfer** (boshqa markazga o'tkazish / передача в другой центр) | Moving a live request to another centre's moderation without closing it; the requester is notified. National routing is owned by `TRS-02`. | `MOD-01`, `TRS-02` |

_(34 rows that do not concern this extract are omitted; see the full document)_


### 2.3 Donations, donation types, products and documents

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Attendance** (tashrif / явка) | A donor's visit to a venue that reaches check-in, whatever its result. Every attendance ends with an attendance outcome; only some produce a donation. At close-out, booked appointments and pledge visits that never reached check-in become no-shows and walk-in intents lapse ([02 §6.2]). Its states are `attendance` in `02-lifecycles`. | `DNR-01`, `DNR-04`, `RPT-05`, `SCH-03` |
| **Attendance outcome** (tashrif natijasi / исход явки) | The coded result of an attendance: donated, low haemoglobin, samples only, and the no-donation variants (for example deferred at screening, aborted collection). Outcome codes make no-show, deferral and conversion rates computable. The code list lives in `DNR-04`; the outcomes are the states `attendance.completed`, `attendance.under_collected`, `attendance.aborted`, `attendance.samples_only`, `attendance.deferred_at_screening` and `attendance.left_without_donating`, onto which the NHSBT codes map ([02 §2.3], [02 §7.1]). | `DNR-04`, `center-operations` |
| **Donation** (donatsiya, qon topshirish / донация) | One collection of blood or a blood component from a donor, recorded by centre staff with type, date, site or session, Regulation 2556 category, free or paid basis, optional replacement case and event code. Recording a donation writes one record to the verified donation ledger. | `DNR-04`, `SHD-05` |
| **Attempted donation** (urinilgan donatsiya / попытка донации) | An attendance in which screening or collection took place but no full donation resulted: `attendance.deferred_at_screening`, `attendance.aborted` or `attendance.under_collected` ([02 §7.5] C-9; a person who left without donating does not qualify). It may earn behavioural recognition (the "attempted donation" badge) but never counts toward tiers, leaderboards, Faxriy or regular-donor counts. | `DNR-04`, `GAM-03` |
| **Under-collection** (to'liq olinmagan donatsiya / недобор) | A collection stopped below the minimum volume, or an apheresis procedure interrupted after venepuncture (`attendance.under_collected`). It starts intervals and counts toward caps (`interval.undercollected_counts_as_donation` [01 §3.3], CNF-12) but counts for no recognition except the attempted-donation badge. | `RUL-02`, `DNR-04` |
| **Reversal** (bekor qilish / сторнирование) | Withdrawal of a ledger record entered in error (`donation: verified → reversed`). It needs a reason, a second approval after the day's close-out, recalculates tiers and counters and revokes issued documents. | `SHD-05`, `DNR-04`, `PUB-10` |
| **Unit number and sample number** (doza raqami, namuna raqami / номер дозы, номер образца) | Identifiers optionally recorded with a donation to link lab results and stock; site-scoped and never shown on public or donor surfaces. | `DNR-04`, `DEF-02`, `STK-05` |

_(37 rows that do not concern this extract are omitted; see the full document)_


### 2.4 Blood groups, phenotypes and compatibility

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Compatible-group expansion** (mos guruhlarni qo'shish / подбор совместимых групп) | The request-form step that turns the patient's group into the list of donor groups that can help, or "any" for replacement requests. | `REQ-01`, `MOD-01` |

_(12 rows that do not concern this extract are omitted; see the full document)_


### 2.7 Facilities and the blood service

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Blood service** (qon xizmati / служба крови) | The state network that collects, tests, processes, stores and issues blood under the Ministry of Health. | `uzbekistan-context`, [03 §2]; Law 402-II Art. 12 (unverified) |
| **Blood centre** (qon quyish markazi yoki stansiyasi / центр (станция) переливания крови) | In Bedonor, any facility onboarded to the Blood Center Portal that recruits, screens or collects donors: the Republican Blood Transfusion Center, regional and republican stations, hospital blood departments, departmental stations and, with limited capabilities, private plasma centres. PRDs write "centre" and use the facility type when the kind matters. | `CTR-01`, `ONB-01` |
| **Republican Blood Transfusion Center (RBTC)** (Respublika qon quyish markazi (legal) / Республиканский центр переливания крови) | The national centre in Tashkent that runs the blood service's methodology and practice and collects for Tashkent city; owner of several open decisions. | `OD-*`; `uzbekistan-context`, [03 §2] |
| **Unified Donor Centre** (Yagona donorlik markazi (legal) / Единый донорский центр) | The national donor information base named in Regulation 2556 (Arts. 13, 41): staff check it before the questionnaire, and centres report exclusions to it. Until an integration exists, Bedonor records that the check was made and the centre, not the platform, sends exclusion reports. The inventory and the research call it the National Donor Centre; its placement in the blood service is (unverified). | `DNR-01`, `DEF-03`, `RPT-05`, `DEF-09`; [01 §1.6], [01 §4.4] R-SCR-01, [01 §8.3] N-07, [03 §2] |
| **Regional station** (viloyat qon quyish stansiyasi (research) / областная станция переливания крови) | The blood transfusion station of the Republic of Karakalpakstan or of a viloyat (13 in all), the main collection point for that region and the default serving centre for most hospitals there. Tashkent city has no regional station: the RBTC collects there. Station cities are listed in [03 §3]. | `CTR-01`, `HOS-01`, [03 §2] |
| **Hospital blood department** (shifoxonaning qon quyish bo'limi / отделение переливания крови больницы) | A blood unit inside a hospital or medical association that collects and holds blood for that hospital. On Bedonor it is a site of a centre linked to its hospital in the directory, and Bedonor is its donor system of record by default (`OD-13`). | `ONB-03`, `HOS-01`, `OD-13` |
| **Hospital blood bank** (shifoxona qon banki / банк крови больницы) | An informal term for the hospital unit that stores and issues blood. PRDs do not use it: write "hospital blood department" if the unit collects donors, otherwise "hospital". | `HOS-01` |
| **Hospital** (shifoxona / больница) | A hospital, specialised centre or clinic in the admin-maintained directory, with departments, contacts, callback numbers, verification status and a serving centre. A hospital is not a blood centre unless it has a hospital blood department. | `HOS-01` |
| **Hospital department** (shifoxona bo'limi / отделение больницы) | A clinical department (for example surgery, oncology, haematology) that treats the patient and states the need. A directory entry at MVP; a verified counterparty with accounts from V1. | `HOS-01`, `HOS-02` |
| **Departmental station** (idoraviy qon quyish stansiyasi / ведомственная станция переливания крови) | A blood station run by a ministry or agency (for example railway or military hospitals). | `CTR-01` |
| **Private plasma centre** (xususiy plazma markazi / частный плазмацентр) | A licensed private facility collecting plasma. By default it has a profile only, with no request moderation, public need indicator, appeals or donor recruitment unless licensed for them (`OD-04`). | `CTR-05`, `OD-04` |
| **Production enterprise** (Qon preparatlari ishlab chiqarish korxonasi / производственное предприятие «Qon preparatlari») | The scientific-production enterprise that fractionates plasma into medicinal products. A facility type in the registry; not a donor-facing venue. | `CTR-01` |
| **Facility type** (muassasa turi / тип учреждения) | The kind of facility in the registry: Republican centre, regional station, hospital blood department, departmental station, private plasma centre, mobile unit, production enterprise. | `CTR-01` |
| **Capability policy** (imkoniyatlar siyosati / политика возможностей) | The admin matrix of what each facility type may do on the platform (moderate requests, send appeals and broadcasts, publish stock and need levels, record donations that count toward recognition, host drives, recruit paid donors), with per-facility overrides and justification. It caps what a centre's roles may do. | `CTR-05` |
| **Site** (filial / площадка) | A physical location of a centre with its own hours, slots and stock: the main building, a collection point or a hospital blood department. Staff roles are scoped to sites. | `ONB-03`, `ONB-04` |
| **Mobile unit** (ko'chma qon yig'ish majmuasi / мобильный комплекс заготовки крови) | A vehicle with collection equipment, registered with its capacity and equipment and assigned to mobile sessions. | `ONB-03`, `SCH-05` |
| **Mobile team** (ko'chma brigada / выездная бригада) | The staff who run a mobile session; they act under their normal centre roles scoped to the session's site. | `SCH-05`, `SCH-07` |
| **Serving centre** (biriktirilgan markaz / обслуживающий центр) | The default blood centre for a hospital or district, with a fallback centre and overrides; it receives that hospital's requests and verifies its departments. | `HOS-01`, `REQ-01` |
| **Connected centre** (ulangan markaz / подключённый центр) | A centre live on Bedonor, that is in `centre.active`. Cross-centre crediting and quarantine retests work only between connected centres. | `RSP-04`, `DEF-04` |
| **Centre notice** (markaz e'loni / объявление центра) | A dated message on a centre's public page with an expiry date (closures, mobile-session announcements before V1). | `ONB-02` |
| **System of record** (asosiy hisob tizimi / учётная система-источник) | The system that holds a centre's authoritative donor record. Bedonor is the record system for stations without a BECS and for hospital blood departments, and an engagement layer elsewhere (`OD-13`). | `ONB-01`, `OD-13` |
| **BECS** (qon xizmatining axborot tizimi / автоматизированная система службы крови) | Blood Establishment Computer System: regulated software that owns donor medical records, collection, testing, labelling and inventory at a centre. Bedonor does not rebuild BECS functions such as manufacturing and labelling. | `center-operations`, `ONB-01` |
| **Engagement layer** (donorlar bilan ishlash qatlami / слой работы с донорами) | Bedonor's role at a centre that keeps its own BECS: recruitment, requests, intents, recognition and messaging around the centre's records. | `OD-13` |
| **Legacy import** (eski ma'lumotlarni import qilish / импорт исторических данных) | Loading a centre's existing registry in two passes: first permanent exclusions and active deferrals (required before public registration opens in the region), then donation history. | `DNR-07`, `OPS-04` |
| **Unclaimed record** (egasiz yozuv / невостребованная запись) | An imported person record with no account: centre-scoped, never messaged, never on leaderboards, claimable by the donor on a PINFL match with consent, and expired under a retention rule. | `DNR-07` |
| **On-call rota** (navbatchilik jadvali / график дежурств) | The centre's schedule of on-call moderators for urgent requests outside moderation hours. | `ONB-04`, `MOD-07` |
| **Moderation hours** (moderatsiya soatlari / часы модерации) | The hours in which a centre moderates requests; outside them urgent requests follow the escalation path (`OD-06`). | `ONB-05`, `MOD-07` |


### 2.8 Stock, need and shortage

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Stale stock data** (eskirgan zaxira ma'lumoti / устаревшие данные о запасе) | Stock not updated within the freshness window (`need_level.stale_after_hours` [02 §16]); staff get reminders and the published need level falls back to "unknown". | `STK-01`, `STK-02` |
| **Need level** (ehtiyoj darajasi / уровень потребности) | The published per-group signal: critical, needed, sufficient or unknown, derived from available-stock bands or set manually (also from the staff bot), shown with its freshness. Also called the traffic light (svetofor / донорский светофор). | `STK-02`, `PUB-03` |
| **Urgent need** (shoshilinch ehtiyoj / срочная потребность) | A general phrase, not a state. PRDs write "critical need level" for stock, "urgent request" for a request with the "urgent (hours)" level, or "shortage declaration" for a declared shortage. | `STK-02`, `REQ-01`, `OUT-03` |

_(12 rows that do not concern this extract are omitted; see the full document)_


### 2.11 Messages and channels

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Telegram bot** (Telegram bot / Telegram-бот) | The official donor bot: onboarding and linking with /start and contact sharing, notifications with inline buttons and, from V1, conversational flows. It writes only after the person presses Start and every message carries the official-handle footer; once linked it is the default notification channel. | `BOT-01`..`BOT-03`, `BOT-05`, [03 §6] |
| **Staff bot** (xodimlar boti / бот для сотрудников) | The Telegram bot for invited centre staff ("lite centre mode"): moderation buttons, donation confirmation by QR code or PINFL with an outcome code, the one-tap need level, SLA nudges and planned-arrival lists. Every action is the same audited operation as in the Blood Center Portal, scoped by role and site. | `ONB-06`, section 5.3 DP-4 |
| **Official handle** (rasmiy akkaunt nomi / официальный аккаунт) | The verified Telegram usernames and channel names of Bedonor, printed in the footer of every bot message and on public pages so that people can tell the service from look-alike bots (section 2.14 Impersonation). | `BOT-01`, `SAF-01`, `PUB-01` |
| **Deep link** (chuqur havola / глубокая ссылка) | A link or QR code that opens one screen of the web portal, mini app or bot, such as a request, a booking or a message behind sign-in. A health-class notice by bot or SMS consists of a neutral line and a deep link. | `BOT-01`, `NTF-03`, section 5.1 |

_(22 rows that do not concern this extract are omitted; see the full document)_


### 2.13 Accounts, identity and access

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Account** (hisob / учётная запись) | The sign-in identity of one person: one verified phone at a time, an optional linked Telegram chat, an identity level, consents and any roles. One verified person maps to one account, and donor profiles, requests, pledges, recognition and staff work hang off it; organisation and dependant profiles are not accounts. Its states are `account` in `02-lifecycles`. | `ACC-01`, [02 §10.1] |
| **Account holder** (hisob egasi / владелец учётной записи) | The person an account belongs to, whatever roles they hold; `02-lifecycles` writes "holder". | [02 §10] |
| **One-time code** (bir martalik kod / одноразовый код) | The code sent through Telegram Gateway, by SMS or as the last digits of a missed call to verify a phone number, sign in or confirm a step-up action. It is not the verification code printed on a document (section 2.3). | `ACC-01`, `ACC-05` |
| **PINFL** (JShShIR (research) / ПИНФЛ) | The 14-digit personal identification number of a natural person, assigned at birth and never changed; the person key of Bedonor. Sex and date of birth are read from it only at identity level 2, and foreigners without a PINFL are keyed on their document number. | `ACC-03`, [03 §4], [03 U1] |
| **Identity document** (shaxsni tasdiqlovchi hujjat / документ, удостоверяющий личность) | The document a person shows or declares: passport, ID card, new-format driving licence, military document, or a foreigner's passport, ID card or citizenship document. At the desk the document decides identity. | Regulation 2556 Art. 12; `ACC-03`, `DNR-01`, [03 §4] |
| **Identity level** (shaxsni tasdiqlash darajasi / уровень подтверждения личности) | How far the platform trusts that an account belongs to the person it names: phone only (level 0), self-declared (level 1) or state-verified (level 2), with a separate state while the identity is under review. Levels gate actions (section 4.2) and say nothing about medical eligibility. Its states are `identity_level` in `02-lifecycles`. | `ACC-03`, `ACC-04`, section 4.2, [02 §8.4] |
| **OneID** (OneID / OneID) | The state single sign-on (id.egov.uz), used once to raise an account to level 2 and, from V1, as the electronic-signature route for health-data consent. It returns PINFL, passport data, name, date of birth, phone and address. | `ACC-04` (V1), [03 §4] |
| **MyID** (MyID / MyID) | The remote face check against state records that can raise an account to level 2; Bedonor keeps only the result and never images or biometric templates. | `ACC-04` (V1), [03 §4] |
| **Phone binding** (telefon raqamini bog'lash / привязка номера телефона) | The link between one verified number and one account; a phone change ends the old binding and starts a new one. Its states (verified, dormant, marked foreign, detached) are `phone_verification` in `02-lifecycles`. | `ACC-01`, `ACC-05`, [02 §10.2] |
| **Dormant number** (faol bo'lmagan raqam / неактивный номер) | A bound number with no activity for the dormancy period, or with a suspected reissue. Only public-class content and the re-verification challenge reach it until the holder re-verifies, because Uzbek numbers are reissued after inactivity. | `ACC-05`, [03 §5], [03 U5] |
| **Number marked foreign** (begona deb belgilangan raqam / номер, отмеченный как чужой) | A number reported or shown to belong to someone else now, for example after a "wrong person" or STOP reply; delivery to it is suspended and it is detached after a grace period. | `ACC-05`, `OPS-02` |
| **Telegram link** (Telegram bog'lanishi / привязка Telegram) | The link between one Telegram chat and one account that makes the bot the default channel and allows sign-in from Telegram. Its states are `telegram_link` in `02-lifecycles`. | `ACC-02`, `BOT-01`, [02 §10.2] |
| **Second factor** (ikkinchi omil / второй фактор) | An additional proof at sign-in or for a sensitive screen, such as a code, a PIN or a device check; mandatory for every staff, hospital, regional and platform role. | `ACC-05`, `ACC-08`, section 4.7 SG-4 |
| **Step-up confirmation** (qo'shimcha tasdiqlash / дополнительное подтверждение) | A fresh one-time code or PIN asked before a sensitive action: opening health results, deletion, a phone change, pledging, a contact reveal. | `ACC-05`, section 4.7 SG-4 |
| **PIN lock** (PIN-kod bilan himoyalash / блокировка PIN-кодом) | An optional PIN or biometric lock on the app that protects its content on a shared phone. | `ACC-05`, section 5.2 OL-3 |
| **Sign-in session** (kirish seansi / сеанс входа) | A signed-in device or browser listed in the security settings, with remote sign-out. It is not a collection session (section 2.6). | `ACC-05` |
| **Lockout** (kirishni bloklash / блокировка входа) | A temporary block on signing in after too many failed codes or PINs, during which commitments and messages continue; the account state is `account.locked`. | `ACC-05`, [02 §10.1] |
| **Duplicate account** (takroriy hisob / дублирующая учётная запись) | A second account of the same person, detected by phone, PINFL, document or device. It is resolved only by a merge, never by silently deleting one of the accounts. | `SAF-03`, `USR-02` |
| **Merge** (hisoblarni birlashtirish / объединение учётных записей) | Moving the records of a duplicate account into the surviving account after identity review, notices to both accounts and a dispute window, with recognition recomputed and a reversal window. | `USR-02`, [02 §10.1], [02 §15] |
| **Record claim** (yozuvni o'ziga biriktirish / присвоение записи) | A person's claim, with consent and a PINFL or document match, of an unclaimed record or of a dependant profile, which then joins their account. It is neither the claim of a badge (section 2.9) nor a retroactive claim (section 2.2). | `DNR-07`, `DPR-09`, [02 §10.2] |
| **Role** (rol / роль) | A named set of permissions that a person holds through a role assignment and that PRDs write as its role key. The role catalogue, the permission matrix and the safeguards are in section 4; a status such as regular donor or deferred is never a role. | `ACC-07`, section 4 |
| **Role assignment** (rol tayinlash / назначение роли) | One role given to one account in one scope, optionally until an end date, and accepted with the role's undertaking. Its states are `role_assignment` in `02-lifecycles`. | `ACC-08`, section 4.1, [02 §10.3] |
| **Designation** (qo'shimcha vazifa belgisi / отметка о дополнительной обязанности) | A marker on an existing role assignment that adds one duty, such as physician in charge or on-call moderator (section 4.4). It grants nothing outside the role it sits on. | `ACC-08`, section 4.4 |
| **Break-glass access** (favqulodda kirish / экстренный доступ) | A time-boxed elevation of platform access, granted only by a super administrator with a written justification and reviewed in the next access review. | `USR-03`, section 4.7 SG-10, [02 §10.3] |
| **Access review** (kirish huquqlarini qayta tasdiqlash / пересмотр прав доступа) | The quarterly recertification in which each centre administrator and the platform administrator confirm their active staff list; dormant staff accounts expire. | `PRA-06` (V1), section 4.7 SG-6 |
| **Acting on behalf** (boshqa shaxs nomidan harakat / действие от имени пользователя) | An action that a support agent or staff member takes for another person, always recorded as such with a reason; it never records a consent, a medical decision or a new pledge on another person's account. | `USR-06`, `CTR-03`, `DRV-04`, section 4.7 SG-9 |
| **Deceased flag** (vafot etganlik belgisi / отметка о смерти) | The operational flag that centre staff set on the staff donor record when they learn of a death. It starts the verified deceased-user process (`USR-09`), after which the account becomes `account.deceased` and every message stops. | `DNR-09`, `USR-09` (V1), [02 §10.1] |


### 2.14 Trust, safety and moderation

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **PII checklist** (shaxsiy ma'lumotlar nazorat ro'yxati / чек-лист персональных данных) | The checklist a centre moderator completes before approving a request, so that no patient name, diagnosis, phone number or other personal data reaches a public surface. | `SAF-05`, `MOD-01` |
| **Appeal against a decision** (qarorga e'tiroz / обжалование решения) | A request by the person affected that someone who did not take a decision review it: a request rejection or removal, a content action, a sanction, or a recognition or leaderboard exclusion. Medical decisions are never appealed on the platform. Its states are `appeal` in `02-lifecycles`; it is never a shortage appeal (section 2.8). | `SAF-04`, `MOD-01`, `TRS-02`, [02 §13.3] |

_(19 rows that do not concern this extract are omitted; see the full document)_


### 2.16 Portals, reporting and operations

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Blood Center Portal** (Qon markazi portali / Портал центра крови) | The BCP portal and the staff bot that centre staff use at the desk, in the screening room, laboratory and store, and in the office. | Inventory (BCP), `ONB-06` |
| **Moderation SLA** (moderatsiya muddati / срок модерации) | The target time from submission to a centre decision on a request, by urgency, shown to the requester as the expected time to decision. | `MOD-01`, `MOD-07`, [02 §3.5] |

_(25 rows that do not concern this extract are omitted; see the full document)_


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
| M19 | Attendance outcome, donation recording and adverse reactions (`DNR-04`, `DNR-05` V1, `ONB-06`) | none | none | none | none | none | read | full | full | none | none | none | none | read | none | none | none | none | none | none | none |
| M20 | Correct or reverse a donation record (`DNR-04`, `SHD-05`) | none | none | none | none | none | own | own | full | none | none | none | none | full | none | none | none | none | none | none | none |
| M29 | Request moderation: verify, ask for information, edit, set accepted groups, approve, reject, transfer; after-hours escalation (`MOD-01`, `MOD-07`, `ONB-06`) | none | none | none | none | none | none | none | none | none | none | full | none | read | full | none | read | full | read | none | none |
| M34 | Stock, need level, expiry, unit traceability and issue events (`STK-01`, `STK-02`, `STK-04` V1, `STK-05` V1) | none | none | none | none | none | none | none | none | read | full | read | read | full | read | none | read | none | none | read | none |

_(21 rows that do not concern this extract are omitted; see the full document)_

**Admin Portal (ADM).** Capabilities of the platform operator, regional coordinators and centre administrators acting on national objects.

_(table omitted: no rows concern this extract; see the full document)_

**Notes to the matrix.**

- M19: `centre_registrar` may record the outcome `attendance.left_without_donating` and no-shows at the close-out (proposed).
- M20: "own" covers the person's own entries before the close-out; after it a reason and a second approver are required and issued documents are revoked (`SHD-05`, `PUB-10`, section 4.4).
- M29: `regional_coordinator` is the second after-hours step and hears appeals within the viloyat (V1); `platform_moderator` is the last step acting for the centre (`OD-06`) and owns transfers between centres (`TRS-02`); the on-call designation is in section 4.4.
- M34: Raw counts stay internal and only the derived need level is public (`STK-02`); `platform_analyst` sees aggregates only.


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
| PR-2 | 4.3, 4.5 | `centre_nurse` split from the inventory's "screener/physician" | `ACC-07`, `ONB-04` |
| PR-8 | 4.6 | Notes M16 (medical notes by physicians only), M19 (registrars record "left without donating" and no-shows at the close-out), M49 (who assigns which role) and M51 (kill switch out of hours) | `DNR-09`, `DNR-04`, `USR-03`, `CFG-06` |
| PR-9 | 4.7 | SG-2 (no self-dealing), SG-3 (maker and checker for rule changes, two super administrators), SG-12 (emergency override of the contact budget) | `ACC-07`, `DNR-04`, `CFG-01`, `SHD-08` |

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


## 17. Confirmation register

Every value marked "Confirm" above. Until the owner answers, PRDs assume the default and link the CNF row. Owners: MoH = Ministry of Health; RBTC = Republican Blood Transfusion Center; legal = Bedonor's legal counsel.

| ID | Item to confirm | Default assumed | Owner | Section | Related |
|---|---|---|---|---|---|
| CNF-01 | National standard whole-blood volume | 450 mL (legal maximum 500 mL plus 40 mL samples) | RBTC | §2.1, §2.2 | SHD-03, DNR-04 |
| CNF-03 | Apheresis volume and yield rules absent from Uzbek law | Plasma 10 mL/kg with 600 mL cap; red cells 200/400 mL; multicomponent 750 mL; granulocytes 10×10⁹; end-of-procedure platelets 100×10⁹/L | RBTC | §2.1, §2.2 | RUL-06, DNR-04 |
| CNF-12 | Under-collected donations count as full donations for intervals and caps | Yes | RBTC | R-INT-04 | RUL-02, DNR-04 |
| CNF-50 | ABO, RhD and K distribution of the Uzbek population and donor base | Unknown; no "rare" labels by frequency until supplied | RBTC | §10.5 | STK-02, DEF-08 |
| CNF-51 | Group-substitution policy for platelets, plasma, cryoprecipitate and granulocytes, and use of high-titre flags | As in §10.2, §10.3, §10.5, R-14 | RBTC | §10, R-14 | RSP-01, MOD-01 |

_(60 rows that do not concern this extract are omitted; see the full document)_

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


## 9. Blood centre, site and mobile unit

A **centre** is a facility onboarded to the Blood Center Portal (glossary §2.7); its **sites** are the physical places where donors come, and its **mobile units** are the vehicles used for mobile sessions. A mobile session is an event (section 11.2), not a site. Facility type, capability policy (CTR-05) and system-of-record stance (OD-13) are attributes of a centre, not states.


### 9.1 Blood centre (`centre`, ONB-01 with CTR-02)

Every facility in the registry (CTR-01) has a centre record: the RBTC, regional and republican stations, departmental stations, private plasma centres and the production enterprise. A registry entry alone is not connected to Bedonor; a centre becomes a connected centre when it reaches `active`. A facility that applies without a registry entry gets one, in `listed` with public visibility off, when it submits; an application still being prepared is the applicant's draft and does not change the centre's state. Hospital blood departments are onboarded as sites (section 9.2) and mobile units are registered under a centre, although the registry lists both as facility types. Happy path: `listed → pending_verification → onboarding → active`.

#### 9.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Listed / `listed` | A registry entry (CTR-01) with facility type, region, address, hours and contacts that is not connected to Bedonor: no staff, no requests, no donor actions. Includes facilities that never onboard (the production enterprise) and facilities whose application was rejected or lapsed. | Public when the entry's public visibility is on (address, hours and phone, marked "not yet connected"; PUB-03, APT-01); Region (V1); Platform | → `pending_verification`: an application for the facility is submitted with licence, identifiers (INN, SHIF), contacts, sites and the acceptance of the platform terms and data-processing agreement by an authorised person (ONB-01, PRA-03), or the platform admin starts onboarding on its behalf. → `archived`: the facility no longer exists. | Applicant (an authorised representative of the facility, who becomes its first `centre_admin`), `platform_admin` | Never a serving, crediting or retesting centre; requests from hospitals whose serving centre is only listed are routed by TRS-02 to the fallback centre (HOS-01) |
| Pending verification / `pending_verification` | A submitted application waits for the platform admin's review (CTR-02): licence and identifiers checked against the registry, facility type, region, the authorised person and the system-of-record stance (OD-13). | Applicant; Region (V1); Platform; Public sees the listing unchanged | → `onboarding`: approved; facility type and capability policy set (CTR-05) and the first centre admin invited (ACC-08). → `needs_changes`: information requested. → `listed`: rejected with a coded reason (unlicensed facility, duplicate of another registry entry, applicant not authorised, invalid documents, facility type outside the platform's scope). | `platform_admin` | Verification SLA starts (section 9.1.3); Task in the CTR-02 queue; Notify applicant of the decision and reason [personal, T] |
| Needs changes / `needs_changes` | The platform admin asked for corrections or documents; the response clock runs. | Applicant; Platform | → `pending_verification`: the applicant answers (the SLA restarts). → `listed`: no answer within `centre.needs_changes_timeout_days` (the application lapses), or the applicant withdraws it. | Applicant, `platform_admin`, `system` | Notify applicant with the request [personal, T]; one reminder at half the timeout [personal, T] |
| Onboarding / `onboarding` | Verified. The centre admin works through the ONB-01 checklist: public profile (ONB-02); sites and mobile units (ONB-03); staff invited with accepted undertakings (ONB-04, ACC-08, PRA-03); settings and walk-in policy (ONB-05); moderation hours and on-call rota when the centre will moderate requests (MOD-07); stock baseline when it will publish need levels (STK-01); exclusion import pass 1 when it holds a legacy registry (DNR-07). Staff can work in the portal, but nothing reaches donors or the public. | Centre (its staff); Region (V1); Platform; Public sees the listing unchanged | → `active`: go-live: the checklist is complete and the platform admin confirms (CTR-02). → `listed`: onboarding abandoned or withdrawn; staff roles end (section 10.3). | `centre_admin`, `platform_admin` | Onboarding progress tracked per region (CTR-02); stale onboarding raises a Task (section 9.1.3) |
| Active / `active` | A connected centre, live within its capability policy (CTR-05) and settings (ONB-05): it may receive and moderate requests, publish need levels, record and verify donations, send appeals and host drives as its policy allows. Private plasma centres by default have a profile only, without request moderation, need indicator, appeals or donor recruitment (OD-04). | Public (centre and site pages, and the need indicator where allowed, PUB-03); Centre; Region (V1); Platform | → `suspended`: the platform stops its platform operations for a coded reason (licence suspended, agreement not in force, security or data-protection incident, serious misuse). → `closed`: the facility closed, merged into another centre or left the platform. Changes of capability, facility type or stance are audited edits that keep the state (CTR-05). | `platform_admin` (incident suspensions also on the compliance officer's request) | On go-live: Feed: public pages published and listed in the venue finder and city pages (PUB-03, APT-01); the centre becomes a possible serving, crediting and retesting centre (HOS-01, RSP-04, DEF-04) and new requests from its hospitals route to it; staff bot active (ONB-06); Notify the centre admin [personal, T]; Region told (V1) |
| Suspended / `suspended` | Platform operations stopped for a coded reason while the facility itself may keep working. Staff keep read access and can finish the day: record outcomes for donors already checked in, close out and answer donors. | Public (pages show "not taking bookings through Bedonor at the moment", with the phone number); Centre (read and close-out access); Region (V1); Platform | → `active`: the reason is resolved and the platform admin reinstates the centre. → `closed`. | `platform_admin` | Live requests transferred by TRS-02, keeping their coverage state (section 3.4, invariant 2); no new requests, bookings, intents, pledges, appeals or broadcasts at its sites; future appointments and intents stay valid for `centre.suspension_grace_days` and are then cancelled with alternatives (SCH-04, reason `centre_unavailable`) unless the centre is reinstated; need levels shown as unknown (STK-02); Notify the centre admin with the reason [personal, T] |
| Closed / `closed` | The centre left the platform or stopped operating (facility closed, merged into another centre, licence revoked, agreement ended), with a coded reason. | Public (a final page: "closed", with the nearest connected centres); Region (V1); Platform; former staff lose access (section 10.3) | → `active`: re-opened by the platform admin within `centre.reopen_window_days` when closed in error. → `archived`: after `centre.archive_after_days`. | `platform_admin`, `system` | Live requests transferred (TRS-02) and open replacement cases moved to another centre with hospital consent, or closed (section 5); future appointments and intents cancelled with alternatives (SCH-04); staff roles ended (section 10.3); sites closed and mobile units decommissioned (section 9.2); pending self-reports naming it move to the platform queue (GMA-08); Feed: pages set to their final state |
| Archived / `archived` | Out of every working list; kept as the reference of the records and documents that name it. | Platform; the records and documents that name it | None (terminal). | `system` | Public pages replaced by a redirect to the region page |

#### 9.1.2 Invariants

1. Only `active` centres are connected centres: cross-centre crediting, quarantine retests, serving-centre routing, matching scopes and venue booking work only with them (RSP-04, DEF-04, HOS-01).
2. Go-live needs the ONB-01 checklist, including at least one site ready to open (section 9.2), one centre admin, moderation hours and an on-call path for a centre that moderates requests (MOD-07, OD-06), and exclusion import pass 1 for a centre that holds a legacy registry. Public donor registration opens in a region (CFG-06) only after every active centre there that holds a legacy registry has completed pass 1 (DNR-07).
3. The capability policy of the facility type caps what an active centre's roles may do (CTR-05); a per-facility override needs a justification and is audited; a private plasma centre follows OD-04 unless it is licensed for more.
4. The system-of-record stance (OD-13) is recorded at onboarding and changed only by the platform admin; it decides whether the centre uses the processing chain of section 7.3 and which statutory registers its close-out produces (RPT-05).
5. Suspension and closure never delete or move medical or ledger records: the centre remains the recording and issuing centre of everything it recorded, and its documents stay verifiable (PUB-10, rule R-2).
6. A centre is never left without an administrator: when the last centre-admin role ends, a Task goes to the platform admin (ACC-08).
7. Kill switches and regional enablement (CFG-06) block the features and transitions they cover but never change a centre's state (rule R-7).

#### 9.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Applicant's draft purge (`centre.draft_retention_days`) | 30 days after the last edit | The unsubmitted draft is deleted; the state does not change |
| Verification SLA (`centre.verification_sla_working_days`) | 10 working days in `pending_verification` | Task escalated in CTR-02 |
| Needs-changes timeout (`centre.needs_changes_timeout_days`) | 30 days | → `listed` (the application lapses) |
| Stale onboarding (`centre.onboarding_stale_days`) | 60 days without checklist progress | Task to the platform admin and the centre admin |
| Suspension grace (`centre.suspension_grace_days`) | 7 days | Future appointments and intents at its sites cancelled with alternatives |
| Re-open window (`centre.reopen_window_days`) | 30 days after `closed` | See state row |
| Archive (`centre.archive_after_days`) | 180 days after `closed` | → `archived` |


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


### 10.3 Staff role assignment (`role_assignment`, ACC-08)

A role assignment grants one role of the permission matrix (ACC-07) to one account within one scope: a centre (optionally some of its sites), a region, an organisation or the platform. It covers every role that another person grants: centre roles (ONB-04), the regional coordinator (CTR-04, V1), hospital department users (HOS-02, V1), organisation leads invited by an existing lead and event volunteers with roster access (ACC-09, DRV-08, V1) and platform roles (USR-03). Donor and requester capabilities come with the account and are not assignments; a team champion is whoever creates the team (GRW-02). Designations such as on-call moderator (MOD-07) and physician in charge (RPT-05) are attributes of an active assignment, not roles. Grants come from the roles that the role catalogue and the permission matrix name (00-glossary-and-roles.md §4.3; §4.6, M38 and M49): centre admins for roles in their own centre and for hospital department users of the departments their centre serves (HOS-02); platform admins for the regional coordinator, the first admin of each centre, hospital department users of hospitals without a serving centre (HOS-02) and the platform roles other than `platform_admin`, `compliance_officer` and `super_admin` (CTR-02, USR-03); super administrators for `platform_admin`, `compliance_officer` and further super administrators (two existing ones, proposed) and for break-glass access; and organisation leads or centre coordinators for event volunteers with roster access (DRV-08). Happy path: `invited → active → revoked` (or `expired`). MVP; quarterly recertification (PRA-06) V1.

#### 10.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Invited / `invited` | An admin invited a phone number to a role and scope (ACC-08). The invitee accepts by signing in or registering with that number, enrolling a second factor (always for staff, ACC-05) and accepting the role's current undertaking version (PRA-03). | Self (once the invitee opens the invitation); Centre (admins of the scope); Platform | → `active`: every acceptance step done. → `expired`: not accepted within the validity. → `cancelled`: the admin withdraws the invitation or the invitee declines. | `centre_admin`, `platform_admin`, `super_admin`, `org_lead` or `centre_coordinator` (event volunteers), invitee, `system` | Notify invitee with role, scope, inviter and link [personal, T]; the invitation works only for the invited number |
| Active / `active` | The role is in force within its scope, with an optional end date: the holder acts in the portal and the staff bot (ONB-06) as the permission matrix allows, capped by the facility-type capability policy (CTR-05). | Self; Centre (admins of the scope, staff lists); Platform (USR-03, PRA-06) | → `blocked`: a precondition lapses. → `suspended`: an admin suspends it. → `expired`: the end date is reached, or no sign-in for the dormancy period. → `revoked`: deactivated. | `system`, `centre_admin`, `platform_admin`, `super_admin` (on their own decision or at the request of `compliance_officer` after an access review, PRA-06) | Onboarding checklist Task for the role (ACC-08); designations (on-call rota, physician in charge) can be set; Notify holder [personal, T] |
| Blocked / `blocked` | Access through this assignment is blocked until a precondition is restored: a new undertaking version is in effect and not yet accepted (PRA-03), the second factor was reset or never enrolled, the quarterly recertification is overdue (PRA-06, V1), or the account is `suspended`, `banned` or `pending_deletion`. Also the start state of a direct grant to an existing account until its undertaking is accepted. | Self (what to do); Centre; Platform | → `active`: the precondition is restored. → `suspended`, `expired`, `revoked`: as for `active`. | `system`, holder, `centre_admin`, `platform_admin` | Notify holder with the action needed [personal, T]; open work items of the holder (moderation items, outreach approvals, on-call slots) return to their queues, with a Task to the centre admin when an on-call slot is left empty (MOD-07) |
| Suspended / `suspended` | An admin suspended the assignment for a time, with a reason: an access anomaly under investigation (PRA-06), a staff matter, or the centre left its working state (section 9.1). | Self (reason category); Centre; Platform | → `active` (or `blocked` if a precondition also lapsed): restored by the suspending authority. → `revoked`. | `centre_admin`, `platform_admin`, `super_admin` (also at the request of `compliance_officer`), `system` (centre state) | Sessions in the scope end; work items returned as for `blocked`; Notify holder [personal, T] |
| Expired / `expired` | Ended by time: the end date passed, or the holder did not sign in for the dormancy period (ACC-08, PRA-06). | Self; Centre; Platform | None (terminal); a new invitation or grant creates a new assignment. | `system` | As for `revoked`; Notify holder and the granting admin [personal, T] |
| Revoked / `revoked` | Taken back: the holder left, the role changed (the new role is a new assignment), the undertaking was breached, a segregation-of-duties conflict arose, the centre was offboarded, or the account ended (`deleted`, `merged`, `deceased`). | Self; Centre; Platform | None (terminal). | `centre_admin`, `platform_admin`, `super_admin` (also at the request of `compliance_officer`), `system` | Every session in the scope ends at once and the staff bot stops serving it (ONB-06); work items returned and on-call slots freed with a Task; Notify holder [personal, T] |
| Cancelled / `cancelled` | An invitation that never became active: withdrawn by the admin or declined by the invitee. | Self; Centre; Platform | None (terminal). | `centre_admin`, `platform_admin`, `super_admin`, `org_lead`, `centre_coordinator`, invitee | The invitation link stops working |

**Assignment types.** A direct grant to an existing staff account needs no invitation: it starts in `blocked` until the holder accepts that role's undertaking, or in `active` when the current version for the same role is already accepted. A break-glass assignment (USR-03) is a time-boxed platform elevation that only `super_admin` grants (00-glossary-and-roles.md §4.7, SG-10), created directly in `active` with a mandatory justification; it expires on its own and creates a review Task for the compliance officer.

#### 10.3.2 Invariants

1. No access without acceptance: a role works only in `active`; the accepted undertaking version is recorded in the acceptance register (PRA-03), and a new effective version blocks access until accepted.
2. Every staff account has a second factor (ACC-05); without one, every staff assignment of the account is `blocked`.
3. One assignment, one role, one scope; a person may hold several assignments (ACC-07). No assignment exceeds the capability policy of its centre's facility type (CTR-05).
4. Nobody grants a role to themselves. Centre admins grant roles, including further centre admins, only within their own centre (ONB-04); the regional coordinator, the first admin of a centre and the platform roles are granted as the introduction of this section says (CTR-02, USR-03; 00-glossary-and-roles.md §4.3).
5. Grants that break the segregation-of-duties rules (ONB-04) are refused, and the checks used in donation recording read active assignments at action time.
6. Revocation, suspension and blocking take effect at once; actions already committed stand (R-4).
7. A centre always keeps at least one active centre admin: revoking the last one needs a platform admin, and an on-call rota slot left empty creates a Task (MOD-07).
8. A physician's authority on the platform comes only from an active physician assignment at the site (R-11); assignments carry no other medical meaning.
9. Every grant, change, block, suspension and revocation is audited (PRV-03) and listed for the quarterly recertification (PRA-06, V1).

#### 10.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Invitation validity (`role_assignment.invitation_valid_days`) | 7 days (proposed) | `invited → expired` |
| End-date reminder (`role_assignment.end_reminder_days`) | 7 days before an optional end date | Notify holder and granting admin |
| Undertaking re-acceptance | from the effective date of a new version (PRA-01, PRA-03) | `active → blocked` until accepted |
| Staff dormancy (`role_assignment.dormant_days`) | 90 days without sign-in (proposed; ACC-08, PRA-06) | → `expired` |
| Recertification (`role_assignment.recertification_days`) | each quarter, with 14 days to confirm (proposed; PRA-06, V1) | Unconfirmed assignments → `blocked` |
| Break-glass (`role_assignment.break_glass_hours`, `role_assignment.break_glass_review_working_days`) | 4 hours (proposed; USR-03) | → `expired`; review Task due within 2 working days |


## 13. Trust and moderation

The trust chain runs from detection or a report (SAF-01, SAF-02, SAF-03, SAF-05) through triage in the global moderation queue (TRS-01) to action (edit, hide, remove, warn, or a sanction applied through USR-04) and, if contested, one appeal route (SAF-04). Section 13.1 is the queue item, 13.2 the sanction and 13.3 the appeal against a decision. Centre moderation of blood requests is section 3, not this section; personal block lists (SAF-02) take effect at once between two accounts and are not reports; medical decisions are never moderated or appealed here (R-11). MVP; the reliability ladder (SAF-04) and fraud investigation (TRS-03) are V1.


### 13.3 Appeal against a decision (`appeal`, SAF-04 with MOD-01 and TRS-02)

An appeal asks for one decision against the appellant to be reviewed by someone who did not take it. Appealable decisions: a request rejection (MOD-01) or the removal of a request as invalid; a content action taken on a report (13.1); a sanction (13.2); and a recognition exclusion after anti-gaming review, or a leaderboard exclusion (GMA-03, GMA-08). Not appealable here: medical decisions (deferrals, screening and laboratory outcomes), which stay with the issuing centre (R-11), and complaints about a service, which use the complaint route (USR-07, V1). An appeal is never a shortage appeal to donors (14.3; section 1.2). Reviewers: for request decisions, the regional coordinator for centres in their viloyat (V1, CTR-04), otherwise a platform moderator under TRS-02; for content actions and sanctions, a platform moderator other than the one who decided; for recognition exclusions, a platform moderator other than the reviewer who excluded (00-glossary-and-roles.md §4.6, M45 and M53). Happy path: `pending_review → in_review → upheld` or `dismissed`. MVP.

#### 13.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Pending review / `pending_review` | Lodged within the appeal window with the appellant's statement and any evidence; acknowledged at once; waiting for a reviewer. The original decision stays in force. | Self (appellant); Centre (the deciding centre, for request appeals); Region (V1, for appeals the regional coordinator decides); Platform | → `in_review`: a reviewer takes it. → `cancelled`: the appellant withdraws, or the subject ended through the appellant's own action (for example the requester closed or resubmitted the request). | appellant (`requester`, `donor` or another account holder), `system` | Notify appellant "received", with the expected decision time [personal, T] |
| In review / `in_review` | Assigned to an eligible reviewer. | As `pending_review` | → `upheld`. → `dismissed`. → `needs_info`: the reviewer asks the appellant or the deciding centre for information. | `regional_coordinator`, `platform_moderator` | The deciding centre sees the appeal and may add a note |
| Needs info / `needs_info` | The reviewer asked for information; the decision clock pauses. | As `pending_review` | → `in_review`: answered. → `expired`: not answered within the timeout. | appellant, deciding centre, `system` | Notify the person asked [personal, T]; one reminder at half the timeout [personal, T] |
| Upheld / `upheld` | The decision is overturned or changed: a rejected request becomes `request.active` (approval on the centre's behalf, TRS-02; section 3), a request removed as invalid is restored within its re-open window (section 3) or, after it, the requester is helped to post it again, removed content is restored and its report becomes `dismissed`, a sanction becomes `overturned` or is replaced by a lighter one, a recognition exclusion is reversed. | Self; Centre; Region; Platform | None (terminal). | the reviewer | Notify appellant [personal, T] and the deciding centre or moderator [personal, T]; counted in the appeal reversal rate (TRS-01) |
| Dismissed / `dismissed` | The decision stands; the reasoned answer is final on the platform. | Self; Centre; Region; Platform | None (terminal). | the reviewer | Notify appellant with the reasons and the complaint route (USR-07) [personal, T] |
| Cancelled / `cancelled` | Stopped before a decision: withdrawn by the appellant, or moot because the appellant ended the subject. | Self; Centre; Platform | None (terminal). | appellant, `system` | None |
| Expired / `expired` | The information asked for did not arrive in time; the decision stands. | Self; Centre; Platform | None (terminal). | `system` | Notify appellant [personal, T] |
| Archived / `archived` | Retention end state: statement and evidence removed or anonymised; outcome codes kept (PRV-04). | Platform | None (terminal). | `system` | Anonymisation |

#### 13.3.2 Invariants

1. One appeal per decision; the reviewer never took the decision (four-eyes) and, for request decisions, never works for the deciding centre.
2. The decision stays in force during the appeal; an upheld appeal reverses it with a new audited transition (R-2), never by deleting history.
3. For a rejected request, resubmission (section 3) and appeal are alternatives: resubmitting while an appeal is open cancels the appeal.
4. Statements and evidence are seen only by the reviewer, the deciding centre (for request appeals) and the platform; R-12 applies to anything medical in them.
5. An upheld appeal against a sanction removes it from the ladder (13.2); against a content action, it turns the report to `dismissed` (13.1).
6. The statutory terms for complaints and appeals that apply to the operator are open decision OD-12; the defaults below are its seed of NHSBT-style values.

#### 13.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Lodging window, request decisions (`appeal.request_window_days`) | 7 days after the rejection or removal (aligned with the resubmission window, section 3.5) | Later appeals refused |
| Lodging window, other decisions (`appeal.window_days`) | 30 days after the decision notice (proposed) | Later appeals refused |
| Decision, request decisions (`appeal.request_decision_hours`) | urgent requests 2 hours at any time; standard requests 2 working days (proposed) | Breach escalates to the platform admin (TRS-02) |
| Acknowledgement and decision, other decisions (`appeal.decision_working_days`) | acknowledgement at once (within 3 working days at the latest); decision within 18 working days (OD-12 default, NHSBT values) | Breach escalates to the platform admin |
| Needs-info timeout (`appeal.needs_info_timeout_hours`) | 168 hours (7 days); 6 hours for urgent requests (proposed) | → `expired` |
| Archive (`appeal.archive_after_days`) | 1 year after the end state (proposed; PRV-04) | → `archived` |


## 14. Stock, shortage and broadcast

Supply signals move from a passive indicator to an active ask. The need level (14.1) is the per-group traffic light every visitor sees; a shortage declaration (14.2) is a decision by a centre, a region or the platform that the need is acute; a broadcast (14.3) is any message sent to a segment of donors, including shortage appeals and request alerts. A need level never messages donors by itself: only broadcasts do, under the contact budget (SHD-08).


### 14.1 Need level (`need_level`, STK-02)

One need level per site and blood group (ABO and RhD), derived from the available-stock bucket of STK-01 by bands in days of supply that the centre configures, or set by staff in the portal or with one tap in the staff bot (ONB-06), and always shown with its last-updated time. Raw counts never leave the centre. A level is published only for facilities whose capability policy allows a public need indicator (CTR-05); private plasma centres have none unless licensed for recruitment (OD-04). The traffic-light words of the inventory and DonorSearch map to `critical`, `needed`, `sufficient` and `unknown` (section 2.3). MVP.

#### 14.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Unknown / `unknown` | No usable data: stock not set up, the last update older than the freshness window, or a manual level expired without fresh stock data. Never shown in a colour that suggests sufficiency. | Public, Centre, Region and Platform, on the same surfaces as the other levels, shown as "no current information" | → `sufficient`, `needed` or `critical`: a fresh stock update (automatic mode) or a manual setting. | `system`, `centre_inventory`, `centre_admin` | Reminder to inventory staff (STK-01); stale stock listed in CTR-03 oversight (V1) |
| Sufficient / `sufficient` | Available stock for the group is above the upper band, or staff set this level. | Public (centre and venue pages, PUB-03, APT-01, and every donor's dashboard, DPR-02); Centre (stock context in the moderation inbox, MOD-01); Region (V1); Platform (ANA-01, V1) | → `needed` or `critical`: a band crossed or a manual setting. → `unknown`: the freshness window passed. | `system`, `centre_inventory`, `centre_admin` | Feed: indicator and its time updated |
| Needed / `needed` | Between the bands: donors of the group are welcome. | As `sufficient`, plus the needs feed (RSP-02) | → `sufficient` or `critical`: a band crossed or a manual setting. → `unknown`: the freshness window passed. | `system`, `centre_inventory`, `centre_admin` | Feed; listed in the weekly needs digest of the regional channels (NTF-06, V1) |
| Critical / `critical` | Below the lower band, or set by staff: the group is especially needed. | As `needed`, plus the "especially needed" list (STK-02) | → `needed` or `sufficient`: a band crossed or a manual setting. → `unknown`: the freshness window passed. | `system`, `centre_inventory`, `centre_admin` | Feed: "especially needed" list; Task to the centre coordinator to consider a shortage declaration (14.2, V1); the moderation inbox shows the level beside requests for the group, with a "convert to appeal" link (MOD-01) |

#### 14.1.2 Invariants

1. Derived only from the available-stock bucket (never untested, quarantined, reserved or issued units; STK-01), by the bands the centre configures per site and group (STK-02).
2. Manual levels are allowed (STK-02), each with a reason, an author and an expiry; while one is in force, stock updates refresh the freshness clock but do not override it. This is the only exception to R-10 in this machine.
3. Every display shows the last-updated time; stale data shows `unknown`, never the last colour.
4. A need level never sends a message; donor messages come only from shortage declarations (14.2) and broadcasts (14.3).
5. While a shortage declaration is active for a group at a site (14.2), the level for that group is never shown as `sufficient`: the declaration sets a manual floor of `needed` (proposed).
6. Published only where the capability policy allows (CTR-05, OD-04); regional and national views show the per-site levels and never a merged colour of their own, except for a declared national alert (CNT-03).
7. Every change is audited with its source: automatic, portal or staff bot (R-2).

#### 14.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Freshness window (`need_level.stale_after_hours`) | 72 hours without a stock update (proposed; covers a Friday-to-Monday gap) | → `unknown` |
| Stale reminder (`need_level.stale_reminder_hours`) | 48 hours after the last update (proposed) | Reminder to inventory staff (STK-01) |
| Manual level validity (`need_level.manual_valid_hours`) | 72 hours, renewable (proposed) | Back to the derived level, or `unknown` without fresh data |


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
| OI-01 | Request timers and limits, including the seeded `request.max_live_per_account` and `request.pledge_notice_daily_cap` | Section 16.1 | REQ-03 (limits), MOD-01 and MOD-07 (moderation and escalation), RSP-05 (alert widening), SHD-04 (the rest) | 3.5, 16.1 |
| OI-05 | Attendance cut-off and close-out reminders | Section 16.5 | DNR-04 with RPT-05 | 7.1.3, 16.5 |
| OI-11 | Account security, deletion, pre-member, phone and Telegram timers | Section 16.8; the deletion cooling-off checked by legal against the statutory term | ACC-02, ACC-05, ACC-06 with PRA-02, LCY-05 | 10.1.3, 10.2.5, 16.8 |
| OI-17 | Need-level, shortage and broadcast timers and the shortage level scale (three levels modelled on NHSBT) | Section 16.12; section 14.2 | STK-02, OUT-03, CNT-03, CNT-05, NTF-05 | 14, 16.12 |
| OI-23 | Need-level floor of `needed` while a shortage declaration is active | Floor applies | STK-02 with OUT-03 | 14.1.2 |

_(20 rows that do not concern this extract are omitted; see the full document)_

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
