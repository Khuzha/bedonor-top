# Foundation extract: PUB — Public Pages and Search (area)

_For the consistency pass and overview of area PUB — Public Pages and Search (Platform (cross-cutting); features PUB-01, PUB-02, PUB-03, PUB-04, PUB-05, PUB-06, PUB-09, PUB-10). This file was generated from the five foundation documents in docs/foundations and contains only the sections that concern it. The full documents remain the source of truth: cite them by their own section numbers (for example [02 §7.1], [01 §3.2], [00 §4.6]) exactly as 00 §5.5 requires, and never cite this extract. For a term, state, parameter, role or rule that is not here, grep the full files and read only the matching section rather than reading them end to end (they are 20-50k words each): /Users/st/projects/bedonor/docs/foundations/00-glossary-and-roles.md, /Users/st/projects/bedonor/docs/foundations/01-domain-rules.md, /Users/st/projects/bedonor/docs/foundations/02-lifecycles.md, /Users/st/projects/bedonor/docs/foundations/03-uzbekistan-context.md, /Users/st/projects/bedonor/docs/foundations/04-open-decisions-register.md. Not included here: 00 §7 (index of shared names: every parameter, machine, state, timer, role, class and OD row with its section), 01 §18 (sources), glossary rows of other areas, machines owned by other features, 03-uzbekistan-context.md (read it directly when legal, regional, identity or phone-format facts are needed)._

## Sections included

- 00-glossary-and-roles.md: How to use this document; 1.3 Markers used in this document; 1.4 Language and spelling rules for this document; 2.2 Blood requests, pledges and replacement donation; 2.3 Donations, donation types, products and documents (matching rows only); 2.5 Eligibility, screening, deferral and laboratory (matching rows only); 2.6 Visits: venues, appointments, walk-in intents and queues (matching rows only); 2.8 Stock, need and shortage (matching rows only); 2.9 Recognition and gamification (matching rows only); 2.11 Messages and channels (matching rows only); 2.16 Portals, reporting and operations; 2.17 Words to avoid; 3.1 How to use the personas; 3.2 Persona index; 3.3 P1 — Student first-time donor from a region; 3.4 P2 — Regular donor on the way to the Faxriy title; 3.5 P3 — Relative of a patient who needs blood tonight; 3.7 P5 — Hospital transfusiologist; 3.8 P6 — Desk registrar and centre moderator; 4.1 How roles work; 4.2 Identity levels; 4.3 Role catalogue; 4.4 Designations; 4.5 Names used in the inventory and retired actor codes; 4.6 Permission matrix (rows and notes that mention PUB-01, PUB-02, PUB-03, PUB-04, PUB-05, PUB-06, PUB-09, PUB-10); 4.7 Segregation of duties and access safeguards; 5.1 Message sensitivity classes; 5.2 Channel matrix for DON PRDs; 5.3 Degraded connection and paper fallback for BCP PRDs; 5.4 Citing legal sources; 5.5 Referencing open decisions, parameters and lifecycle states; 5.6 Wording rules
- 01-domain-rules.md: How to use this document; 1. Conventions and sources; 5. Temporary deferrals; 6. Permanent deferrals; 12.1 Regular donor and the family entitlement; 15. Preparation and post-donation advice; 16 (rows for PUB-01, PUB-02, PUB-03, PUB-04, PUB-05, PUB-06, PUB-09, PUB-10); 17 Confirmation register (matching rows only)
- 02-lifecycles.md: How to use this document; 1. Conventions shared by all lifecycles; 2. Lifecycle index and object links; 3. Blood request (`request`, SHD-04); 5. Replacement case (`replacement_case`, SHD-06); 7.2 Donation record verification (`donation`, SHD-05); 8.4 Identity level (`identity_level`, ACC-03 with ACC-04); 9.1 Blood centre (`centre`, ONB-01 with CTR-02); 9.2 Site and mobile unit (`site`, `mobile_unit`; ONB-03); 11.2 Event, drive and campaign (`event`, SHD-07); 12.3 Regular donor status (`regular_donor_status`, GAM-07); 12.4 Faxriy donor progress (`faxriy_progress`, GAM-06 with RPT-03, GMA-04); 12.5 Milestone award delivery (`milestone_award`, GAM-04); 12.6 Leaderboard period (`leaderboard_period`, GAM-05 with GMA-03, GMA-07); 14.1 Need level (`need_level`, STK-02); 15.1 Rules for every cascade; 15.4 Centre and site cascades; 16.1 Request (`request`, section 3.5); 16.3 Replacement case (`replacement_case`, section 5.3); 16.13 Rule-profile parameters that the machines read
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


