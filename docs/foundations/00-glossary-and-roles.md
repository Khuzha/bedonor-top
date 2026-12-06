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

## 1. About this document

### 1.1 Sources

| Source | Location | Used for |
|---|---|---|
| Feature inventory (226 features, 36 areas, priorities MVP/V1/V2) | `docs/research/00-feature-inventory.md`; Confluence copy `docs/foundations/05-feature-inventory.md` | Every term that names a product object, every role named in `ACC-07` and `ONB-04`, every feature ID cited |
| Open decisions register (OD-01 to OD-14) | `docs/foundations/04-open-decisions-register.md` | Defaults that terms and permissions must respect |
| Uzbekistan context | `docs/research/uzbekistan-context.md` | Legal acts, blood-service structure, identity (PINFL, OneID, MyID), geography, Uzbek terms |
| Medical rules | `docs/research/medical-rules.md` | Donation types, components, deferral, testing, quarantine, compatibility, adverse reactions |
| Centre operations | `docs/research/center-operations.md` | Desk, screening, outcome codes, stock, centre roles and segregation of duties |
| Gamification | `docs/research/gamification.md` | Ledger, tiers, badges, milestones, leaderboards, teams, referral, evidence on incentives |
| Drives and organisations | `docs/research/drives-and-organizations.md` | Drives, events, attribution codes, coordinators, volunteers, campaigns |
| Matching platforms | `docs/research/matching-platforms.md` | Requests, pledges, matching, fan-out, contact masking, scam patterns |
| National services | `docs/research/national-services.md` | Donor cards, home questionnaires, results, family blood insurance, pre-members |
| DonorSearch, NHS Give Blood, American Red Cross | `docs/research/donorsearch.md`, `nhs-give-blood.md`, `american-red-cross.md` | Reference mechanics and wording (recipient cards, traffic light, reminders, RapidPass, Blood Journey) |
| Competitive research summary | `docs/research/01-competitive-research-summary.md` | Cross-report takeaways |

### 1.2 Related foundation documents

| Document | Holds | This document defers to it for |
|---|---|---|
| `01-domain-rules` | Configurable rule tables with proposed Uzbek defaults and a dotted parameter name per value | Every medical, legal and recognition number: intervals, caps, thresholds, deferral durations, quarantine and recall timing, honorary and regular-donor thresholds, legal constants. Contact-budget caps and quiet hours are configuration of `SHD-08` and `CFG-05`, not rule-profile values |
| `02-lifecycles` | Canonical state machines with snake_case state names | Every state and transition: request, pledge, replacement case, appointment and walk-in intent, attendance and ledger record, donor status, centre, account, event, badge and tier, report and sanction, shortage declaration; the cross-machine cascades (section 15) and every lifecycle timer and limit with its default (section 16) |
| `03-uzbekistan-context` | Legal basis, blood-service structure, identity and phone formats, regions, scripts, holidays, culture | Region names in three scripts, identity document formats, legal background |
| `04-open-decisions-register` | Policy unknowns with owner and default | Any behaviour that depends on an OD row (section 5.5) |
| `05-feature-inventory` | Feature list and dependencies | Scope, priority and ownership of each capability |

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

### 1.5 Change control

