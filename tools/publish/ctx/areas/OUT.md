# Foundation extract: OUT — Donor Outreach, Appeals and Recall (area)

_For the consistency pass and overview of area OUT — Donor Outreach, Appeals and Recall (Blood Center Portal; features OUT-01, OUT-02, OUT-03, OUT-04). This file was generated from the five foundation documents in docs/foundations and contains only the sections that concern it. The full documents remain the source of truth: cite them by their own section numbers (for example [02 §7.1], [01 §3.2], [00 §4.6]) exactly as 00 §5.5 requires, and never cite this extract. For a term, state, parameter, role or rule that is not here, grep the full files and read only the matching section rather than reading them end to end (they are 20-50k words each): /Users/st/projects/bedonor/docs/foundations/00-glossary-and-roles.md, /Users/st/projects/bedonor/docs/foundations/01-domain-rules.md, /Users/st/projects/bedonor/docs/foundations/02-lifecycles.md, /Users/st/projects/bedonor/docs/foundations/03-uzbekistan-context.md, /Users/st/projects/bedonor/docs/foundations/04-open-decisions-register.md. Not included here: 00 §7 (index of shared names: every parameter, machine, state, timer, role, class and OD row with its section), 01 §18 (sources), glossary rows of other areas, machines owned by other features, 03-uzbekistan-context.md (read it directly when legal, regional, identity or phone-format facts are needed)._

## Sections included

- 00-glossary-and-roles.md: How to use this document; 1.3 Markers used in this document; 1.4 Language and spelling rules for this document; 2.1 People and parties (matching rows only); 2.4 Blood groups, phenotypes and compatibility (matching rows only); 2.8 Stock, need and shortage; 2.10 Growth, organisations and events (matching rows only); 2.11 Messages and channels; 2.12 Privacy, consent and data protection (matching rows only); 2.17 Words to avoid; 3.1 How to use the personas; 3.2 Persona index; 3.4 P2 — Regular donor on the way to the Faxriy title; 3.10 P8 — Director of a regional station; 4.1 How roles work; 4.2 Identity levels; 4.3 Role catalogue; 4.4 Designations; 4.5 Names used in the inventory and retired actor codes; 4.6 Permission matrix (rows and notes that mention OUT-01, OUT-02, OUT-03, OUT-04); 4.7 Segregation of duties and access safeguards; 5.1 Message sensitivity classes; 5.3 Degraded connection and paper fallback for BCP PRDs; 5.4 Citing legal sources; 5.5 Referencing open decisions, parameters and lifecycle states; 5.6 Wording rules
- 01-domain-rules.md: How to use this document; 1. Conventions and sources
- 02-lifecycles.md: How to use this document; 1. Conventions shared by all lifecycles; 2. Lifecycle index and object links; 3. Blood request (`request`, SHD-04); 4. Pledge (`pledge`, sub-lifecycle of the request; RSP-03, RSP-04, MOD-03); 8.1 Donor status (`donor_status`, DPR-02, reading RUL-02, DEF-01, ACC and SAF-04); 8.2 Next-eligible-date derivation (RUL-02) as it affects status; 10.2 Phone, Telegram and identity verification (`phone_verification`, `telegram_link`; sub-lifecycles of the account; ACC-02, ACC-05, reading ACC-03 and ACC-04); 14.2 Shortage declaration (`shortage`, OUT-03 with CNT-03, CNT-05); 14.3 Broadcast, including shortage appeals (`broadcast`, NTF-05 with OUT-01); 15.1 Rules for every cascade; 16.1 Request (`request`, section 3.5); 16.2 Pledge (`pledge`, section 4.3); 16.13 Rule-profile parameters that the machines read; 17 Open items (matching rows only)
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
| **Lapsed donor** (uzoq vaqt topshirmagan donor / выбывший донор) | A repeat donor whose last verified donation is older than the lapse threshold in `01-domain-rules` (`eligibility.lapsed_after_months` [01 §4.1]; the donor-status flag `lapsed` in `02-lifecycles`). Treated like a first-time donor for the questionnaire variant and targeted by win-back and recall campaigns. | `LCY-03`, `OUT-04`, `RUL-05` |

_(40 rows that do not concern this extract are omitted; see the full document)_


### 2.4 Blood groups, phenotypes and compatibility

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Rh-negative donor** (rezus-manfiy donor / резус-отрицательный донор) | A donor whose RhD is negative; a scarce segment for appeals, recall and the rare registry. | `OUT-01`, `DEF-08` |