### 2.2 Blood requests, pledges and replacement donation

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Blood request** (qon so'rovi; colloquially "qon kerak" (research) / запрос на кровь (заявка на поиск доноров)) | A structured, moderated appeal for donors for a specific patient at a specific hospital: anonymised patient reference, hospital and department, component, accepted groups, units or donors needed, needed-by, search-until, replacement flag, instructions and contact person. Nothing reaches donors before a centre approves it. Its states are defined in `02-lifecycles` (request lifecycle, `SHD-04`). | `REQ-01`, `SHD-04`, `MOD-01` |
| **Replacement request** (o'rnini to'ldirish so'rovi / запрос на замещающую донацию) | A blood request with the replacement flag set and a linked replacement case. It accepts any blood group by default unless the centre sets a need profile, because the donated blood goes to general supply. | `REQ-05`, `SHD-06`, `MOD-01` |
| **Group-specific request** (guruhga xos so'rov / запрос под конкретную группу) | A blood request whose donors must be compatible with the patient (for example platelets or granulocytes for a named patient, or phenotype-matched red cells). Matching prefers centre-confirmed blood groups and warns donors whose group is self-declared. | `RSP-01`, `REQ-01` |
| **Guest request** (mehmon so'rovi / гостевой запрос) | A request submitted without an account, using a verified phone; the submitter receives a one-time claim link by Telegram or SMS. | `REQ-01` |
| **Desk-originated request** (qabulxonada yaratilgan so'rov / запрос, созданный в регистратуре) | A request plus replacement case created by a registrar or centre moderator for a family at the desk or on the phone. It is approved on creation (`OD-07` default); the family receives a printed short code, QR code and Telegram deep link to claim it. | `MOD-06`, `OD-07` |
| **Department-authored request** (bo'lim tomonidan yaratilgan so'rov / запрос от отделения) | A request posted directly by a verified hospital department, with lighter moderation or per-centre auto-approval (`OD-07`); includes weekly batch posting with one card per blood group. | `HOS-03` (V1) |
| **Standing request** (doimiy so'rov / постоянный запрос) | A recurring need of a chronic patient (for example thalassemia) with a schedule and subscribed donors, so the same donors return on cadence without re-posting. | `REQ-07` (V2), persona P4 |
| **Public request card** (ommaviy so'rov kartasi / публичная карточка запроса) | The anonymised public view of an approved request: progress, centre details and hours, replacement explainer, scam warning, share link and QR. Closed or expired cards render their final state. | `REQ-04`, `PUB-04`, `PRV-05` |
| **Accepted groups and components** (qabul qilinadigan guruhlar va komponentlar / допустимые группы и компоненты) | The blood groups and components a centre moderator accepts for a request, set independently of the patient's own group. Matching uses these, never the patient's group directly. | `MOD-01`, `RSP-01` |
| **Units needed** (kerakli dozalar / требуемые дозы) | The hospital-stated need in units of a component. The family sees donors needed, derived by the per-component unit-to-donor conversion in the catalogue (`OD-08` default: quota stored in units). | `SHD-03`, `SHD-06`, `OD-08` |
| **Donors needed** (kerakli donorlar soni / требуемое число доноров) | The number of donors the request asks for, shown to donors and the family; derived from units needed or set directly when a centre prefers. | `REQ-01`, `OD-08` |
| **Needed-by** (kerak bo'lgan muddat / нужно к) | The date and time of day by which the blood is needed, with an urgency level; "urgent (hours)" is the highest level and drives after-hours escalation. | `REQ-01`, `MOD-07` |
| **Search-until** (qidiruv muddati / поиск до) | The date until which the request recruits donors; the request expires after it unless extended. "Still needed?" nudges go to the requester before expiry. | `SHD-04`, `REQ-03` |
| **Request moderation** (so'rovni moderatsiya qilish / модерация запроса) | The centre's review of a request before publication: verification through the hospital directory callback and the requisition, a PII checklist, then approve, reject with a coded reason, transfer to another centre or ask for more information. Measured against a moderation SLA. | `MOD-01`, `CFG-07` |
| **Requisition** (talabnoma / требование на кровь) | A hospital document stating the patient's transfusion need, optionally uploaded by the requester and visible only to moderators; deleted after closure under the retention rules. | `REQ-01`, `MOD-01`, `PRV-04` |
| **Transfer** (boshqa markazga o'tkazish / передача в другой центр) | Moving a live request to another centre's moderation without closing it; the requester is notified. National routing is owned by `TRS-02`. | `MOD-01`, `TRS-02` |
| **Material change** (muhim o'zgarish / существенное изменение) | An edit after approval to the contact person, phone, hospital, component, accepted groups or a lower target that sends the request back to moderation (`request: active → pending_moderation` and the same from the other live states), hides the card, pauses fan-out and notifies pledged donors ([02 §3.4]); `REQ-03` names the first three. | `REQ-03` |
| **Closing reason** (yopish sababi / причина закрытия) | A coded reason from the reason-code catalogue recorded whenever a request closes, including "covered from stock" and the compassionate closure. | `SHD-04`, `CFG-07` |
| **Compassionate closure** (hamdardlik bilan yopish / деликатное закрытие) | Closure because the patient died: special wording, immediate stop of all nudges and alerts, no celebration, thanks to pledged donors without stating a reason, and an option to hide the card. | `SHD-04`, `PRV-05` |
| **Covered from stock** (zaxiradan ta'minlandi / покрыто из запаса) | Closure because the centre or hospital covered the need from stock; the family is told no further donors are needed. | `SHD-04` |
| **Request alert** (so'rov bildirishnomasi / оповещение о запросе) | The message that tells a matched donor about an approved request (fan-out). Subject to the contact budget, quiet hours and staged widening of the radius. | `RSP-05`, `SHD-08` |
| **Matching** (moslashtirish / подбор доноров) | The filter chain that selects donors for an approved request: accepted groups and components, compatibility, location or adaptive radius, next-eligible date before needed-by, availability, identity level, programme qualification, remaining contact budget; ranked by affinity, distance and reliability with an explanation per match. | `RSP-01` |
| **Affinity** (yaqinlik / связь с запросом) | A ranking signal that prefers donors connected to the request: same organisation, team or mahalla, prior donation for the same case or requester. | `RSP-01` |
| **Needs feed** (ehtiyojlar lentasi / лента потребностей) | The donor's list of approved requests and centre shortages for their group near them, with save and subscribe; saved and subscribed requests are exempt from alert caps. | `RSP-02` |
| **Pledge** (va'da / отклик (обязательство прийти)) | A donor's commitment to donate for a specific request on a chosen date or slot, or over N planned visits for platelet and plasma needs. A pledge becomes an appointment, a walk-in intent or an expected arrival; its states are in `02-lifecycles`. | `RSP-03`, `RSP-04` |
| **Multi-visit pledge** (ko'p tashrifli va'da / многократный отклик) | A pledge with several planned visits, each credited separately (platelets, plasma, granulocytes). | `RSP-03`, `RSP-04` |
| **Pledge withdrawal** (va'dadan voz kechish / отказ от отклика) | The donor cancels a pledge; the requester only ever sees a generic "cannot come". | `RSP-03` |
| **Crediting** (hisobga olish / зачёт донации) | Linking a recorded donation to a request and, for replacement, to a replacement case so it counts toward the target. Done by centre staff at check-in or afterwards; one case per donation. | `RSP-04`, `MOD-03`, `SHD-06` |
| **Retroactive claim** (keyinroq bog'lash / последующая привязка) | A donor's or requester's claim that an already recorded donation was for a case, made within the claim window (`pledge.retro_claim_window_days` and `replacement_case.claim_window_days` [02 §16]) and confirmed by staff with one tap. | `SHD-06`, `MOD-03` |
| **Replacement donation** (qarindosh donorligi (research), o'rnini to'ldiruvchi donorlik / замещающее (родственное) донорство) | A donation made because a hospital asked a patient's family to replace the blood the patient uses. The blood goes to general supply; the patient is transfused according to clinical need regardless of whether donors are found. Bedonor records the donation as credited to the patient's replacement case. Relatives give half or more of the donations in Uzbekistan today, 50 to 70 % depending on the source ([03 §11], [03 U13]). | `SHD-06`, `REQ-05`, `MOD-02`; `uzbekistan-context` |
| **Directed donation** (yo'naltirilgan donatsiya / направленная донация) | A donation whose unit is reserved for a named patient. Bedonor does not offer directed donation and its copy must never promise that a donor's blood goes to the patient; allocation of units is the centre's clinical decision outside Bedonor. A patient-specific apheresis need (for example granulocytes) is still modelled as a group-specific request. | `REQ-05`, `donorsearch` |
| **Replacement case** (o'rnini to'ldirish ishi / случай замещения) | The patient-case object that links hospital, family, centre and donors: anonymised patient ID, hospital and department, component, hospital-stated quota, needed-by, linked requests, each donor's relation and the credited units. Its states are in `02-lifecycles` (`SHD-06`). | `SHD-06`, `MOD-02`, `HOS-04` |
| **Anonymised patient ID** (bemorning anonim identifikatori / обезличенный идентификатор пациента) | The case reference used instead of the patient's name everywhere outside the moderator's view. | `SHD-06`, `PRV-05` |
| **Hospital-stated quota** (shifoxona belgilagan kvota / квота замещения) | The number of units the hospital asks the family to replace for a case; stored in units (`OD-08`). | `SHD-06`, `MOD-02`, `OD-08` |
| **Credited counter** (hisobga olinganlar hisoblagichi / счётчик зачтённых донаций) | The family-facing count of donations credited to the case against the quota. | `SHD-06`, `REQ-05` |
| **Case centre and crediting centre** (ish markazi va hisobga olgan markaz / центр случая и зачитывающий центр) | The case centre holds the replacement case; the crediting centre recorded the donation. They differ when a relative donates elsewhere: cross-centre crediting is allowed with hospital consent, the crediting centre is recorded on the ledger and the case centre is notified (`OD-01` default). | `SHD-06`, `RSP-04`, `OD-01` |
| **Relation to patient** (bemorga aloqadorligi / отношение к пациенту) | The replacement donor's declared relation recorded at check-in: relative, acquaintance or unknown. Repeated "unknown" donors feed scam-pattern detection. | `SHD-06`, `MOD-02`, `SAF-01` |
| **Family invitation link** (oila taklif havolasi / семейная ссылка-приглашение) | A link and short code issued at request submission so the family's own donors can plan or pledge immediately while public fan-out waits for approval; invitees are told if the request is rejected. | `REQ-05`, `MOD-06` |
| **Need profile** (ehtiyoj profili / профиль потребности) | Groups or components a centre wants from replacement donors when it does not accept any group; set per centre or per case. | `SHD-06`, `ONB-05` |
| **"Could not donate today" notice** ("bugun topshira olmadi" xabari / уведомление «сегодня не смог сдать») | The neutral message a requester or family receives when a pledged or invited donor was deferred at the desk; it never carries a medical reason. | `REQ-03`, `REQ-05`, section 5.1 |


### 2.3 Donations, donation types, products and documents

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Reversal** (bekor qilish / сторнирование) | Withdrawal of a ledger record entered in error (`donation: verified → reversed`). It needs a reason, a second approval after the day's close-out, recalculates tiers and counters and revokes issued documents. | `SHD-05`, `DNR-04`, `PUB-10` |
| **Verification code** (tekshirish kodi / код проверки подлинности) | The code and QR printed on every platform-issued document; a public page confirms the document type, issuing centre, issue date and status without revealing other personal data. Documents are revoked when the underlying record is reversed. | `PUB-10` |

_(42 rows that do not concern this extract are omitted; see the full document)_


### 2.5 Eligibility, screening, deferral and laboratory

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Fasting and Ramadan guidance** (ro'za davrida tavsiyalar / рекомендации в период поста) | Questionnaire, content and scheduling support for donors who fast: a fasting question, preparation advice and evening-session exceptions during Ramadan. | `ELG-01`, `PUB-02`, `SCH-01` |

_(43 rows that do not concern this extract are omitted; see the full document)_


### 2.6 Visits: venues, appointments, walk-in intents and queues

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Venue** (qon topshirish joyi / место донации) | Any place where a donor can donate: a centre site or a mobile session. Venue pages show hours, donation types and durations, transport, notices and the need indicator. | `APT-01`, `PUB-03` |

_(23 rows that do not concern this extract are omitted; see the full document)_


### 2.8 Stock, need and shortage

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Need level** (ehtiyoj darajasi / уровень потребности) | The published per-group signal: critical, needed, sufficient or unknown, derived from available-stock bands or set manually (also from the staff bot), shown with its freshness. Also called the traffic light (svetofor / донорский светофор). | `STK-02`, `PUB-03` |

_(14 rows that do not concern this extract are omitted; see the full document)_


### 2.9 Recognition and gamification

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Cell-size suppression** (kichik guruhlarni yashirish / подавление малых ячеек) | Hiding or rounding any public or reported breakdown whose count is below the minimum cell size. | `GMA-03`, `PUB-09`, `ANA-03` |
| **Honour list** (faxriy ro'yxat / доска почёта) | A public regional or national list of honoured donors published under the leaderboard privacy rules, for example for 14 June. | `CTR-04`, `PUB-09` |

_(25 rows that do not concern this extract are omitted; see the full document)_


### 2.11 Messages and channels

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Official handle** (rasmiy akkaunt nomi / официальный аккаунт) | The verified Telegram usernames and channel names of Bedonor, printed in the footer of every bot message and on public pages so that people can tell the service from look-alike bots (section 2.14 Impersonation). | `BOT-01`, `SAF-01`, `PUB-01` |

_(25 rows that do not concern this extract are omitted; see the full document)_


### 2.16 Portals, reporting and operations

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Bedonor** (Bedonor / Bedonor) | The national blood-donation platform for Uzbekistan that these documents describe: four portals over one shared domain, run by the platform operator. | Inventory |
| **Portal** (portal / портал) | One of the four parts of Bedonor in the inventory: the Donor and Recipient Portal (DON), the Blood Center Portal (BCP), the Admin Portal (ADM) and the cross-cutting Platform (PLT). Portal names keep the owner's spelling (section 1.4). | Inventory, section 1.4 |
| **Donor and Recipient Portal** (Donor va retsipiyent portali / Портал донора и реципиента) | The DON portal: the web portal, Telegram bot and mini app used by guests, donors, requesters, organisations and, from V1, hospital departments. | Inventory (DON) |
| **Blood Center Portal** (Qon markazi portali / Портал центра крови) | The BCP portal and the staff bot that centre staff use at the desk, in the screening room, laboratory and store, and in the office. | Inventory (BCP), `ONB-06` |
| **Admin Portal** (Administrator portali / Портал администратора) | The ADM portal of the platform operator and, from V1, of regional coordinators. | Inventory (ADM), `CTR-04` |
| **Platform features** (platformaning umumiy funksiyalari / общие функции платформы) | The cross-cutting PLT features every portal relies on: accounts and roles, shared domain objects, hospitals, notifications, localisation, privacy, safety, public pages and the rules engine. | Inventory (PLT) |
| **Feature** (funksiya / функция) | One row of the feature inventory, identified as `AREA-NN`, with a priority (MVP, V1, V2) and dependencies; each becomes one PRD. | Inventory, section 1.3 |
| **PRD** (mahsulot talablari hujjati / документ требований к продукту) | A Product Requirement Document: one per feature, written from the PRD template, citing the foundation documents instead of restating them. | Inventory working rules, section 5 |
| **Shared domain object** (umumiy domen obyekti / общий доменный объект) | An object that several portals act on and that is defined once: the request lifecycle, the donation ledger, the replacement case, the event and the contact budget (`SHD-04`..`SHD-08`). | `SHD-*`, `02-lifecycles` |
| **KPI** (asosiy samaradorlik ko'rsatkichi / ключевой показатель эффективности) | A measured indicator with one definition across reports, such as show rate, deferral rate, moderation SLA, short-notice cancellations, verification backlog and stock days. | `RPT-01`, `ANA-01`..`ANA-03` |
| **Show rate** (kelish ulushi / доля явки) | The share of planned arrivals (appointments and walk-in intents) that reach check-in; a lapsed walk-in intent counts as a no-show in this KPI and in reports (`RPT-05`) but never in reliability scoring. | `RPT-01`, [02 §6.2] |
| **Deferral rate** (chetlatish ulushi / доля отводов) | The share of attendances that end in a deferral at screening; self-declared deferrals never count. | `RPT-01`, [02 §8.3] |
| **Moderation SLA** (moderatsiya muddati / срок модерации) | The target time from submission to a centre decision on a request, by urgency, shown to the requester as the expected time to decision. | `MOD-01`, `MOD-07`, [02 §3.5] |
| **Verification backlog** (tasdiqlash navbati / очередь подтверждения донаций) | The self-reported donations waiting for a centre or platform decision, reported per centre against the verification SLA. | `DNR-08`, `GMA-08`, [02 §7.2] |
| **National dashboard** (milliy ko'rsatkichlar paneli / национальная панель показателей) | National and regional figures against the PP-19 targets for 2030: donations per 1,000 population, donors, requests fulfilled, stock days and need levels, and the share of mobile collection. | `ANA-01` (V1), [03 §1] |
| **Funnel** (konversiya bosqichlari / воронка конверсии) | The measured path from registration to first donation to regular donor, with retention cohorts and the uplift of journeys and messages. | `ANA-02` (V1) |
| **Comparison report** (taqqoslash hisoboti / сравнительный отчёт) | League tables of centres and regions on agreed KPIs for the Ministry and regional authorities, with cell-size suppression and rounding. | `ANA-03` (V1) |
| **Open data** (ochiq ma'lumotlar / открытые данные) | Anonymised exports, an open statistics feed and embeddable widgets, all under the suppression rules. | `ANA-04` (V2) |
| **Support inbox** (yordam xizmati murojaatlari / обращения в службу поддержки) | The support contact routes from launch (Telegram support chat, email, web form) with ticket IDs, worked by support agents. | `USR-06` |
| **Support console** (yordam xizmati konsoli / консоль поддержки) | The support agent's tools: user lookup, delivery log, resend code, phone change with re-verification, unlock, unlink Telegram, open-pledge resolution and canned replies, all under audit. | `USR-06` |
| **Complaint** (xizmat sifati bo'yicha shikoyat / жалоба на качество обслуживания) | A person's complaint about a service, handled with acknowledgement and response SLAs (`OD-12`); complaints about a centre are routed to that centre. It is neither a moderation report nor an appeal against a decision. | `USR-07` (V1), `OD-12` |
| **Survey** (so'rovnoma / опрос) | A post-donation survey or periodic NPS survey sent through Telegram, with centre and national scores. | `USR-08` (V1) |
| **Delivery log** (yetkazish jurnali / журнал доставки) | The per-message record of channel, template, status and failure that support and operations read. | `NTF-01`, `USR-06`, `OPS-02` |
| **Delivery monitoring** (yetkazishni kuzatish / мониторинг доставки) | Delivery and failure rates per channel and template, SMS cost per encoding and per centre budget, numbers marked foreign and alerts on gateway outages. | `OPS-02` |
| **Integration** (integratsiya / интеграция) | A connection to an outside system, such as SMS gateways, the Telegram bots, the map provider, OneID and MyID, the health platform or a registry, configured and monitored for health. | `OPS-03` (V1) |
| **System status page** (tizim holati sahifasi / страница состояния системы) | The public page and the banners that announce maintenance and incidents across the portals and bots; the "platform unavailable" state of section 5.3. | `OPS-05` (V1), section 5.3 |
| **Data import** (ma'lumotlarni import qilish / импорт данных) | Loading centre lists, hospital directories, legacy registries and historical donations with matching, reconciliation and rollback; for donor records see Legacy import (section 2.7). | `OPS-04` (V1), `DNR-07` |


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


### 3.4 P2 — Regular donor on the way to the Faxriy title

Gulnora, 38, is a schoolteacher in Andijon viloyati. She has given whole blood regularly since her student years, and plasma when the station asks. She holds regular-donor status, which gives her parents and children free blood in hospital [01 §12.1], and she keeps a Donor guvohnomasi issued under her maiden name plus certificates from a station in the region where she studied. She reads Uzbek in both scripts and prefers Cyrillic.

| Aspect | Detail |
|---|---|
| Goals | Get her whole history verified and counted once; see honest Faxriy progress with a projected date; never lose regular-donor status by accident; download the employer certificate for the school without asking the station each time; be told when her group is short and otherwise hear little; plan plasma return visits around school holidays. |
| Context | Women's intervals are longer [01 §3.2], which slows her path to the Faxriy thresholds. Whole-blood and component donations count on separate counters by default (CNF-54, [01 §12.2]); some older plasma donations were paid and never count (`OD-03`); whether donations before 2014 count is still with the Ministry of Health (CNF-54, [01 §12.4]). Her surname changed at marriage, so matching needs her previous surname (`LOC-02`, `DNR-08`). Once awarded, an honorary donor keeps the awarded-once state and the rights that follow the award [01 §12.2], and often becomes a mentor or ambassador (`LCY-03`, `GRW-07`). |
| Channels | Telegram bot first; mini app for her history and documents; web on the school computer; SMS when Telegram is silent; the desk at every donation. |
| Pain points | History scattered across paper records at several stations; maiden-name mismatches and verification backlogs; employers who want paper; message fatigue from appeals and campaigns; tier names that sound like legal statuses [01 §12.3]; appearing on a top list she never chose. |
| Features touched | MVP: `GAM-01`, `DNR-08` and `GMA-08` (as the person waiting for them), `GAM-06`, `GAM-07`, `GAM-02`, `GAM-03`, `GAM-05`, `DPR-02`, `DPR-03`, `DPR-04`, `DPR-08`, `APT-02`, `APT-07`, `APT-04`, `LCY-02`, `NTF-02`, `RSP-05`, `SHD-08`, `PUB-10`. V1: `DPR-06`, `DNR-06`, `DPR-07`, `DEF-06`, `ELG-05`, `OUT-03`, `OUT-04`, `LCY-04`, `GAM-04`, `RPT-03`, `GMA-04`, `NTF-04`. V2: `GRW-07`. |
| Roles | `donor` at identity level 1. |
| Design cues | Show every counter with the rule that produced it; treat a verification queue as a promise with a date; let her choose fewer and better messages; keep the words "regular" and "Faxriy" for the legal statuses only. |


### 3.5 P3 — Relative of a patient who needs blood tonight

Sardor, 34, is a taxi driver in Tashkent. His father was hit by a car this afternoon and is in surgery at a city hospital. The doctor told the family that the blood used must be replaced and that donors of a stated group are needed by tonight. His brothers live in Namangan viloyati. He has Telegram, speaks Uzbek and Russian and has never dealt with the blood service.

| Aspect | Detail |
|---|---|
| Goals | Get the right donors to the right place tonight; understand exactly what the hospital asked for (component, groups, how many, where); know when it is enough; let his brothers help from Namangan; keep his father's name and diagnosis private; thank the people who came. |
| Context | It is evening, outside the centre's moderation hours, so his urgent request follows the after-hours chain (`MOD-07`, `OD-06`). Nothing reaches donors before approval, but the family invitation link lets relatives plan and pledge at once (`REQ-05`). The hospital's quota is stored in units and shown to him as donors needed (`OD-08`); his brothers can donate at their own station and be credited to the case (`OD-01`). He believes his father gets no blood unless donors come, while transfusion follows clinical need (section 2.2 Replacement donation, [03 §11]). |
| Channels | Telegram bot and mini app; the web form from a link in a group chat; SMS for the code and the claim link if he submits as a guest; phone calls with the centre; the desk where his relatives donate. |
| Pain points | Panic and time pressure; terms he does not know (component, Rh); not knowing the department's name; waiting for approval at night; strangers who call offering to donate and then ask for "transport money", a scam the research found on platforms in other countries (`SAF-01`); fear that the request makes his father's situation public; "one donor could not donate today" with no reason; relatives without Telegram. If his father dies, every message must stop at once (compassionate closure, `SHD-04`). |
| Features touched | MVP: `ACC-01`, `HOS-01` (hospital picker), `REQ-01`, `REQ-03`, `REQ-04`, `REQ-05`, `PRV-05`, `SAF-01`, `SAF-02`, `SHD-04`, `SHD-06`, `MOD-01` and `MOD-07` (the decisions he waits for), `MOD-06` (if he goes to the desk instead), `RSP-03`, `RSP-04`, `PUB-04`, `BOT-02`, `GAM-07` (family-entitlement teaser). V1: `BOT-05`, `NTF-04`, `NTF-06`, `REQ-08`, `GRW-02`. |
| Roles | `guest` while he submits without an account; `requester` once he claims the request (identity level 0; level 1 if he names the patient or accepts a delegation). His brothers act as `donor` through the invitation link. |
| Design cues | One question per screen in plain words; show the expected time to decision; tell him early that treatment does not wait for donors; put the scam warning where the phone calls start; never ask for the diagnosis. |


### 3.7 P5 — Hospital transfusiologist

Dr Akmal, 52, is the transfusiologist (transfuziolog / врач-трансфузиолог) of a regional multidisciplinary hospital in Farg'ona viloyati. The hospital has no blood department of its own and is served by the viloyat's regional station. He states replacement quotas for planned surgery and oncology patients, signs requisitions and is the callback contact that moderators use to verify requests.

| Aspect | Detail |
|---|---|
| Goals | Blood on time for his patients; families told the truth (treatment does not wait for donors); fewer fake and duplicate requests in the hospital's name; fewer verification calls at bad moments; a clear view of which cases are replaced; from V1, posting his department's requests himself, in weekly batches. |
| Context | Asking families to replace blood is long-standing hospital practice [03 §11]. At MVP the hospital exists only as a directory entry and acts through its serving centre (`HOS-01`); the centre confirms a settled case to him by phone or printout (`MOD-02`). Families show replacement-donation certificates whose codes he can check (`PUB-10`). Electronic blood-products accounting under PP-19 is due on 01.03.2027 [03 §1], which `HOS-05` will consume rather than duplicate. |
| Channels | Phone (the hospital landline and his mobile as listed callback numbers); paper requisitions and certificates; Telegram; from V1 the department workspace on a hospital computer. |
| Pain points | Verification calls during procedures; requests posted in the hospital's name without his knowledge; relatives bringing paid strangers as donors; no shared view of credited units; several requests for one patient; not knowing which centre serves which department. |
| Features touched | MVP: `HOS-01`, `MOD-01` (as the verifier), `MOD-02`, `SHD-06`, `PRV-05`, `PUB-10`. V1: `HOS-02`, `HOS-03`, `HOS-04`, `STK-05`. V2: `HOS-05`, `REQ-07`. |
| Roles | No role at MVP (a directory contact). From V1 `hospital_dept_user` with the attesting-physician designation (section 4.4). |
| Design cues | Verification takes one short call or one tap; quotas in units, as hospitals state them (`OD-08`); the department sees its own patients' cases and nothing else. |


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

| Row | Capability (features) | `guest` | `donor` | `requester` | `org_lead` | `hospital_dept_user` | `centre_registrar` | `centre_nurse` | `centre_physician` | `centre_lab` | `centre_inventory` | `centre_moderator` | `centre_coordinator` | `centre_admin` | `regional_coordinator` | `super_admin` | `platform_admin` | `platform_moderator` | `support_agent` | `platform_analyst` | `compliance_officer` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M01 | Read public pages: landing, knowledge base, centre, venue and city pages, request board and request cards, document verification (`PUB-01`..`PUB-04`, `PUB-10`, `APT-01`, `REQ-04`) | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read |

_(12 rows that do not concern this extract are omitted; see the full document)_

**Blood Center Portal (BCP).** Capabilities used at a centre's desk, screening room, laboratory, store and office.

_(table omitted: no rows concern this extract; see the full document)_

**Admin Portal (ADM).** Capabilities of the platform operator, regional coordinators and centre administrators acting on national objects.

_(table omitted: no rows concern this extract; see the full document)_

**Notes to the matrix.**

- M01: Public pages never show personal data; request cards are anonymised (`PRV-05`).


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
| PUB-02 Knowledge base | §5, §6, §15 |

_(43 rows that do not concern this extract are omitted; see the full document)_


## 17. Confirmation register

Every value marked "Confirm" above. Until the owner answers, PRDs assume the default and link the CNF row. Owners: MoH = Ministry of Health; RBTC = Republican Blood Transfusion Center; legal = Bedonor's legal counsel.

| ID | Item to confirm | Default assumed | Owner | Section | Related |
|---|---|---|---|---|---|
| CNF-64 | Donor-facing preparation and aftercare copy | As in §15 | RBTC | §15 | PUB-02, LCY-01, APT-04 |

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


## 3. Blood request (`request`, SHD-04)

A request asks for donors for one patient, one component and one responsible centre. Happy path: `draft → pending_moderation → active → partially_covered → covered → fulfilled → archived`. Desk-authored requests (MOD-06) and auto-approved department requests (HOS-03, V1) start at `active` (OD-07). Urgency (REQ-01) is an attribute with two SLA classes in this document, `urgent` and `standard`.

### 3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being filled in the form (web, bot, mini app, desk). Nothing is checked except field validation. | Self (author); for desk drafts the centre staff member who started it | → `pending_moderation`: submit with verified phone (OTP for guests), PRV-05 attestation and consent, required fields valid. → `active`: submit of a desk-authored request (MOD-06) or an auto-approved department request (HOS-03, OD-07). Discard or purge after `request.draft_retention_days` (no state kept). | `requester`, `guest`, `centre_registrar`, `centre_moderator`, `hospital_dept_user` (V1), `system` | On submit: request ID and short code issued; family invitation link and code issued at once (REQ-05); duplicate check and SAF-05 auto-hold check run; moderation SLA starts; Notify requester "received, expected time to decision" [personal, T] |
| Pending moderation / `pending_moderation` | Submitted and waiting for the responsible centre's decision. No public card, no matched alerts. Family invitation pledges are allowed (REQ-05). | Requester; Invitees (status "awaiting centre approval"); Centre (moderators and on-call rota); Region (V1); Platform (TRS-01 when on hold, TRS-02) | → `active`: approve (accepted groups and components set, target and search-until checked, PII checklist passed, not `on_hold`). → `needs_changes`: ask for information. → `rejected`: reject with reason. → `pending_moderation`: transfer to another centre (SLA restarts) or escalation step (MOD-07). → `cancelled`: withdrawn by requester, removed as invalid, or ended by the requester's account cascade (section 15.2). → `expired`: search-until date passed without a decision. | `centre_moderator`, on-call `centre_moderator`, `regional_coordinator` (V1), `platform_moderator` acting for the centre (OD-06), `requester`, `system` | Urgent requests outside moderation hours escalate on the MOD-07 chain (section 3.5) with Notify [personal, T] to each escalation step; requester sees expected time to decision; likely duplicates and stock context shown to the moderator (MOD-01); invitation pledges counted but no alerts sent |
| Needs changes / `needs_changes` | The moderator asked for information or corrections (hospital, quota, story, requisition, consent). The response clock runs. | Requester; Invitees (still "awaiting approval"); Centre; Platform | → `pending_moderation`: requester answers or edits (SLA restarts, same moderator preferred). → `rejected`: moderator rejects. → `expired`: no answer within `request.needs_changes_timeout_hours` or search-until passed. → `cancelled`: requester withdraws, or the requester's account cascade ends it (section 15.2). | `requester`, `centre_moderator`, `system` | Notify requester with the question [personal, T]; one reminder at half the timeout [personal, T]; moderator sees a diff of the answer |
| Rejected / `rejected` | The centre decided not to publish, with a coded reason (user-facing or internal-only text). Final unless resubmitted or overturned on appeal. | Requester (reason text, resubmit and appeal routes); Invitees (neutral "not approved"); Centre; Region (V1); Platform | → `pending_moderation`: resubmission within `request.resubmit_window_days`, at most `request.resubmission_cap` times; beyond the cap the resubmission enters with `on_hold` for TRS-01 review. → `active`: appeal overturned (section 13.3). → `archived`: after retention. | `requester`, `regional_coordinator` (V1), `platform_moderator` (TRS-02), `system` | Notify requester [personal, T]; Notify invitees with pledges, neutral wording [personal, T]; all open pledge visits → `pledge.released` (reason `request_ended`); appeal window opens |
| Active / `active` | Approved and recruiting; coverage is zero (no open pledge visit and no credit). | Public (anonymised card on the board, share link, regional channel post from V1); Matched donors; Requester; Invitees; Centre; Hospital (V1); Region (V1); Platform | → `partially_covered`, `covered` or `fulfilled`: coverage changes (section 3.2). → `pending_moderation`: material change after approval (contact person, phone, hospital, component, accepted groups, target). → `expired`: search-until passed. → `closed`: closed with reason. → `cancelled`: removed as invalid. → `active`: transfer (TRS-02 or receiving centre accepts). | `system`, `requester`, `centre_moderator`, `platform_moderator`, `platform_admin` | On entry by approval: Notify requester "approved" [personal, T]; fan-out to matched donors [personal, B, urgent-request class] (RSP-05); Feed: card and channel post published; staged radius widening if still uncovered after `request.alert_widening_after_minutes`; zero-match or cap-exhausted matches → Task on the centre outreach list (OUT-02); "still needed?" nudges to the requester (section 3.5) |
| Partially covered / `partially_covered` | Recruiting; coverage is above zero and below the target. | As `active`; the card shows "N of M donors" | → `covered`: coverage reaches target. → `active`: coverage falls back to zero. → `fulfilled`: credits reach target. → `pending_moderation`, `expired`, `closed`, `cancelled`, transfer: as for `active`. | `system`, `requester`, `centre_moderator`, `platform_admin` | Counter on card and requester dashboard; Notify requester of new pledges, digested after `request.pledge_notice_daily_cap` per day [personal, T]; fan-out continues |
| Covered / `covered` | Enough donors are on the way: open pledge visits plus credited visits reach the target while credits are still below it (inventory "donors found"). New pledges join a waitlist. | As `active`; the card shows "Donors found" and a waitlist option | → `fulfilled`: credits reach target. → `partially_covered`: coverage drops (withdrawal, no-show, release). → `pending_moderation`, `expired`, `closed`, `cancelled`, transfer: as for `active`. | `system`, `requester`, `centre_moderator`, `platform_admin` | Notify requester "donors found" [personal, T]; budgeted fan-out paused (resumes automatically if coverage drops); new pledges enter `pledge.waitlisted`; an unconfirmed pledge visit at T-24h triggers a waitlist offer |
| Fulfilled / `fulfilled` | Credited donations reached the target; recruitment ends automatically (MOD-03). | Requester; Pledged donors; Invitees; Centre; Hospital (V1); Platform; Public share link shows the final "fulfilled, thank you" state, off the board, not indexed | → `covered` or `partially_covered`: a credited donation is reversed within `request.reopen_window_hours` of fulfilment. → `archived`: after retention. Otherwise terminal. | `system`, centre correction (`centre_registrar`, `centre_moderator`) | Notify requester and credited donors (thank-you, non-emotive by default) [personal, T]; remaining open pledge visits and the waitlist → `pledge.released` (reason `request_ended`) with thanks; Feed: card and channel post edited to final state; Counter frozen; impact message to credited donors (LCY-04, V1); requester conversion journey starts (REQ-08, V1) |
| Expired / `expired` | Search-until passed (or the needs-changes answer never came, or no decision was made) without fulfilment or closure. | Requester; Pledged donors; Centre; Platform; Public share link shows "no longer active" | → previous coverage state: requester re-opens within `request.reopen_window_hours`, at most `request.max_reopens` times, with a new search-until inside the limits (a request that was never approved re-opens to `pending_moderation`). → `fulfilled`: credits recorded within `request.crediting_window_days` reach the target. → `archived`: after retention. | `requester`, `system`, centre crediting (`centre_registrar`) | Notify requester with re-open, close and new-request options [personal, T]; open pledge visits keep their own timers (a visit planned for today can still arrive and be credited); Feed: card leaves the board; outcome computed (section 3.3) |
| Closed / `closed` | Ended after approval by the requester, the centre or the platform for a coded reason other than fulfilment or expiry (section 3.3). | Requester; Pledged donors; Centre; Platform; Public share link shows "no longer active"; compassionate and takedown closures hide the card | → previous coverage state: re-opened by the responsible centre within `request.reopen_window_hours` when closed in error (never for compassionate, takedown or fraud reasons). → `archived`: after retention. Late credits update the counters without changing the state. | `requester`, `centre_moderator`, `platform_moderator`, `platform_admin`, patient or representative through a verified takedown (PRV-05), `system` (case settled, account closed) | All open pledge visits and the waitlist → `pledge.released`; Notify pledged donors per the reason's messaging rule [personal, T]; Feed: card removed from the board and channel posts edited or deleted; compassionate path: every nudge, alert and reminder stops at once, no celebration, neutral thanks, no reason in any message (PRV-05) |
| Cancelled / `cancelled` | Stopped because it must not continue: withdrawn by the requester before approval, or removed by the centre or platform as invalid (fraud, impersonation, duplicate of a live request, consent not obtained). | Requester (reason text unless internal-only); Centre; Platform; Public share link shows "no longer active" | → previous state: restored by `platform_moderator` within `request.reopen_window_hours` if removed in error. → `archived`: after retention. Otherwise terminal. | `requester` (before approval), `centre_moderator`, `platform_moderator`, `platform_admin` | Open pledge visits → `pledge.released`; Notify pledged donors neutrally [personal, T], with the scam-safety reminder when the reason is fraud (SAF-01); Feed: card and posts deleted; fraud reasons open a TRS-03 case (V1) |
| Archived / `archived` | Retention end state: patient reference anonymised, out of all working lists; aggregates and the anonymised audit remain (PRV-04). | Centre and Platform (anonymised record); aggregates in reports | None (terminal). A legal hold delays entry (PRV-04). | `system` after `request.archive_after_days` from the end state | Anonymisation; share link shows a generic "this request has ended"; requisition uploads were already deleted `request.requisition_delete_after_days` after the end (PRV-04) |

**Flags on a request.** `on_hold`: content auto-held (SAF-05) or capped resubmission; blocks approval until a platform moderator clears it, and while a live request's edited text is held the last approved text stays public. `stale`: the requester did not answer `request.stale_after_unanswered_nudges` consecutive "still needed?" nudges; budgeted fan-out pauses, the card shows "need not recently confirmed" and the centre gets a Task. `urgent`: SLA class. `hidden_from_public`: set by a patient or representative request, a compassionate closure or a moderator; the request keeps working through invitation links and the centre. `replacement`: linked to a replacement case. `desk_authored`: created at the desk (MOD-06).

### 3.2 Coverage rules

| Quantity | Definition |
|---|---|
| Target (donor visits) | Donors needed, shown to the family. For replacement requests it is derived from the hospital-stated quota in units through the per-component conversion of the catalogue (SHD-03, OD-08); otherwise entered as donors needed. Set or corrected by the moderator at approval. |
| Open pledge visits | Pledge visits in `pledged`, `confirmed` or `arrived` (waitlisted visits are excluded). |
| Credited visits | Pledge visits in `credited`, plus donations credited to the request without a pledge (a donor who gives the request or case code at the desk, a confirmed retroactive claim). |
| Coverage | Open pledge visits + credited visits. |
| State rule | Approved and coverage = 0 → `active`; 0 < coverage < target → `partially_covered`; coverage ≥ target and credited < target → `covered`; credited ≥ target → `fulfilled`. |

Crediting beyond the target is allowed only by an explicit staff decision (MOD-03) and never re-opens recruitment.

### 3.3 Closing reasons and outcomes

| Reason group | Ends in | Who may use it | Messaging rule |
|---|---|---|---|
| `fulfilled` (automatic) | `fulfilled` | `system` | Thanks allowed; non-emotive wording by default |
| `covered_from_stock` | `closed` | `centre_moderator`, `requester` | Family told no donors are needed now; pledged donors thanked and released |
| `no_longer_needed` | `closed` | `requester`, `centre_moderator` | Neutral thanks |
| `patient_discharged_or_transferred` | `closed` | `requester`, `centre_moderator` | Neutral thanks |
| `patient_died` (compassionate closure) | `closed` | `requester`, `centre_moderator` | Immediate stop of all nudges and alerts; no celebration; thanks to pledged donors without the reason; card hidden on request (SHD-04, PRV-05) |
| `patient_withdrew_consent` (takedown) | `closed` | patient or representative verified by phone or PINFL, `centre_moderator`, `platform_moderator` | Immediate hiding; neutral wording (PRV-05) |
| `duplicate_merged` | `closed` | `centre_moderator`, `platform_moderator`, `system` (merge of duplicate accounts, section 15.2) | Pledges move to the surviving request; each donor told where their pledge now counts |
| `case_settled` | `closed` | `system` | "The hospital's request is covered"; neutral thanks |
| `requester_account_closed` | `closed`; `cancelled` before approval | `system` | After a deletion only when no delegate or centre takes the request over; after a death always (section 15.2); neutral notices to pledged donors and invitees |
| `withdrawn_before_approval` | `cancelled` | `requester` | Invitees told neutrally |
| `invalid_or_fraud` | `cancelled` | `centre_moderator`, `platform_moderator` | Safety reminder to pledged donors; no accusation wording |
| Rejection reasons (CFG-07: cannot verify with hospital, incomplete, duplicate, outside centre scope, prohibited content, and others) | `rejected` | `centre_moderator` | User-facing text from the code; internal-only codes show a generic text |

The outcome attribute is computed at the end and shown in reports: `fulfilled` (credited ≥ target), `partially_fulfilled` (0 < credited < target) or `unfulfilled` (no credit). It replaces the inventory's "partially fulfilled" state.

### 3.4 Invariants

1. Nothing reaches the public or matched donors before approval: in `draft`, `pending_moderation`, `needs_changes` and `rejected` there is no card, no channel post and no alert; only invitation-link holders may pledge, and only in `pending_moderation` and `needs_changes` (REQ-05).
2. A request has exactly one responsible centre at any time, proposed from the hospital directory (HOS-01). A transfer before approval keeps `pending_moderation` and restarts the SLA at the receiving centre; a transfer after approval is made by TRS-02 or accepted by the receiving centre, keeps the coverage state and asks every pledged donor to re-confirm (`pledge: confirmed → pledged`) because the place of donation changed.
3. Approval requires: not `on_hold`; PII checklist passed (SAF-05, MOD-01); accepted groups and components set independently of the patient's group (replacement requests default to the centre's need profile or "any"); target set; search-until within limits.
4. Coverage states are derived (R-10). Staff change the inputs (credit, no-show, release), never the state.
5. A donation credits at most one request and at most one case; crediting a replacement request credits its case too (SHD-06).
6. A material change after approval (contact person, phone, hospital, component, accepted groups, a lower target) returns the request to `pending_moderation`, hides the card, pauses fan-out, keeps existing pledges and notifies pledged donors (REQ-03). Story edits are re-checked by auto-hold only.
7. Limits (REQ-03): at most `request.max_live_per_account` live requests per account and one live request per patient, component and hospital; a second one is handled as a duplicate.
8. Leaving the live states (`fulfilled`, `expired`, `closed`, `cancelled`) stops every budgeted message about the request at once; only transactional closing messages follow.
9. A public card or share link always renders the current state; ended requests leave the board and are not indexed (PUB-04, REQ-04).
10. Delegation (REQ-03): the delegate must accept at identity level 1; one acting requester at a time; the original author keeps read access.
11. The requester sees pledges through the public-profile rules (DPR-08) and never sees donor phone numbers, medical reasons or deferral details.

### 3.5 Timers

| Timer | Applies to | Default | Effect |
|---|---|---|---|
| Draft purge (`request.draft_retention_days`) | `draft` | 7 days after last edit | Draft deleted |
| Moderation SLA (`request.moderation_sla_urgent_minutes`, `request.moderation_sla_standard_working_hours`) | `pending_moderation` | urgent 60 minutes; standard 8 working hours | Shown to the requester as expected time to decision; breach nudges the centre (MOD-01, CTR-03) |
| After-hours escalation, urgent only (`request.escalation_on_call_minutes`, `request.escalation_regional_minutes`, `request.escalation_platform_minutes`) | `pending_moderation` outside the centre's moderation hours | on-call centre moderator at 30 minutes; regional coordinator at 60 minutes (once CTR-04 exists); platform moderator at 90 minutes, centre notified | MOD-07 chain; OD-06 default |
| Needs-changes timeout (`request.needs_changes_timeout_hours`) | `needs_changes` | urgent 6 hours; standard 48 hours | → `expired` |
| Resubmission (`request.resubmit_window_days`, `request.resubmission_cap`) | `rejected` | within 7 days; at most 2 resubmissions | Beyond the cap the request enters with `on_hold` |
| Search-until (`request.search_until_default_days`, `request.search_until_max_days`, `request.max_extensions`) | live states | default: the needed-by date, else 7 days after approval; maximum 30 days after approval; at most 3 extensions, each inside the maximum | At 23:59 of the search-until date → `expired` |
| "Still needed?" nudges (`request.still_needed_interval_hours`, `request.still_needed_before_end_hours`, `request.stale_after_unanswered_nudges`) | live states | every 72 hours (standard) or 24 hours (urgent), plus 24 hours before search-until | 2 unanswered nudges set `stale` |
| Alert widening, RSP-05 (`request.alert_widening_after_minutes`) | `active` | urgent 60 minutes; standard 12 hours without any pledge | Next radius preset or region step |
| Re-open window (`request.reopen_window_hours`, `request.max_reopens`) | `expired`, `closed`, `cancelled`, `fulfilled` (reversal) | 72 hours; one re-open | See state rows |
| Crediting window (`request.crediting_window_days`) | after any end state | 14 days | Late credits update counters; `expired` may become `fulfilled` |
| Requisition upload deletion (`request.requisition_delete_after_days`) | after any end state | 30 days (PRV-04) | Upload deleted |
| Archive (`request.archive_after_days`) | after any end state | 90 days | → `archived` |
| Live-request limit (`request.max_live_per_account`) | live states | 3 live requests per account (proposed); one per patient, component and hospital | A further request is refused or handled as a duplicate |
| Pledge-notice cap (`request.pledge_notice_daily_cap`) | live states | 5 notices a day (proposed) | Further pledge notices go into the daily digest |


## 5. Replacement case (`replacement_case`, SHD-06)

A case links a hospital patient admission, the family, the case centre and the donors who give "for the patient". Blood goes to general supply; the case counts credits, it never reserves units. Happy path: `open → in_progress → settled → closed`. The brief's "linked donors" and "credited units" are the two counters of `in_progress`.

### 5.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Open / `open` | Case created with anonymised patient ID, hospital and department from the directory, component, hospital-stated quota in units with the donors-needed conversion (OD-08) and needed-by; no donor linked and no unit credited. | Requester and family (counter through the linked request or the desk short code); Centre (case centre); Hospital (V1, HOS-04); Region (V1, CTR-04, for cross-centre coordination); Platform (TRS-02). Never public except as the anonymised counter of a linked request card. | → `in_progress`: first linked donor (pledge or case-tagged arrival) or first credit. → `settled`: a single credit meets the quota. → `closed`: reason `waived_by_hospital`, `patient_discharged`, `patient_died`, `transferred`, `opened_in_error` (zero credits only) or `lapsed`. | `centre_registrar`, `centre_moderator` (MOD-02 from an approved request, MOD-06 at the desk), `hospital_dept_user` (V1), `system` | Case reference, printed short code, QR and Telegram deep link for the family (MOD-06); linked request created or linked; Notify family [personal, T] |
| In progress / `in_progress` | At least one donor linked or one unit credited, and credited units below the quota. Counters: linked donors (open pledge visits and case-tagged arrivals) and credited units. | As `open`; Other centres that credited a unit see their own credit | → `settled`: credited units reach the quota. → `open`: all links released and no credit (derived). → `closed`: reason `partially_settled`, `waived_by_hospital`, `patient_discharged`, `patient_died` or `transferred`. | `system`, `centre_registrar`, `centre_moderator` | Counter; Notify family of credits (digest) [personal, T]; relation to the patient captured at every case-tagged check-in, and repeated "unknown relation" donors surface to SAF-01 pattern detection; cross-centre credits notify the case centre (OD-01) |
| Settled / `settled` | Credited units reached the hospital quota. The centre must confirm to the hospital and close. | As `in_progress` | → `closed`: the centre records the confirmation to the hospital (phone or printout at MVP, HOS-04 from V1). → `in_progress`: a credit is reversed before closure. | `system` (entry), `centre_registrar`, `centre_moderator` (close) | Notify family "the hospital's request is covered" [personal, T]; linked live requests end as `fulfilled` or `closed` (reason `case_settled`); Doc: replacement-donation certificates naming the case ID and credited units become available (MOD-02, PUB-10); Task: confirm to the hospital |
| Closed / `closed` | Finished, with the hospital confirmation recorded or another coded reason. | Requester and family (final counter); Centre; Hospital (V1); Platform | → `in_progress`: re-opened by the case centre within `replacement_case.reopen_window_days` when the hospital raises the quota for the same admission; otherwise a new case is opened. Late credits within the claim window update the counter without changing the state. | `centre_registrar`, `centre_moderator`, `system` (lapse) | Linked live requests closed (reason `case_settled` or the case's reason); Notify family [personal, T]; hospital confirmation printout; patient-died closures follow the compassionate messaging rule |

### 5.2 Invariants

1. One donation credits at most one case; a donor or requester may claim a recorded donation for a case within `replacement_case.claim_window_days` of the donation, and staff confirm it with one tap (SHD-06).
2. Cases accept any blood group by default; the centre may set a need profile (groups, components) that crediting enforces, refusing mismatches (RSP-04).
3. Cross-centre crediting is allowed with hospital consent; the crediting centre is recorded on the ledger and the case centre is notified (OD-01 default).
4. The quota is stored in units; the family sees donors needed through the catalogue conversion (OD-08).
5. Replacement donations are free donations for recognition; whether they count toward regular-donor status is OD-02 (default: they count, flagged for review).
6. A case covers one patient admission; several requests may link to it; a request links at most one case.
7. `opened_in_error` is allowed only with zero credits; every other closure keeps credited units and certificates.
8. Reversal of a credited donation decrements the case: a `settled` case returns to `in_progress`; a `closed` case keeps its state, the certificate is revoked (PUB-10) and the case centre gets a Task.

### 5.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Claim window (`replacement_case.claim_window_days`) | 14 days after the donation (SHD-06) | Claims after the window are refused |
| Close reminder (`replacement_case.close_reminder_working_days`) | 2 working days after `settled` | Task repeated until closed |
| Needed-by passed | at 23:59 of the needed-by date with credits below quota | Task "extend or close" |
| Stale case (`replacement_case.stale_after_days`) | 30 days without a new link or credit | Task "close or keep" |
| Lapse (`replacement_case.lapse_after_days`) | 30 days in `open` with no link, no credit and no live request | → `closed` (reason `lapsed`) |
| Re-open window (`replacement_case.reopen_window_days`) | 7 days after `closed` | See state row |


## 7. Attendance and donation

A visit that reaches check-in is an **attendance**, and every attendance ends in exactly one outcome. Two outcomes, `completed` and `under_collected`, create one **donation record** in the verified donation ledger (SHD-05); every other outcome leaves no ledger record (section 2.2). A donation record has two independent status dimensions: its **verification** (`donation`, section 7.2), which decides whether it counts anywhere, and its **processing** (`donation_processing`, section 7.3), which follows the collected blood through the laboratory and stock. Donor complications are recorded against the attendance (`adverse_reaction`, section 7.4). Section 7.5 states which records count for each recognition mechanic.

In sections 7 to 9, "01 §n" cites 01-domain-rules.md. Codes such as TD-01b, TS-01, PD-06, PL-01, R-INT-04, R-QUA-04, CNF-12 and the laboratory result codes (written "result R-04") are defined there; "rule R-n" means the rules of section 1.6 of this document.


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


### 9.2 Site and mobile unit (`site`, `mobile_unit`; ONB-03)

A site is a physical place of a centre with its own hours, slots, stock, staff scopes and daily close-out: the main building, a collection point, or a hospital blood department linked to its hospital in the directory (HOS-01). A mobile unit is a vehicle with collection equipment and a capacity, registered under a centre and assigned to mobile sessions. A mobile session is an event (section 11.2, SCH-05, V1) held under the records of the site the centre designates (ONB-03), never a site itself; before V1 mobile sessions are announced as centre notices (ONB-02). Happy paths: site `draft → active`; mobile unit `in_service`.

#### 9.2.1 Site states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | The centre is setting the site up: address and map pin, hours, donation types, walk-in policy, capacity mode and pools, stock buckets and staff scopes. | Centre (centre admin and the staff being scoped); Platform | → `active`: the minimum set is complete (address with map pin, hours, donation types, walk-in policy) and the centre is `active` or goes live at the same time. Discarded without a state when abandoned. | `centre_admin`, `platform_admin` (on the centre's behalf, audited, CTR-03) | None outside the centre |
| Active / `active` | Open: a public venue when the centre makes it public (hours, donation types and durations, transport, notices; PUB-03, APT-01), taking walk-ins, intents or bookings under its walk-in policy (ONB-05), with slots from its templates (SCH-01), stock and need levels per site (STK-01, STK-02) and one close-out per day with attendances (RPT-05). | Public (venue page and finder); Centre; Region (V1); Platform | → `temporarily_closed`: a closure of one or more days with a reason and a reopen date (renovation, equipment, staff shortage, utility failure). → `closed`: closed for good or merged into another site. Changes of hours, policy or capacity are edits that route affected bookings through SCH-04 (SCH-01). | `centre_admin`, `platform_admin` (on the centre's behalf, audited) | On activation: Feed: venue page published; slots generated; the site becomes selectable for requests, intents and bookings under the ONB-03 rule |
| Temporarily closed / `temporarily_closed` | Closed for a dated period beyond the holiday calendar (CFG-03) and normal hour exceptions; a centre notice explains why (ONB-02). | Public (venue page "temporarily closed until DATE", with alternatives); Centre; Region (V1); Platform | → `active`: at 00:00 of the reopen date, or reopened early by the centre. → `closed`. | `centre_admin`, `system` (reopen date) | Appointments and intents in the period → `appointment.cancelled_by_centre` or `walk_in_intent.cancelled` with the reason and one-tap alternatives (SCH-04, section 6); new intents and bookings for the period refused; other donors with plans there (pledge visits without a booking) told with alternatives [personal, T]; the site's need levels shown as unknown |
| Closed / `closed` | Closed for good, or merged into another site of the centre. | Public (a final page with the nearest sites); Centre; Platform | → `active`: re-opened within `site.reopen_window_days` when closed in error. → `archived`: after `site.archive_after_days`. | `centre_admin`, `platform_admin`, `system` (the centre closed) | Future appointments and intents cancelled with alternatives (SCH-04); staff scopes moved or ended (ONB-04, section 10.3); stock and need levels no longer published; mobile-session records designated to it move to another site (ONB-03); every past attendance and record keeps the site |
| Archived / `archived` | Out of every working list; kept as the reference of historical records. | Platform; the records that name it | None (terminal). | `system` | Venue page redirected to the centre page |

#### 9.2.2 Mobile unit states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| In service / `in_service` | A registered vehicle (capacity, for example three donors at a time, equipment and home site) that can be assigned to mobile sessions (SCH-05, V1). | Centre (centre admin, centre coordinator and the staff of its sessions); Region (V1); Platform; Host sees only the announced capacity of its session, never the vehicle record | → `out_of_service`: breakdown, maintenance, missing crew or equipment, with an expected return date. → `decommissioned`: retired. | `centre_admin`, `centre_coordinator` | Assignable to sessions; a session's capacity follows the unit's capacity unless the coordinator sets less |
| Out of service / `out_of_service` | Temporarily unusable; the expected return date is recorded. | Centre; Region (V1); Platform | → `in_service`: back in service. → `decommissioned`. | `centre_admin`, `centre_coordinator`, `system` (return-date reminder) | Every session assigned to it inside the period gets a Task to assign another unit or to cancel through SCH-04 (reason `equipment` or `transport`), with notices to booked donors and the host (section 11.2); sessions are never dropped silently (section 6.3, invariant 5) |
| Decommissioned / `decommissioned` | Retired from the registry: sold, written off, or transferred to another centre (a transfer is a decommissioning here plus a new registration there). | Centre; Platform | Terminal. | `centre_admin`, `platform_admin` | Future assignments handled as for `out_of_service`; past sessions keep the reference |

#### 9.2.3 Invariants

1. Every site and mobile unit belongs to exactly one centre. A site becomes `active` only while its centre is `active`; a centre's suspension keeps site states but applies the restrictions of section 9.1; closing a centre closes its sites and decommissions its mobile units.
2. Staff roles are scoped to sites (ONB-04). Every attendance, appointment, intent and stock figure belongs to exactly one site, and the ONB-03 rule decides which site a public request, intent or booking belongs to.
3. A hospital blood department site is linked to exactly one hospital in the directory (HOS-01).
4. Closures and changes of hours or capacity never drop plans silently: affected appointments and intents are cancelled or rescheduled through SCH-04 with notices (SCH-01; section 6.3, invariant 5).
5. A site with attendances on a day has exactly one close-out for that day (RPT-05); a mobile session closes out under its designated site, after the SCH-07 sync check when it ran offline.
6. A mobile unit is never a venue: donors see sessions and sites, never vehicles; a unit serves at most one session at a time.
7. Site and mobile unit states never change ledger, deferral or recognition records; they only decide where future activity can happen.

#### 9.2.4 Timers

| Timer | Default | Effect |
|---|---|---|
| Reopen date | 00:00 of the recorded reopen date | `site: temporarily_closed → active` |
| Reopen reminder (`site.reopen_reminder_days`) | 2 days before the reopen date | Task to the centre admin to confirm or extend |
| Open-ended closure review (`site.closure_review_days`) | every 7 days while no reopen date is set | Task to the centre admin |
| Site re-open window (`site.reopen_window_days`) | 30 days after `closed` | See state row |
| Site archive (`site.archive_after_days`) | 180 days after `closed` | → `archived` |
| Mobile unit return (`mobile_unit.return_reminder_days`) | 0 days: on the expected return date | Task to confirm `in_service` or set a new date |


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


### 12.4 Faxriy donor progress (`faxriy_progress`, GAM-06 with RPT-03, GMA-04)

Progress toward the state title "O'zbekiston Respublikasi faxriy donori" (Law 402-II Art. 21, Resolution 202). Two separate counters of free donations, whole blood against `recognition.faxriy.whole_blood_count` and components against `recognition.faxriy.component_count`, which do not combine (`recognition.faxriy.mixed_counting`, CNF-54); a separate paid and immune-plasma counter that never counts; a projected date at the current pace; path badges at 10, 20 and 30 (12.1, 01 §12.3). Bedonor tracks progress and supports nomination; only the Minister's order awards the title, once per person (`recognition.faxriy.awarded_once`), usually presented on `recognition.faxriy.award_day` (01 §12.2). The states follow 01 §12.2. Happy path: `in_progress → application_ready → nominated → consolidated → awarded`. MVP for counting and for recording an award from its certificate; V1 for nomination and national consolidation.

#### 12.4.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| In progress / `in_progress` | Both counters are below their thresholds. | Self (counters, projection, rights explainer, DPR-06); Centre (staff donor record, DNR-09); Platform | → `application_ready`: either counter reaches its threshold on verified free donations. → `awarded`: the donor's award certificate is verified (an award made before the platform or outside it; GAM-06). | `system`; staff verifying a certificate (`centre_registrar` through DNR-08, `platform_moderator` through GMA-08) | Counter; path badges (12.1) |
| Application-ready / `application_ready` | A counter met its threshold on verified free donations at the identity level ACC-03 requires for honorary counting (section 8.4); the centre can verify the history and nominate (RPT-03). Flags: `nomination_declined` (the donor declined or did not answer a consent request), `not_in_order` (a previous order did not include the donor). | Self; Centre (the nomination list of each centre where the donor gave counted donations, RPT-03); Platform | → `nominated`: the head of a centre nominates after verifying the history (V1). → `awarded`: the award certificate is verified (the MVP path). → `in_progress`: a reversal drops the counter below its threshold. | `centre_admin`, `system` | Notify donor that the threshold is reached and what happens next [personal, T]; Task on the centre's nomination list (RPT-03, V1) |
| Nominated / `nominated` | A centre verified the donor's history and nominated them (RPT-03); the donor is asked to consent to nomination and publication (GMA-04). | Self (consent request); Centre (the nominating centre); Platform | → `consolidated`: the donor consented and national consolidation accepted the nomination (de-duplicated across centres, pre-platform history verified; GMA-04). → `application_ready`: the donor declines or does not answer in time (flag `nomination_declined`), or national review returns the nomination to the centre. → `in_progress`: a reversal drops the counter below its threshold. | `donor`, `platform_admin`, `system` | Notify donor with the consent request [personal, T] and one reminder [personal, T] |
| Consolidated / `consolidated` | On the national list sent to the Ministry in minimised form, with Resolution 202 as the legal basis (GMA-04); waiting for the Minister's order. | Self; Centre; Platform | → `awarded`: the order names the donor and its reference is recorded. → `application_ready`: the order does not name the donor (flag `not_in_order`; a later cycle may nominate again). → `in_progress`: a reversal drops the counter below its threshold before the order, and GMA-04 sends a correction. | `platform_admin`, `system` | Notice to the donor of the transfer to the Ministry within 3 days (ZRU-547 Art. 31; GMA-04) [personal, T]; ceremony list for the award day (RPT-03) |
| Awarded / `awarded` | The title was awarded, recorded with the order reference (GMA-04) or verified from the award certificate (GAM-06). Awarded once; the counters keep counting for other recognition. | Self (the rights after the award, DPR-06); Centre; Platform; Public only in honour lists with the donor's publication consent (CTR-04, PUB-09) | None (terminal). Bedonor never revokes the title; a wrong order reference is corrected by an audited edit. | `platform_admin`, staff verifying a certificate | Notify donor [personal, T]; Faxriy recognition shown on the profile only with consent and never with the official badge design (01 §12.2) |

#### 12.4.2 Invariants

1. Counting follows 01 §12.2 and §12.4: free donations only; whole blood and components in separate counters; cell apheresis counts as components (CNF-54); paid and immune-plasma donations are shown apart and never count; verified historical donations count when free (CNF-54 for donations abroad and before 2014).
2. Up to `application_ready` the state is derived (R-10); `nominated`, `consolidated` and `awarded` are audited actions.
3. Nothing about the donor leaves the platform for the Ministry without the donor's consent to nomination and publication (GMA-04, PRV-01).
4. One nomination per donor per award cycle across all centres (GMA-04 de-duplication).
5. Bedonor never says the title has been awarded before the order or the certificate is recorded, and shows the reward only as the rule of 01 §12.2, computed from `recognition.faxriy.reward_brv_multiple` and `constant.brv_uzs` (R-BEN-02).
6. The title is recorded once (`recognition.faxriy.awarded_once`); after `awarded` no new application-ready prompt is shown.
7. The death cascade (section 15) removes every public trace; what happens to a pending nomination is decided under GMA-04 with the Ministry.

#### 12.4.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Projection | recomputed on every counted donation | Projected date at the current pace |
| Nomination cut-off (`faxriy_progress.nomination_cutoff`) | 1 April for the order presented on the award day (proposed; Ministry to confirm through GMA-04) | Later nominations wait for the next cycle |
| Consent answer (`faxriy_progress.consent_answer_days`, `faxriy_progress.consent_reminder_days`) | 30 days, with a reminder at 14 days (proposed) | `nominated → application_ready` with `nomination_declined` |
| Transfer notice | within 3 days of the export (ZRU-547 Art. 31) | Notice to the donor |
| Award day | `recognition.faxriy.award_day` (14 June, 01 §12.2) | Ceremony lists (RPT-03) |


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


### 12.6 Leaderboard period (`leaderboard_period`, GAM-05 with GMA-03, GMA-07)

A leaderboard period, or season, is a bounded competition window with its own final standings: the calendar-year top list (GAM-05), referral contest periods (GMA-07, V1), league seasons (GRW-03, V2) and campaign challenges that rank participants (GMA-06, V1). Scopes (centre, city, district, mahalla, region, country, organisation) and filters (blood group, component, sex, age) are views of a period, not separate periods. The rolling 12-month and all-time lists have no end and no period object: they always show the current derived standings under the same privacy rules. Happy path: `scheduled → active → finalising → completed → archived`. MVP for the calendar-year list.

#### 12.6.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Scheduled / `scheduled` | Configured with start and end dates, scopes, counting rule, tie rule and any prizes or awards (GMA-03, GMA-07). | Platform; Public when announced | → `active`: the start date. → `cancelled`. | `platform_admin`, `system` | Feed: announcement where configured |
| Active / `active` | Standings accumulate and are recomputed from admitted inputs: verified free donations, or referrals counted after the invitee's second confirmed donation (GRW-01); "your place" is shown even outside the top (GAM-05). | Public (each scope that meets its minimum-participant threshold, never indexed; GMA-03); Self ("your place"); members and organisation leads of an organisation for its scope (ACC-09); Centre (centre scope); Platform | → `finalising`: the end date passes. → `cancelled`: stopped for a coded reason (misconfiguration, league dissolved, abuse). | `system`, `platform_admin` | Counter; start message to the participants of opt-in contests [personal, B] |
| Finalising / `finalising` | The window has ended; standings are provisional while late inputs dated inside the window still arrive (verification of self-reported donations, staff crediting, retroactive claims) and anti-gaming review checks suspicious jumps (GMA-03). | As `active`, labelled provisional | → `completed`: the finalising period ends with no open review, confirmed by the platform admin, or by the system when no review was opened. | `system`, `platform_admin` | Task: anti-gaming review of the leading positions |
| Completed / `completed` | Final standings frozen and published; winners and honour-list entries fixed; awards issued (badges, 12.1; league awards, GRW-03). | Public (final lists under the same privacy rules); Self; Centre; organisation scopes as for `active`; Platform | → `finalising`: re-opened within the correction window after an anti-gaming finding or a reversal that changes award positions. → `archived`: after retention. | `platform_admin`, `system` | Feed: final lists and share cards; Notify winners [personal, B]; badges earned where a definition rewards a placing |
| Cancelled / `cancelled` | Stopped before or during the window for a coded reason; no final standings and no awards. | Platform; Public notice when the period was announced | None (terminal). | `platform_admin` | Notify the participants of opt-in contests [personal, B] |
| Archived / `archived` | Retention end state: personal rows removed or anonymised; aggregate counts kept (PRV-04). | Platform | None (terminal). | `system` | Anonymisation |

#### 12.6.2 Invariants

1. Only donors with the leaderboard opt-in appear (PRV-01); the default display is alias, tier and count, and real name, photo and blood group each need their own toggle (DPR-08).
2. Hide-on-request is executed within 24 hours in every state, including `completed` and archived lists (GAM-05, GMA-03).
3. A scope is shown only when it meets its minimum-participant threshold, and every public breakdown applies cell-size suppression (GMA-03, PUB-09).
4. Only verified free donations count; paid donations never appear (OD-03); self-reported donations count only once verified.
5. Suspended, banned and deceased accounts leave every list at once (USR-04, USR-09); a suspended donor's rows return when the sanction ends, but periods completed in the meantime are not re-opened for them.
6. The counting, tie and "your place" rules of a period are fixed when it becomes `active`; a change needs a new period.
7. Lists are never indexed by search engines and never exported with personal data.

#### 12.6.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Start and end | 00:00 of the start date and 23:59 of the end date (calendar-year list: 1 January to 31 December) | `scheduled → active`, then `active → finalising` |
| Finalising period (`leaderboard_period.finalising_days`) | 21 days: the 14-day crediting and retroactive-claim window plus 7 days of review (proposed) | → `completed` |
| Correction window (`leaderboard_period.correction_window_days`) | 30 days after `completed` (proposed) | Re-opening no longer possible |
| Hide-on-request | 24 hours (GAM-05) | Row hidden |
| Archive (`leaderboard_period.archive_after_days`) | 2 years after `completed` (proposed; PRV-04) | → `archived` |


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


### 15.4 Centre and site cascades

| Trigger | Requests and cases | Appointments, intents and pledges | Roles and staff | Stock, need levels and broadcasts | Records |
|---|---|---|---|---|---|
| `centre: active → suspended` (section 9.1) | Live requests transferred by TRS-02, keeping their coverage state (section 3.4, invariant 2); no new requests | Future appointments and intents stay valid for `centre.suspension_grace_days`, then → `cancelled_by_centre` or `cancelled` with alternatives (reason `centre_unavailable`, SCH-04) unless the centre is reinstated; no new bookings, intents or pledges at its sites | Assignments in the centre's scope → `suspended` (section 10.3); staff keep read and close-out access | Need levels shown as `unknown`; the centre's broadcasts not yet completed → `cancelled` and its active shortage declarations → `closed` (reason `centre_unavailable`) | Unchanged; documents stay verifiable (PUB-10) |
| `centre: → closed` (section 9.1) | Live requests transferred (TRS-02); open replacement cases moved to another centre with hospital consent, or closed | Future appointments and intents cancelled with alternatives (SCH-04); open pledge visits follow their requests | Assignments → `revoked`; former staff lose access | Sites → `closed`; mobile units → `decommissioned`; broadcasts not yet completed → `cancelled`; active shortage declarations → `closed` | Unchanged; pending self-reports naming the centre move to the platform queue (GMA-08) |
| `site: active → temporarily_closed` (section 9.2) | Requests continue at the centre's other sites | Appointments and intents in the period → `cancelled_by_centre` or `cancelled` with one-tap alternatives; pledge visits without a booking told with alternatives | Unchanged | The site's need levels shown as `unknown` | Unchanged |
| `site: → closed` (section 9.2) | Requests continue at the centre's other sites | Future appointments and intents cancelled with alternatives (SCH-04) | Staff scopes moved or ended | Stock and need levels no longer published; mobile-session records move to another site | Past attendances and records keep the site |
| `mobile_unit: → out_of_service` or `→ decommissioned` (section 9.2) | Unchanged | Sessions assigned to the unit get a Task to assign another unit or to cancel through SCH-04, with notices to booked donors and the host | Unchanged | Unchanged | Unchanged |


## 16. Parameters and timer defaults

Every timer and limit of the machines is a parameter `machine.parameter_unit`. This section is the single home of their defaults (00-glossary-and-roles.md §5.5, rule RF-2); medical, legal and recognition values stay in 01-domain-rules.md, and 16.13 only points to the ones the machines read. Times are Asia/Tashkent (rule R-5), and working hours and days follow the centre's settings (ONB-05) and the holiday calendar (CFG-03). Basis: a feature, act or decision named in the machine's section; "product default" for a value this document sets for the PRD phase, which the owner feature confirms or changes in its PRD; "proposed" for a value the machine's section marks as proposed. Section 17 names the owner of every value that is not settled by a source.


### 16.1 Request (`request`, section 3.5)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `request.draft_retention_days` | 7 days after the last edit | Draft deleted | Product default |
| `request.moderation_sla_urgent_minutes` | 60 | Expected time to decision for urgent requests; a breach nudges the centre | Product default (MOD-01, MOD-07) |
| `request.moderation_sla_standard_working_hours` | 8 | Expected time to decision for standard requests; a breach nudges the centre | Product default (MOD-01) |
| `request.escalation_on_call_minutes` | 30 | Urgent request outside moderation hours goes to the on-call centre moderator | Order: OD-06 default; minutes: product default (MOD-07) |
| `request.escalation_regional_minutes` | 60 (once CTR-04 exists) | Goes to the regional coordinator | As above |
| `request.escalation_platform_minutes` | 90 | Goes to a platform moderator, the centre notified | As above |
| `request.needs_changes_timeout_hours` | Urgent 6; standard 48 | `needs_changes → expired`; one reminder at half the timeout | Product default |
| `request.resubmit_window_days` | 7 | Resubmission allowed after a rejection | Product default |
| `request.resubmission_cap` | 2 | Beyond the cap the request enters with `on_hold` | Product default (MOD-01) |
| `request.search_until_default_days` | 7 days after approval, when no needed-by date applies | Default search-until | Product default |
| `request.search_until_max_days` | 30 days after approval | Latest search-until, also for extensions | Product default |
| `request.max_extensions` | 3 | Extensions inside the maximum | Product default |
| `request.still_needed_interval_hours` | Standard 72; urgent 24 | "Still needed?" nudge to the requester | Product default |
| `request.still_needed_before_end_hours` | 24 | Nudge before the search-until date | Product default |
| `request.stale_after_unanswered_nudges` | 2 | Sets the flag `stale` | Product default |
| `request.alert_widening_after_minutes` | Urgent 60; standard 720 (12 hours) without any pledge | Next radius preset or region step | Product default (RSP-05) |
| `request.pledge_notice_daily_cap` | 5 | Pledge notices to the requester beyond the cap go into the daily digest | Proposed (REQ-03) |
| `request.max_live_per_account` | 3 | Further live requests refused; one live request per patient, component and hospital applies in any case | Proposed (REQ-03) |
| `request.reopen_window_hours` | 72 | Re-open after an end state, or after a reversal undoes fulfilment | Product default |
| `request.max_reopens` | 1 | Re-opens per request | Product default |
| `request.crediting_window_days` | 14 | Late credits update counters; `expired` may become `fulfilled` | RSP-04, MOD-03 (retroactive claims within 14 days) |
| `request.requisition_delete_after_days` | 30 | Requisition upload deleted after the end state | PRV-04 |
| `request.archive_after_days` | 90 | `→ archived` | Product default |


### 16.3 Replacement case (`replacement_case`, section 5.3)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `replacement_case.claim_window_days` | 14 after the donation | Later claims refused | SHD-06 |
| `replacement_case.close_reminder_working_days` | 2 after `settled` | Task repeated until the case is closed | Product default |
| `replacement_case.stale_after_days` | 30 without a new link or credit | Task "close or keep" | Product default |
| `replacement_case.lapse_after_days` | 30 in `open` with no link, credit or live request | `→ closed` (reason `lapsed`) | Product default |
| `replacement_case.reopen_window_days` | 7 after `closed` | Re-open for a raised quota of the same admission | Product default |

Fixed rule without a parameter: at 23:59 of the needed-by date with credits below the quota, a Task "extend or close".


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
