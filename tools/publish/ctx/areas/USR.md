# Foundation extract: USR — User Administration and Support (area)

_For the consistency pass and overview of area USR — User Administration and Support (Admin Portal; features USR-01, USR-02, USR-03, USR-04, USR-05, USR-06, USR-07, USR-08, USR-09). This file was generated from the five foundation documents in docs/foundations and contains only the sections that concern it. The full documents remain the source of truth: cite them by their own section numbers (for example [02 §7.1], [01 §3.2], [00 §4.6]) exactly as 00 §5.5 requires, and never cite this extract. For a term, state, parameter, role or rule that is not here, grep the full files and read only the matching section rather than reading them end to end (they are 20-50k words each): /Users/st/projects/bedonor/docs/foundations/00-glossary-and-roles.md, /Users/st/projects/bedonor/docs/foundations/01-domain-rules.md, /Users/st/projects/bedonor/docs/foundations/02-lifecycles.md, /Users/st/projects/bedonor/docs/foundations/03-uzbekistan-context.md, /Users/st/projects/bedonor/docs/foundations/04-open-decisions-register.md. Not included here: 00 §7 (index of shared names: every parameter, machine, state, timer, role, class and OD row with its section), 01 §18 (sources), glossary rows of other areas, machines owned by other features, 03-uzbekistan-context.md (read it directly when legal, regional, identity or phone-format facts are needed)._

## Sections included