- Adding a term, persona, role key or convention: the PRD author proposes it to the lead PM, who adds it here before the PRD is approved.
- Renaming a term or role key is a breaking change: the old name moves to section 2.17 (words to avoid) with a pointer to the new one, the same way the inventory keeps its ID-changes table.
- A PRD never narrows or widens a definition silently. If a feature needs a narrower meaning (for example "eligible for plasma"), it defines a qualified term ("plasma-eligible donor") and links back to the base term.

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
| **Blood group (ABO)** (qon guruhi / группа крови (система AB0)) | The ABO group: O, A, B or AB. Russian-language practice adds the I to IV notation, for example "B(III) Rh−" (research); the display format per locale is decided in `LOC-01`. | `SHD-03`, `DPR-01` |
| **Rh(D)** (rezus omil / резус-фактор (RhD)) | The RhD antigen, positive or negative; written together with ABO as the blood group, for example "O Rh−". "Rh" in Bedonor always means RhD. | `SHD-03` |
| **Kell (K)** (Kell antigeni / антиген Kell) | A red-cell antigen recorded as K-positive or K-negative. K-negative red cells matter for emergency stock and for women of child-bearing age; Kell is part of the donor card QR payload. | `SHD-03`, `DPR-03`, `medical-rules` |
| **Phenotype** (fenotip / фенотип) | The donor's extended red-cell antigen profile beyond ABO and RhD (for example C, c, E, e, K), recorded from lab results. Used for chronically transfused patients and the rare phenotype registry. | `SHD-03`, `DEF-02`, `DEF-08` |
| **Group confirmation level** (guruh tasdiqlanganlik darajasi / уровень подтверждения группы) | How the donor's blood group is known: self-declared (typed by the donor), express-typed (rapid test at a centre or typing event) or lab-confirmed (confirmed by the centre laboratory); for extended antigens, phenotype established after two matching laboratory typings on different donations [01 §8.4]. Only lab-confirmed sets the confirmed-group badge; matching prefers confirmed groups for group-specific requests. | `DPR-01`, `DPR-05`, `RSP-01` |
| **Express typing** (tezkor guruh aniqlash / экспресс-типирование) | A rapid ABO and Rh test at the first visit or at a typing event; the result is written to the profile as "express-typed, not donation-confirmed". | `DNR-03`, `DRV-07` |
| **Group discrepancy** (guruh nomuvofiqligi / расхождение группы крови) | A lab result that contradicts the recorded group. Units are held, the donor is deferred until retyped (deferral TS-11 [01 §5.3]), the physician is tasked, and the result is never notified automatically (result R-12 [01 §8.2]); the deferral notice, which never gives the reason, goes out only after the physician confirms ([02 §8.3]). | `DEF-02`, `DPR-01` |
| **Compatibility** (moslik / совместимость) | Whether a donor's component can be given to a patient. Bedonor holds separate compatibility matrices for red cells, plasma and platelets (`SHD-03`, values in `01-domain-rules`) and uses them only to match donors to group-specific requests; transfusion compatibility testing stays with the hospital. | `SHD-03`, `RSP-01` |
| **Compatible-group expansion** (mos guruhlarni qo'shish / подбор совместимых групп) | The request-form step that turns the patient's group into the list of donor groups that can help, or "any" for replacement requests. | `REQ-01`, `MOD-01` |
| **Universal donor** (universal donor / универсальный донор) | Shorthand for donors whose component suits the most patients: O Rh-negative (preferably K-negative) for red cells and AB for plasma. Used in segment badges and appeals, never as a medical instruction. | `SHD-03`, `GAM-03` |
| **Rh-negative donor** (rezus-manfiy donor / резус-отрицательный донор) | A donor whose RhD is negative; a scarce segment for appeals, recall and the rare registry. | `OUT-01`, `DEF-08` |
| **Alloimmunisation** (alloimmunizatsiya / аллоиммунизация) | Antibodies a patient (or donor) forms against foreign blood-group antigens after transfusion or pregnancy. Alloimmunised chronic patients need phenotype-matched donors; alloantibodies in a donor are a deferral code. | `RUL-03`, `DEF-08`, `REQ-07` |
| **HLA and HNA typing** (HLA va HNA tiplash / HLA- и HNA-типирование) | Tissue and neutrophil antigen typing for platelet and granulocyte donors and antibody screening of apheresis donors where applicable. | `DEF-06`, `DEF-08` |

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
| **Venue** (qon topshirish joyi / место донации) | Any place where a donor can donate: a centre site or a mobile session. Venue pages show hours, donation types and durations, transport, notices and the need indicator. | `APT-01`, `PUB-03` |
| **Walk-in** (yozilmasdan kelish / приход без записи (живая очередь)) | Arriving to donate without an appointment. The normal way to donate in Uzbekistan today. | `ONB-05`, `SCH-03` |
| **Walk-in policy** (qabul tartibi / режим приёма) | A centre setting with three values that decides what donors see: walk-in only, walk-in intent plus walk-in, or slots. | `ONB-05`, `APT-07`, `APT-02` |
| **Walk-in intent** ("Kelaman" rejasi / намерение прийти («Я приду»)) | A donor's declaration "I plan to come on DATE to CENTRE for DONATION TYPE", producing an intent record with a QR code that appears in the centre's planned arrivals and that the desk attaches at check-in. It carries reminders, converts into a booking where slots exist and can carry a pledge, replacement case or event code. Its states are in `02-lifecycles`. | `APT-07`, `SCH-03` |
| **Appointment** (qabulga yozilish / запись на донацию) | A booked slot at a venue for a donation type, available only where a centre publishes slots. Booking is never blocked on self-declared data: such slots are flagged "verify at desk". States are in `02-lifecycles`. | `APT-02`, `APT-03`, `SCH-03` |
| **Slot** (vaqt oralig'i / слот) | A bookable time unit for one donation type at one site, generated from a slot template or the simple capacity mode. | `SCH-01` |
| **Capacity mode** (sig'im rejimi / режим мощности) | How a site expresses capacity: simple mode (donors per hour per site and donation type) or chair-level weekly templates with slot lengths per donation type. | `SCH-01` |
| **Capacity pool** (joylar zaxirasi / пул мест) | A daily cap reserved for one inflow: walk-ins, replacement-case donors, request pledges or events. | `SCH-01` |
| **Session** (qon yig'ish seansi / сеанс заготовки) | A dated period of collection at one venue with its own roster and close-out: a fixed site's working day or a mobile session. | `SCH-03`, `SCH-05`, `RPT-05` |
| **Mobile session** (ko'chma seans / выездная акция) | A session held away from a fixed site (workplace, university, mahalla, market, military unit) by a mobile team. From V1 it is an event of type mobile session with venue, team, vehicle, capacity and partner organisation; at MVP it is announced as a centre notice. | `SCH-05`, `SHD-07`, `ONB-02` |
| **Planned arrivals** (kutilayotgan tashriflar / ожидаемые явки) | The centre's list of bookings and walk-in intents for a day and site. | `SCH-03` |
| **Arrival monitor** (kelganlar monitori / монитор прибытия) | The centre's live view of who has arrived or completed the home questionnaire. | `SCH-03` |
| **Check-in** (ro'yxatga olish / регистрация явки) | The desk step that identifies the donor (QR card, PINFL, document number, phone, intent or request code, or name in either script), verifies the identity document and attaches the visit to an appointment, walk-in intent, pledge, event code or replacement case. | `DNR-01` |
| **Staff-created booking** (xodim yaratgan yozuv / запись, созданная сотрудником) | A booking entered by staff for a donor who phones or arrives in person. | `SCH-03` |
| **No-show** (kelmaslik / неявка) | A booked appointment or pledge visit that did not reach check-in by close-out (`appointment.no_show`, `pledge.no_show`). No-shows feed reliability scoring (V1) except when the centre cancelled or the donor was medically deferred. A walk-in intent whose date passes becomes `walk_in_intent.lapsed`: reports count it as a no-show for the show rate, but it never feeds reliability scoring. | `SCH-03`, `RPT-05`, `SAF-04`, [02 §6] |
| **Late cancellation** (kech bekor qilish / поздняя отмена) | A donor's cancellation inside the centre's notice period (`appointment.cancellation_notice_hours` [02 §16], a centre setting). | `APT-03`, `ONB-05` |
| **Centre-initiated cancellation** (markaz tomonidan bekor qilish / отмена по инициативе центра) | A cancellation of a session or slots by the centre with a coded reason and alternatives offered to donors; short-notice centre cancellations are a KPI. | `SCH-04`, `APT-03` |
| **Reminder journey** (eslatmalar ketma-ketligi / цепочка напоминаний) | The timed reminders before a booking or walk-in intent with one-tap Confirm and Reschedule, preparation tips and documents to bring. | `APT-04` |
| **Queue ticket** (navbat taloni / талон очереди) | A same-day ticket taken by QR or in the bot that shows position and estimated wait; appointment holders are served before walk-ins. | `APT-08`, `SCH-06` (V1) |
| **Donor card** (donor kartasi / карта донора) | The digital card with the donor number and a signed QR code carrying donor ID, identity level, group, Rh and Kell with their confirmation level, readable offline by centres; printable, with a name-plus-date-of-birth fallback at the desk. Activation needs consent; withdrawing consent deletes the card. | `DPR-03` |
| **Donor number** (donor raqami / номер донора) | The donor's Bedonor identifier shown on the card. It is not a medical record number. | `DPR-03` |
| **Close-out** (kunni yopish / закрытие смены) | The end-of-day or end-of-session procedure per site: every checked-in donor has an outcome, absent bookings become no-shows and absent walk-in intents lapse, mandatory fields are complete, outcomes are reconciled with bags or units, the meal and paid-compensation register is totalled, the physician in charge signs off and records lock. | `RPT-05` |
| **Statutory registers** (majburiy jurnallar / обязательные учётные журналы) | The Regulation 2556 records produced at close-out as print, PDF and export: daily donor log, journal of positive results and exclusions with the notice to the Unified Donor Centre, donor account card, free-donor and paid-donor cards. | `RPT-05`; Regulation 2556 |
| **Donor account card** (donor hisob kartasi / учётная карточка донора) | The statutory per-donor record card kept for 50 years under Regulation 2556. | `RPT-05`; Regulation 2556 Art. 17 |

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

### 2.9 Recognition and gamification

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Recognition** (e'tirof / признание) | Everything that honours donors: tiers, badges, milestone awards, leaderboards, honour lists, Faxriy progress, regular-donor status. All of it reads the verified donation ledger; nothing reads self-reported counts. | `GAM-*`, `SHD-05` |
| **Tier** (donor darajasi / статус донора) | A named level on a ladder by confirmed donations, shown as a colour chip on profiles, leaderboards and team pages, with names in four languages, optional gender-adjusted thresholds and recalculation on reversal. Thresholds and names are configuration (`GMA-02`); the seeded ladder is the `tier` states of `02-lifecycles` (prospective, beginner, responsible, dedicated, experienced, veteran, steadfast, tireless, legendary) with the `tier.*_min_count` parameters. | `GAM-02`, `GMA-02` |
| **Badge** (nishon / бейдж (знак достижения)) | A virtual achievement with criteria, progress, an optional claim deadline and images, defined in the badge catalogue and grouped in families (donor path, first donation, active donor of the year, streaks, anniversaries, loyalty to one centre, seasonal, request responder, plasma-retest returner, segment, behaviour, team, volunteer, referral). Its states are `badge_award` in `02-lifecycles`. | `GAM-03`, `GMA-01` |
| **Claim** (nishonni olish / получить достижение) | The donor's action that accepts an earned badge; claiming is a deliberate engagement step and seasonal badges have claim deadlines. | `GAM-03` |
| **Pinned badges** (mahkamlangan nishonlar / закреплённые бейджи) | Up to four badges the donor chooses to show on the public profile. | `GAM-03`, `DPR-08` |
| **Milestone** (muhim marra / рубеж) | A donation-count threshold on the award ladder that earns an item (certificate PDF, pin, tiered card, medal). A milestone is not a tier: tiers are ranks, milestones are awards. | `GAM-04` (V1), `GMA-02` |
| **Physical award** (moddiy mukofot / физическая награда) | An item for a milestone with the delivery states of `milestone_award` in `02-lifecycles` (earned, queued, to collect, mailed, ceremony listed, delivered, opted out, expired, revoked), a once-per-year souvenir rule and an opt-out. `GAM-04` names the delivery steps earned, to collect at the centre, mailed and presented at a ceremony. | `GAM-04`, `RPT-03`, [02 §12.5] |
| **Leaderboard** (reyting (eng faol donorlar) / рейтинг (топ доноров)) | A ranked top list of donors by period (12 months, calendar year, all time) and scope (centre, city, district, mahalla, region, country, organisation). Only verified free donations count; the default display is a pseudonym with tier and count; real name, photo and blood group each need their own toggle; lists are not indexed by search engines and hide-on-request is executed within 24 hours. Also called top list. | `GAM-05`, `GMA-03`, `DPR-08` |
| **Minimum-participant threshold** (eng kam ishtirokchilar chegarasi / минимальное число участников) | The smallest number of donors a leaderboard scope must have before it is shown, so small mahallas or centres do not expose individuals. | `GAM-05`, `GMA-03` |
| **Cell-size suppression** (kichik guruhlarni yashirish / подавление малых ячеек) | Hiding or rounding any public or reported breakdown whose count is below the minimum cell size. | `GMA-03`, `PUB-09`, `ANA-03` |
| **Honour list** (faxriy ro'yxat / доска почёта) | A public regional or national list of honoured donors published under the leaderboard privacy rules, for example for 14 June. | `CTR-04`, `PUB-09` |
| **Alias** (taxallus / псевдоним) | The pseudonym a donor shows on leaderboards and public feeds instead of a real name. | `DPR-08`, `GAM-05` |
| **Public donor profile** (ommaviy donor profili / публичный профиль донора) | The donor's public view (display name or alias, photo and frame, tier chip, pinned badges, counts per component, region, teams, "donor since") with per-field visibility toggles; blood group is never public without its own toggle. | `DPR-08` |
| **Streak** (uzluksiz seriya / серия донаций) | Consecutive eligibility windows in which the donor donated ("donated when eligible"), with grace for deferrals and pregnancy. A streak never rewards donating more often than the intervals allow. | `GAM-03`, `medical-rules` |
| **Family entitlement** (oilaning bepul qon olish huquqi / право семьи на бесплатную кровь) | The PP-348 benefit of a regular donor: free blood for the donor and close relatives during inpatient treatment. Bedonor explains it to families on request pages as the long-term alternative to replacement donation. | `GAM-07`, `REQ-04`; PP-348 |
| **Faxriy progress tracker** (faxriy donorlikka yo'l / путь к званию почётного донора) | Separate counters for free whole-blood and free component donations as Resolution 202 defines them, a separate paid and immune-plasma counter, a projected date, milestone badges toward the title, an "application-ready" state and an "awarded once" flag; its states are `faxriy_progress` in `02-lifecycles`. Whole-blood and component donations do not combine by default (`recognition.faxriy.mixed_counting` [01 §12.2], CNF-54); the Uzbek text is silent on mixed histories (unverified). | `GAM-06`; Resolution 202 |
| **Application-ready** (taqdim etishga tayyor / готов к представлению) | The Faxriy tracker state reached when a counter meets its threshold; the centre can then verify the history and nominate. | `GAM-06`, `RPT-03` |
| **Honorary nomination** (faxriy unvonga taqdim etish / представление к званию) | The centre's verification and nomination of a donor for the Faxriy title, consolidated nationally with the donor's consent and exported in minimised form for the Minister's order. | `RPT-03`, `GMA-04` (V1) |
| **World Blood Donor Day** (Butunjahon qon donorlari kuni / Всемирный день донора крови) | 14 June; the day Faxriy badges are presented and the anchor of the campaign calendar. | `CNT-03`, `GMA-04` |
| **Donor Week** (Qon donorligi haftaligi (research) / Неделя донорства крови) | The second week of every month, set by PP-348 as a recurring national campaign window. | `CNT-03`, `GAM-09`; PP-348 |
| **Seasonal challenge** (mavsumiy musobaqa / сезонный челлендж) | A time-boxed badge or bonus credit for low-supply windows (summer, New Year, Navruz, Ramadan), Donor Week or a declared shortage, attached to a national campaign. | `GAM-09`, `GMA-06` (V1) |
| **Impact message** (natija haqida xabar / сообщение о судьбе донации) | The message "your donation was sent to HOSPITAL OR CITY on DATE", sent within five days of issue (PP-348; `donation_processing.impact_message_max_days` [02 §16]), at region or hospital level only and never with patient identity. | `LCY-04` (V1); PP-348 |
| **Lives impacted** (yordam berilgan hayotlar / помощь пациентам (счётчик)) | A donor-facing counter derived from donations with a configurable factor; never presented as a medical fact about a specific patient. | `LCY-04` |
| **Blood-group reveal** (qon guruhini bilish / раскрытие группы крови) | The first-donation reward: after the first centre typing the donor learns their group and Rh with an honest "express-typed" or "lab-confirmed" label, receives the blood-group certificate and can share a privacy-safe card. | `DPR-05` |
| **Paid chip** ("pulli" belgisi / отметка «платно») | The label shown on a paid donation in the donor's history and counters; paid donations stay out of leaderboards and Faxriy counts (`OD-03`). | `SHD-05`, `GAM-02`, `OD-03` |
| **Anti-gaming review** (firibgarlikka qarshi tekshiruv / проверка на накрутку) | Review of suspicious jumps in counts or rankings and of duplicate evidence before recognition is granted. | `GMA-03`, `GMA-08`, `SAF-03` |
| **Points** (ballar / баллы) | A redeemable points wallet with pending state and expiry. Not part of MVP or V1; arrives with `GMA-05` at V2. MVP and V1 PRDs must not mention points. | `GMA-05` (V2), `GRW-06` |

### 2.10 Growth, organisations and events

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Event** (tadbir / мероприятие) | The single object for organised donation and awareness, with types mobile session, drive at a centre, awareness or typing event, virtual campaign and joint donation; it has a host, partner organisation, venue or "virtual", dates, goal, requirements, incentive rule, visibility (public or private link-only) and volunteer shifts. States are in `02-lifecycles`. Teams are not events. | `SHD-07` (V1) |
| **Drive** (donorlik aksiyasi / донорская акция (день донора)) | An organised collection that an organisation requests and a centre approves, schedules and staffs, on site or as a visit to the centre; represented as an event. | `DRV-01` (V1), `SHD-07` |
| **Drive request** (aksiya o'tkazish so'rovi / заявка на проведение акции) | An organisation's application for a donor day: type, size band, dates, venue, on-site or visit to the centre; reviewed by the centre within an SLA. | `DRV-01` |
| **Host** (mezbon tashkilot / принимающая организация) | The organisation in whose name an event runs; receives a live counter and a post-event report. | `SHD-07`, `DRV-05` |
| **Typing event** (qon guruhini aniqlash tadbiri / акция по определению группы крови) | An awareness event where a centre or NGO performs express ABO and Rh typing as donor acquisition; results are written to the attendee's profile as express-typed. | `DRV-07` (V1) |
| **Virtual campaign** (virtual kampaniya / виртуальная акция) | An event created by anyone "in honour of" a person or occasion, with a goal, countdown, pledges, updates and a share link; pledges convert into appointments or intents carrying the campaign code. | `GRW-04` (V1) |
| **Joint donation** (birgalikdagi donatsiya / совместная донация) | A small event in which friends donate together, or a booking paired with one friend ("donate with a friend"); appointments stay separate and a team badge is granted only when every donation is confirmed. | `GRW-05` (V1) |
| **Attribution code** (tadbir kodi / код акции) | The short code, link and QR of an event or campaign. A booking or intent carries at most one code; staff may attribute a donation to an event within the attribution window (`event.attribution_window_days` [02 §16]); counts flow to team tallies, host reports and badges. | `SHD-07` |
| **Team** (jamoa / команда) | The only standing group of donors, created by a team champion; types family (oila), mahalla, workplace (ish joyi), university (universitet), community and "for a patient" (bemor uchun) (research). Team tallies are public under the profile visibility rules, pledges run per calendar year with retroactive counting, and sub-teams may compete. A "for a patient" team links to a request while blood goes to general supply. | `GRW-02` (V1); `gamification` |
| **League** (liga / лига) | A season of standings between teams (university, corporate, football club) with challenges between two teams and awards for season winners. | `GRW-03` (V2) |
| **Campaign** (kampaniya / кампания) | Ambiguous on its own; PRDs always qualify it: national campaign (an entry of the national campaign calendar such as 14 June or Donor Week, `CNT-03`), virtual campaign (an event type, `GRW-04`) or recall campaign (a centre's outreach campaign, `OUT-04`). | `CNT-03`, `GRW-04`, `OUT-04` |
| **Referral** (taklif (referal) / приглашение (реферал)) | A personal link, code or QR with which a donor invites others; a referral counts only after the invitee's second confirmed donation, with anti-fraud checks on shared devices or phones. | `GRW-01` (V1) |
| **Partner offer** (hamkor taklifi / предложение партнёра) | A non-cash offer (tickets, cafe cards, sport passes, telecom packs) available to donors with a confirmed donation in the last 180 days; no points and no cash equivalents. | `GRW-06` (V1) |
| **Transport code** (transport promokodi / промокод на поездку) | A partner- or centre-funded ride code issued only against a confirmed booking, intent or accepted pledge, released after check-in, limited per donor and never convertible to cash. The only money-like benefit allowed; money between users is banned. | `GRW-10` (V2), `SAF-01` |
| **Volunteer shift** (ko'ngilli smenasi / смена волонтёра) | A slot of volunteer work at an event with check-in, hours log and certificates. | `DRV-08` (V1) |
| **Incentive rule** (rag'batlantirish qoidasi / правило поощрения) | The rule that any gift at an event goes to every attendee (donors and volunteers alike) and needs centre approval, so incentives never encourage hiding contraindications. | `DRV-02`, `SHD-07` |
| **Post-event report** (tadbir hisoboti / отчёт по акции) | The automatic report to the host (registered, arrived, donated, deferred, volume, new donors) with photos and certificates; it feeds team tallies and awards. | `DRV-05` (V1) |
| **Requester conversion journey** (so'rovchini donorga aylantirish / путь от заявителя к донору) | The timed sequence after a request closes that thanks the family and invitees and invites them to become regular donors, with per-step opt-out. | `REQ-08` (V1) |
| **Lifecycle journey** (donor hayot sikli xabarlari / путь донора) | Automated sequences for first-timers and lapsed donors (second-donation invitation, win-back, optional mentor pairing) with per-step opt-out and non-emotive wording by default. | `LCY-03` (V1) |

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
| **Personal data** (shaxsga doir ma'lumotlar / персональные данные) | Any information about an identified or identifiable person. Bedonor processes it under the Personal Data Law ZRU-547, and every data flow names its legal basis and operator (section 5.4 LC-8). | ZRU-547; `PRV-04` |
| **Health data** (sog'liq haqidagi ma'lumotlar / данные о здоровье) | Special data under ZRU-547 Art. 25: blood group and its confirmation level, screening values, deferrals, results, reactions and anything that states or implies a person's medical status. It is processed only with written or electronic-document consent and shown only behind a second factor. | ZRU-547 Arts. 21, 25; `PRV-01`, `PRV-02` |
| **Medical secrecy** (tibbiy sir (legal) / врачебная тайна) | The duty under Health Law 265-I Art. 45 that covers the fact of seeking care, health status and diagnosis, with disclosure without consent only in the cases the law lists. It is why requests never ask for a diagnosis and why deferral reasons stay with the issuing centre. | Health Law 265-I Art. 45; `PRV-02`, `OD-05` |
| **Consent** (rozilik / согласие) | A person's recorded agreement to a purpose of processing, kept with the text version, channel and time in the consent log as evidence and withdrawn in the same form in which it was given. Bedonor uses two consent tiers and separate opt-ins (below). | ZRU-547 Art. 21; `PRV-01`, `PRA-01` |
| **Ordinary-data consent** (oddiy ma'lumotlarga rozilik / согласие на обработку обычных данных) | The first consent tier, captured at registration: phone, name, region and an optional self-declared blood group marked unconfirmed, enough to plan a visit. No health data is processed on this consent. | `PRV-01`, `OD-09` |
| **Health-data consent** (sog'liq haqidagi ma'lumotlarga rozilik / согласие на обработку данных о здоровье) | The second consent tier: written or e-signed consent to process health data, captured at the first centre visit with the signed screening declaration or, from V1, through the OneID electronic signature. Whether a checkbox plus a one-time code qualifies is open decision `OD-09`. | `PRV-01`, `DNR-02`, `OD-09` |
| **Testing consent** (tekshiruvga rozilik / согласие на обследование) | The written consent to testing for transfusion-transmissible infections given before every donation (question Q-20); a "no" stops the donation. | Regulation 2556 Art. 19; [01 §4.4] R-SCR-07, [01 §7.3] |
| **Opt-in** (alohida rozilik / отдельное согласие) | A consent separate from the two tiers for one optional use: leaderboard visibility, impact messages, partner offers, call-ups, emergency rare-donor calls, research. Each opt-in can be withdrawn without affecting the others. | `PRV-01`, `DPR-08`, `GAM-05` |
| **Publication consent** (e'lon qilishga rozilik / согласие на публикацию) | The consent of a patient, or of the patient's legal representative, to show the patient's name or photo on a request card. It needs identity level 1 and is never given for a minor's photo on a public surface; without it the card is anonymised (no name, no photo, age band, hospital city only). | `PRV-05`, `REQ-01` |
| **Takedown** (e'lonni olib tashlash talabi / требование снять публикацию) | A patient's or representative's demand, verified by phone or PINFL, that a request card be hidden at once. The request closes with the takedown reason or keeps working only through invitation links and the centre. | `PRV-05`, [02 §3.3] |
| **Operator** (operator / оператор) | The legal entity that decides the purposes and means of processing a data set. By default the platform operator runs accounts, requests, pledges and recognition, and centres run medical records, deferrals and results (`OD-14`). | `OD-14`, `PRV-04` |
| **Processor** (ma'lumotlarni qayta ishlovchi / обработчик) | A third party that processes data for an operator under its instructions: Telegram, SMS gateways, map providers and OneID or MyID by default (`OD-14`). | `OD-14`, `PRA-03` |
| **Legal basis** (huquqiy asos / правовое основание) | The ground in ZRU-547 on which a data flow rests, such as consent, a contract, a legal duty or anonymised statistics; every data flow a PRD describes names it together with its operator. | ZRU-547; `PRV-04`, section 5.4 LC-8 |
| **Register of processing** (ishlov berish reyestri / реестр обработки) | The list of every data flow with its purpose, legal basis, operator and processors, including cross-centre deferral sharing and legacy imports. | `PRV-04` (V1) |
| **State Register filing** (Davlat reyestriga ro'yxatdan o'tkazish / регистрация в Государственном реестре баз персональных данных) | The registration of Bedonor's personal-data databases in the State Register kept by the State Personalization Center; a launch-gate document owned by legal. | ZRU-547 Art. 31; `PRV-04`, [03 §1] |
| **State Personalization Center** (Davlat personallashtirish markazi / Государственный центр персонализации) | The personal-data regulator under the Cabinet of Ministers; co-owner of open decisions `OD-05` and `OD-09` and the authority that is told of personal-data breaches. | [03 §1]; `OD-05`, `OD-09`, `PRA-05` |
| **Retention schedule** (saqlash muddatlari / сроки хранения) | The period each kind of record is kept before it is deleted or anonymised; lifecycle objects reach their `archived` state when it ends. Records that Regulation 2556 Art. 17 makes the centre keep, such as the donor account card, stay with the centre whatever happens to the account. | `PRV-04`, Regulation 2556 Art. 17; [02 §1.2] |
| **Anonymisation** (anonimlashtirish / обезличивание) | The irreversible removal of identity from a record so that only aggregates and audit remain. It is not the anonymised patient ID, which hides a patient's name inside a live case (section 2.2). | `PRV-04`, [02 §1.2] |
| **Pseudonymisation** (psevdonimlashtirish / псевдонимизация) | Replacing direct identifiers with a key kept separately, as for the audit entries that survive an account deletion. | `ACC-06`, `PRV-03` |
| **Legal hold** (huquqiy saqlash talabi / юридическое удержание) | A flag that postpones deletion, anonymisation or archiving while a legal matter needs the record; a person whose deletion waits is told why. | `PRV-04`, `PRA-02`, [02 §10.1] |
| **Data-subject request** (ma'lumotlar subyektining so'rovi / запрос субъекта персональных данных) | A person's request to access, correct, object to, export or delete their data, tracked against the statutory deadlines; at MVP deletion and correction are processed by hand. | ZRU-547 Art. 31; `ACC-06`, `PRA-02` (V1) |
| **Transfer notice** (uzatish to'g'risida xabarnoma / уведомление о передаче данных) | The notice a person receives when their data is passed to a third party, for example the Faxriy nomination export to the Ministry or an approved disclosure, within the term ZRU-547 Art. 31 sets. | ZRU-547 Art. 31; `PRA-02`, `GMA-04`, `PRA-04` |
| **Disclosure request** (ma'lumot berish so'rovi / запрос на раскрытие данных) | An inbound request for user data from the police, prosecutors, courts, the Ministry, hospitals or employers. Its legal basis is checked, two people approve it and exactly the approved fields are exported. | `PRA-04` (V1), section 4.7 SG-3 |
| **Personal-data breach** (shaxsga doir ma'lumotlarning sizib chiqishi / утечка персональных данных) | An incident in which personal data is exposed or misdirected, such as unauthorised access, a lost device with a call list, a misdirected health message, staff over-access or a vendor breach. It is logged with its severity and the decision on telling the people affected and the State Personalization Center. | `PRA-05` (V1) |
| **Undertaking** (maxfiylik majburiyati / обязательство о конфиденциальности) | The per-role confidentiality and acceptable-use commitment that every staff, hospital, organisation-roster and volunteer-roster user accepts before access; a new version blocks access until it is accepted again. | `PRA-03`, `ACC-08`, section 4.7 SG-5 |
| **Audit trail** (audit jurnali / журнал аудита) | The immutable log of sensitive reads and writes, configuration changes with before and after values, and broadcast sends, each with actor, role, scope, time and reason. Every lifecycle transition writes an entry. | `PRV-03`, [02 R-2] |
| **Minimum disclosure** (minimal oshkor qilish / минимальное раскрытие) | Showing each person only what their role and purpose need: purpose prompts and logging on registry searches, no export of contact data, calls through the in-app dialler or the bot relay, rate-limited record views and watermarked printouts. | `PRV-02`, `OUT-02`, section 4.7 SG-8, [02 R-12] |
| **Data localisation** (ma'lumotlarni mamlakat ichida saqlash / локализация данных) | The ZRU-547 rule on where data must be stored: since 26.03.2026 only biometric, genetic and telecom-user data must stay in Uzbekistan. Bedonor holds no biometrics; hosting and processors are set by legal. | ZRU-547 Art. 27-1; [03 §1], `OD-14` |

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
| **Moderation report** (qoidabuzarlik haqida xabar / сообщение о нарушении) | One item in the global moderation queue about one subject (a request, account, profile text or photo, organisation, team, event page, relayed message, or a channel or bot that may be impersonating Bedonor), raised by a user report with a reason code, an auto-hold, a pattern detector, a capped resubmission, an access-anomaly alert or staff. Further reports about the same subject attach to the open item. Its states are `report` in `02-lifecycles`. | `SAF-02`, `TRS-01`, [02 §13.1] |
| **Global moderation queue** (umumiy moderatsiya navbati / общая очередь модерации) | The operator's queue of reports, held content and escalated requests that platform moderators triage within an SLA. A centre's moderation of blood requests is a separate inbox (section 2.2 Request moderation). | `TRS-01` |
| **Auto-hold** (avtomatik to'xtatib turish / автоматическое удержание) | The automatic holding of user text or images that contain phone or card numbers, bank names, money or transport wording, links or listed profanity until a platform moderator clears them; held content is never public. | `SAF-05`, [02 §3.1] (flag `on_hold`) |
| **PII checklist** (shaxsiy ma'lumotlar nazorat ro'yxati / чек-лист персональных данных) | The checklist a centre moderator completes before approving a request, so that no patient name, diagnosis, phone number or other personal data reaches a public surface. | `SAF-05`, `MOD-01` |
| **Sanction** (sanksiya / санкция) | One restriction on one account under the single model of `SAF-04`: a warning, a cooling-off, a suspension or a ban, each with a reason code, the actions it blocks, a start and, except for a ban, an end. Its states are `sanction` in `02-lifecycles`. | `SAF-04`, `USR-04`, [02 §13.2] |
| **Warning** (ogohlantirish / предупреждение) | A recorded sanction that restricts nothing but counts on the sanction ladder for its memory period. | `SAF-04` |
| **Cooling-off** (vaqtinchalik cheklov / временное ограничение) | A sanction that blocks named actions, such as pledging or posting requests, for a period while the account stays active (account flag `restricted`). | `SAF-04`, [02 §10.1] |
| **Suspension** (hisobni vaqtincha to'xtatish / приостановка учётной записи) | A sanction that limits the account to its own data, documents, data rights and the appeal route until its end date and starts the suspension cascade. | `USR-04`, [02 §10.1], [02 §15] |
| **Ban** (hisobni doimiy bloklash / бессрочная блокировка) | A permanent sanction for fraud, scams, impersonation, harassment or ban evasion. While it stands the phone, the PINFL or document and known devices are refused for new registrations; it always needs a second reviewer. | `USR-04`, `TRS-03`, [02 §13.2] |
| **Sanction ladder** (sanksiyalar zinapoyasi / лестница санкций) | The graduated path from warning to cooling-off to suspension after review, fed by reliability events and moderation findings. | `SAF-04` (V1) |
| **Reliability event** (ishonchlilik hodisasi / событие надёжности) | A recorded failure to keep a firm commitment: a pledge or appointment no-show, a late pledge withdrawal or late appointment cancellation, or a stale request. Centre-side cancellations, medical deferrals, pregnancy, released pledges and lapsed walk-in intents never count. | `SAF-04`, [02 §4.2], [02 §6.3] |
| **Reliability standing** (ishonchlilik ko'rsatkichi / показатель надёжности) | What a person sees of their own reliability events and ladder position; it is never shown to anyone else. | `SAF-04` (V1) |
| **Appeal against a decision** (qarorga e'tiroz / обжалование решения) | A request by the person affected that someone who did not take a decision review it: a request rejection or removal, a content action, a sanction, or a recognition or leaderboard exclusion. Medical decisions are never appealed on the platform. Its states are `appeal` in `02-lifecycles`; it is never a shortage appeal (section 2.8). | `SAF-04`, `MOD-01`, `TRS-02`, [02 §13.3] |
| **Personal block** (shaxsiy bloklash / личная блокировка) | One person's block on another account, effective at once, which stops contact and matching between the two; it is not a report. | `SAF-02` |
| **Scam warning** (firibgarlikdan ogohlantirish / предупреждение о мошенничестве) | The fixed notice on every request, pledge and contact screen that no money changes hands between users and that requests for "transport money" are scams. | `SAF-01`, persona P3 |
| **Impersonation** (o'zini boshqa shaxs qilib ko'rsatish / выдача себя за другого) | Posing as Bedonor, a centre, a hospital or another person, including look-alike bots and channels; handled as a report and, from V1, as a fraud case with a takedown workflow. | `SAF-01`, `TRS-03`, [03 §6] |
| **Pattern detection** (shubhali holatlarni aniqlash / выявление подозрительных шаблонов) | Automatic flags for scam and fraud patterns: one phone on many requests, cloned stories, rapid pledge and no-show cycles, repeated "unknown relation" replacement donors. | `SAF-01`, `TRS-03` |
| **Blocklist** (qora ro'yxat / чёрный список) | The phones, documents and devices refused for new registrations after a ban or a fraud finding. | `TRS-03` (V1), `SAF-03` |
| **Verified mark** (tasdiqlangan belgi / отметка «проверено») | The mark shown on a verified organisation, hospital department or official channel. Requesters and the public never see a person's identity level, only this mark where `SAF-01` and `DPR-08` define it. | `SAF-01`, `USR-05`, `DPR-08` |
| **Platform evidence queue** (platformaning dalillarni tekshirish navbati / очередь проверки доказательств платформы) | The platform-side queue for self-reported donations that no connected centre can verify, worked by evidence reviewers (section 4.4). | `GMA-08` |
| **External request intake** (tashqi so'rovlarni qabul qilish / приём внешних запросов) | Capturing "qon kerak" posts that circulate in Telegram groups and social media and converting them into moderated requests. | `TRS-05` (V2), [03 §12] |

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

### 3.6 P4 — Family of a chronically transfused patient

Malika, 33, lives in Buxoro viloyati. Her son, 8, has thalassaemia major and receives red cells every few weeks. She keeps a circle of donors (her husband, her brother, colleagues and neighbours from the mahalla) in a Telegram group and organises them before every transfusion.

| Aspect | Detail |
|---|---|
| Goals | A predictable supply on the child's schedule without posting a new appeal every time; the same reliable donors returning when they are eligible; phenotype-matched donors when the child's doctors ask for them; her son's identity kept private; understanding how regular donation by her or her husband gives the child free blood (PP-348 family entitlement, `GAM-07`). |
| Context | The hospital may ask the family to replace units for every transfusion (unverified; [03 §11] confirms the practice for surgery, oncology and transplant care). At MVP each new need is a new request and usually a new replacement case, because standing requests arrive only with `REQ-07` (V2), and the limits on live requests per patient apply (`REQ-03`). She posts as the legal representative of a minor, so no photo of the child appears on public surfaces (`PRV-05`). Chronically transfused patients can form antibodies and need phenotype-matched donors (section 2.4 Alloimmunisation), whom the rare-donor registry serves from V1 (`DEF-08`). |
| Channels | Telegram bot and mini app; web now and then; phone calls with the station's moderators; the desk when she brings donors. |
| Pain points | Re-entering the same request and waiting for moderation every cycle; donors tired of alerts while caps and quiet hours apply (`SHD-08`); donors deferred at the desk; too few matched donors; keeping the diagnosis out of public view; trips to Tashkent for specialist care while her donors stay at home (`OD-01`). |
| Features touched | MVP: `REQ-01`, `REQ-03`, `REQ-04`, `REQ-05`, `PRV-05`, `SHD-06`, `MOD-02`, `MOD-06`, `RSP-02`, `RSP-03`, `RSP-05`, `SHD-08`, `GAM-07`, `DPR-08`. V1: `REQ-08`, `GRW-02` ("for a patient" team), `DEF-08`, `HOS-04`, `NTF-04`. V2: `REQ-07`, `GRW-10`. |
| Roles | `requester` at identity level 1 as legal representative (`PRV-05`); `donor` when she donates herself. |
| Design cues | Treat repeated needs as one relationship rather than a series of emergencies; let her reuse a previous request's data; show her donors' next-eligible dates without medical detail; present the family entitlement as the long-term alternative to bringing donors. |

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

| Cell | Meaning |
|---|---|
| full | May use the capability on every object of that kind inside the role's scope (sites, centre, viloyat or national) |
| own | May use it only on objects the person owns, manages or is assigned: their own profile, requests, dependants, team, organisation, department or event roster, or tasks assigned to them |
| read | May view objects inside the scope, in the form `PRV-02` allows the role, without changing them |
| none | No access; the capability is not shown |

A capability marked V1 or V2 does not exist before that release, and the roles that start at V1 (`org_lead`, `hospital_dept_user`, `regional_coordinator`, and in practice `platform_analyst`) hold no rights before V1. Notes after the tables qualify individual rows.

**Donor and Recipient Portal (DON).** Capabilities used by donors, requesters, organisations and hospital departments, with the staff rights on the same objects.

| Row | Capability (features) | `guest` | `donor` | `requester` | `org_lead` | `hospital_dept_user` | `centre_registrar` | `centre_nurse` | `centre_physician` | `centre_lab` | `centre_inventory` | `centre_moderator` | `centre_coordinator` | `centre_admin` | `regional_coordinator` | `super_admin` | `platform_admin` | `platform_moderator` | `support_agent` | `platform_analyst` | `compliance_officer` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M01 | Read public pages: landing, knowledge base, centre, venue and city pages, request board and request cards, document verification (`PUB-01`..`PUB-04`, `PUB-10`, `APT-01`, `REQ-04`) | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read |
| M02 | Eligibility self-check; travel, medication and vaccine check (`ELG-01`, `ELG-03` V1) | own | own | own | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none |
| M03 | Submit a blood request or claim a guest request; desk and department authoring (`REQ-01`, `MOD-06`, `HOS-03` V1, `BOT-05` V1) | own | own | own | own | own | full | none | none | none | none | full | none | none | none | none | none | none | none | none | none |
| M04 | Manage a request: edit, extend, close with a reason, delegate, post updates, answer "still needed?", share the family invitation link (`REQ-03`, `REQ-05`, `BOT-02`) | none | none | own | own | own | read | none | none | none | none | full | none | read | read | none | full | full | read | none | none |
| M05 | Respond to requests: needs feed, request alerts, pledge, confirm, withdraw, waitlist, masked contact relay (`RSP-02`, `RSP-03`, `RSP-05`, `BOT-02`, `SAF-01`) | read | own | own | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | none | none |
| M06 | Plan visits: walk-in intent, booking, rescheduling, cancellation, reminders and one-tap confirmation, queue ticket (`APT-02`..`APT-04`, `APT-07`, `APT-08` V1) | none | own | none | own | none | full | none | none | none | none | none | none | read | none | none | none | none | full | none | none |
| M07 | Donor profile, availability, locations and request preferences (`DPR-01`, `RSP-06`) | none | own | none | none | none | full | read | read | none | none | none | read | read | none | none | none | none | read | none | none |
| M08 | Donor home, card, history, documents, benefits, health results and self-reported donations (`DPR-02`..`DPR-04`, `DPR-06` V1, `DPR-07` V1, `GAM-01`) | none | own | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none |
| M09 | Recognition: tiers, badges, Faxriy and regular-donor progress, leaderboards, public profile and its visibility settings, share cards (`GAM-02`, `GAM-03`, `GAM-05`..`GAM-07`, `DPR-08`, `GRW-08` V1) | read | own | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read | read |
| M10 | Dependant profiles managed by a proxy (`DPR-09` V1) | none | own | none | none | none | read | none | none | none | none | none | none | none | none | none | none | none | read | none | none |
| M11 | Community: teams, referrals, virtual campaigns, event pages and registration, donating with a friend (`GRW-01`, `GRW-02`, `GRW-04`, `GRW-05`, V1) | read | own | own | own | none | none | none | none | none | none | none | read | none | none | none | read | read | none | none | none |
| M12 | Organisation side: profile, members and tallies, volunteer pools, drive requests, event roster under undertaking, bookings for members, host counter and report (`ACC-09`, `DRV-01`, `DRV-04`, `DRV-05`, `DRV-08`, V1) | none | own | none | own | none | none | none | none | none | none | none | read | read | none | none | read | none | none | none | none |
| M13 | Hospital department workspace: department requests and templates, case confirmation, credited units and remaining quota (`HOS-03`, `HOS-04`, V1) | none | none | none | none | own | read | none | none | none | none | full | none | full | read | none | read | read | none | none | none |

**Blood Center Portal (BCP).** Capabilities used at a centre's desk, screening room, laboratory, store and office.

| Row | Capability (features) | `guest` | `donor` | `requester` | `org_lead` | `hospital_dept_user` | `centre_registrar` | `centre_nurse` | `centre_physician` | `centre_lab` | `centre_inventory` | `centre_moderator` | `centre_coordinator` | `centre_admin` | `regional_coordinator` | `super_admin` | `platform_admin` | `platform_moderator` | `support_agent` | `platform_analyst` | `compliance_officer` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M14 | Donor lookup and check-in; records for unregistered walk-ins (`DNR-01`) | none | none | none | none | none | full | read | read | none | none | none | none | read | none | none | none | none | none | none | none |
| M15 | Open the staff donor record in the sections `PRV-02` allows the role (`DNR-09`) | none | none | none | none | none | read | read | read | read | none | read | read | read | none | none | none | none | none | none | none |
| M16 | Write staff notes, operational flags and contact-log entries (`DNR-09`, `OUT-02`) | none | none | none | none | none | full | none | full | none | none | full | full | full | none | none | none | none | none | none | none |
| M17 | Questionnaire review, screener decision, health-data and testing consent (`DNR-02`, `RUL-05`) | none | none | none | none | none | none | read | full | none | none | none | none | none | none | none | none | none | none | none | none |
| M18 | Vitals, haemoglobin and express typing (`DNR-03`) | none | none | none | none | none | none | full | full | none | none | none | none | none | none | none | none | none | none | none | none |
| M19 | Attendance outcome, donation recording and adverse reactions (`DNR-04`, `DNR-05` V1, `ONB-06`) | none | none | none | none | none | read | full | full | none | none | none | none | read | none | none | none | none | none | none | none |
| M20 | Correct or reverse a donation record (`DNR-04`, `SHD-05`) | none | none | none | none | none | own | own | full | none | none | none | none | full | none | none | none | none | none | none | none |
| M21 | Deferrals: apply, change, end, reinstate, physician override (`DEF-01`, `RUL-03`, `RUL-04`) | none | none | none | none | none | read | read | full | none | none | none | none | none | none | none | none | none | none | none | none |
| M22 | Laboratory results: entry, batch import, release of non-sensitive results, laboratory-level group confirmation (`DEF-02` V1) | none | none | none | none | none | none | none | read | full | none | none | none | none | none | none | none | none | none | none | none |
| M23 | Reactive, indeterminate and confirmed positive results (`DEF-03` V1) | none | none | none | none | none | none | none | full | full | none | none | none | none | none | none | none | none | none | none | none |
| M24 | Plasma quarantine, post-donation information, look-back and component withdrawal (`DEF-04`, `DEF-07`, `ELG-04`, V1) | none | none | none | none | none | none | none | full | full | full | none | own | none | none | none | none | none | none | none | none |
| M25 | Programmes and registries: apheresis qualification, paid and immune programmes, rare-donor registry (`DEF-06`, `DEF-08`, `DEF-10`, V1) | none | none | none | none | none | read | none | full | read | none | none | read | read | none | none | none | none | none | none | none |
| M26 | Documents and certificates: replacement-donation certificate (`MOD-02`) and, from V1, employer certificate, deferred-attendance document, donation confirmation and Donor guvohnomasi (`DNR-06`) | none | none | none | none | none | full | none | full | none | none | none | none | full | none | none | none | none | none | none | none |
| M27 | Self-reported donation verification queue (`DNR-08`) | none | none | none | none | none | full | none | none | none | none | none | none | full | none | none | none | none | none | none | none |
| M28 | Legacy registry import (`DNR-07`) | none | none | none | none | none | none | none | read | none | none | none | none | full | none | none | none | none | none | none | none |
| M29 | Request moderation: verify, ask for information, edit, set accepted groups, approve, reject, transfer; after-hours escalation (`MOD-01`, `MOD-07`, `ONB-06`) | none | none | none | none | none | none | none | none | none | none | full | none | read | full | none | read | full | read | none | none |
| M30 | Replacement cases, desk requests, pledge tracking, crediting and retroactive claims (`MOD-02`, `MOD-03`, `MOD-06`, `RSP-04`) | none | none | none | none | none | full | none | none | none | none | full | none | read | read | none | none | read | none | none | none |
| M31 | Day view, planned arrivals, arrival monitor, staff-created bookings and intents, no-shows, walk-in queue, centre-initiated cancellation and rebooking (`SCH-03`, `SCH-04`, `SCH-06` V1) | none | none | none | none | none | full | read | read | none | none | none | none | full | none | none | none | none | none | none | none |
| M32 | Slot templates, capacity modes and pools, demand-based controls (`SCH-01`, `SCH-02` V1) | none | none | none | none | none | read | none | none | none | none | none | none | full | none | none | none | none | none | none | none |
| M33 | Mobile sessions, drives and events, centre side: drive review, event setup and codes, team and vehicle, volunteers, typing events, post-event report, offline sessions (`SCH-05`, `SCH-07`, `SHD-07`, `DRV-01`, `DRV-02`, `DRV-05`, `DRV-07`, `DRV-08`, V1) | none | none | none | none | none | read | read | read | none | none | none | full | full | none | none | none | none | none | none | none |
| M34 | Stock, need level, expiry, unit traceability and issue events (`STK-01`, `STK-02`, `STK-04` V1, `STK-05` V1) | none | none | none | none | none | none | none | none | read | full | read | read | full | read | none | read | none | none | read | none |
| M35 | Outreach: composer, call lists, cap-exhausted matches, recall campaigns and call-ups, shortage declarations and appeals (`OUT-01`..`OUT-04`) | none | none | none | none | none | none | none | none | none | read | read | full | full | read | none | none | none | none | none | none |
| M36 | Daily close-out and statutory registers (`RPT-05`) | none | none | none | none | none | full | read | full | none | none | none | none | read | none | none | none | none | none | none | none |
| M37 | Centre KPIs, donor-base analytics, milestone verification and honorary nomination (`RPT-01`, `RPT-02` V1, `RPT-03` V1) | none | none | none | none | none | none | none | none | none | none | read | read | full | read | none | read | none | none | read | none |
| M38 | Centre profile, sites, settings and policies, staff and roles, on-call rota (`ONB-02`..`ONB-05`, `ACC-08`, `MOD-07`) | none | none | none | none | none | read | read | read | read | read | read | read | full | read | read | full | none | read | none | none |

**Admin Portal (ADM).** Capabilities of the platform operator, regional coordinators and centre administrators acting on national objects.

| Row | Capability (features) | `guest` | `donor` | `requester` | `org_lead` | `hospital_dept_user` | `centre_registrar` | `centre_nurse` | `centre_physician` | `centre_lab` | `centre_inventory` | `centre_moderator` | `centre_coordinator` | `centre_admin` | `regional_coordinator` | `super_admin` | `platform_admin` | `platform_moderator` | `support_agent` | `platform_analyst` | `compliance_officer` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M39 | Centre registry, onboarding approvals, capability policy, oversight and acting on behalf (`CTR-01`, `CTR-02`, `CTR-03` V1, `CTR-05`) | none | none | none | none | none | none | none | none | none | none | none | none | read | read | read | full | read | read | none | read |
| M40 | Regional views: dashboards, escalations, appeals, cross-centre coordination, regional honour lists (`CTR-04` V1) | none | none | none | none | none | none | none | none | none | none | none | none | none | full | none | read | read | none | none | none |
| M41 | Hospital directory, serving-centre routing, hospital and department verification (`HOS-01`, `HOS-02` V1) | read | read | read | read | own | read | none | none | none | none | read | none | full | read | read | full | read | read | none | none |
| M42 | User directory, support inbox and console, complaints and surveys (`USR-01`, `USR-06`, `USR-07` V1, `USR-08` V1) | none | none | none | none | none | none | none | none | none | none | none | none | own | none | read | read | read | full | none | read |
| M43 | Identity review and duplicate merge (`USR-02`) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | full | read | read | none | read |
| M44 | Global moderation queue, held content, national request oversight and routing (`TRS-01`, `TRS-02`, `SAF-05`) | none | none | none | none | none | none | none | none | none | none | none | none | none | read | none | read | full | read | none | none |
| M45 | Suspensions, bans, sanction ladder and appeals (`USR-04`, `SAF-04` V1) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | read | none | none |
| M46 | Fraud, scam and impersonation investigation; intake of outside requests (`TRS-03` V1, `TRS-05` V2) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | none | none | read |
| M47 | Organisation verification and permissions (`USR-05` V1) | none | none | none | own | none | none | none | none | none | none | none | none | none | none | none | full | read | read | none | none |
| M48 | Deceased-user handling (`USR-09` V1) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | full | none | full | none | none |
| M49 | Role assignment, access administration and break-glass (`USR-03`, `ACC-08`) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | full | full | none | none | none | read |
| M50 | Rules and catalogues: rule profiles, deferral catalogue, questionnaires, reference data and legal constants, reason codes, localisation (`RUL-01`, `CFG-01` V1, `CFG-02`, `CFG-03`, `CFG-04` V1, `CFG-07`) | none | none | none | none | none | none | none | read | none | none | none | none | read | none | read | full | none | none | none | read |
| M51 | Templates, channel settings, contact-budget values, feature flags, kill switches and regional rollout (`CFG-05`, `CFG-06`, `SHD-08`) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | read | none | none | read |
| M52 | Gamification definitions: badges, tiers, leaderboard scopes, campaign rules, referral, team and league administration (`GMA-01`, `GMA-02`, `GMA-03`, `GMA-06` V1, `GMA-07` V1) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | read | none | none | none |
| M53 | Recognition moderation: leaderboard hide-on-request, anti-gaming review, platform evidence queue (`GMA-03`, `GMA-08`, `SAF-03`) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | read | none | none |
| M54 | Honorary nomination consolidation and Ministry export (`GMA-04` V1) | none | none | none | none | none | none | none | none | none | none | none | none | read | none | none | full | none | none | none | full |
| M55 | Content and campaigns: knowledge base, banners, campaign calendar, national shortage alerts, emergency mode, national broadcasts (`CNT-01`..`CNT-05`, `NTF-05`) | none | none | none | none | none | none | none | none | none | none | none | read | read | read | read | full | read | none | none | none |
| M56 | Legal texts, consent versions, agreements and undertakings register (`PRA-01`, `PRA-03`) | none | none | none | none | none | none | none | none | none | none | none | none | read | none | read | read | none | none | none | full |
| M57 | Data-subject requests, disclosure requests, breach register, retention and legal-basis register (`PRA-02`, `PRA-04`, `PRA-05`, `PRV-04`, V1; manual `ACC-06` processing at MVP) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | read | none | read | none | full |
| M58 | Audit search, compliance reports and access review (`PRV-03`, `OPS-01` V1, `PRA-06` V1) | none | none | none | none | none | none | none | none | none | none | none | none | read | none | read | read | none | none | none | full |
| M59 | Analytics: national dashboard, funnels, comparisons, exports and open data (`ANA-01`..`ANA-04`) | none | none | none | none | none | none | none | none | none | none | none | none | read | read | read | read | none | none | full | read |
| M60 | Operations: delivery monitoring, integrations, data import and migration, system status (`OPS-02`..`OPS-05`) | none | none | none | none | none | none | none | none | none | none | none | none | none | none | read | full | none | read | none | none |

**Notes to the matrix.**

- M01: Public pages never show personal data; request cards are anonymised (`PRV-05`).
- M02: A guest's result is not saved; a signed-in user may save a self-deferral, which stays advisory ([01 §1.5] level L4).
- M03: `guest` submits with a phone confirmed by a one-time code and claims the request later; `org_lead` only for organisation types that allow request authoring (`ACC-09`); naming the patient needs level 1 (`PRV-05`); desk requests are approved on creation and department requests may be auto-approved per centre (`OD-07`); from V2 `platform_moderator` converts outside posts into requests (`TRS-05`).
- M04: A material change returns the request to moderation (`REQ-03`); `centre_moderator` closes only for the reasons [02 §3.3] gives it; platform roles cancel invalid requests and restore errors ([02 §3.1]); `org_lead` and `hospital_dept_user` act on their organisation's or department's requests only.
- M05: Pledging needs level 1 (section 4.2); a guest can open an invitation link and see the status but must register to pledge (`PUB-04`, `REQ-05`); the requester sees pledges through the public-profile rules and never a phone number or a reason ([02 §4.2]); `support_agent` withdraws a pledge only at the donor's request ([02 §4.1]).
- M06: `org_lead` books or registers intents for members of its events with their agreement (`DRV-04`); staff create bookings and intents through `SCH-03`; `support_agent` cancels at the donor's request only ([02 §6.1]).
- M07: Centre-confirmed fields are locked for the donor (`DPR-01`); `centre_registrar` updates identity and contact data at check-in; `support_agent` sees non-medical fields only (`USR-01`).
- M08: Health results sit behind a second factor (`ACC-05`, `DPR-07`); staff see the same data in the staff donor record (M15).
- M09: Everyone else sees only what the donor's visibility settings and the leaderboard rules allow (`DPR-08`, `GMA-03`).
- M10: The donor acts as `family_proxy`; the dependant presents their own document at the desk (`DPR-09`).
- M11: A team the donor created is held as `team_champion`; `requester` covers "for a patient" teams and virtual campaigns (`GRW-02`, `REQ-08`); team verification and merges are in M52.
- M12: Roster access needs the undertaking (`PRA-03`); an `event_volunteer` sees the roster only when the shift needs it; `donor` holds their own membership and shifts; the centre side of drives is M33.
- M13: The serving centre may revoke posting permission or suspend a department (`HOS-03`, `HOS-04`).
- M14: The QR card is readable without a connection (`DPR-03`); a record for an unregistered walk-in needs consent (`DNR-01`).
- M15: Every read is audited (`PRV-03`); deferral reasons are visible to physicians of the issuing centre only, other roles see existence, class and end date (`PRV-02`, `OD-05`).
- M16: Medical notes are written by physicians only (proposed); the deceased flag starts `USR-09`; a suspected duplicate goes to `USR-02` as a merge request.
- M17: Nurses prepare the review; the decision block is the physician's ([02 R-11]).
- M19: `centre_registrar` may record the outcome `attendance.left_without_donating` and no-shows at the close-out (proposed).
- M20: "own" covers the person's own entries before the close-out; after it a reason and a second approver are required and issued documents are revoked (`SHD-05`, `PUB-10`, section 4.4).
- M21: Laboratory-driven codes are applied from results (`DEF-02`); other centres see existence, class and end date (`OD-05`); self-deferrals belong to the donor (`ELG-01`).
- M22: A group discrepancy holds the units, tasks the physician and never notifies the donor (`DEF-02`).
- M23: Human contact only (section 5.1); every step is audited (`DEF-03`).
- M24: `centre_coordinator` "own" covers recall tasks assigned to them, without the medical reason; `centre_inventory` acts on units only.
- M25: Programmes run only within the capability policy (`CTR-05`); the rare-donor call protocol runs through the outreach composer (`DEF-08`, `OUT-01`).
- M26: The Donor guvohnomasi needs the authorised signatory (section 4.4); every document carries a verification code (`PUB-10`).
- M28: Platform-side import tools arrive with `OPS-04` (V1, M60).
- M29: `regional_coordinator` is the second after-hours step and hears appeals within the viloyat (V1); `platform_moderator` is the last step acting for the centre (`OD-06`) and owns transfers between centres (`TRS-02`); the on-call designation is in section 4.4.
- M30: Another connected centre credits and sees its own credits (`OD-01`); `regional_coordinator` reads cases for cross-centre coordination (`CTR-04`), as [02 §5.1] lists among a case's viewers (Region, V1).
- M31: Cancelling by blood type without an explanation is not allowed ([02 §6.3]).
- M33: At the session every staff member records under their own role (`SCH-07`, mobile team member in section 4.4). `platform_admin` removes invalid drive requests and abusive or invalid events, such as those of an organisation that lost its verification, under `CTR-03` and `USR-05` ([02 §11]).
- M34: Raw counts stay internal and only the derived need level is public (`STK-02`); `platform_analyst` sees aggregates only.
- M35: Registry search stays within the `PRV-02` scope with a purpose prompt and no export of numbers (`OUT-02`); centre approval rules apply (outreach approver, section 4.4); the contact budget applies (`SHD-08`). `centre_inventory` may prepare a shortage draft from stock data for a declarer; from V1 `regional_coordinator` declares regional-scope shortages and composes regional broadcasts, and national alerts and broadcasts belong to M55 ([02 §14.2], [02 §14.3], `OUT-03`, `CTR-04`).
- M36: Sign-off by the physician in charge only (section 4.4).
- M37: Handing over and posting milestone items (`milestone_award`, `RPT-03`) is a desk task: `centre_registrar` and `centre_coordinator` mark items collected, mailed or presented on their centre's list ([02 §12.5]); verification and nomination stay with `centre_admin`.
- M38: `platform_admin` creates the centre at onboarding and acts on its behalf under audit from V1 (`ONB-01`, `CTR-03`).
- M39: Request routing and reassignment belong to `TRS-02` (M44), not to `CTR-03`.
- M41: Guests, donors and requesters see the public fields of the hospital picker; callback numbers are visible to moderators only (`MOD-01`); `centre_admin` verifies the departments its centre serves and proposes directory corrections that `platform_admin` approves (`HOS-01`, `HOS-02`).
- M42: Complaints about a centre are routed to that centre (`USR-07`), hence `centre_admin` "own".
- M43: Centre staff send a merge request from the staff donor record (M16).
- M44: `regional_coordinator` reads the requests of its viloyat. `compliance_officer` works only the access-anomaly items that `PRA-06` routes into the queue and the incidents escalated to it under `PRA-05` ([02 §13.1]; M58).
- M47: `org_lead` submits documents and sees the decision for its own organisation.
- M48: Acts on a verified report and is reversible when reported in error (`USR-09`).
- M49: `platform_admin` assigns every role except `super_admin` and `compliance_officer` (proposed); centre staff roles are assigned by `centre_admin` in M38; break-glass rules are in section 4.7.
- M50: Medical values change only after the sign-off named in [01 §17]; centres tighten rules locally in their settings (M38, `ONB-05`).
- M51: Out of hours `platform_moderator` asks the on-duty `platform_admin` to use a kill switch (proposed).
- M54: `compliance_officer` approves the minimised export and the transfer notice (`GMA-04`, `PRA-02`).
- M55: National and above-threshold broadcasts need two-person approval (`NTF-05`, broadcast co-approver in section 4.4).
- M57: At MVP deletion and correction requests are processed by hand (`ACC-06`); `support_agent` receives and routes them.
- M58: `centre_admin` searches its own centre's audit (`PRV-03`) and recertifies its staff list (`PRA-06`).
- M59: Aggregates only, with cell-size suppression (`ANA-03`, `GMA-03`).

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

## 6. Unverified and proposed items

### 6.1 Unverified items

Section 1.3 promises that every "(unverified)" marker of this document is listed here. Where another foundation document has since settled an item, the row says so and section 2 has been updated accordingly.

| # | Section | Item | Status, owner or route |
|---|---|---|---|
| UV-1 | 1.4, the name columns of sections 2 and 4.3 | Uzbek and Russian working terms, including the role names | Native-speaker and legal review through `LOC-03` and the legal-term glossary of `CFG-04` |
| UV-2 | 2.1 Regular donor | Whether PP-348 counts a rolling 12 months or a calendar year | Default: a rolling window, `recognition.regular_donor.window` [01 §12.1]; owner Ministry of Health (CNF-53) |
| UV-3 | 2.1 Relative | Which relatives are "close relatives" for the PP-348 family entitlement | Settled: parents, spouse, children, brothers and sisters, the spouse's parents (PP-348 item 4(в), verified; [01 §1.7], [01 §12.1]); section 2.1 updated and its marker removed |
| UV-4 | 2.1 Platform operator | Legal name and form of the operator | Owner legal; linked to `OD-14` |
| UV-5 | 2.3 Autologous donation | Whether the 2026 autologous procedure replaces parts of Regulation 2556 | Owner Ministry of Health with legal; no confirmation item in [01 §17] yet |
| UV-6 | 2.3 Donor category (Regulation 2556) | Definitions of "active" and "reserve" and the official Uzbek wording | Partly settled: "active" means paid (Regulation 2556 Art. 1, [01 §1.6]); "reserve" and "replacement" are absent from the current text and stay practice tags (CNF-05, owner Ministry of Health, [01 §1.7]); section 2.3 updated; the official Uzbek wording of each category stays (unverified) |
| UV-7 | 2.3 Donor guvohnomasi | Article mapping | Settled: Regulation 2556 Art. 40; Art. 42 is the deferred-attendance document ([01 §1.6], [03 §1]); section 2.3 updated and its marker removed |
| UV-8 | 2.9 Faxriy progress tracker | How a mixed history of whole-blood and component donations counts | Default: separate counters, `recognition.faxriy.mixed_counting` [01 §12.2], now stated in section 2.9; owner Ministry of Health (CNF-54) |
| UV-9 | 3.6 P4 | Whether hospitals ask the families of chronically transfused patients to replace blood for every transfusion | [03 §11] confirms the practice for surgery, oncology and transplant care only; owner RBTC (see also [03 U13]) |
| UV-10 | 4.3 `regional_coordinator` | Which body employs or nominates the regional coordinator | Owner RBTC with the Ministry of Health; to be settled in `CTR-04` |
| UV-11 | 2.7 Unified Donor Centre | Where the Unified Donor Centre sits in the blood service and in what form exclusions reach it | Owner RBTC with the Ministry of Health; [03 U3], CNF-47 |
| UV-12 | 2.7 Blood service | The article of Law 402-II on the blood service: Art. 12 is cited without confirmation, since `01-domain-rules` read Arts. 2, 4-9 and 17-21 and `03-uzbekistan-context` §1 does not list it (section 5.4 LC-6) | Owner legal; confirm before a PRD cites the article |

### 6.2 Proposed items

Items marked (proposed) in sections 3 to 5 (section 2.17 only repeats the role proposals), with the PRD that confirms or rejects each. Until then PRDs assume the proposal and link this row.

| # | Section | Proposal | Confirmed or rejected in |
|---|---|---|---|
| PR-1 | 4.2, 4.3 | Identity level 1 to pledge, to receive certificates and to count toward Faxriy progress; level 1 for `team_champion`; level 2 for `super_admin` once `ACC-04` is live | `ACC-03`, `ACC-07` |
| PR-2 | 4.3, 4.5 | `centre_nurse` split from the inventory's "screener/physician" | `ACC-07`, `ONB-04` |
| PR-3 | 4.3, 4.5 | `super_admin` split from "platform admin", created by two super administrators and assigning `compliance_officer` | `ACC-07`, `USR-03` |
| PR-4 | 4.3, 4.5 | `platform_analyst` as a new, aggregate-only role | `ACC-07`, `ANA-01` |
| PR-5 | 4.3, 4.5 | `compliance_officer` as the key for the inventory's "privacy officer" | `ACC-07`, `PRA-03` |
| PR-6 | 4.3 | Further organisation leads invited by an existing lead; the department workspace reached through the web portal; a second factor for `hospital_dept_user` | `ACC-09`, `HOS-02` |
| PR-7 | 4.4 | A second disclosure approver from `super_admin` or `platform_admin`; `platform_admin` as community manager for ambassadors until a role exists | `PRA-04`, `GRW-07` |
| PR-8 | 4.6 | Notes M16 (medical notes by physicians only), M19 (registrars record "left without donating" and no-shows at the close-out), M49 (who assigns which role) and M51 (kill switch out of hours) | `DNR-09`, `DNR-04`, `USR-03`, `CFG-06` |
| PR-9 | 4.7 | SG-2 (no self-dealing), SG-3 (maker and checker for rule changes, two super administrators), SG-12 (emergency override of the contact budget) | `ACC-07`, `DNR-04`, `CFG-01`, `SHD-08` |
| PR-10 | 5.3 | DP-2 applied to fixed sites; DP-6 close-out blocked while back-entry is pending | `DNR-01`, `RPT-05` |

## 7. Index of shared names

This section lists every shared name of the foundation set in one place, so that a PRD author can look a name up before using it: the rule-profile parameters of `01-domain-rules` with their defaults (7.1), the machines and states of `02-lifecycles` (7.2), the lifecycle timers and limits of `02-lifecycles` (7.3), the roles and designations of section 4 (7.4), the message sensitivity classes and the classes that sit next to them (7.5), the rows of `04-open-decisions-register` (7.6) and the other code families (7.7). The index repeats names and defaults for lookup only: the document and section named in each part are authoritative, a PRD cites them and not this index, and any change to a name or default is made there first and copied here in the same edit (section 1.5).

### 7.1 Rule-profile parameters (`01-domain-rules`)

Every dotted parameter name of `01-domain-rules`, grouped by the section that defines it, with its Uzbekistan default. Cite a parameter as `name` [01 §n] (section 5.5). Units follow the suffix of the name ([01 §1.3]); "true" and "false" are flags, and a value written as a word is an enumeration. The confirmation status of each value (CNF-nn) is in the defining section and in [01 §17].

**[01 §2.2] Volume parameters**

| Parameter | Default |
|---|---|
| `donation_type.whole_blood.standard_volume_ml` | 450 |
| `donation_type.whole_blood.max_volume_ml` | 500, excluding anticoagulant |
| `donation_type.whole_blood.max_sample_volume_ml` | 40 |
| `donation_type.whole_blood.standard_volume_min_weight_kg` | 50 (below it the standard volume is not applied) |
| `donation_type.whole_blood.standard_volume_min_height_cm` | 150 (below it the standard volume is not applied) |
| `donation_type.plasma.max_volume_ml` | 600 |
| `donation_type.plasma.max_volume_ml_per_kg` | 10 (the lower of this and 600 mL applies) |
| `donation_type.red_cells_single.max_volume_ml` | 200 |
| `donation_type.red_cells_double.max_volume_ml` | 400 |
| `donation_type.multicomponent.max_total_volume_ml` | 750 |
| `donation_type.multicomponent.max_red_cells_ml` | 400 |
| `donation_type.multicomponent.max_plasma_ml` | 700 |
| `donation_type.platelets.end_of_procedure_min_platelets_x10e9_per_l` | 100 |
| `donation_type.granulocytes.min_yield_x10e9_cells` | 10 |
| `donation_type.whole_blood.slot_minutes` | 60 |
| `donation_type.plasma.slot_minutes` | 75 |
| `donation_type.plasma.first_donation_slot_minutes` | 90 |
| `donation_type.platelets.slot_minutes` | 120 |
| `donation_type.red_cells_single.slot_minutes` | 60 |
| `donation_type.red_cells_double.slot_minutes` | 90 |
| `donation_type.granulocytes.slot_minutes` | 120 |
| `donation_type.multicomponent.slot_minutes` | 120 |

**[01 §3.3] Interval parameters**

| Parameter | Default |
|---|---|
| `interval.whole_blood_to_whole_blood.male_months` | 2 |
| `interval.whole_blood_to_whole_blood.female_months` | 3 |
| `interval.whole_blood_to_plasma_months` | 1 |
| `interval.whole_blood_to_platelets_months` | 1 |
| `interval.whole_blood_to_red_cells_single.male_months` | 2 |
| `interval.whole_blood_to_red_cells_single.female_months` | 3 |
| `interval.whole_blood_to_red_cells_double_days` | 90 |
| `interval.whole_blood_to_granulocytes_months` | 1 |
| `interval.plasma_to_whole_blood_months` | 1 |
| `interval.plasma_to_plasma_days` | 14 |
| `interval.plasma_to_plasma.floor_days` | 7 |
| `interval.plasma_to_platelets_months` | 1 |
| `interval.plasma_to_red_cells_single_months` | 1 |
| `interval.plasma_to_red_cells_double_months` | 1 |
| `interval.plasma_to_granulocytes_months` | 1 |
| `interval.platelets_to_whole_blood_months` | 1 |
| `interval.platelets_to_plasma_months` | 1 |
| `interval.platelets_to_platelets_days` | 14 |
| `interval.platelets_to_red_cells_single_days` | 14 |
| `interval.platelets_to_red_cells_double_days` | 14 |
| `interval.platelets_to_granulocytes_days` | 14 |
| `interval.red_cells_single_to_whole_blood.male_months` | 2 |
| `interval.red_cells_single_to_whole_blood.female_months` | 3 |
| `interval.red_cells_single_to_plasma_months` | 1 |
| `interval.red_cells_single_to_platelets_days` | 30 |
| `interval.red_cells_single_to_red_cells_single.male_months` | 2 |
| `interval.red_cells_single_to_red_cells_single.female_months` | 3 |
| `interval.red_cells_single_to_red_cells_double_days` | 90 |
| `interval.red_cells_single_to_granulocytes_days` | 30 |
| `interval.red_cells_double_to_whole_blood_days` | 120 |
| `interval.red_cells_double_to_plasma_days` | 60 |
| `interval.red_cells_double_to_platelets_days` | 60 |
| `interval.red_cells_double_to_red_cells_single_days` | 90 |
| `interval.red_cells_double_to_red_cells_double_days` | 120 |
| `interval.red_cells_double_to_granulocytes_days` | 60 |
| `interval.granulocytes_to_whole_blood_months` | 1 |
| `interval.granulocytes_to_plasma_months` | 1 |
| `interval.granulocytes_to_platelets_days` | 30 |
| `interval.granulocytes_to_red_cells_single_days` | 30 |
| `interval.granulocytes_to_red_cells_double_days` | 30 |
| `interval.granulocytes_to_granulocytes_days` | 60 |
| `interval.plasma_break.after_procedures_count` | 10 |
| `interval.plasma_break_months` | 1 |
| `interval.multicomponent_rule` | longest component interval |
| `interval.undercollected_counts_as_donation` | true |
| `interval.autologous_counts_as` | whole_blood |

**[01 §3.4] Annual maximums and procedure counters**

| Parameter | Default |
|---|---|
| `cap.counting_window` | rolling_365_days |
| `cap.whole_blood_per_year.male_count` | 5 |
| `cap.whole_blood_per_year.female_count` | 4 |
| `cap.plasma_procedures_per_year_count` | 20 |
| `cap.plasma_volume_per_year_l` | 12 |
| `cap.platelets_per_year_count` | 24 |
| `cap.red_cells_double_per_year_count` | 2 (men; women are not eligible) |
| `cap.granulocytes_per_year_count` | 3 |
| `cap.red_cell_equivalents` | whole blood 1, red cells single 1, red cells double 2, all counted toward the whole-blood cap |

**[01 §4.1] Age**

| Parameter | Default |
|---|---|
| `eligibility.age.min_years` | 18 |
| `eligibility.age.routine_max_years` | 60 |
| `eligibility.age.physician_approval_max_years` | 65 |
| `eligibility.age.physician_approval_validity_months` | 12 |
| `eligibility.age.first_time_max_years` | 60 |
| `eligibility.age.first_time_over_max_fixed_site_only` | true |
| `eligibility.lapsed_after_months` | 24 |
| `eligibility.immune.rh_male_min_years` | 18 |
| `eligibility.immune.rh_male_max_years` | 50 |
| `eligibility.immune.staph_male_min_years` | 20 |
| `eligibility.immune.staph_male_max_years` | 50 |
| `eligibility.red_cells_double.min_age_years` | 20 |

**[01 §4.2] Body measurements and vital signs**

| Parameter | Default |
|---|---|
| `eligibility.weight.min_kg` | 50 |
| `eligibility.height.min_cm` | 150 |
| `eligibility.hb.male_min_g_per_l` | 128 |
| `eligibility.hb.female_min_g_per_l` | 120 |
| `eligibility.hct.male_min_percent` | 40 |
| `eligibility.hct.female_min_percent` | 38 |
| `eligibility.hb.review_above_male_g_per_l` | 180 |
| `eligibility.hb.review_above_female_g_per_l` | 165 |
| `eligibility.hb.venous_retest_band_g_per_l` | 5 |
| `eligibility.red_cells_double.male_only` | true |
| `eligibility.red_cells_double.min_weight_kg` | 70 |
| `eligibility.red_cells_double.min_hb_g_per_l` | 140 |
| `eligibility.bp.systolic_min_mmhg` | 90 |
| `eligibility.bp.systolic_max_mmhg` | 170 |
| `eligibility.bp.diastolic_min_mmhg` | 60 |
| `eligibility.bp.diastolic_max_mmhg` | 90 |
| `eligibility.pulse.min_bpm` | 60 |
| `eligibility.pulse.max_bpm` | 80 |
| `eligibility.pulse.regular_rhythm_required` | true |
| `eligibility.temperature.min_c` | 36.0 |
| `eligibility.temperature.max_c` | 37.0 |
| `eligibility.vitals.remeasure_after_rest_minutes` | 10 |

**[01 §4.3] Apheresis laboratory thresholds and periodic clearances**

| Parameter | Default |
|---|---|
| `clearance.plasma.initial_panel_required` | true |
| `clearance.plasma.repeat_panel_each_procedure` | true |
| `clearance.plasma.protein_fractions_every_procedures_count` | 5 |
| `clearance.plasma.blood_urine_analysis_validity_months` | 12 |
| `clearance.plasma.hepatitis_certificate_validity_months` | 6 |
| `clearance.plasma.chest_xray_validity_months` | 12 |
| `clearance.plasma.ecg_validity_months` | 12 |
| `clearance.plasma.female_gynaecology_validity_months` | 12 |
| `clearance.immune.antibody_titre_required` | true |
| `clearance.cell_donor.coagulation_time_at_first` | true |
| `clearance.cell_donor.ecg_validity_months` | 12 |
| `eligibility.platelets.antiplatelet_free_days` | 3 |
| `eligibility.platelets.min_platelets_x10e9_per_l` | 180 |
| `eligibility.plasma.total_protein_min_g_per_l` | 65 |
| `eligibility.plasma.total_protein_max_g_per_l` | 85 |
| `eligibility.apheresis.wbc_min_x10e9_per_l` | 4 |
| `eligibility.apheresis.wbc_max_x10e9_per_l` | 9 |
| `eligibility.apheresis.rbc_male_min_x10e12_per_l` | 4.0 |
| `eligibility.apheresis.rbc_female_min_x10e12_per_l` | 3.8 |
| `clearance.platelets.entry_steps` | prior whole-blood donation, vein assessment, HLA or HNA antibody screen for donors with past pregnancies |
| `eligibility.alt.upper_limit` | laboratory reference range |
| `clearance.reminder_before_expiry_days` | 30 |

**[01 §4.4] Screening rules**

| Parameter | Default |
|---|---|
| `eligibility.tti_screening_validity_days` | 7 |
| `eligibility.heavy_work.min_rest_hours` | 12 |

**[01 §5.2] Statutory temporary deferrals**

| Parameter | Default |
|---|---|
| `deferral.endoscopy_biopsy_months` | 6 |
| `deferral.tattoo_piercing_needle_months` | 6 |
| `deferral.tooth_extraction_months` | 6 |
| `deferral.abortion_months` | 6 |
| `deferral.outpatient_surgery_months` | 6 |
| `deferral.vaccination_tissue_injury_months` | 6 |
| `deferral.allogeneic_stem_cells_months` | 6 |
| `deferral.cornea_transplant_months` | 6 |
| `deferral.dura_mater_transplant_months` | 6 |
| `deferral.transfusion_months` | 6 |
| `deferral.acute_respiratory_infection_months` | 1 |
| `deferral.antibiotics_days` | 14 |
| `deferral.analgesics_salicylates_hours` | 72 |
| `deferral.menstruation_days_after_end` | 5 |
| `deferral.after_delivery_months` | 12 |
| `deferral.after_lactation_months` | 3 |
| `deferral.alcohol_hours` | 48 |
| `deferral.acute_rheumatic_fever_years` | 2 |
| `deferral.brucellosis_years` | 2 |
| `deferral.brucellosis_fractionation_exception` | true |
| `deferral.hiv_contact_months` | 12 |
| `deferral.malaria_history_years` | 3 |
| `deferral.malaria_area_months` | 6 |
| `deferral.malaria_area.floor_months` | 4 |
| `deferral.hepatitis_bc_contact_months` | 6 |
| `deferral.hepatitis_a_contact_months` | 3 |
| `deferral.typhoid_months` | 12 |
| `deferral.live_vaccine_months` | 1 |
| `deferral.killed_vaccine_months` | 1 |
| `deferral.toxoid_months` | 1 |
| `deferral.rabies_vaccine_months` | 12 |
| `deferral.mantoux_days` | 14 |
| `deferral.other_infection_months` | 6 |
| `deferral.allergy_exacerbation_months` | 2 |
| `deferral.prison_release_rule` | examination_and_pretest |
| `deferral.stay_abroad_months` | 6 |
| `deferral.stay_abroad.trigger_months` | 2 |
| `deferral.covid_vaccine_months` | 1 |
| `deferral.covid_illness_months` | 2 |

**[01 §5.3] Screening, laboratory and process deferrals**

| Parameter | Default |
|---|---|
| `deferral.low_hb_min_days` | 30 |
| `deferral.vitals_out_of_range_days` | 1 |
| `deferral.low_weight_height_rule` | written_conclusion |
| `deferral.apheresis_labs_min_days` | 30 |
| `deferral.alt_min_days` | 30 |
| `deferral.sexual_risk_months` | 6 |
| `deferral.other_sti_months` | 6 |
| `deferral.shared_needles_months` | 6 |

**[01 §8.2] Result statuses and consequences**

| Parameter | Default |
|---|---|
| `result.repeat_tests_after_initial_reactive_count` | 2 |
| `result.indeterminate_retest_after_days` | 120 |
| `result.alloantibody_retest_after_days` | 180 |
| `result.positive_contact_task_due_working_days` | 5 |

**[01 §9.2] Plasma quarantine**

| Parameter | Default |
|---|---|
| `quarantine.plasma.enabled` | true for every plasma unit intended for clinical transfusion |
| `quarantine.plasma.min_hold_days` | 120 |
| `quarantine.plasma.retest_sample_min_days_after_donation` | 120 |
| `quarantine.plasma.retest_markers` | HIV, hepatitis B, hepatitis C, syphilis |
| `quarantine.plasma.recall_reminder_days` | 120, 150 and 170 after the donation |
| `quarantine.plasma.decision_deadline_days` | 180 |
| `quarantine.plasma.retest_any_connected_centre` | true |
| `quarantine.plasma.next_donation_counts_as_retest` | true, when the sample is taken at least `quarantine.plasma.retest_sample_min_days_after_donation` after the quarantined donation |
| `quarantine.plasma.source_donations` | plasma apheresis; whole blood only when the centre records plasma made for clinical use |
| `quarantine.plasma.storage_max_c` | −25 |

**[01 §11] Component shelf lives and storage**

| Parameter | Default |
|---|---|
| `shelf_life.whole_blood_cpda1_days` | 35 |
| `shelf_life.red_cells_cpd_days` | 21 |
| `shelf_life.red_cells_cpda1_days` | 35 |
| `shelf_life.red_cells_additive_days` | 42 |
| `shelf_life.red_cells_open_system_hours` | 24 |
| `shelf_life.red_cells_frozen_years` | 10 |
| `shelf_life.platelets_days` | 5 |
| `shelf_life.platelets_extended_days` | 7 |
| `shelf_life.plasma_frozen_months` | 36 |
| `shelf_life.plasma_thawed_room_hours` | 4 |
| `shelf_life.plasma_thawed_fridge_hours` | 120 |
| `shelf_life.cryoprecipitate_months` | 36 |
| `shelf_life.granulocytes_hours` | 24 |

**[01 §12.1] Regular donor**

| Parameter | Default |
|---|---|
| `recognition.regular_donor.min_donations_count` | 3 |
| `recognition.regular_donor.window` | rolling_12_months |
| `recognition.regular_donor.types` | all_allogeneic |
| `recognition.regular_donor.counts_paid` | false |
| `recognition.regular_donor.counts_replacement` | true |
| `recognition.regular_donor.relatives` | parents, spouse, children, siblings, parents_in_law |

**[01 §12.2] Honorary donor (Faxriy donor)**

| Parameter | Default |
|---|---|
| `recognition.faxriy.whole_blood_count` | 40 |
| `recognition.faxriy.component_count` | 60 |
| `recognition.faxriy.mixed_counting` | separate |
| `recognition.faxriy.counts_paid` | false |
| `recognition.faxriy.award_day` | 06-14 |
| `recognition.faxriy.reward_brv_multiple` | 15 |
| `constant.brv_uzs` | 440000, effective 2026-09-01 |
| `recognition.faxriy.awarded_once` | true |

**[01 §13] Donor guarantees**

| Parameter | Default |
|---|---|
| `benefit.paid_release_exam_day` | true |
| `benefit.paid_release_donation_day` | true |
| `benefit.extra_rest_days_per_donation` | 1 |
| `benefit.extra_rest_day_use_within_months` | 12 |
| `benefit.no_hazardous_work_days` | 2 |
| `benefit.meal_allowance_percent_of_mrot` | 3 |
| `constant.mrot_uzs` | 1360000, effective 2026-09-01 |

**[01 §14.2] Adverse reactions: severity, timing and observation**

| Parameter | Default |
|---|---|
| `adverse.severity_grades` | 1..5 |
| `adverse.serious_min_grade` | 3 |
| `adverse.observation_minutes` | 15 |

**[01 §14.4] Adverse reactions: recording, reporting and follow-up**

| Parameter | Default |
|---|---|
| `adverse.serious_notify_lead_hours` | 24 |
| `aftercare.reaction_check_day` | 3 |
| `aftercare.self_report_window_days` | 14 |
| `aftercare.illness_report_window_days` | 14 |

### 7.2 Lifecycle machines and states (`02-lifecycles`)

Every machine with its states in the order of its state table, each written `machine.state` in a PRD, with the display name in parentheses for interface copy (section 5.5). Transitions, triggers, visibility and side effects are only in the section named.

| Machine | Lifecycle | `02-lifecycles` section | Owner feature | States (display name) | Flags, types and purposes |
|---|---|---|---|---|---|
| `request` | Blood request | 3 | SHD-04 | `draft` (Draft), `pending_moderation` (Pending moderation), `needs_changes` (Needs changes), `rejected` (Rejected), `active` (Active), `partially_covered` (Partially covered), `covered` (Covered), `fulfilled` (Fulfilled), `expired` (Expired), `closed` (Closed), `cancelled` (Cancelled), `archived` (Archived) | Flags `on_hold`, `stale`, `urgent`, `hidden_from_public`, `replacement`, `desk_authored`; outcome attribute `fulfilled`, `partially_fulfilled`, `unfulfilled` |
| `pledge` | Pledge (per pledge visit) | 4 | RSP-03 with RSP-04 and MOD-03 | `waitlisted` (Waitlisted), `pledged` (Pledged), `confirmed` (Confirmed), `arrived` (Arrived), `credited` (Credited), `no_show` (No-show), `withdrawn` (Withdrawn), `released` (Released) | — |
| `replacement_case` | Replacement case | 5 | SHD-06 | `open` (Open), `in_progress` (In progress), `settled` (Settled), `closed` (Closed) | — |
| `appointment` | Appointment | 6.1 | APT-02 with APT-03, SCH-03, SCH-04 | `requested` (Requested), `booked` (Booked), `reminded` (Reminded), `confirmed` (Confirmed), `checked_in` (Checked in), `completed` (Completed), `no_show` (No-show), `cancelled_by_donor` (Cancelled by donor), `cancelled_by_centre` (Cancelled by centre), `rescheduled` (Rescheduled) | "Verify at desk" flag; `initiated_by` on `rescheduled` |
| `walk_in_intent` | Walk-in intent | 6.2 | APT-07 | `declared` (Declared), `expected_today` (Expected today), `arrived` (Arrived), `lapsed` (Lapsed), `cancelled` (Cancelled), `converted` (Converted) | Flag `donor_confirmed`; "verify at desk" flag |
| `attendance` | Attendance (visit) | 7.1 | DNR-04 with DNR-01..DNR-03 | `checked_in` (Checked in), `in_screening` (In screening), `accepted` (Accepted for donation), `in_collection` (In collection), `completed` (Donated), `under_collected` (Under-collected), `aborted` (No collection), `samples_only` (Samples only), `deferred_at_screening` (Deferred at screening), `left_without_donating` (Left without donating) | Outcome states `completed`, `under_collected`, `aborted`, `samples_only`, `deferred_at_screening`, `left_without_donating` |
| `donation` | Donation record verification | 7.2 | SHD-05 | `pending_verification` (Pending verification), `verified` (Verified), `rejected` (Rejected), `withdrawn` (Withdrawn), `unclaimed` (Unclaimed), `reversed` (Reversed), `archived` (Archived) | Flags `paid`, `replacement`, `under_collected`, `autologous`, `awaiting_evidence`, `bulk_claim`, `excluded_from_counts`, `recorded_offline` |
| `donation_processing` | Donation processing (lab and product chain) | 7.3 | SHD-05, updated by DEF-02, DEF-04, STK-04, STK-05, DEF-07 | `collected` (Collected), `lab_cleared` (Laboratory cleared), `lab_reactive` (Not cleared by laboratory), `released` (Released), `discarded` (Discarded), `withdrawn` (Withdrawn) | Flag `plasma_held` |
| `adverse_reaction` | Adverse reaction | 7.4 | DNR-05 | `reported` (Reported by donor), `recorded` (Recorded), `under_follow_up` (Under follow-up), `closed` (Closed) | — |
| `donor_status` | Donor status (composite) | 8.1 | DPR-02, reading RUL-02, DEF-01, ACC, SAF-04 | `eligible` (Eligible), `prospective` (Ready for a first donation), `waiting_period` (Waiting period), `self_deferred` (Self-deferred), `temporarily_deferred` (Temporarily deferred), `deferred_pending_review` (Deferred pending review), `age_limit_reached` (Age limit reached), `permanently_deferred` (Permanently deferred) | Derived; flags `soft_dates`, `first_time`, `lapsed`, `age_approval_needed`, `review_before_next_donation`, `contact_restricted`, `pledge_restricted` |
| `deferral` | Deferral record | 8.3 | DEF-01 (self-deferral: ELG-01) | `self_declared` (Self-declared), `active` (Active), `ended` (Ended), `reinstated` (Reinstated), `cancelled` (Cancelled), `withdrawn` (Withdrawn) | Flags `donor_informed`, `imported`, `type_limited` |
| `identity_level` | Identity level | 8.4 | ACC-03 with ACC-04 | `level_0` (Phone only), `level_1` (Self-declared), `level_2` (State-verified), `under_review` (Under review) | Flag `desk_checked` |
| `centre` | Blood centre | 9.1 | ONB-01 with CTR-02 | `listed` (Listed), `pending_verification` (Pending verification), `needs_changes` (Needs changes), `onboarding` (Onboarding), `active` (Active), `suspended` (Suspended), `closed` (Closed), `archived` (Archived) | — |
| `site` | Site and mobile unit | 9.2 | ONB-03 | `draft` (Draft), `active` (Active), `temporarily_closed` (Temporarily closed), `closed` (Closed), `archived` (Archived) | — |
| `mobile_unit` | Site and mobile unit | 9.2 | ONB-03 | `in_service` (In service), `out_of_service` (Out of service), `decommissioned` (Decommissioned) | — |
| `account` | User account | 10.1 | ACC-01 with ACC-05, ACC-06, USR-04, USR-09 | `active` (Active), `locked` (Locked), `suspended` (Suspended), `banned` (Banned), `pending_deletion` (Pending deletion), `deleted` (Deleted), `deceased` (Deceased), `merged` (Merged), `pre_member` (Pre-member), `archived` (Archived) | Flags `restricted`, `merge_proposed`, `identity_review`, `legal_hold` |
| `phone_verification` | Phone binding and Telegram link (sub-lifecycles of the account) | 10.2 | ACC-05 (phone) and ACC-02 (Telegram), reading ACC-03 and ACC-04 | `verified` (Verified), `dormant` (Dormant), `marked_foreign` (Marked foreign), `detached` (Detached) | — |
| `telegram_link` | Phone binding and Telegram link (sub-lifecycles of the account) | 10.2 | ACC-05 (phone) and ACC-02 (Telegram), reading ACC-03 and ACC-04 | `not_linked` (Not linked), `pending_confirmation` (Pending confirmation), `linked` (Linked), `broken` (Broken) | — |
| `role_assignment` | Staff role assignment | 10.3 | ACC-08 | `invited` (Invited), `active` (Active), `blocked` (Blocked), `suspended` (Suspended), `expired` (Expired), `revoked` (Revoked), `cancelled` (Cancelled) | — |
| `drive_request` | Drive request | 11.1 | DRV-01 | `draft` (Draft), `pending_review` (Pending review), `needs_changes` (Needs changes), `approved` (Approved), `rejected` (Rejected), `cancelled` (Cancelled), `expired` (Expired) | — |
| `event` | Event, drive and campaign | 11.2 | SHD-07 | `draft` (Draft), `published` (Published), `in_progress` (In progress), `finished` (Finished), `reported` (Reported), `cancelled` (Cancelled), `archived` (Archived) | Types `mobile_session`, `centre_drive`, `awareness`, `typing`, `virtual_campaign`, `joint_donation`; flags `on_hold`, `private`, `attached_campaign` |
| `badge_award` | Badge award | 12.1 | GAM-03 with GMA-01 | `in_progress` (In progress), `pending_review` (Pending review), `earned` (Earned), `claimed` (Claimed), `expired` (Expired), `lapsed` (Lapsed), `revoked` (Revoked), `cancelled` (Cancelled) | — |
| `tier` | Tier | 12.2 | GAM-02 with GMA-02 | `prospective` (Prospective), `beginner` (Beginner), `responsible` (Responsible), `dedicated` (Dedicated), `experienced` (Experienced), `veteran` (Veteran), `steadfast` (Steadfast), `tireless` (Tireless), `legendary` (Legendary) | Derived; thresholds `tier.*_min_count` |
| `regular_donor_status` | Regular donor status | 12.3 | GAM-07 | `not_regular` (Not regular), `regular` (Regular), `expiring` (Expiring), `lapsed` (Lapsed) | Derived; flag `includes_replacement` |
| `faxriy_progress` | Faxriy donor progress | 12.4 | GAM-06 with RPT-03, GMA-04 | `in_progress` (In progress), `application_ready` (Application-ready), `nominated` (Nominated), `consolidated` (Consolidated), `awarded` (Awarded) | Flags `nomination_declined`, `not_in_order` |
| `milestone_award` | Milestone award delivery | 12.5 | GAM-04 | `earned` (Earned), `queued` (Queued), `to_collect` (To collect), `mailed` (Mailed), `ceremony_listed` (Ceremony listed), `delivered` (Delivered), `opted_out` (Opted out), `expired` (Expired), `revoked` (Revoked) | — |
| `leaderboard_period` | Leaderboard period | 12.6 | GAM-05 with GMA-03, GMA-07 | `scheduled` (Scheduled), `active` (Active), `finalising` (Finalising), `completed` (Completed), `cancelled` (Cancelled), `archived` (Archived) | — |
| `report` | Moderation report | 13.1 | SAF-02 with TRS-01 | `pending_review` (Pending review), `in_review` (In review), `escalated` (Escalated), `actioned` (Actioned), `dismissed` (Dismissed), `cancelled` (Cancelled), `archived` (Archived) | — |
| `sanction` | Sanction | 13.2 | SAF-04 (ladder), applied by USR-04 and TRS-01 | `pending_review` (Pending review), `active` (Active), `expired` (Expired), `lifted` (Lifted), `overturned` (Overturned), `cancelled` (Cancelled) | Types `warning`, `cooling_off`, `suspension`, `ban` |
| `appeal` | Appeal against a decision | 13.3 | SAF-04 with MOD-01 and TRS-02 | `pending_review` (Pending review), `in_review` (In review), `needs_info` (Needs info), `upheld` (Upheld), `dismissed` (Dismissed), `cancelled` (Cancelled), `expired` (Expired), `archived` (Archived) | — |
| `need_level` | Need level | 14.1 | STK-02 | `unknown` (Unknown), `sufficient` (Sufficient), `needed` (Needed), `critical` (Critical) | Derived, or set by hand with an expiry |
| `shortage` | Shortage declaration | 14.2 | OUT-03 with CNT-03, CNT-05 | `draft` (Draft), `pending_approval` (Pending approval), `active` (Active), `closed` (Closed), `expired` (Expired), `cancelled` (Cancelled) | Scopes `centre`, `regional`, `national`; type `mass_casualty`; flag `escalated` |
| `broadcast` | Broadcast (including shortage appeals) | 14.3 | NTF-05 with OUT-01 | `draft` (Draft), `pending_approval` (Pending approval), `scheduled` (Scheduled), `sending` (Sending), `paused` (Paused), `completed` (Completed), `cancelled` (Cancelled), `rejected` (Rejected), `expired` (Expired), `archived` (Archived) | Purposes `request_alert`, `shortage_appeal`, `recall`, `campaign` |

Shared state words (`draft`, `pending_*`, `booked`, `confirmed`, `checked_in`, `active`, `completed`, `cancelled`, `expired`, `closed`, `lapsed`, `no_show`, `withdrawn`, `released`, `revoked`, `archived`) mean the same in every machine ([02 §1.2]); `donation_processing.released` and `donation_processing.withdrawn` keep the blood-service meaning ([02 §7.3]). The machine rules are R-1 to R-12 ([02 §1.6]), the counting rules C-1 to C-12 ([02 §7.5]) and the cascade rules CS-1 to CS-8 ([02 §15]).

### 7.3 Lifecycle timers and limits (`02-lifecycles` section 16)

Every lifecycle parameter, written `machine.parameter_unit`, with its default. The basis of each value (source, product default or proposed) is in [02 §16]; the owner who confirms an unsettled value is in [02 §17]. The rule-profile parameters that machines read are in 7.1 and listed per machine in [02 §16.13].

| Parameter | Default | [02 §16] table |
|---|---|---|
| `request.draft_retention_days` | 7 days after the last edit | 16.1 |
| `request.moderation_sla_urgent_minutes` | 60 | 16.1 |
| `request.moderation_sla_standard_working_hours` | 8 | 16.1 |
| `request.escalation_on_call_minutes` | 30 | 16.1 |
| `request.escalation_regional_minutes` | 60 (once CTR-04 exists) | 16.1 |
| `request.escalation_platform_minutes` | 90 | 16.1 |
| `request.needs_changes_timeout_hours` | Urgent 6; standard 48 | 16.1 |
| `request.resubmit_window_days` | 7 | 16.1 |
| `request.resubmission_cap` | 2 | 16.1 |
| `request.search_until_default_days` | 7 days after approval, when no needed-by date applies | 16.1 |
| `request.search_until_max_days` | 30 days after approval | 16.1 |
| `request.max_extensions` | 3 | 16.1 |
| `request.still_needed_interval_hours` | Standard 72; urgent 24 | 16.1 |
| `request.still_needed_before_end_hours` | 24 | 16.1 |
| `request.stale_after_unanswered_nudges` | 2 | 16.1 |
| `request.alert_widening_after_minutes` | Urgent 60; standard 720 (12 hours) without any pledge | 16.1 |
| `request.pledge_notice_daily_cap` | 5 | 16.1 |
| `request.max_live_per_account` | 3 | 16.1 |
| `request.reopen_window_hours` | 72 | 16.1 |
| `request.max_reopens` | 1 | 16.1 |
| `request.crediting_window_days` | 14 | 16.1 |
| `request.requisition_delete_after_days` | 30 | 16.1 |
| `request.archive_after_days` | 90 | 16.1 |
| `pledge.confirm_request_hours_before` | 48 | 16.2 |
| `pledge.second_nudge_hours_before` | 24 | 16.2 |
| `pledge.final_reminder_hours_before` | 2 before a slot | 16.2 |
| `pledge.walk_in_reminder_time` | 08:00 on the planned date | 16.2 |
| `pledge.arrival_grace_days` | 1 (the planned date plus one day) | 16.2 |
| `pledge.late_withdrawal_hours` | 24 | 16.2 |
| `pledge.retro_claim_window_days` | 14 after the donation | 16.2 |
| `pledge.waitlist_offer_accept_hours` | 4 | 16.2 |
| `pledge.contact_relay_close_hours` | 48 after the visit ends | 16.2 |
| `pledge.max_open_per_donor` | 3 | 16.2 |
| `replacement_case.claim_window_days` | 14 after the donation | 16.3 |
| `replacement_case.close_reminder_working_days` | 2 after `settled` | 16.3 |
| `replacement_case.stale_after_days` | 30 without a new link or credit | 16.3 |
| `replacement_case.lapse_after_days` | 30 in `open` with no link, credit or live request | 16.3 |
| `replacement_case.reopen_window_days` | 7 after `closed` | 16.3 |
| `appointment.early_reminder_days_before` | 3 | 16.4 |
| `appointment.confirm_request_hours_before` | 48 | 16.4 |
| `appointment.second_nudge_hours_before` | 24 | 16.4 |
| `appointment.final_reminder_hours_before` | 2 | 16.4 |
| `appointment.request_response_hours` | 24 | 16.4 |
| `appointment.no_show_after_minutes` | 60 after slot start | 16.4 |
| `appointment.cancellation_notice_hours` | 24, set per centre | 16.4 |
| `appointment.short_notice_hours` | 48 | 16.4 |
| `walk_in_intent.eve_reminder_time` | 18:00 on the day before | 16.4 |
| `walk_in_intent.morning_reminder_time` | 08:00 on the planned date | 16.4 |
| `walk_in_intent.attach_window_days` | 1 before or after the planned date | 16.4 |
| `walk_in_intent.planning_horizon_days` | 30 | 16.4 |
| `attendance.unresolved_cutoff_time` | 23:59 of the visit day | 16.5 |
| `attendance.closeout_reminder_hours` | 2 after the site's last session hour; repeated at 09:00 the next day | 16.5 |
| `donation.verification_sla_working_days` | 5 from the evidence upload | 16.5 |
| `donation.verification_escalation_working_days` | 15 without a centre decision | 16.5 |
| `donation.evidence_reminder_days` | 7 and 30 after saving without evidence | 16.5 |
| `donation.resubmit_window_days` | 30 after the rejection | 16.5 |
| `donation.max_resubmissions` | 2 | 16.5 |
| `donation.unclaimed_retention_years` | 5 after the import | 16.5 |
| `donation_processing.results_overdue_days` | 7 after collection | 16.5 |
| `donation_processing.results_pending_display_days` | 14 after collection | 16.5 |
| `donation_processing.impact_message_max_days` | 5 after the first issue event | 16.5 |
| `adverse_reaction.acknowledge_working_days` | 1 after `reported` | 16.5 |
| `adverse_reaction.follow_up_review_days` | 7 after entering `under_follow_up`, then weekly | 16.5 |
| `adverse_reaction.reopen_window_days` | 90 after `closed` | 16.5 |
| `donor_status.deferral_end_reminder_days` | 7 before the end of a dated class A or B deferral | 16.6 |
| `deferral.review_due_working_days` | 10 without a decision | 16.6 |
| `deferral.self_declared_default_days` | 30 when the self-check gives no end date | 16.6 |
| `identity_level.review_sla_working_days` | 5 in `under_review` | 16.6 |
| `centre.draft_retention_days` | 30 after the last edit | 16.7 |
| `centre.verification_sla_working_days` | 10 in `pending_verification` | 16.7 |
| `centre.needs_changes_timeout_days` | 30 | 16.7 |
| `centre.onboarding_stale_days` | 60 without checklist progress | 16.7 |
| `centre.suspension_grace_days` | 7 | 16.7 |
| `centre.reopen_window_days` | 30 after `closed` | 16.7 |
| `centre.archive_after_days` | 180 after `closed` | 16.7 |
| `site.reopen_reminder_days` | 2 before the reopen date | 16.7 |
| `site.closure_review_days` | 7, repeated while no reopen date is set | 16.7 |
| `site.reopen_window_days` | 30 after `closed` | 16.7 |
| `site.archive_after_days` | 180 after `closed` | 16.7 |
| `mobile_unit.return_reminder_days` | 0 (on the expected return date) | 16.7 |
| `account.max_failed_attempts` | 5 within `account.failed_attempts_window_minutes` | 16.8 |
| `account.failed_attempts_window_minutes` | 15 | 16.8 |
| `account.lockout_minutes` | 30, doubled for each repeat within 24 hours | 16.8 |
| `account.deletion_cooling_off_days` | 7 | 16.8 |
| `account.deletion_reminder_hours` | 24 before execution | 16.8 |
| `account.merge_dispute_days` | 14 after both accounts are told | 16.8 |
| `account.merge_reversal_days` | 90 after the merge | 16.8 |
| `account.deceased_archive_days` | 365 (one year) | 16.8 |
| `account.pre_member_conversion_days` | 90 after the 18th birthday | 16.8 |
| `phone_verification.dormancy_months` | 6 without activity | 16.8 |
| `phone_verification.max_challenge_failures` | 3 | 16.8 |
| `phone_verification.detach_grace_days` | 30 | 16.8 |
| `telegram_link.confirm_window_minutes` | 30 | 16.8 |
| `telegram_link.broken_clear_days` | 30 | 16.8 |
| `role_assignment.invitation_valid_days` | 7 | 16.8 |
| `role_assignment.end_reminder_days` | 7 before an optional end date | 16.8 |
| `role_assignment.dormant_days` | 90 without sign-in | 16.8 |
| `role_assignment.recertification_days` | 14 to confirm, in each quarterly cycle | 16.8 |
| `role_assignment.break_glass_hours` | 4 | 16.8 |
| `role_assignment.break_glass_review_working_days` | 2 after expiry | 16.8 |
| `drive_request.draft_retention_days` | 30 after the last edit | 16.9 |
| `drive_request.review_sla_working_days` | 5 | 16.9 |
| `drive_request.needs_changes_timeout_days` | 10 | 16.9 |
| `drive_request.min_lead_days` | 28 for an on-site drive; 7 for a group visit to the centre | 16.9 |
| `drive_request.resubmit_window_days` | 30 | 16.9 |
| `event.draft_retention_days` | 60 after the last edit | 16.9 |
| `event.attribution_window_days` | 14 after the donation | 16.9 |
| `event.joint_confirm_hours` | 48 for the paired friend | 16.9 |
| `event.campaign_max_days` | 90 | 16.9 |
| `event.reopen_window_hours` | 72 | 16.9 |
| `event.archive_after_days` | 365 after `reported` | 16.9 |
| `badge_award.seasonal_claim_deadline_days` | 14 after the window ends, when the definition sets no deadline | 16.10 |
| `badge_award.claim_reminder_days` | 7 after `earned` | 16.10 |
| `badge_award.deadline_reminder_days` | 3 before a claim deadline | 16.10 |
| `badge_award.review_sla_working_days` | 3 | 16.10 |
| `tier.beginner_min_count` | 1 | 16.10 |
| `tier.responsible_min_count` | 3 | 16.10 |
| `tier.dedicated_min_count` | 5 | 16.10 |
| `tier.experienced_min_count` | 10 | 16.10 |
| `tier.veteran_min_count` | 20 | 16.10 |
| `tier.steadfast_min_count` | 40 | 16.10 |
| `tier.tireless_min_count` | 60 | 16.10 |
| `tier.legendary_min_count` | 100 | 16.10 |
| `regular_donor_status.renewal_notice_days` | 60 before the status end date | 16.10 |
| `regular_donor_status.second_nudge_days` | 21 before the end date, only if the donor can still donate in time | 16.10 |
| `faxriy_progress.nomination_cutoff` | 1 April for the order presented on the award day | 16.10 |
| `faxriy_progress.consent_answer_days` | 30 | 16.10 |
| `faxriy_progress.consent_reminder_days` | 14 | 16.10 |
| `milestone_award.souvenir_period` | Calendar year | 16.10 |
| `milestone_award.collect_window_days` | 180 | 16.10 |
| `milestone_award.collect_reminder_days` | 14 before the collect window ends | 16.10 |
| `milestone_award.mail_window_days` | 56 (eight weeks) | 16.10 |
| `leaderboard_period.finalising_days` | 21: the 14-day crediting and retroactive-claim window plus 7 days of review | 16.10 |
| `leaderboard_period.correction_window_days` | 30 after `completed` | 16.10 |
| `leaderboard_period.archive_after_days` | 730 (two years) after `completed` | 16.10 |
| `report.review_sla_hours` | Urgent 4 at any time; standard 2 working days | 16.11 |
| `report.escalation_followup_working_days` | 10 | 16.11 |
| `report.reopen_window_days` | 30 after `dismissed` | 16.11 |
| `report.archive_after_days` | 365 after the end state, unless on legal hold | 16.11 |
| `sanction.review_sla_working_days` | 2 | 16.11 |
| `sanction.ladder_window_days` | 180, rolling | 16.11 |
| `sanction.warning_memory_days` | 180 | 16.11 |
| `sanction.cooling_off_days` | 14 | 16.11 |
| `sanction.suspension_days` | 30 by default, set per reason code | 16.11 |
| `appeal.request_window_days` | 7 after the rejection or removal | 16.11 |
| `appeal.window_days` | 30 after the decision notice | 16.11 |
| `appeal.request_decision_hours` | Urgent requests 2 at any time; standard requests 2 working days | 16.11 |
| `appeal.decision_working_days` | 18, with the acknowledgement at once and within 3 working days at the latest | 16.11 |
| `appeal.needs_info_timeout_hours` | 168 (seven days); 6 for urgent requests | 16.11 |
| `appeal.archive_after_days` | 365 after the end state | 16.11 |
| `need_level.stale_after_hours` | 72 without a stock update | 16.12 |
| `need_level.stale_reminder_hours` | 48 after the last update | 16.12 |
| `need_level.manual_valid_hours` | 72, renewable | 16.12 |
| `shortage.approval_sla_hours` | Centre and regional scope 2 working hours; national scope and mass-casualty 2 hours at any time | 16.12 |
| `shortage.max_duration_days` | Centre 7, regional 14, national 30, mass-casualty 3 | 16.12 |
| `shortage.expiry_reminder_hours` | 24 before the expiry | 16.12 |
| `shortage.escalation_prompt_hours` | 48 at the highest level with responses below the target | 16.12 |
| `shortage.reopen_window_hours` | 72 | 16.12 |
| `shortage.outcome_window_days` | 14 after the end | 16.12 |
| `broadcast.approval_timeout_hours` | 24; 2 for shortage appeals and call-ups | 16.12 |
| `broadcast.first_stage_percent` | 10 | 16.12 |
| `broadcast.stage_interval_minutes` | 30 | 16.12 |
| `broadcast.latest_send_hours` | 24 after the scheduled time unless the author sets an earlier one; a request alert ends with the request's live states | 16.12 |
| `broadcast.response_window_days` | 14 | 16.12 |
| `broadcast.archive_after_days` | 180 after `completed` | 16.12 |

### 7.4 Roles, designations and other actors (section 4)

Every role key with its working names, the portal group of section 4.3 and the release from which it matters. Cite a role as `[00 role <role_key>]`; its scope, minimum identity level and grantor are in section 4.3, its rights in section 4.6 and the safeguards in section 4.7. Personas P1 to P10 are in section 3.2.

| Role key | Name (uz-Latn / ru) | Portal group | Source | From |
|---|---|---|---|---|
| `guest` | Guest (mehmon / гость) | DON and partner | Default for visitors (`REQ-01`, `PUB-*`) | MVP |
| `donor` | Donor (donor / донор) | DON and partner | `ACC-07` | MVP |
| `requester` | Requester (so'rov muallifi / автор запроса) | DON and partner | `ACC-07` | MVP |
| `family_proxy` | Proxy (ishonchli vakil / доверенное лицо) | DON and partner | Contextual (`DPR-09`) | V1 |
| `team_champion` | Team champion (jamoa sardori / капитан команды) | DON and partner | Contextual (`GRW-02`) | V1 |
| `org_lead` | Organisation lead (tashkilot rahbari / руководитель организации на платформе) | DON and partner | `ACC-07` ("organisation coordinator") | V1 |
| `event_volunteer` | Event volunteer (tadbir ko'ngillisi / волонтёр акции) | DON and partner | `ACC-07` | V1 |
| `hospital_dept_user` | Hospital department user (shifoxona bo'limi foydalanuvchisi / пользователь отделения больницы) | DON and partner | `ACC-07` | V1 |
| `centre_registrar` | Registrar (registrator / регистратор) | BCP | `ACC-07`, `ONB-04` | MVP |
| `centre_nurse` | Screening and collection nurse (hamshira / медицинская сестра) | BCP | Proposed split of "screener/physician" (PR-2) | MVP |
| `centre_physician` | Centre physician (markaz shifokori; shifokor-terapevt (legal) / врач-терапевт) | BCP | `ACC-07`, `ONB-04` ("screener/physician") | MVP |
| `centre_lab` | Laboratory staff (laboratoriya xodimi / сотрудник лаборатории) | BCP | `ACC-07`, `ONB-04` | MVP (assignable), V1 (main use) |
| `centre_inventory` | Inventory manager (zaxira mas'uli / ответственный за запас компонентов) | BCP | `ACC-07`, `ONB-04` | MVP |
| `centre_moderator` | Centre moderator (so'rovlar moderatori / модератор запросов центра) | BCP | `ACC-07`, `ONB-04` ("request moderator") | MVP |
| `centre_coordinator` | Centre coordinator (markaz koordinatori / координатор центра) | BCP | `ONB-04` ("coordinator") | MVP |
| `centre_admin` | Centre administrator (markaz administratori / администратор центра) | BCP | `ACC-07`, `ONB-04` | MVP |
| `regional_coordinator` | Regional coordinator (hududiy koordinator / региональный координатор) | Regional | `ACC-07`, `CTR-04` | V1 |
| `super_admin` | Super administrator (bosh administrator / главный администратор) | ADM | Proposed split of "platform admin" (PR-3) | MVP |
| `platform_admin` | Platform administrator (platforma administratori / администратор платформы) | ADM | `ACC-07` | MVP |
| `platform_moderator` | Platform moderator (platforma moderatori / модератор платформы) | ADM | `ACC-07` ("trust moderator") | MVP |
| `support_agent` | Support agent (qo'llab-quvvatlash xodimi / специалист поддержки) | ADM | `ACC-07` ("support") | MVP |
| `platform_analyst` | Analyst (tahlilchi / аналитик) | ADM | Proposed, new (PR-4) | V1 (`ANA-01`); before that `platform_admin` exports the national counters of `RPT-01` |
| `compliance_officer` | Compliance officer (muvofiqlik mas'uli / комплаенс-офицер) | ADM | Proposed key for "privacy officer" (PR-5) | MVP (`PRA-01`, `PRA-03`), V1 (`PRA-02`, `PRA-04`..`PRA-06`) |

| Designation (section 4.4) | Held on |
|---|---|
| Physician in charge (mas'ul shifokor / ответственный врач смены) | `centre_physician` |
| On-call moderator (navbatchi moderator / дежурный модератор) | `centre_moderator` |
| First centre administrator | `centre_admin` |
| Authorised signatory | `centre_admin` |
| Second approver | `centre_admin` or `centre_physician`, never the person who made the entry |
| Outreach approver | `centre_admin` |
| Mobile team member | Any centre role |
| Attesting physician | `hospital_dept_user` |
| Broadcast co-approver | `platform_admin` |
| Evidence reviewer | `platform_moderator` |
| Disclosure approvers | `compliance_officer` with a second approver from `super_admin` or `platform_admin` (proposed) |
| Ambassador | `donor` |

| Other actor | Meaning | Defined in |
|---|---|---|
| `invitee` | A holder of a request's family invitation link or code acting as `guest` or `donor`; not a role | Section 4.5, [02 §1.3] |
| `system` | An automatic rule, count or timer; not a role | Section 4.5, [02 §1.3] |
| Retired names and codes | `trust_moderator`, `privacy_officer`, `org_coordinator`, `registrar`, `physician`, `lab`, `inventory`, `moderator`, `hospital_user`, `volunteer`, `support`; "organisation coordinator", "screener/physician" and the other inventory names | Sections 4.5, 2.17 |

### 7.5 Message sensitivity classes and related classes

The three message sensitivity classes and the classes that a PRD names next to them in its message table (section 5.1).

| Name | Kind | Meaning | Defined in |
|---|---|---|---|
| `public` | Message sensitivity class | Content meant for anyone; says nothing about the recipient | Section 5.1 |
| `personal` | Message sensitivity class | Content about the recipient or their own activity, with no health information about anyone | Section 5.1 |
| `health` | Message sensitivity class | Content that states or implies the recipient's medical status, a medical decision about them or their results; carried only behind sign-in, while bot, SMS, email and voice carry a neutral notice with a deep link | Section 5.1 |
| Human contact only | Content rule, not a class | Reactive, indeterminate or confirmed positive infection results, a blood-group discrepancy result, class C deferral reasons and the reasons behind a look-back recall never travel in an automated message | Section 5.1; [01 §8.3] N-01, N-02 |
| T (transactional) | Delivery type | Always delivered, outside the contact budget | Section 5.1 MS-2; [02 §1.5] |
| B (budgeted) | Delivery type | Counts against the contact budget in one budget class | Section 5.1 MS-2; [02 §1.5] |
| Urgent request alerts; shortage appeals; recall; promotional | Budget classes | The four caps of the contact budget | `SHD-08`; section 2.11 Contact budget |
| `request_alert`, `shortage_appeal`, `recall`, `campaign` | Broadcast purposes | Purposes of a `broadcast`, mapped in that order to the four budget classes | [02 §14.3] |
| A Routine; B Confidential; C Restricted | Confidentiality classes of deferral reasons | A and B deferral notices are `health`-class messages (A with the reason, B without it); C is human contact only | [01 §5.4]; section 5.1 |

### 7.6 Open decisions (`04-open-decisions-register`)

Every row of the register with its decision as title and its owner. A PRD quotes the default exactly as the register words it (section 5.5 RF-1).

| ID | Decision | Owner |
|---|---|---|
| `OD-01` | Cross-centre crediting of replacement donations (relative donates at the regional station for a patient treated in Tashkent) | Ministry of Health / Republican Blood Transfusion Center |
| `OD-02` | Whether replacement (relative) donations count toward regular-donor status (3 in 12 months) and its family entitlement | Ministry / RBTC |
| `OD-03` | Paid donations in tiers, leaderboards and honorary counts | Ministry / RBTC / product |
| `OD-04` | Private plasma centres on a platform aligned with voluntary-donation policy | Ministry / RBTC |
| `OD-05` | Legal basis and payload for cross-centre deferral visibility | Ministry / State Personalization Center |
| `OD-06` | Who may approve an urgent request when the centre is closed | RBTC with each centre |
| `OD-07` | Auto-approval for desk-authored and verified-department requests | RBTC / product |
| `OD-08` | Hospital quota semantics: units versus donors per component | Ministry / RBTC with hospitals |
| `OD-09` | Legal form of electronic consent for health data (checkbox plus OTP versus e-signature) | Legal / State Personalization Center |
| `OD-10` | Plasma quarantine duration and donor recall schedule for Uzbekistan | RBTC |
| `OD-11` | Single map provider at launch | Product |
| `OD-12` | Statutory complaint and appeal response terms that apply to the operator entity | Legal |
| `OD-13` | Whether Bedonor is the donor system of record per centre type | RBTC with each centre |
| `OD-14` | Operator and processor roles for each data set and the processors list | Legal |

### 7.7 Other code families

Codes that PRDs cite next to the names above, with the place that defines each family.

| Code family | Example | Defined in |
|---|---|---|
| CNF-nn, confirmation items | CNF-53 | [01 §17] |
| TD-nn, statutory temporary deferrals | TD-07 | [01 §5.2] |
| TS-nn, screening, laboratory and process deferrals | TS-01 | [01 §5.3] |
| PD-nn, statutory permanent deferrals | PD-06 | [01 §6.1] |
| PL-nn, laboratory-driven permanent and indefinite deferrals | PL-01 | [01 §6.2] |
| Q-nn, Q-Hn, Q-On, Q-Wn, Q-Pn and D-01, official questionnaire codes | Q-20 | [01 §7.2], [01 §7.3] |
| PQ-nn, Bedonor pre-check questions | PQ-12 | [01 §7.4] |
| R-01 to R-14, laboratory result codes | R-04 | [01 §8.2] |
| N-01 to N-08, donor notification rules | N-02 | [01 §8.3] |
| M-01 to M-08, matching and copy rules | M-07 | [01 §10.6] |
| R-DATE, R-OVR, R-CAT, R-VOL, R-INT, R-CLR, R-SCR, R-DEF, R-PRM, R-QST, R-GRP, R-QUA, R-SHL, R-ADV, R-BEN, rule families of the rule profile | R-INT-03 | [01 §1.4] to [01 §14.4] |
| L1 to L4, rule strength | L4 | [01 §1.5] |
| A to F, adverse-reaction categories | B (vasovagal) | [01 §14.1] |
| WB, PL, PLT, RC1, RC2, GRN, MCA, AUT, donation-type codes | PLT | [01 §2.1] |
| R-1 to R-12, rules for every machine | R-11 | [02 §1.6] |
| C-1 to C-12, counting rules | C-4 | [02 §7.5] |
| CS-1 to CS-8, cascade rules | CS-4 | [02 §15.1] |
| OI-01 to OI-25, open items of the lifecycles | OI-09 | [02 §17] |
| M01 to M60, permission-matrix rows | M29 | Section 4.6 |
| SG-1 to SG-13, segregation-of-duties safeguards | SG-2 | Section 4.7 |
| MS-1 to MS-8, message rules | MS-3 | Section 5.1 |
| OL-1 to OL-6, offline and low-literacy questions | OL-2 | Section 5.2 |
| DP-1 to DP-10, degraded-connection rules | DP-6 | Section 5.3 |
| LC-1 to LC-8, legal-citation rules | LC-4 | Section 5.4 |
| RF-1 to RF-5, reference rules | RF-2 | Section 5.5 |
| WR-1 to WR-11, wording rules | WR-11 | Section 5.6 |
| UV-1 to UV-12, unverified items of this document | UV-2 | Section 6.1 |
| PR-1 to PR-10, proposed items of this document | PR-1 | Section 6.2 |
| U1 to U15, unverified Uzbekistan facts | [03 U5] | [03 §14] |
| P1 to P10, personas | [00 P3] | Section 3.2 |
| AREA-NN, features | MOD-07 | `docs/research/00-feature-inventory.md` |
| OD-nn, open decisions | `OD-06` | `04-open-decisions-register`; 7.6 |