_(12 rows that do not concern this extract are omitted; see the full document)_


### 2.8 Stock, need and shortage

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Stock level** (zaxira darajasi / уровень запаса) | The count or days of supply per site, product and group in status buckets (untested or quarantine, available, reserved, issued) with a mandatory last-updated time. Raw counts stay internal; only the derived need level is published. | `STK-01` |
| **Days of supply** (zaxira kunlari / дни запаса) | Stock expressed as days of average daily issue; the average daily issue per site and product is configured until real issue data exists. | `STK-01` |
| **Stale stock data** (eskirgan zaxira ma'lumoti / устаревшие данные о запасе) | Stock not updated within the freshness window (`need_level.stale_after_hours` [02 §16]); staff get reminders and the published need level falls back to "unknown". | `STK-01`, `STK-02` |
| **Need level** (ehtiyoj darajasi / уровень потребности) | The published per-group signal: critical, needed, sufficient or unknown, derived from available-stock bands or set manually (also from the staff bot), shown with its freshness. Also called the traffic light (svetofor / донорский светофор). | `STK-02`, `PUB-03` |
| **Urgent need** (shoshilinch ehtiyoj / срочная потребность) | A general phrase, not a state. PRDs write "critical need level" for stock, "urgent request" for a request with the "urgent (hours)" level, or "shortage declaration" for a declared shortage. | `STK-02`, `REQ-01`, `OUT-03` |
| **Shortage declaration** (tanqislik e'loni / объявление дефицита) | A centre's declaration of a shortage for a group or component with a level and an expiry: it proposes extra slots or walk-in bands, publishes a banner and sends a capped appeal; escalates to the regional coordinator and, once available, to a national alert. Its states are in `02-lifecycles`. | `OUT-03` (V1) |
| **Shortage appeal** (shoshilinch murojaat / срочный призыв) | The message sent to eligible donors of the needed group under a shortage declaration, within the contact budget; donors who opted in for their own group are exempt from caps. | `OUT-03`, `SHD-08` |
| **National shortage alert** (milliy tanqislik ogohlantirishi / национальное оповещение о дефиците) | A shortage declared at national level with levels, regions, pre-agreed hospital and donor actions and outcome tracking. | `CNT-03` (V1) |
| **Mass-casualty emergency mode** (favqulodda vaziyat rejimi / режим чрезвычайной ситуации) | A declared regional emergency that switches to pre-agreed rules: lifted contact caps for specified groups, staggered call-ups, queue tickets, a public status page and a stand-down message. | `CNT-05` (V1) |
| **Shelf life** (yaroqlilik muddati / срок годности) | How long a component may be stored; drives expiry clocks and urgency (values in `01-domain-rules`). | `SHD-03`, `STK-04` |
| **Unit traceability** (dozalarni kuzatish / прослеживаемость доз) | Linking unit identifiers to donations with statuses quarantine, available, reserved, issued, used, discarded or withdrawn. | `STK-05` (V1) |
| **Issue event** (berish hodisasi / выдача) | The recorded issue of units to a hospital or city on a date (a batch-level event for centres without a BECS); it drives impact messages. | `STK-05`, `LCY-04` |
| **Discard** (yaroqsiz deb chiqarish / списание) | Recording that a unit was destroyed (expiry, positive test, quarantine not released); when no unit of the donation remains and none was released, the donation's processing state becomes `donation_processing.discarded`. Recognition is unaffected. | `STK-04`, `DEF-04`, [02 §7.3] |
| **Fractionation** (fraksiyalash / фракционирование) | Industrial processing of plasma into medicinal products; plasma whose donor never returns may go to fractionation or discard after the quarantine deadline. | `DEF-04` |
| **Demand-based capacity controls** (ehtiyojga qarab sig'imni boshqarish / управление записью по потребности) | Caps or priority per group and sex derived from stock and demand, with "please wait until we contact you" segments explained in the product. | `SCH-02` (V1) |


### 2.10 Growth, organisations and events

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Campaign** (kampaniya / кампания) | Ambiguous on its own; PRDs always qualify it: national campaign (an entry of the national campaign calendar such as 14 June or Donor Week, `CNT-03`), virtual campaign (an event type, `GRW-04`) or recall campaign (a centre's outreach campaign, `OUT-04`). | `CNT-03`, `GRW-04`, `OUT-04` |

_(18 rows that do not concern this extract are omitted; see the full document)_


### 2.11 Messages and channels

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Channel** (aloqa kanali / канал связи) | A route by which Bedonor reaches or serves a person: web, Telegram bot, Telegram mini app, SMS, email, voice (V2) and, for staff, the staff bot. The desk is the person-to-person channel. The five channels of a DON channel matrix are fixed in section 5.2. | `NTF-01`, section 5.2 |
| **Telegram bot** (Telegram bot / Telegram-бот) | The official donor bot: onboarding and linking with /start and contact sharing, notifications with inline buttons and, from V1, conversational flows. It writes only after the person presses Start and every message carries the official-handle footer; once linked it is the default notification channel. | `BOT-01`..`BOT-03`, `BOT-05`, [03 §6] |
| **Telegram mini app** (Telegram mini-ilovasi / мини-приложение Telegram) | The donor portal opened inside Telegram from a bot deep link and signed in from Telegram launch data without a separate login. At MVP it is the responsive web portal inside Telegram; parity and the inbox arrive at V1. | `BOT-04` |
| **Staff bot** (xodimlar boti / бот для сотрудников) | The Telegram bot for invited centre staff ("lite centre mode"): moderation buttons, donation confirmation by QR code or PINFL with an outcome code, the one-tap need level, SLA nudges and planned-arrival lists. Every action is the same audited operation as in the Blood Center Portal, scoped by role and site. | `ONB-06`, section 5.3 DP-4 |
| **Regional channel** (hududiy Telegram kanali / региональный Telegram-канал) | A public Telegram channel that the platform runs for a region or city. It posts approved anonymised requests, shortage banners, mobile-session schedules and a weekly needs digest, and edits or deletes a post when the state behind it changes so that forwarded copies stop recruiting. | `NTF-06` (V1), [03 §6] |
| **Official handle** (rasmiy akkaunt nomi / официальный аккаунт) | The verified Telegram usernames and channel names of Bedonor, printed in the footer of every bot message and on public pages so that people can tell the service from look-alike bots (section 2.14 Impersonation). | `BOT-01`, `SAF-01`, `PUB-01` |
| **In-app inbox** (ilova ichidagi xabarlar qutisi / входящие сообщения в приложении) | The message history on the web and in the mini app, with read state and deep links that reopen actions such as confirm or claim. It keeps every message even when Telegram or SMS delivery failed, and it is where health-class messages are read. | `NTF-04` (V1), section 5.1 |
| **Notification cascade** (xabar yetkazish ketma-ketligi / каскад доставки уведомлений) | The delivery order for one message: Telegram first, SMS as the fallback and the in-app inbox always, with delivery status, retries, deduplication and suppression for numbers that are dormant or marked foreign and for deceased users. | `NTF-01`, [02 §1.5] |
| **Message template** (xabar shabloni / шаблон сообщения) | The approved, versioned text of one message in four languages, with per-channel variants, a GSM-7 Latin SMS variant and exactly one sensitivity class, non-emotive by default. Every outbound message uses a template; `NTF-03` assigns the template keys. | `NTF-03`, `CFG-05`, section 5.1 |
| **Sensitivity class** (xabarning maxfiylik toifasi / класс чувствительности сообщения) | The class every message template carries: `public`, `personal` or `health`. It decides what the message may say and which channels may carry its content (section 5.1). It is not the confidentiality class of a deferral reason (section 2.5), although that class decides the sensitivity class of a deferral notice. | `NTF-03`, section 5.1 |
| **Transactional message** (majburiy xizmat xabari / транзакционное сообщение) | A message about the person's own transaction, such as a one-time code, a booking, a decision or a cancellation by the centre. It is always delivered, cannot be switched off and sits outside the contact budget; side effects mark it "T". | `NTF-01`, `NTF-02`, section 5.1 MS-2 |
| **Budgeted message** (limitga kiruvchi xabar / сообщение в рамках лимита) | A message that counts against the shared contact budget in one budget class (urgent request alerts, shortage appeals, recall, promotional) and obeys quiet hours and digests; side effects mark it "B" with its budget class. | `SHD-08`, section 5.1 MS-2 |
| **Contact budget** (aloqa limiti / лимит контактов) | The single per-donor rule that caps budgeted messages per budget class, applies quiet hours and digest mode, lists the exemptions (saved or subscribed requests, family invitations, own-group shortage opt-in, transactional messages), routes a match to a visible staff list when a cap is exhausted, holds per-centre monthly SMS budgets and allows a logged emergency override. Its values are configuration in `CFG-05`, not rule-profile parameters. | `SHD-08`, `CFG-05`, `OUT-02` |
| **Quiet hours** (sokin soatlar / тихие часы) | The local hours (Asia/Tashkent) in which budgeted messages wait until morning; transactional messages are not held. | `SHD-08`, `NTF-01`, [02 R-5] |
| **Digest** (jamlanma xabar / дайджест) | One message that bundles several budgeted notices, for example new pledges or needs, instead of sending each one. | `SHD-08`, [02 §3.1] |
| **Fan-out** (so'rov bo'yicha xabar tarqatish / рассылка оповещений по запросу) | The staged sending of request alerts to matched donors when a request is approved, widening the radius when no pledges arrive. Each stage is a system broadcast of purpose `request_alert`. | `RSP-05`, [02 §3.1], [02 §14.3] |
| **Broadcast** (ommaviy xabar / массовая рассылка) | One send of one message to an audience built in the only audience builder, with a purpose and its budget class: request alert, shortage appeal, recall or campaign. Two-person approval applies above a recipient threshold, for national scope and for an emergency override, and delivery is staged with abort. Its states are `broadcast` in `02-lifecycles`. | `NTF-05`, `OUT-01`, [02 §14.3] |
| **Audience segment** (auditoriya segmenti / сегмент аудитории) | A saved or ad-hoc selection of donors by blood group and Rh, phenotype, region or district, eligibility date, last donation, donation types, programme qualification, consent and availability. Segments are defined only in `NTF-05` and reused by centres and administrators. | `NTF-05`, `RPT-02`, `OUT-01` |
| **Seed list** (sinov ro'yxati / тестовый список) | The internal list of staff numbers and chats to which a broadcast or template is test-sent before release. | `NTF-05`, `OUT-01` |
| **Emergency override** (favqulodda cheklovni olib tashlash / экстренное снятие лимитов) | The logged lifting of contact-budget caps for named groups in a declared mass-casualty emergency or another approved case, invoked only by the roles that section 4.7 SG-12 names. | `SHD-08`, `CNT-05`, section 4.7 |
| **Masked contact relay** (yashirin aloqa / маскированная связь через бота) | Contact between a donor and a requester through the bot in which neither side sees the other's number or handle, open from the pledge until shortly after the visit unless the donor opts in to share a number. | `SAF-01`, `RSP-03`, [02 §4.2] |
| **Deep link** (chuqur havola / глубокая ссылка) | A link or QR code that opens one screen of the web portal, mini app or bot, such as a request, a booking or a message behind sign-in. A health-class notice by bot or SMS consists of a neutral line and a deep link. | `BOT-01`, `NTF-03`, section 5.1 |
| **Short code** (qisqa kod / короткий код) | A short code for a request, replacement case, walk-in intent or event that a person can type, say at the desk or show as a QR code. | `MOD-06`, `REQ-05`, `SHD-07` |
| **Neutral notice** (neytral xabar / нейтральное уведомление) | Fixed wording that carries no medical or personal detail: toward third parties ("a donor cannot come", "one donor could not donate today") and as the bot or SMS body of a health-class message ("you have a new message"). | section 5.1 MS-3, [02 R-12] |
| **Preference centre** (xabar sozlamalari / настройки уведомлений) | The person's per-purpose and per-channel message choices, language, the STOP keyword and opt-ins such as "ask me anyway for my group". Transactional messages cannot be switched off. | `NTF-02` |
| **Voice channel** (ovozli kanal / голосовой канал) | Automated voice calls (IVR) for urgent appeals, appointment confirmation, eligible-again notices and voice codes, under the same caps, sensitivity rules and audit as SMS. | `NTF-07` (V2) |


### 2.12 Privacy, consent and data protection

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Minimum disclosure** (minimal oshkor qilish / минимальное раскрытие) | Showing each person only what their role and purpose need: purpose prompts and logging on registry searches, no export of contact data, calls through the in-app dialler or the bot relay, rate-limited record views and watermarked printouts. | `PRV-02`, `OUT-02`, section 4.7 SG-8, [02 R-12] |

_(27 rows that do not concern this extract are omitted; see the full document)_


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


### 3.10 P8 — Director of a regional station

Dr Farhod, 57, is director of the regional station of Namangan viloyati and is accountable to the Ministry of Health and the RBTC for collection, testing and issue in the region. He signs the platform agreement for the station and shares the centre administrator role with his deputy, who does the daily administration.

| Aspect | Detail |
|---|---|
| Goals | Reaching the region's share of the PP-19 targets; less dependence on replacement donors; stable stock; staff who actually use the system; numbers he can defend at the Ministry; no scandal (a leak, a scam, an angry family on social media); a predictable SMS bill. |
| Context | Digital maturity in the network is low [03 §2]; paper registers continue. The station is probably Bedonor's donor system of record (`OD-13`) and the operator of its medical records (`OD-14`), while the form of consent and cross-centre visibility are still open (`OD-09`, `OD-05`). Comparison tables reach the Ministry from V1 (`ANA-03`), and a regional coordinator sits above him from V1 (`CTR-04`). |
| Channels | Blood Center Portal on his office computer; Telegram for summaries and escalations; meetings, phone and printed reports. |
| Pain points | Double work during the transition; staff resistance; being compared on incomplete data; onboarding effort (exclusions first, `DNR-07`); the SMS budget; legal exposure as an operator of medical data. |
| Features touched | MVP: `ONB-01`, `ONB-02`, `ONB-03`, `ONB-04`, `ONB-05`, `ACC-08`, `PRA-03`, `CTR-05`, `SCH-01`, `STK-01`, `STK-02`, `RPT-01`, `RPT-05`, `DNR-07`, `OUT-01`, `MOD-07`, `SHD-08`. V1: `RPT-02`, `RPT-03`, `OUT-03`, `OUT-04`, `SCH-02`, `SCH-05`, `DRV-01`, `CTR-04`, `ANA-03`, `PRA-06`, `GMA-04`. V2: `RPT-04`, `HOS-05`. |
| Roles | `centre_admin` for the whole centre; the authorised-signatory designation (section 4.4). |
| Design cues | Show the freshness and completeness of the data next to every number; delegate without losing oversight; onboarding as a checklist with a go-live gate. |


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
| M16 | Write staff notes, operational flags and contact-log entries (`DNR-09`, `OUT-02`) | none | none | none | none | none | full | none | full | none | none | full | full | full | none | none | none | none | none | none | none |
| M35 | Outreach: composer, call lists, cap-exhausted matches, recall campaigns and call-ups, shortage declarations and appeals (`OUT-01`..`OUT-04`) | none | none | none | none | none | none | none | none | none | read | read | full | full | read | none | none | none | none | none | none |

_(23 rows that do not concern this extract are omitted; see the full document)_

**Admin Portal (ADM).** Capabilities of the platform operator, regional coordinators and centre administrators acting on national objects.

_(table omitted: no rows concern this extract; see the full document)_

**Notes to the matrix.**

- M16: Medical notes are written by physicians only (proposed); the deceased flag starts `USR-09`; a suspected duplicate goes to `USR-02` as a merge request.
- M35: Registry search stays within the `PRV-02` scope with a purpose prompt and no export of numbers (`OUT-02`); centre approval rules apply (outreach approver, section 4.4); the contact budget applies (`SHD-08`). `centre_inventory` may prepare a shortage draft from stock data for a declarer; from V1 `regional_coordinator` declares regional-scope shortages and composes regional broadcasts, and national alerts and broadcasts belong to M55 ([02 §14.2], [02 §14.3], `OUT-03`, `CTR-04`).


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


## 10. Accounts and staff

Section 10 covers the sign-in identity every person uses and the roles granted on top of it. The account (10.1) answers whether the person may sign in and use the platform at all; the phone binding and the Telegram link (10.2) answer whether the platform can reach the person safely and whether the number is still theirs; the identity level (section 8.4) answers how sure the platform is who the person is; a role assignment (10.3) answers what the person may do for a centre, region, organisation or the platform. None of these carries medical meaning: eligibility, deferral and screening live in sections 7 and 8, and no account or role state ever decides whether a person may donate at a centre (R-11). In this section "holder" means the person an account or assignment belongs to, whichever actor code of section 1.3 they act under.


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
| OI-17 | Need-level, shortage and broadcast timers and the shortage level scale (three levels modelled on NHSBT) | Section 16.12; section 14.2 | STK-02, OUT-03, CNT-03, CNT-05, NTF-05 | 14, 16.12 |
| OI-23 | Need-level floor of `needed` while a shortage declaration is active | Floor applies | STK-02 with OUT-03 | 14.1.2 |

_(23 rows that do not concern this extract are omitted; see the full document)_

### 17.2 Decisions and confirmations owned elsewhere

_(table omitted: no rows concern this extract; see the full document)_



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