- 00-glossary-and-roles.md: How to use this document; 1.3 Markers used in this document; 1.4 Language and spelling rules for this document; 2.1 People and parties; 2.13 Accounts, identity and access; 2.14 Trust, safety and moderation (matching rows only); 2.16 Portals, reporting and operations (matching rows only); 2.17 Words to avoid; 3.1 How to use the personas; 3.2 Persona index; 3.11 P9 — Platform administrator; 3.12 P10 — Platform moderator and support agent; 4.1 How roles work; 4.2 Identity levels; 4.3 Role catalogue; 4.4 Designations; 4.5 Names used in the inventory and retired actor codes; 4.6 Permission matrix (rows and notes that mention USR-01, USR-02, USR-03, USR-04, USR-05, USR-06, USR-07, USR-08, USR-09); 4.7 Segregation of duties and access safeguards; 5.1 Message sensitivity classes; 5.4 Citing legal sources; 5.5 Referencing open decisions, parameters and lifecycle states; 5.6 Wording rules; 6.2 Proposed items (matching rows only)
- 01-domain-rules.md: How to use this document; 1. Conventions and sources
- 02-lifecycles.md: How to use this document; 1. Conventions shared by all lifecycles; 2. Lifecycle index and object links; 7.2 Donation record verification (`donation`, SHD-05); 8.4 Identity level (`identity_level`, ACC-03 with ACC-04); 10.1 User account (`account`, ACC-01 with ACC-05, ACC-06, USR-04, USR-09); 10.2 Phone, Telegram and identity verification (`phone_verification`, `telegram_link`; sub-lifecycles of the account; ACC-02, ACC-05, reading ACC-03 and ACC-04); 10.3 Staff role assignment (`role_assignment`, ACC-08); 11.1 Drive request (`drive_request`, DRV-01); 12.5 Milestone award delivery (`milestone_award`, GAM-04); 12.6 Leaderboard period (`leaderboard_period`, GAM-05 with GMA-03, GMA-07); 13.2 Sanction (`sanction`, SAF-04, applied by USR-04 and TRS-01); 13.3 Appeal against a decision (`appeal`, SAF-04 with MOD-01 and TRS-02); 15.1 Rules for every cascade; 15.2 Account cascades; 16.8 Accounts and staff (section 10); 16.13 Rule-profile parameters that the machines read; 17 Open items (matching rows only)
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
| **User** (foydalanuvchi / пользователь) | Any person with a Bedonor account. PRDs use the specific role or party instead (donor, requester, staff member) except when describing account mechanics that apply to everyone. | `ACC-01`, section 4 |
| **Guest** (mehmon / гость) | A person using Bedonor without signing in: public web pages, the public request board, the eligibility self-check, regional Telegram channels and the bot before linking. A guest can submit a blood request with a verified phone and claim it later (guest request). | `PUB-*`, `ELG-01`, `REQ-01`, role `guest` |
| **Donor** (donor / донор) | A person who gives or intends to give blood or blood components voluntarily for medical use and holds a donor profile on Bedonor. The legal definition is "a natural person who voluntarily gives part of his or her blood and its components for medical needs" (Law 402-II Art. 2). Donor registration is blocked under 18. | `DPR-01`, `ACC-01`; Law 402-II Arts. 2, 9 |
| **Prospective donor** (bo'lajak donor / потенциальный донор) | A registered donor with no verified donation in the ledger yet. Shown as the "never donated" home state and the lowest tier. | `DPR-02`, `GAM-02` |
| **First-time donor** (birinchi marta topshiruvchi donor / первичный донор) | A donor attending to donate who has no verified donation in the ledger and declared none made before joining. First-time rules apply: the first-time questionnaire variant, first-time age caps, over-60 first-timers only at fixed sites, express ABO/Rh typing at the first visit, and the blood-group reveal afterwards. | `RUL-04`, `RUL-05`, `DNR-03`, `DPR-05`, `LCY-03` |
| **Repeat donor** (takroriy donor / повторный донор) | A donor with at least one previous verified donation. Uses the regular ("since your last donation") questionnaire variant unless lapsed. | `RUL-05` |
| **Lapsed donor** (uzoq vaqt topshirmagan donor / выбывший донор) | A repeat donor whose last verified donation is older than the lapse threshold in `01-domain-rules` (`eligibility.lapsed_after_months` [01 §4.1]; the donor-status flag `lapsed` in `02-lifecycles`). Treated like a first-time donor for the questionnaire variant and targeted by win-back and recall campaigns. | `LCY-03`, `OUT-04`, `RUL-05` |
| **Active donor (statistic)** (faol donor, statistika / активный донор, статистика) | A donor with at least one verified donation in the last 12 months, used only in reports and analytics. Not the same as the Regulation 2556 donor category "active" (see 2.3). | `RPT-02`, `ANA-01` |
| **Regular donor** (doimiy donor / регулярный донор) | A status, not a category: granted when the donor's free donations reach the regular-donor threshold within the counting window (three in 12 months by default: `recognition.regular_donor.min_donations_count`, `recognition.regular_donor.window` [01 §12.1]) and lapsing when they drop below it. It carries the PP-348 entitlement of free blood for the donor and close relatives during inpatient treatment. Whether replacement donations count is open decision `OD-02` (default: they count). Bedonor counts a rolling window by default (CNF-53); whether PP-348 means a rolling 12 months or a calendar year is (unverified). Its states are `regular_donor_status` in `02-lifecycles`. | `GAM-07`, `CFG-03`, `OD-02`; PP-348 |
| **Faxriy donor** (O'zbekiston Respublikasi faxriy donori (legal) / Почётный донор Республики Узбекистан) | The state title "Honorary donor of the Republic of Uzbekistan", awarded once by order of the Minister of Health, usually presented on 14 June, to a person with at least 40 free whole-blood donations or at least 60 free component donations. Paid donations never count. Bedonor tracks progress and supports nomination; it does not award the title. Also called honorary donor; PRDs write "Faxriy donor". | `GAM-06`, `RPT-03`, `GMA-04`; Law 402-II Art. 21; Resolution 202; ZRU-1041 |
| **Replacement donor** (qarindosh donor (research) / замещающий донор) | A donor who donates for a replacement case, recorded at check-in with a relation to the patient (relative, acquaintance or unknown). A replacement donation is a free donation unless the centre records otherwise. | `SHD-06`, `DNR-01`, `MOD-02` |
| **Rare donor** (noyob fenotipli donor / донор редкого фенотипа) | A donor in the rare phenotype registry because of a rare antigen profile (for example Rh-negative and Kell-negative together, rare antigen combinations, HLA-typed platelet donors) who consented to emergency call-ups. | `DEF-08` |
| **Dependant** (qaramog'idagi shaxs / подопечный) | A person without a smartphone (for example an elderly parent) whose donor profile is created and managed by a verified relative. The profile is keyed on the dependant's own PINFL or document; the dependant presents their own document at the desk and can later claim the profile. | `DPR-09` (V1) |
| **Proxy** (ishonchli vakil / доверенное лицо) | The verified account that manages a dependant's profile: books, receives reminders, documents and recognition messages on the dependant's behalf. The proxy's own ledger and the dependant's ledger stay separate. | `DPR-09` (V1), role `family_proxy` |
| **Pre-member** (bo'lajak donor a'zo / предучастник) | A 16-17-year-old with a minimal account created with parental written consent: no health data, no leaderboards, a countdown to eligibility at 18, then conversion to a donor account with fresh consent. | `LCY-05` (V2) |
| **Patient** (bemor / пациент) | The person under treatment for whom a blood request or a replacement case exists. Bedonor identifies the patient by an anonymised patient ID; a name or photo appears only with explicit consent (see 2.12 Publication consent). Diagnosis is never required. | `REQ-01`, `SHD-06`, `PRV-05` |
| **Recipient** (retsipiyent / реципиент) | A person who receives a transfusion. Bedonor does not record transfusions; in PRDs "recipient" appears only in the portal name and in donor-facing explanations. For the person a request is about, write "patient"; for the person who manages the request, write "requester". | Portal name; `donorsearch` |
| **Requester** (so'rov muallifi / автор запроса) | The person or unit that creates and manages a blood request: the patient, a relative, a legal representative, an organisation whose type allows request authoring, centre staff at the desk, or (V1) a verified hospital department. A guest who claims a submitted request becomes its requester. | `REQ-01`, `REQ-03`, `MOD-06`, `HOS-03`, role `requester` |
| **Representative of the patient** (bemor vakili / представитель пациента) | A requester acting for a patient on one of the legal bases in `PRV-05`: the patient's own consent (confirmed by a one-time code to the patient's phone), legal representation of a minor or an incapacitated adult, or authoring by a verified hospital department. The requester attests to the basis and is told the consequences of a false statement. | `PRV-05` |
| **Legal representative** (qonuniy vakil / законный представитель) | A parent, guardian or other person who represents a minor or an incapacitated adult by law. A legal representative may post a request and consent to the publication of a name or photo, never of a minor's photo on public surfaces. | `PRV-05`; Health Law 265-I |
| **Relative** (qarindosh / родственник) | A family member of the patient or donor. Used for the relation recorded for replacement donors and for invitees. For the PP-348 free-blood entitlement the close relatives are the parents, spouse, children, brothers and sisters and the spouse's parents (PP-348 item 4(в); `recognition.regular_donor.relatives` [01 §12.1]). | `SHD-06`, `GAM-07` |
| **Contact person** (aloqa uchun shaxs / контактное лицо) | The person named on a request whom the centre may call; recorded with relationship and legal basis. Donors never see the contact person's number until the contact rules of `RSP-03` allow it. | `REQ-01`, `RSP-03` |
| **Delegate** (vakolat berilgan qarindosh / доверенный родственник) | Another relative to whom the requester hands over the management of a request; the delegate must accept at identity level 1. | `REQ-03` |
| **Invitee** (taklif qilingan shaxs / приглашённый) | A person who opened a family invitation link or short code for a request. Invitees can plan or pledge before public fan-out; after closure they enter the requester conversion journey. | `REQ-05`, `REQ-08` |
| **Organisation** (tashkilot / организация) | A company, university, college, mahalla committee, NGO, Red Crescent branch, military unit or sports club with a profile, a verified status and members. The organisation type decides which features it may use: teams, drives, volunteer pools, request authoring. | `ACC-09` (V1), `USR-05` |
| **Organisation lead** (tashkilot rahbari / руководитель организации на платформе) | The person who runs an organisation's presence on Bedonor: manages members, requests drives and, under a confidentiality undertaking, sees the roster for its events. The inventory calls this person "organisation coordinator". | `ACC-09`, `DRV-01`, `DRV-04`, role `org_lead` |
| **Team champion** (jamoa sardori / капитан команды) | The donor who creates and manages a team. | `GRW-02` (V1), role `team_champion` |
| **Event volunteer** (tadbir ko'ngillisi / волонтёр акции) | A person who works a shift at a mobile session or drive (registration desk, navigation, refreshments, photo, Telegram outreach) without medical tasks. | `DRV-08` (V1), role `event_volunteer` |
| **Ambassador** (elchi / амбассадор) | A donor enrolled in the ambassador programme who runs recruitment initiatives (lectures, meetups, mentoring) and reports "people brought". | `GRW-07` (V2) |
| **Centre staff** (markaz xodimi / сотрудник центра) | A person holding at least one centre role (section 4) at a blood centre or one of its sites. Staff accounts are invited, accept a confidentiality undertaking and always use a second factor. | `ONB-04`, `ACC-08` |
| **Registrar** (registrator / регистратор) | The centre staff member at the desk who identifies donors, checks them in, records category and relation, creates walk-in records and desk requests. Also called desk operator. | `DNR-01`, `MOD-06`, role `centre_registrar` |
| **Centre physician** (markaz shifokori / врач центра) | The licensed physician who makes the medical decisions of a visit: accept, defer, refer, override a rule with justification, reinstate. The rules engine is advisory until the physician records a decision. | `DNR-02`, `DEF-01`, `RUL-*`, role `centre_physician` |
| **Physician in charge** (mas'ul shifokor / ответственный врач смены) | The centre physician designated to sign off a site's daily close-out. A designation, not a separate role. | `RPT-05`, section 4.4 |
| **Moderator** (moderator / модератор) | Ambiguous on its own; PRDs always qualify it. A centre moderator reviews blood requests addressed to the centre (role `centre_moderator`); a platform moderator works the operator's global moderation queue, oversees requests nationally and is the last after-hours escalation step (role `platform_moderator`). | `MOD-01`, `MOD-07`, `TRS-01`, `TRS-02` |
| **On-call moderator** (navbatchi moderator / дежурный модератор) | A centre moderator on the centre's after-hours rota who receives escalated urgent requests first. A designation on the role assignment. | `MOD-07`, `OD-06` |
| **Regional coordinator** (hududiy koordinator / региональный координатор) | A person with an aggregated view of all centres in one viloyat who acts as the second after-hours escalation step, hears appeals of centre rejections and coordinates cross-centre cases. | `CTR-04` (V1), role `regional_coordinator` |
| **Hospital transfusiologist** (transfuziolog / врач-трансфузиолог) | A hospital physician responsible for transfusion in a hospital; states the replacement quota, verifies cases by phone and, from V1, may act as a hospital department user. Not a platform role by itself. | `HOS-01`..`HOS-04`, persona P5 |
| **Treating physician** (davolovchi shifokor / лечащий врач) | The physician responsible for the patient's care. Moderators may call the treating physician's callback number from the hospital directory to verify a request; from V1 the treating physician can attest a department request. | `HOS-01`, `HOS-02`, `MOD-01` |
| **Hospital department user** (shifoxona bo'limi foydalanuvchisi / пользователь отделения больницы) | A verified representative of a clinical department with an account (V1): posts and manages the department's requests, confirms that a patient case exists and follows credited units and remaining quota. | `HOS-02`..`HOS-04`, role `hospital_dept_user` |
| **Platform operator** (platforma operatori / оператор платформы) | The legal entity that runs Bedonor, employs the platform roles of section 4 and is the operator of the account, request, pledge and recognition data sets by default (`OD-14`). Its legal name and form are not settled in the research (unverified). | `OD-12`, `OD-14`, `PRA-*` |
| **Partner** (hamkor / партнёр) | A business or institution that provides non-cash offers to donors or funds transport for donors. Partners never receive donor health data. | `GRW-06` (V1), `GRW-10` (V2), `GMA-05` |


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
| **Sanction** (sanksiya / санкция) | One restriction on one account under the single model of `SAF-04`: a warning, a cooling-off, a suspension or a ban, each with a reason code, the actions it blocks, a start and, except for a ban, an end. Its states are `sanction` in `02-lifecycles`. | `SAF-04`, `USR-04`, [02 §13.2] |
| **Suspension** (hisobni vaqtincha to'xtatish / приостановка учётной записи) | A sanction that limits the account to its own data, documents, data rights and the appeal route until its end date and starts the suspension cascade. | `USR-04`, [02 §10.1], [02 §15] |
| **Ban** (hisobni doimiy bloklash / бессрочная блокировка) | A permanent sanction for fraud, scams, impersonation, harassment or ban evasion. While it stands the phone, the PINFL or document and known devices are refused for new registrations; it always needs a second reviewer. | `USR-04`, `TRS-03`, [02 §13.2] |
| **Verified mark** (tasdiqlangan belgi / отметка «проверено») | The mark shown on a verified organisation, hospital department or official channel. Requesters and the public never see a person's identity level, only this mark where `SAF-01` and `DPR-08` define it. | `SAF-01`, `USR-05`, `DPR-08` |

_(17 rows that do not concern this extract are omitted; see the full document)_


### 2.16 Portals, reporting and operations

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Support inbox** (yordam xizmati murojaatlari / обращения в службу поддержки) | The support contact routes from launch (Telegram support chat, email, web form) with ticket IDs, worked by support agents. | `USR-06` |
| **Support console** (yordam xizmati konsoli / консоль поддержки) | The support agent's tools: user lookup, delivery log, resend code, phone change with re-verification, unlock, unlink Telegram, open-pledge resolution and canned replies, all under audit. | `USR-06` |
| **Complaint** (xizmat sifati bo'yicha shikoyat / жалоба на качество обслуживания) | A person's complaint about a service, handled with acknowledgement and response SLAs (`OD-12`); complaints about a centre are routed to that centre. It is neither a moderation report nor an appeal against a decision. | `USR-07` (V1), `OD-12` |
| **Survey** (so'rovnoma / опрос) | A post-donation survey or periodic NPS survey sent through Telegram, with centre and national scores. | `USR-08` (V1) |
| **Delivery log** (yetkazish jurnali / журнал доставки) | The per-message record of channel, template, status and failure that support and operations read. | `NTF-01`, `USR-06`, `OPS-02` |

_(22 rows that do not concern this extract are omitted; see the full document)_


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


### 3.12 P10 — Platform moderator and support agent

Timur, 26, works evening and night shifts on the operator's moderation and support desk. He holds both the platform moderator and the support agent roles and is the last after-hours escalation step for urgent requests.

| Aspect | Detail |
|---|---|
| Goals | Clearing queues within their SLAs; stopping scams and impersonation quickly; approving genuine urgent requests at night with confidence; solving account problems (lost phone, recycled number, a code that does not arrive) in one contact; explaining decisions politely in the user's language. |
| Context | At night hospital callback numbers may not answer, and the on-call centre moderator (and, from V1, the regional coordinator) has not acted (`OD-06`). Scam patterns repeat and look-alike bots appear [03 §6]; numbers are reissued after inactivity [03 §5]. By design he sees no medical data (`PRV-02`). |
| Channels | Admin Portal; Telegram support chat; email and web-form tickets; phone calls to centres and hospitals. |
| Pain points | Approving on a centre's behalf without the centre; angry families; tickets in three languages and two scripts; repetitive account recovery; identity merges and appeals; reports of deceased users. |
| Features touched | MVP: `TRS-01`, `TRS-02`, `MOD-07`, `SAF-01`, `SAF-02`, `SAF-03`, `SAF-05`, `USR-01`, `USR-02`, `USR-04`, `USR-06`, `GMA-03`, `GMA-08`, `OPS-02`, `ACC-05`. V1: `TRS-03`, `SAF-04`, `USR-07`, `USR-09`, `NTF-04`. V2: `TRS-05`. |
| Roles | `platform_moderator` and `support_agent`, national scope. |
| Design cues | A night-approval screen that shows everything the centre would have checked; canned replies in every donor language; every act on behalf recorded with its reason. |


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

_(table omitted: no rows concern this extract; see the full document)_

**Admin Portal (ADM).** Capabilities of the platform operator, regional coordinators and centre administrators acting on national objects.

| Row | Capability (features) | `guest` | `donor` | `requester` | `org_lead` | `hospital_dept_user` | `centre_registrar` | `centre_nurse` | `centre_physician` | `centre_lab` | `centre_inventory` | `centre_moderator` | `centre_coordinator` | `centre_admin` | `regional_coordinator` | `super_admin` | `platform_admin` | `platform_moderator` | `support_agent` | `platform_analyst` | `compliance_officer` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M42 | User directory, support inbox and console, complaints and surveys (`USR-01`, `USR-06`, `USR-07` V1, `USR-08` V1) | none | none | none | none | none | none | none | none | none | none | none | none | own | none | read | read | read | full | none | read |
| M43 | Identity review and duplicate merge (`USR-02`) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | full | read | read | none | read |
| M45 | Suspensions, bans, sanction ladder and appeals (`USR-04`, `SAF-04` V1) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | read | none | none |
| M47 | Organisation verification and permissions (`USR-05` V1) | none | none | none | own | none | none | none | none | none | none | none | none | none | none | none | full | read | read | none | none |
| M48 | Deceased-user handling (`USR-09` V1) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | full | none | full | none | none |
| M49 | Role assignment, access administration and break-glass (`USR-03`, `ACC-08`) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | full | full | none | none | none | read |

_(16 rows that do not concern this extract are omitted; see the full document)_

**Notes to the matrix.**

- M42: Complaints about a centre are routed to that centre (`USR-07`), hence `centre_admin` "own".
- M43: Centre staff send a merge request from the staff donor record (M16).
- M47: `org_lead` submits documents and sees the decision for its own organisation.
- M48: Acts on a verified report and is reversible when reported in error (`USR-09`).
- M49: `platform_admin` assigns every role except `super_admin` and `compliance_officer` (proposed); centre staff roles are assigned by `centre_admin` in M38; break-glass rules are in section 4.7.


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
| PR-3 | 4.3, 4.5 | `super_admin` split from "platform admin", created by two super administrators and assigning `compliance_officer` | `ACC-07`, `USR-03` |
| PR-8 | 4.6 | Notes M16 (medical notes by physicians only), M19 (registrars record "left without donating" and no-shows at the close-out), M49 (who assigns which role) and M51 (kill switch out of hours) | `DNR-09`, `DNR-04`, `USR-03`, `CFG-06` |

_(8 rows that do not concern this extract are omitted; see the full document)_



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


## 11. Drives and events

Organised collection is owned by the centre and built on one Event object (SHD-07). An organisation asks for a donor day with a drive request (11.1); every event type then runs through one lifecycle (11.2). Teams (GRW-02) are standing groups, not events, and entries of the national campaign calendar (CNT-03) are not events either, although an event may be attached to one. V1; at MVP a mobile session is announced only as a centre notice (ONB-02).


### 11.1 Drive request (`drive_request`, DRV-01)

A drive request is a verified organisation's application for a donor day (DRV-01): the type (an on-site mobile session, a group visit to the centre, or an awareness or typing event), a size band, preferred dates, the venue and a contact. It goes to the serving centre for the venue's district, taken from the routing data of HOS-01, which reviews it within an SLA. Approval creates the event (11.2) in `draft`; from then on the event carries the work and the drive request keeps the history. Happy path: `draft → pending_review → approved`. V1.

#### 11.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being prepared by an organisation lead. | Self (author); Host (the organisation's other organisation leads) | → `pending_review`: submitted with the required fields, preferred dates inside the lead-time limits and an organisation verified for hosting drives (USR-05). Discard, or purge after the draft retention (no state kept). | `org_lead` | On submit: reference issued; review SLA starts; Notify the organisation lead "received, expected time to decision" [personal, T] |
| Pending review / `pending_review` | Waiting for the centre's decision. The centre checks the dates against mobile-team and vehicle availability (SCH-05), the size band against the minimum it runs, the venue and the incentive plan (DRV-02). | Host; Centre (centre coordinators and centre admins); Region (V1); Platform (CTR-03 backlog) | → `approved`. → `needs_changes`. → `rejected`. → `pending_review`: transfer to another centre (SLA restarts). → `cancelled`: withdrawn by the organisation, or removed by the platform as invalid. → `expired`: no decision by the latest decision date. | `centre_coordinator`, `centre_admin`, `org_lead`, `platform_admin`, `system` | SLA breach nudges the centre and appears in CTR-03 oversight; Notify the organisation lead of a transfer [personal, T] |
| Needs changes / `needs_changes` | The centre asked for other dates, another venue, a different size or more detail; the response clock runs. | Host; Centre; Platform | → `pending_review`: the organisation lead answers (SLA restarts). → `rejected`. → `cancelled`. → `expired`: no answer within the timeout, or the latest decision date passed. | `org_lead`, `centre_coordinator`, `system` | Notify the organisation lead with the question [personal, T]; one reminder at half the timeout [personal, T] |
| Approved / `approved` | The centre accepted: the event is created in `event.draft` with the host, type, venue, dates, a goal proposal from the size band and the assigned centre coordinator (DRV-01). Team, vehicle, slots and the final goal are set on the event. | Host; Centre; Platform | None (terminal); later changes, postponement and cancellation are event transitions (11.2). | `centre_coordinator`, `centre_admin` | Event created and linked; Notify the organisation lead with the planning checklist [personal, T]; host and centre tasks created from the DRV-02 timeline template |
| Rejected / `rejected` | The centre declined with a coded reason (below the minimum size, no team or vehicle on any proposed date, unsuitable venue, outside the centre's area, incentive not acceptable), offering an alternative where it can (a group visit to the centre, other dates). | Host (reason text); Centre; Platform | → `pending_review`: the organisation lead resubmits with changes within the resubmission window. Otherwise terminal. | `centre_coordinator`, `centre_admin` | Notify the organisation lead with the reason and alternatives [personal, T] |
| Cancelled / `cancelled` | Stopped before a decision: withdrawn by the organisation, or removed by the platform as invalid (organisation no longer verified, duplicate). | Host; Centre; Platform | None (terminal). | `org_lead`, `platform_admin` | Notify the centre when it was reviewing [personal, T] |
| Expired / `expired` | Nothing happened in time: the earliest proposed date can no longer be met with the minimum lead time. | Host; Centre; Platform | → `pending_review`: resubmitted with new dates within the resubmission window. Otherwise terminal. | `system` | Notify the organisation lead with a resubmit link [personal, T]; counted as an SLA breach when the centre never decided (CTR-03) |

#### 11.1.2 Invariants

1. Only verified organisations whose type allows hosting drives may submit (ACC-09, USR-05). A drive request is never a blood request and never reaches donors.
2. One responsible centre at a time; a transfer keeps `pending_review`, restarts the SLA and notifies the coordinator.
3. Approval needs a date that respects the minimum lead time, a mobile team and vehicle for an on-site drive or capacity for a group visit, and an incentive plan that follows the incentive rule (a gift goes to every attendee and needs centre approval; DRV-02).
4. The size band only proposes the goal; the centre sets the final goal on the event (DRV-01).
5. The organisation sees no donor data through a drive request; roster access starts on the event under the DRV-04 confidentiality undertaking (PRA-03).
6. A drive request leads to at most one event, which may hold several sessions; a later donor day is a new request.

#### 11.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Draft purge (`drive_request.draft_retention_days`) | 30 days after the last edit (proposed) | Draft deleted |
| Review SLA (`drive_request.review_sla_working_days`) | 5 working days (proposed) | Breach nudges the centre (CTR-03) |
| Needs-changes timeout (`drive_request.needs_changes_timeout_days`) | 10 days (proposed) | → `expired` |
| Minimum lead time (`drive_request.min_lead_days`) | 28 days for an on-site drive, 7 days for a group visit to the centre (proposed; DRV-02 recommends planning 8 to 12 weeks ahead) | Closer dates refused at submission; the latest decision date is the earliest proposed date minus this lead, after which → `expired` |
| Resubmission window (`drive_request.resubmit_window_days`) | 30 days (proposed) | After it a new request is needed |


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


## 13. Trust and moderation

The trust chain runs from detection or a report (SAF-01, SAF-02, SAF-03, SAF-05) through triage in the global moderation queue (TRS-01) to action (edit, hide, remove, warn, or a sanction applied through USR-04) and, if contested, one appeal route (SAF-04). Section 13.1 is the queue item, 13.2 the sanction and 13.3 the appeal against a decision. Centre moderation of blood requests is section 3, not this section; personal block lists (SAF-02) take effect at once between two accounts and are not reports; medical decisions are never moderated or appealed here (R-11). MVP; the reliability ladder (SAF-04) and fraud investigation (TRS-03) are V1.


### 13.2 Sanction (`sanction`, SAF-04, applied by USR-04 and TRS-01)

A sanction is one restriction on one account. SAF-04 defines the single model and the ladder; TRS-01 and USR-04 apply it, and nothing else defines sanctions. Types: `warning` (recorded, restricts nothing), `cooling_off` (named actions such as pledging or posting requests blocked for a period; account flag `restricted`), `suspension` (`account.suspended`) and `ban` (`account.banned`, permanent). Ladder inputs (V1) are reliability events (`pledge.no_show`, late `pledge.withdrawn`, `appointment.no_show`, late `appointment.cancelled_by_donor` and the `stale` flag on requests; sections 3, 4 and 6) and moderation findings (13.1); centre-side cancellations, medical deferrals and pregnancy are exempt (section 4.2, invariant 8; section 6.3, invariant 8). Happy path of a reliability case: a warning, `active → expired`. MVP for sanctions applied by staff (USR-04); V1 for the ladder and reliability scoring.

#### 13.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Pending review / `pending_review` | Proposed but not in force: the ladder proposed a suspension (a suspension comes only after review, SAF-04), or a moderator proposed a suspension or ban that needs a second reviewer. | Platform. The person sees nothing until a decision. | → `active`: a platform moderator other than the proposer confirms. → `cancelled`: rejected; the inputs stay on record. | `system`, `platform_moderator` | Task in the TRS-01 queue, with SLA |
| Active / `active` | In force from its start to its end date (a ban has none). A warning restricts nothing but counts on the ladder for its memory period. | Self (type, reason text unless internal-only, start and end, what is blocked, appeal route, and their own reliability standing, SAF-04); Centre (only the account state for suspensions and bans, 10.1); Platform | → `expired`: the end date is reached. → `lifted`: ended early by a person, including when a stronger sanction replaces it (reason `superseded`). → `overturned`: an appeal is upheld (13.3), or its basis is corrected (for example a no-show that becomes `pledge.credited` through a retroactive claim). | `system` (warnings and cooling-off from the ladder, V1), `platform_moderator` (USR-04, TRS-01) | Notify the person with type, reason, duration, effects and appeal route [personal, T]; account state and flags recomputed (10.1); suspensions and bans trigger the cascade of section 15 and hide leaderboard rows and the public profile (USR-04) |
| Expired / `expired` | Ended by time; stays in the history; a warning stops counting on the ladder at the end of its memory period. | Self; Platform | None (terminal). | `system` | Notify the person that the restriction ended [personal, T] (not for warnings); account state recomputed; hidden rows return (12.6) |
| Lifted / `lifted` | Ended early by a person (for example a hardship circumstance shown later, or replacement by a stronger sanction); stays in the history and on the ladder. | Self; Platform | None (terminal). | `platform_moderator` | As for `expired` |
| Overturned / `overturned` | Found unjustified on appeal, or its basis was corrected; removed from the ladder count and from everything but the platform's audit. | Self; Platform | None (terminal). | `platform_moderator` (appeal), `system` (basis corrected) | Notify the person [personal, T]; account state recomputed; objects the cascade ended stay ended (R-6), and the person is told how to start again |
| Cancelled / `cancelled` | A proposal rejected on review; never in force. | Platform | None (terminal). | `platform_moderator` | None |

#### 13.2.2 Invariants

1. One model: every restriction on an account is a sanction in this machine; the account states `suspended` and `banned` and the flag `restricted` are derived from it (10.1).
2. Graduated by default: warning, then cooling-off, then suspension after review (SAF-04). A ban, or a suspension outside the ladder (fraud, scams, impersonation, harassment, ban evasion), always needs a second reviewer.
3. Exemptions: centre-side cancellations, medical deferrals, pregnancy and anything `released` never feed the ladder, and lapsed walk-in intents never do (sections 4.2 and 6.3).
4. Every sanction has a reason code (CFG-07), a scope of blocked actions, a start and, except a ban, an end; the person always sees what is blocked and until when.
5. A sanction restricts platform features, never donation at a centre (10.1, invariant 4).
6. Sanctions are personal: they never appear on public profiles, requests or leaderboards, and requesters and hosts never see them.
7. The reliability standing shown to the person (SAF-04) uses the same events and windows as the ladder.

#### 13.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Proposal review SLA (`sanction.review_sla_working_days`) | 2 working days (proposed) | Breach escalates to the platform admin |
| Ladder window (`sanction.ladder_window_days`) | rolling 180 days (proposed; SAF-04 sets the thresholds) | Older reliability events stop counting |
| Warning memory (`sanction.warning_memory_days`) | 180 days (proposed) | Warning → `expired` |
| Cooling-off (`sanction.cooling_off_days`) | 14 days (proposed) | → `expired` |
| Suspension (`sanction.suspension_days`) | 30 days by default, set per reason code (proposed) | → `expired` |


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


### 15.2 Account cascades

Triggers: suspension `account: active → suspended` and ban `account: → banned` (from `sanction.active`, section 13.2); deletion requested `account: → pending_deletion`; deletion executed `account: pending_deletion → deleted`; death `account: → deceased` (V1); merge `account: active → merged` (the duplicate side). The account states themselves are in section 10.1.

| Affected object | Suspension | Ban | Deletion requested | Deletion executed | Death (V1) | Merge |
|---|---|---|---|---|---|---|
| Messages (NTF-01) | Budgeted messages stop; transactional notices only about the sanction, the appeal and data rights (section 10.1.2, invariant 6) | As for suspension, with no end date | Budgeted messages stop; transactional messages about open commitments continue until execution, with the deletion notices [personal, T] | One confirmation to the phone before it is erased [personal, T]; then nothing | Every message stops at once on every channel and delivery is suppressed (NTF-01) | Both accounts told on all channels [personal, T]; afterwards messages go only to the surviving account |
| Sessions and sign-in | Every session ends; sign-in only to the restricted screens (sanction notice, own data, documents, inbox, data rights, appeal route) | Every session ends; sign-in only to the ban notice, data rights and the appeal route | Unchanged; the holder can cancel the deletion | Every session ends; sign-in impossible | Every session ends | The merged account's sessions end; its identifiers lead to the surviving account or to support |
| Phone binding and Telegram link (section 10.2) | Unchanged | Unchanged; the phone, the PINFL or document and known devices are blocklisted for new registrations (TRS-03) | Unchanged | `phone_verification` → `detached`; `telegram_link` → `not_linked` | Unchanged until archiving; nothing is delivered | The merged account's bindings end (`phone_verification.detached`, `telegram_link.not_linked`) |
| Requests the account authors or manages (section 3) | Live requests keep their state and keep recruiting through invitation links and the centre; the public card and channel posts are hidden (flag `hidden_from_public`) and budgeted fan-out pauses; an accepted delegate becomes the acting requester, otherwise the responsible centre gets a Task to manage the request with the family; requests awaiting moderation stay with the centre, which is told (proposed) | As for suspension; a request found fraudulent is cancelled through its report (`request.cancelled`, reason `invalid_or_fraud`, section 13.1) | Keep running; the holder is shown which requests will be handed over or closed at execution; no new request can be posted | Drafts discarded; every other open request passes to an accepted delegate or to the responsible centre when it takes the request over; otherwise a request awaiting moderation → `cancelled` and a live request → `closed`, both with reason `requester_account_closed` (section 3.3) | Drafts discarded; requests awaiting moderation → `cancelled` and live requests → `closed`, both with reason `requester_account_closed`, with neutral notices to pledged donors and invitees (USR-09); the centre may open a desk request for the family (MOD-06) | Requests move to the surviving account, which becomes their requester; a request that duplicates a live request of the survivor → `closed` (reason `duplicate_merged`) and its pledges move to the surviving request |
| Pledges (section 4) | Open pledge visits (`waitlisted`, `pledged`, `confirmed`) → `released` (reason `account_cascade`); requesters see only the counter change | As for suspension | Keep running; new pledges refused | Open pledge visits → `released` (reason `account_closed`) | Open pledge visits → `released` (reason `account_cascade`); requesters see the counter only | Move to the surviving account unless they conflict there; conflicting visits → `released` (reason `duplicate_merged`) |
| Appointments and walk-in intents (section 6) | Future appointments → `cancelled_by_centre` and intents → `cancelled` (reason `account_cascade`); the sanction notice says so and that the person may still come as a walk-in (CS-6) (proposed) | As for suspension | Keep running until execution; new bookings and intents refused | Future appointments → `cancelled_by_donor` and intents → `cancelled` (reason `account_closed`); never late cancellations | Future appointments → `cancelled_by_centre` and intents → `cancelled` (reason `account_cascade`); slots released | Move to the surviving account unless they conflict there; conflicting ones → `cancelled_by_centre` or `cancelled` (reason `duplicate_merged`) |
| Replacement cases (section 5) | Unchanged: the case belongs to the patient admission and stays with the case centre; the person sees it only in their own data | Unchanged | Unchanged | Unchanged; the account's link as requester or family contact ends and the case centre reaches the family through the desk | Unchanged; the link ends as for deletion | The link moves to the surviving account |
| Attendances, donation records, deferrals, reactions (sections 7, 8.3) | Unchanged (CS-3) | Unchanged | Unchanged | Pending self-reports → `donation.withdrawn`; the account's verified records → `donation.archived`, while the centres keep their own donor records and statutory registers without an account link (Regulation 2556 Art. 17); deferrals stay with the issuing centre without an account link | Unchanged; kept so that the family can obtain certificates (USR-09) | Records move to the surviving account with the USR-02 field precedence (centre-confirmed over self-declared); duplicates → `donation.reversed` (section 7.2) |
| Recognition (sections 12.1 to 12.6) | Kept but not public: public profile, leaderboard rows, badge feed entries and honour lists hidden; rows return when the sanction ends, without re-opening periods completed meanwhile (section 12.6.2, invariant 5); no milestone item is posted or presented (section 12.5.2, invariant 5) | As for suspension, with no end date | Public profile and leaderboard rows hidden at once | Tiers, badges, regular-donor status, Faxriy progress, milestone awards and leaderboard rows removed with the account; Faxriy counters and issued documents handled as ACC-06 specifies | Every public trace removed (profile, leaderboard rows, honour lists, feeds); records and awards kept for the family; a pending Faxriy nomination follows GMA-04 | Recomputed on the surviving account (rule R-10); duplicate awards → `revoked` |
| Teams, organisations and events (section 11) | Team memberships paused and hidden from team pages; events the person created (virtual campaigns, joint donations) → `event.cancelled` (reason `account_cascade`) (proposed) | Team memberships end; events the person created → `event.cancelled` (proposed) | Unchanged until execution | Team memberships removed; a team the person champions passes to a member who accepts, otherwise it is archived (proposed, GRW-02); events the person created → `event.cancelled` | Team memberships removed; events the person created → `event.cancelled` with neutral notices to participants | Memberships and created events move to the surviving account |
| Role assignments (section 10.3) | → `blocked` | → `blocked` | → `blocked` | → `revoked` | → `revoked` | → `revoked` on the merged account; the surviving account keeps its own |
| Sanctions, reports and appeals (section 13) | The sanction is the trigger; its appeal stays open | As for suspension | Sanctions and appeals continue | Sanction records and blocklist entries are kept as fraud-prevention data under PRV-04 | Appeals still in `pending_review` → `cancelled`; appeals in review and reports about the person's content are decided as usual | Sanctions in force on either account apply to the surviving account (proposed) |

**When the trigger ends.** A suspension that expires, is lifted or is overturned returns hidden rows and paused memberships, and blocked role assignments return to `active` when no other precondition has lapsed (section 10.3); a cancelled deletion request returns the public rows hidden at entry; a death reported in error restores the account, its records and its recognition (USR-09); a merge reversed inside `account.merge_reversal_days` splits the ledgers back. In every case the pledges, appointments, intents, requests and events that the cascade ended stay ended (CS-4).


## 16. Parameters and timer defaults

Every timer and limit of the machines is a parameter `machine.parameter_unit`. This section is the single home of their defaults (00-glossary-and-roles.md §5.5, rule RF-2); medical, legal and recognition values stay in 01-domain-rules.md, and 16.13 only points to the ones the machines read. Times are Asia/Tashkent (rule R-5), and working hours and days follow the centre's settings (ONB-05) and the holiday calendar (CFG-03). Basis: a feature, act or decision named in the machine's section; "product default" for a value this document sets for the PRD phase, which the owner feature confirms or changes in its PRD; "proposed" for a value the machine's section marks as proposed. Section 17 names the owner of every value that is not settled by a source.


### 16.8 Accounts and staff (section 10)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `account.max_failed_attempts` | 5 within `account.failed_attempts_window_minutes` | `→ locked` | Proposed |
| `account.failed_attempts_window_minutes` | 15 | Window for counting failed codes or PINs | Proposed |
| `account.lockout_minutes` | 30, doubled for each repeat within 24 hours | Lock length | Proposed |
| `account.deletion_cooling_off_days` | 7 | `pending_deletion → deleted` unless cancelled or on legal hold | Proposed; legal to confirm against the statutory term tracked in PRA-02 |
| `account.deletion_reminder_hours` | 24 before execution | Notice with a cancel link | Product default |
| `account.merge_dispute_days` | 14 after both accounts are told | Merge executes unless disputed; also the dispute window of section 8.4 | Proposed (USR-02) |
| `account.merge_reversal_days` | 90 after the merge | Reversal no longer possible; also the reversal window of section 8.4 | Proposed (USR-02) |
| `account.deceased_archive_days` | 365 (one year) | `deceased → archived` | Proposed (PRV-04 schedule) |
| `account.pre_member_conversion_days` | 90 after the 18th birthday | `pre_member → pending_deletion` without fresh consent | Proposed (LCY-05, V2) |
| `phone_verification.dormancy_months` | 6 without activity | `verified → dormant` | Proposed (ACC-05) |
| `phone_verification.max_challenge_failures` | 3 | `dormant → marked_foreign` | Proposed (ACC-05) |
| `phone_verification.detach_grace_days` | 30 | `marked_foreign → detached` | Proposed (ACC-05) |
| `telegram_link.confirm_window_minutes` | 30 | `pending_confirmation → not_linked` | Proposed (ACC-02) |
| `telegram_link.broken_clear_days` | 30 | `broken → not_linked` | Proposed (ACC-02) |
| `role_assignment.invitation_valid_days` | 7 | `invited → expired` | Proposed (ACC-08) |
| `role_assignment.end_reminder_days` | 7 before an optional end date | Notice to the holder and the granting admin | Product default |
| `role_assignment.dormant_days` | 90 without sign-in | `→ expired` | Proposed (ACC-08, PRA-06) |
| `role_assignment.recertification_days` | 14 to confirm, in each quarterly cycle | Unconfirmed assignments `→ blocked` | Proposed (PRA-06, V1) |
| `role_assignment.break_glass_hours` | 4 | Break-glass assignment `→ expired` | Proposed (USR-03) |
| `role_assignment.break_glass_review_working_days` | 2 after expiry | Review Task due | Proposed (USR-03) |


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
| OI-09 | Merge windows: one dispute window and one reversal window for every merge of duplicate accounts | `account.merge_dispute_days` and `account.merge_reversal_days` (section 16.8), which section 8.4 also uses | USR-02 | 8.4.3, 10.1.3, 16.8 |
| OI-12 | Role-assignment timers, recertification and break-glass | Section 16.8 | ACC-08, PRA-06, USR-03 | 10.3.3, 16.8 |
| OI-16 | Trust timers, sanction ladder windows and appeal terms other than the OD-12 seed | Section 16.11 | TRS-01, SAF-04, USR-04, TRS-02 | 13, 16.11 |
| OI-25 | Cascade effects marked (proposed) in section 15: requests and plans during a suspension or ban, team and event handling, sanctions after a merge | As section 15.2 | USR-04 and SAF-04, ACC-06, GRW-02, USR-02 | 15.2 |

_(21 rows that do not concern this extract are omitted; see the full document)_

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
