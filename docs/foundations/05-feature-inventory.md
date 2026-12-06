# Feature inventory

> The master list of all Bedonor features. Every row is one PRD page (click the ID). Priorities: **MVP** = needed for the first public launch, **V1** = first major release after launch, **V2** = later. Policy unknowns are tracked in the Open decisions register. The detailed research-derived summaries live in each PRD.

## How to read this document

- **Scope.** 226 features in 36 areas across four portals: PLT (cross-cutting platform, 57), DON (donor and recipient portal, 60), BCP (blood centre portal, 56) and ADM (admin portal, 53). Priorities: 125 MVP, 85 V1, 16 V2.
- **Granularity.** One feature = one PRD that a developer can implement as a coherent unit in roughly one to three weeks. Features are not screens and not epics; where a capability spans portals it is split into one feature per portal (for example `REQ-01` request creation in DON and `MOD-01` moderation in BCP), and objects that three portals act on are defined once in the shared-domain area `SHD` and referenced from the portal PRDs instead of being restated.
- **ID scheme.** `PORTAL` groups areas; each area has a unique three-letter code; features are numbered `AREA-NN` (e.g. `REQ-01`). IDs are stable: this revision renumbered only inside the areas that were merged or re-cut, retired IDs are never reused, and every change is listed in the 'ID changes in this revision' table so earlier references can be mapped.
- **Priority legend.** `MVP` = needed for the first public launch (donors register and tell a centre they are coming, recipients post requests, centres approve or reject, replacement cases are credited, donations are recorded and recognised with badges and top lists, legal must-haves). `V1` = first major release after launch. `V2` = later. The implementation order splits MVP into an *MVP-core* (Phases 0–2, launchable in a pilot region around the two loops the owner named) and the remaining MVP features (Phases 3–4) that complete the national launch.
- **Depends on.** Feature IDs that must exist before this one is built (data, flows or screens it relies on). A feature never depends on one with a later priority; where an MVP feature needs configuration whose editor arrives later (rule profile, translations, milestone items) it depends on the seeded data, not the editor, and the PRD says so. The dependency graph has been checked to be acyclic.
- **Research refs.** Report file names (without `.md`) in `docs/research/` that support the feature: `donorsearch`, `nhs-give-blood`, `american-red-cross`, `national-services`, `matching-platforms`, `uzbekistan-context`, `medical-rules`, `gamification`, `center-operations`, `drives-and-organizations`.
- **Owner asks covered.** Recipients or relatives post requests with all needed data (`REQ-01`, `REQ-03`..`REQ-05`, `MOD-06` at the desk); blood centres approve or reject (`MOD-01`, with `MOD-07` for after-hours and `TRS-02` for national oversight); donors register for donation (`ACC-01`, `DPR-01`, `APT-07` walk-in intent, `APT-02` booking); gamification with badges and top lists honouring and motivating donors (`GAM-02`, `GAM-03`, `GAM-05`, `GAM-06`, `GAM-07`, `GMA-*`).
- **Uzbekistan adaptations built in.** Telegram-first donor and staff bots and regional channels (`BOT-*`, `ONB-06`, `NTF-06`), uz-Latn/uz-Cyrl/ru first with Karakalpak and English later (`LOC-*`), PINFL/OneID/MyID identity levels (`ACC-03`, `ACC-04`), replacement donation as a first-class flow (`SHD-06`, `REQ-05`, `MOD-02`, `MOD-06`), Faxriy donor path and legal benefits (`GAM-06`, `GAM-07`, `DPR-06`, `DNR-06`), the 14-region centre network with hospital routing (`CTR-01`, `HOS-01`, `ONB-03`), Regulation 2556 as the seeded rule profile (`RUL-*`), the Personal Data Law and Health Law Article 45 as design constraints (`PRV-*`, `PRA-*`).
- **Open decisions.** Policy unknowns that PRDs must link to rather than guess are listed in the 'Open decisions register' with a named owner.
- **Out of scope.** Architecture, data model and technology choices are deliberately absent; PRDs describe behaviour, business rules and edge cases only.

## Summary

| Portal | Areas | Features | MVP | V1 | V2 |
|---|---|---|---|---|---|
| PLT Platform (cross-cutting) | 9 | 57 | 40 | 14 | 3 |
| DON Donor and Recipient Portal | 9 | 60 | 33 | 21 | 6 |
| BCP Blood Center Portal | 9 | 56 | 28 | 25 | 3 |
| ADM Admin Portal | 9 | 53 | 24 | 25 | 4 |
| **Total** | 36 | 226 | 125 | 85 | 16 |

MVP-core (Phases 0–2) = 106 features; the remaining 19 MVP features complete the national launch in Phases 3–4.

## Portal PLT — Platform (cross-cutting)

### ACC — Accounts, Identity and Access

Phone-first accounts for every user type, Telegram linking, identity trust levels keyed on PINFL with optional OneID/MyID verification, account security.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| ACC-01 | Phone-first registration and OTP login | MVP | — | Users register and sign in with a phone number verified by a one-time code sent through Telegram Gateway with SMS fallback and a missed-call. |
| ACC-02 | Telegram account linking and login | MVP | ACC-01 | Links a Telegram chat to the account through the Login Widget or the bot's share-contact flow so users can sign in from Telegram and receive bot. |
| ACC-03 | Identity levels and PINFL binding | MVP | ACC-01 | Defines trust levels: 0 = phone only, 1 = self-declared PINFL plus document. |
| ACC-04 | OneID and MyID verified identity | V1 | ACC-03 | A one-time OneID OAuth login or MyID face verification raises the account to level 2 and imports PINFL, passport data, full name, DOB and address. |
| ACC-05 | Account security, recovery and dormant-number protection | MVP | ACC-01 | Recovery by phone code, phone change with re-verification and a notice to the previous Telegram chat, device and session list with remote sign-out. |
| ACC-06 | Account deletion, correction and consent withdrawal | MVP | ACC-01, PRV-01 | Self-service deletion with a cooling-off period and a correction request route on web and in the bot, processed manually at launch and automated. |
| ACC-07 | Role model and permission matrix | MVP | ACC-01 | Defines roles (donor, requester, organisation coordinator, event volunteer, centre registrar, screener/physician, lab, inventory manager, request). |
| ACC-08 | Staff invitation, onboarding and undertakings | MVP | ACC-07, ACC-05, PRA-03 | Centre and platform admins invite staff by phone; the invitee accepts with an existing or new account, signs the role's confidentiality. |
| ACC-09 | Organisation accounts and membership | V1 | ACC-07 | Organisations (company, university, college, mahalla committee, NGO, Red Crescent branch, military unit, sports club) have a profile, verified status. |

### SHD — Shared Domain Objects and Reference Data

The objects three or four portals act on, defined once so that portal PRDs reference a state machine instead of restating it: geography, maps, the medical.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| SHD-01 | Administrative geography model | MVP | — | Karakalpakstan, the 12 viloyats and Tashkent city, then tuman/shahar, then mahalla, as hierarchical reference data with codes and names in four. |
| SHD-02 | Maps, geocoding and distance search | MVP | SHD-01 | Map rendering, geocoding of venues, radius presets of 5 to 25 km, nearest-venue queries and direction links, with one map provider chosen at MVP. |
| SHD-03 | Blood group, donation-type and product catalogue | MVP | — | Two linked catalogues: donation types the donor gives (whole blood, plasma, platelet, erythrocyte and granulocyte apheresis, autologous) with volume. |
| SHD-04 | Blood request lifecycle | MVP | SHD-03 | The request state machine every portal reads: submitted, on moderation, approved/active, donors found, fulfilled, partially fulfilled, closed. |
| SHD-05 | Verified donation ledger | MVP | SHD-03, ACC-03 | The single ledger every mechanic, document and report reads. |
| SHD-06 | Replacement case | MVP | SHD-04, SHD-05, HOS-01 | The patient-case object that links hospital, family, centre and donors: anonymised patient ID, hospital and department from the directory, component. |
| SHD-07 | Event object and attribution codes | V1 | SHD-01, SHD-05 | One 'Event' object replaces six overlapping group-donation constructs: types mobile session, drive at a centre, awareness or typing event, virtual. |
| SHD-08 | Contact budget and fatigue rule | MVP | NTF-02 | The single per-donor contact budget shared by request alerts (RSP-05), outreach and appeals (OUT-01..04), the broadcast engine (NTF-05) and national. |

### HOS — Hospitals and Clinical Departments

Hospitals are a fourth actor: they name the need, state the replacement quota, verify requests by phone and later hold accounts.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| HOS-01 | Hospital and clinic directory with serving-centre routing | MVP | SHD-01, CTR-01, LOC-03 | Admin-maintained reference catalogue of hospitals, specialised centres, clinics and their departments: names in four languages, region and district. |
| HOS-02 | Hospital and department accounts and verification | V1 | HOS-01, ACC-09, ACC-07 | Hospitals and their departments upgrade from directory entries to verified counterparties with accounts, department contacts and treating-physician. |
| HOS-03 | Department-authored requests and templates | V1 | HOS-02, REQ-01, MOD-01 | Verified departments post requests directly with lighter moderation or configurable auto-approval (open decision OD-07), weekly batch posting. |
| HOS-04 | Department case view and centre liaison | V1 | HOS-02, SHD-06, MOD-02 | Departments see their replacement cases, credited units and remaining quota, confirm that a patient case exists, receive fulfilment updates and agree. |
| HOS-05 | Hospital ordering and inter-centre stock visibility | V2 | STK-05, HOS-02, OPS-03 | Hospitals place routine or emergency orders, centres see neighbouring centres' stock to redistribute and order statuses are tracked, scoped. |

### NTF — Notifications and Messaging

Telegram-first, SMS-fallback messaging with preferences, multilingual templates carrying a sensitivity class, one audience engine with sender-side governance.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| NTF-01 | Notification core and delivery channels | MVP | ACC-01 | Event-driven notification service with Telegram (primary), SMS (registered sender, approved templates), optional email and in-app delivery, each. |
| NTF-02 | Preference centre and messaging consent | MVP | NTF-01, PRV-01 | Per-purpose and per-channel preferences (reminders, request alerts, shortage appeals, results, recognition, news) with a language choice. |
| NTF-03 | Template management, sensitivity classes and multilingual rendering | MVP | NTF-01, LOC-01 | Templates in Uzbek Latin, Uzbek Cyrillic, Russian and English with variables, per-channel variants, versioning, preview and approval for SMS sender. |
| NTF-04 | In-app inbox and notification centre | V1 | NTF-01 | A 90-day inbox on web and in the mini app with read state, grouping and deep links to the related appointment, request or badge, where users can. |
| NTF-05 | Audience segmentation and broadcast engine | MVP | NTF-01, NTF-02, SHD-01, SHD-08 | The only audience builder on the platform: segments from blood group/Rh, phenotype, region or district, eligibility date, last donation, donation. |
| NTF-06 | Regional Telegram channel auto-publishing | V1 | NTF-05, SHD-04, BOT-01, CNT-02 | The platform runs public regional and city Telegram channels and auto-posts approved anonymised requests, shortage banners, mobile-session schedules. |
| NTF-07 | Voice (IVR) channel | V2 | NTF-01, SHD-08 | Automated voice calls in the user's language for urgent appeals, appointment confirmation ('press 1'), eligible-again notices for donors who never. |

### LOC — Localization and Multiscript Data

Uzbek in both scripts and Russian for donors from launch, English for staff and admin portals, Karakalpak and donor-facing English later, plus tolerant.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| LOC-01 | Multilingual interface and language switching | MVP | — | Full UI in Uzbek Latin (2026 alphabet with legacy spellings accepted), Uzbek Cyrillic and Russian for donor and requester surfaces, and English. |
| LOC-02 | Transliteration, dual-script personal data and content script conversion | MVP | LOC-01 | Stores names, addresses and organisation names in Latin and Cyrillic, auto-transliterates between them and searches or matches across scripts. |
| LOC-03 | Multilingual content model | MVP | LOC-01 | Translatable entities (centre notices, badge names, deferral copy, reason codes, articles, request templates, event descriptions, legal texts) carry. |
| LOC-04 | Karakalpak locale and donor-facing English | V1 | LOC-01, LOC-03 | Adds Karakalpak (Latin and Cyrillic variants, co-official in Karakalpakstan with its own station in Nukus) and English for donor surfaces. |

### PRV — Privacy, Consent and Audit

Health data is special-category data under the Personal Data Law (ZRU-547) and medical confidentiality follows Health Law Article 45.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| PRV-01 | Consent management for personal and health data | MVP | ACC-01, PRA-01 | Consent tiers aligned with identity levels: pre-visit processing is minimised to ordinary data. |
| PRV-02 | Medical confidentiality and data visibility rules | MVP | PRV-01, ACC-07 | Codifies who may see what: deferral reasons and lab results only for the donor and the treating centre, diagnosis never required on requests, patient. |
| PRV-03 | Audit trail | MVP | ACC-07 | Immutable log of sensitive reads and writes (viewing a donor record, cross-centre deferral reads, approving or rejecting a request, confirming or). |
| PRV-04 | Data retention, anonymisation and legal-basis register | V1 | PRV-01, PRV-03 | Retention schedule per entity (closed requests anonymised after a set period, deferral and consent records kept, requisition uploads deleted 30 days). |
| PRV-05 | Patient consent and representation rules for requests | MVP | PRV-01, ACC-03 | When a request is posted for someone else, captures the requester's relationship and legal basis. |

### SAF — Trust, Safety and Abuse Prevention

Request marketplaces attract travel-money scams, fake requests, impersonation and donor harassment; these controls run across public, donor and centre surfaces.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| SAF-01 | Anti-scam safeguards and contact masking | MVP | ACC-01 | No user-to-user money and no in-product cash: reimbursement or 'transport money' wording in requests and messages is auto-held, scam warnings sit. |
| SAF-02 | Report and block | MVP | ACC-01 | One-tap reporting of requests, donors, organisations, channels and messages with reason codes (CFG-07) and evidence, personal block lists that stop. |
| SAF-03 | Rate limiting, bot protection and duplicate accounts | MVP | ACC-01, ACC-03 | Throttles OTP requests, request creation and pledges per phone, PINFL and device; honeypots and light CAPTCHA on guest forms; detection of duplicate. |
| SAF-04 | Reliability scoring and sanction ladder | V1 | RSP-03, APT-02, USR-04 | Tracks pledge no-shows, late cancellations and stale requests per user and defines the single sanction model used everywhere: graduated consequences. |
| SAF-05 | User-generated content auto-hold and review | MVP | SAF-02 | Launch slice of content safety: automatic holds on request stories, donor instructions, team names, profile text and messages that contain phone. |

### PUB — Public Pages and Search

Everything a visitor sees without logging in (landing, knowledge base, centre pages, the anonymised request board), search, accessibility and the public.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| PUB-01 | Public landing and information architecture | MVP | LOC-01, SHD-01 | Home page showing current needs and open requests for the visitor's region, how the service works for donors and recipients, a replacement-donation. |
| PUB-02 | Eligibility and donation knowledge base | MVP | LOC-03, RUL-03 | Deep-linkable A-Z articles in four languages: who can donate, the deferral table rendered in 'must not donate if / accept if' form from the rule. |
| PUB-03 | Public centre and city pages | MVP | ONB-02, STK-02 | A public page per centre, site and (from V1) mobile session with hours, address and map, donation types, flags, notices, the per-group need indicator. |
| PUB-04 | Public request board | MVP | SHD-04, SAF-01, PRV-05 | Anonymised list of approved open requests by region, group and component with progress counters and share cards; visitors can read but must register. |
| PUB-05 | Global search | V1 | PUB-02, PUB-03 | Search across centres, hospitals, articles, events, badges and open requests with script-tolerant matching and language-aware ranking, available. |
| PUB-06 | Accessibility and low-bandwidth mode | V1 | LOC-01 | WCAG 2.1 AA conformance (contrast, keyboard, screen readers, 200% text), a published accessibility statement, a reduced-data mode for regional users. |
| PUB-09 | Public statistics and feature voting | V2 | ANA-01, GMA-03 | Public counters (donations, donors, requests fulfilled, lives), regional honour lists under the leaderboard privacy rules, minimum cell-size. |
| PUB-10 | Document authenticity verification | MVP | PRV-03, SHD-05 | Every platform-issued document (replacement-donation certificate, donation confirmation, blood-group certificate, employer certificate, regular-donor). |

### RUL — Eligibility Rules Engine

Executable, versioned medical rules with Uzbekistan's Regulation 2556 as the seeded default profile.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| RUL-01 | Jurisdiction rule profiles | MVP | SHD-03 | The Uzbekistan profile seeded from versioned configuration with effective dates, where every rule carries its source. |
| RUL-02 | Next-eligible-date calculator | MVP | RUL-01 | Computes the next eligible date per donation type from an asymmetric previous-to-next interval matrix, sex-specific whole-blood intervals, annual. |
| RUL-03 | Deferral catalogue | MVP | RUL-01 | Coded deferral reasons with durations (tattoo 6 months, ARVI 1 month, delivery 1 year, vaccines 1 month, stay abroad, and so on), the permanent list. |
| RUL-04 | Screening thresholds, vitals and age rules | MVP | RUL-01 | Haemoglobin, blood pressure, pulse, temperature, weight and height thresholds per sex and donation type. |
| RUL-05 | Questionnaire definitions and answer mapping | MVP | RUL-03 | Versioned questionnaire forms (first-time or lapsed versus regular 'since your last donation') with look-back windows, per-question codes that map. |
| RUL-06 | Volume, apheresis and clearance rules | V1 | RUL-04, SHD-03 | Maximum collection volume as a function of weight, height and sex (Uzbekistan up to 500 mL whole blood and 600 mL plasma, with reference formulas). |

## Portal DON — Donor and Recipient Portal

### DPR — Donor Profile and Home

The donor's identity, medical attributes with three confirmation levels, status-driven home screen, QR card, history, the confirmed blood-group reveal, health.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| DPR-01 | Donor profile and medical attributes | MVP | ACC-03, LOC-02, SHD-01, SHD-03 | Profile with names in both scripts, DOB, sex, region/district/mahalla, blood group and Rh at one of three confirmation levels. |
| DPR-02 | Status-driven home dashboard | MVP | DPR-01, RUL-02 | The home screen adapts to the donor's state: never donated, eligible now, waiting period with a per-type countdown, deferred until a date, walk-in. |
| DPR-03 | Digital donor card with QR | MVP | DPR-01, ACC-03 | Donor number and a QR encoding donor ID, verification level, blood group/Rh/Kell with its confirmation level and a signature so centres can read it. |
| DPR-04 | Donation history and confirmation documents | MVP | SHD-05, DPR-01 | Chronological list of ledger records with type, date, centre or session, category, free or paid flag, replacement-case tag, event code. |
| DPR-05 | Confirmed blood group reveal and certificate | MVP | DPR-04, DNR-03, PUB-10 | After the first centre typing the donor is told their group and Rh with a 'confirmed by centre' label. |
| DPR-06 | Benefits and legal documents | V1 | DNR-06, CFG-03 | After a confirmed donation the donor downloads the centre-signed employer certificate for the paid examination and donation days plus the extra rest. |
| DPR-07 | Health results and vitals trends | V1 | DPR-04, DEF-02, ACC-05 | Shows per-visit vitals (Hb, blood pressure, pulse, temperature) as trends and the non-sensitive lab panel released by the centre, behind a second. |
| DPR-08 | Public donor profile and visibility settings | MVP | DPR-01, PRV-01 | Defines the public profile rendered by leaderboards, team pages, badge feeds and requesters' pledge lists: display name or alias, photo and frame. |
| DPR-09 | Proxy-managed family donor profiles | V1 | ACC-03, DPR-01, PRV-01 | A verified account creates and manages dependant profiles (elderly parent, spouse or relative without a smartphone) keyed on the dependant's own. |

### REQ — Blood Requests (Recipient Side)

Patients, relatives, hospitals and NGOs post requests for a person who needs blood with all the data a centre needs to approve them, manage them through.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| REQ-01 | Blood request creation | MVP | ACC-01, SHD-04, HOS-01, SAF-01, PRV-05, SAF-05 | Guided form for a patient or relative: patient reference (anonymised by default, named only with consent and identity level 1), age band, optional. |
| REQ-03 | Requester dashboard and request management | MVP | SHD-04, REQ-01, MOD-01 | The requester sees pledges versus needed, masked pledge details with chosen dates, credited donations reported by the centre, moderation status. |
| REQ-04 | Public request page and sharing | MVP | SHD-04, SAF-01, PRV-05, SAF-05 | Anonymised public card with progress, centre details and hours, a 'how replacement donation works' explainer, the regular-donor family entitlement. |
| REQ-05 | Replacement donation linkage and family invitations | MVP | REQ-01, SHD-06, MOD-02 | A request is tied to a replacement case (SHD-06) so the family's recruited donors are recorded 'for patient X' and the family sees a credited counter. |
| REQ-07 | Standing requests for chronic patients | V2 | REQ-05, RSP-03 | Recurring needs (thalassemia, oncology) become a standing request with a schedule, a 'my patient' donor subscription, phenotype-matched donors. |
| REQ-08 | Post-closure requester conversion journey | V1 | SHD-04, REQ-05, GRW-02, GAM-07 | After a request closes, the requester and their invitees receive a timed journey: thank-you, invitation to register as donors, the regular-donor. |

### RSP — Donor Response to Requests

How approved requests reach the right donors and how a pledge turns into a credited donation: matching with affinity and confirmation-aware group rules, alerts.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| RSP-01 | Donor matching engine | MVP | DPR-01, RUL-02, SHD-02, RSP-06, SHD-04 | Filter chain per approved request: the moderator-set accepted groups and components (any group for replacement requests), ABO/Rh compatibility. |
| RSP-02 | Needs feed for donors | MVP | RSP-01, PUB-04 | A 'requests for your group near you' feed with urgency sorting, filters by component and centre, request detail, save for later and subscriptions. |
| RSP-03 | Pledge, acceptance and masked contact exchange | MVP | RSP-01, SAF-01, NTF-01, RUL-02 | The donor pledges with a chosen date or slot, or with N planned visits for platelet and plasma needs, each credited separately. |
| RSP-04 | Pledge fulfilment and crediting | MVP | RSP-03, MOD-03, DNR-04, SHD-06 | A pledge becomes an appointment, a walk-in intent or an expected arrival; centre check-in marks arrival and the recorded donation is credited. |
| RSP-05 | Request alerts and fatigue controls | MVP | RSP-01, NTF-05, SHD-08 | On approval, a targeted fan-out to matched donors through Telegram with SMS fallback, staged widening of the radius if no pledges arrive within a set. |
| RSP-06 | Donor availability, locations and request preferences | MVP | DPR-01, NTF-02, SHD-01 | Availability on or off, 'unavailable until' date, a home location plus a second study or work location and a temporary 'I am currently in <region>. |

### APT — Appointments, Walk-in Intent and Preparation

Finding a venue, telling the centre 'I am coming' in a walk-in country, booking a slot where a centre publishes them, reminders with one-tap confirmation.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| APT-01 | Venue finder and venue pages | MVP | ONB-02, SHD-02, STK-02 | Search by region, city or current location with list and map, filters (open Saturday, evening hours, no local registration needed, component offered). |
| APT-02 | Appointment booking | MVP | APT-01, SCH-01, RUL-02, DPR-01 | Choose venue, donation type, date and slot from real-time availability for centres that publish templates; types the donor is not yet eligible. |
| APT-03 | Change, cancel and service-side cancellation | MVP | APT-02, SCH-04 | The donor reschedules or cancels within the centre's notice rules and the slot is released at once; when the centre cancels, the donor receives. |
| APT-04 | Reminder journey and one-tap confirmation | MVP | APT-02, APT-07, NTF-03, BOT-02 | Multi-touch reminders for bookings and walk-in intents (confirmation, three days before, 48 hours before with Confirm and Reschedule buttons, two). |
| APT-05 | Home questionnaire and QR pass | V1 | RUL-05, APT-02, DPR-03 | Same-day pre-donation questionnaire with an acknowledgement gate (donating today, private setting, decision made on site), explanations next to each. |
| APT-07 | Walk-in intent and donation planning | MVP | RUL-02, DPR-02, ONB-05, SCH-03 | For walk-in centres the donor declares 'I plan to come on <date> to <centre> for <type>', producing an intent record with a QR that the desk attaches. |
| APT-08 | Walk-in queue ticket and wait estimate | V1 | SCH-06, DPR-03 | Donors take a same-day queue ticket through QR or the bot, see the estimated waiting time per centre and their position, with appointment holders. |

### ELG — Eligibility and Donor Safety

Self-service eligibility checks with the rule that produced them, travel and medication lookups, illness and reaction self-reporting and the plasma-quarantine.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| ELG-01 | Eligibility self-check wizard | MVP | RUL-03, RUL-04, PUB-02 | Short questionnaire for guests and logged-in users that returns eligible, temporarily deferred until a date, or see a physician, together. |
| ELG-03 | Travel, medication and vaccine check | V1 | RUL-03 | Country list with deferral durations (malaria areas, stay abroad over two months), medication and vaccine lookup with wait times, and a chat-style. |
| ELG-04 | Post-donation illness and adverse-event self-report | V1 | DPR-04, DNR-05, DEF-07 | The donor reports an illness within 14 days (post-donation information that opens a withdrawal and look-back case at the centre, DEF-07) or a delayed. |
| ELG-05 | Plasma quarantine recall for donors | V1 | DEF-04, APT-02 | A 'your plasma from this date is waiting for your return after that date' status with reminders at the days the rule profile sets, one-tap booking. |

### LCY — Donor Lifecycle and Retention

The retention loop the evidence supports, in one place: what happens right after a visit, when a deferral or interval ends, how a first-timer becomes.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| LCY-01 | Post-visit thank-you, aftercare and reaction check | MVP | DNR-04, NTF-03 | Same-day thank-you with aftercare advice and 'what happens to your blood next', a day-3 check-in asking about reactions (routed to the centre). |
| LCY-02 | Deferral status, re-eligibility and interval-end notices | MVP | DEF-01, RUL-02, NTF-03 | Shows the active deferral (category, until date, what to do next) in confidential wording through the health sensitivity class, suppresses. |
| LCY-03 | First-donation to regular-donor conversion journey | V1 | LCY-01, LCY-02, APT-07 | Automated lifecycle journey for first-timers and lapsed donors: 'advice from donors' content, a second-donation invitation timed to the interval end. |
| LCY-04 | Impact feedback | V1 | SHD-05, STK-05, NTF-01 | 'Your donation was sent to this hospital or city on this date' within five days of issue (PP-348), driven at V1 by a batch-level issue event entered. |
| LCY-05 | Pre-member accounts for under-18s | V2 | ACC-01, PRV-01 | Accounts for 16-17-year-olds with parental written consent (parent's OneID or a signed form at a centre or school), minimal data and no health data. |

### GAM — Recognition and Gamification

Everything keys off the verified ledger (SHD-05): self-reported donations enter only after verification, then tiers, badges with claim and pin mechanics.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| GAM-01 | Self-reported outside and historical donations | MVP | SHD-05, DPR-01 | Donors add donations made before joining or at centres not on the platform with a certificate or photo, claimed type, date and centre, or in bulk. |
| GAM-02 | Donor status tiers | MVP | SHD-05, GMA-02 | A named ladder by confirmed donations (for example potential, first, responsible at 3, regular at 5, experienced at 10, veteran at 20, then 40, 60). |
| GAM-03 | Badges and achievements | MVP | SHD-05, NTF-01, GMA-01, DPR-08 | Catalogue with progress bars, a claim button, pinned badges on the public profile, a daily feed and badge families: donor path, first donation. |
| GAM-04 | Milestone awards and physical recognition | V1 | SHD-05, GMA-02, RPT-03 | Count-based ladder with items (certificate PDF, pin, tiered card, medal) and delivery states earned, to collect at the centre, mailed, presented. |
| GAM-05 | Leaderboards (top lists) | MVP | SHD-05, DPR-08, SHD-01, GMA-03 | Top donors by period (12 months, calendar year, all time) and scope (centre, city, district, mahalla, region, country, organisation). |
| GAM-06 | Faxriy donor progress tracker | MVP | SHD-05, CFG-03 | Separate counters for free whole-blood (target 40) and free component (target 60) donations exactly as Resolution 202 defines them, a separate paid. |
| GAM-07 | Regular donor status and family entitlement | MVP | SHD-05, CFG-03 | Three or more free donations in a rolling 12 months grant 'regular donor' status with an expiry countdown, the PP-348 entitlement explainer. |
| GAM-09 | Seasonal campaigns and need-based achievements | V1 | GAM-03, GMA-06, CNT-03 | Time-boxed badges or bonus credit for low-supply windows (summer, New Year, Navruz, Ramadan), the monthly Donor Week and shortage declarations, each. |

### GRW — Growth and Community

Mechanics that bring new donors and keep groups donating together: referrals, teams (the only standing group), leagues, host-created campaigns, the donor view.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| GRW-01 | Referral programme | V1 | SHD-05, ACC-01 | Personal referral link, code and QR; a referral counts only after the invitee's second confirmed donation; progress view, contest periods. |
| GRW-02 | Teams | V1 | ACC-09, SHD-05, GAM-05 | Team types family, mahalla, workplace, university, community and 'for a patient'; a champion creates the team, members join by link, tallies are. |
| GRW-03 | Leagues and challenges | V2 | GRW-02 | University, corporate and football-club leagues with seasons and standings by donation count, MatchUp challenges between two teams with a shared. |
| GRW-04 | Host-created virtual campaigns | V1 | SHD-07, REQ-04, NTF-01 | Anyone creates an 'in honour of' or occasion campaign as an Event of type virtual campaign with goal, countdown, pledges, updates and share link. |
| GRW-05 | Events calendar, event pages and registration | V1 | SHD-07, APT-02, DRV-01 | The donor view of every Event type: listing of mobile sessions, drives, typing and awareness events, virtual campaigns and joint donations. |
| GRW-06 | Partner offers catalogue | V1 | SHD-05, PRV-01 | A catalogue of non-cash partner offers (theatre and cinema tickets, cafe cards, sport passes, telecom packs) gated by a confirmed donation. |
| GRW-07 | Ambassador programme | V2 | GRW-01, ACC-09 | Tracks (lectures, meetups, mentoring first-timers, content, sport), initiative submission and reporting (participants, photos), 'people brought'. |
| GRW-08 | Social sharing and shareable cards | V1 | GAM-03, LOC-01, DPR-08 | Server-rendered images for badges, milestones, blood-group reveal, team tallies and requests in Telegram post, Telegram story, Instagram story. |
| GRW-10 | Partner-funded transport for donors | V2 | APT-02, RSP-03, GMA-05, SAF-01 | Ride promo codes (for example Yandex Go) or group transport funded by partners or the centre, issued only against a confirmed booking, intent. |

### BOT — Telegram Bot and Low-tech Channels

Telegram reaches three quarters of Uzbekistan's internet audience, so the bot and the mini app are the primary donor surface from day one, with SMS and USSD.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| BOT-01 | Telegram bot onboarding and linking | MVP | ACC-02, LOC-01 | /start with language choice, contact sharing to create or link the account, deep links from web, QR posters and printed request codes, and unlink. |
| BOT-02 | Bot notifications with quick actions | MVP | BOT-01, NTF-01 | Inline buttons on messages: confirm or reschedule an appointment or intent, accept or decline a request alert, claim a badge, answer 'still needed?'. |
| BOT-03 | Conversational flows: status, self-check, needs and booking | V1 | BOT-01, ELG-01, APT-02, RSP-02 | Commands and menus for 'my status and next date', the eligibility self-check, needs near me, walk-in intent, book or cancel an appointment and show. |
| BOT-04 | Telegram mini app | MVP | BOT-01, DPR-02 | The donor portal inside Telegram: at MVP the responsive web portal opens from bot deep links with initData authentication so a Telegram user never. |
| BOT-05 | Request creation and response in chat | V1 | BOT-02, REQ-01, RSP-03 | Guided dialog to post a request from Telegram (through normal moderation), respond to broadcast requests, exchange masked contacts through the bot. |
| BOT-06 | SMS and USSD low-tech access | V2 | NTF-01, ACC-01 | SMS keywords (status, next date, STOP) and a USSD menu for feature-phone users in the regions, covering registration confirmation, alerts and simple. |

## Portal BCP — Blood Center Portal

### ONB — Centre Onboarding, Profile and Staff Channels

How a transfusion centre, station, hospital blood department or private plasma centre joins the platform, describes itself publicly, structures its sites.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| ONB-01 | Blood centre onboarding and verification | MVP | CTR-02, ACC-08, PRA-03 | A centre applies or is created by the admin, submits licence and identifiers (INN, SHIF), contacts and sites, accepts the platform terms. |
| ONB-02 | Centre profile and public page management | MVP | ONB-01, LOC-03, SHD-02 | Names in four languages, address and map pin, weekday and Saturday hours, phones, Telegram and email, flags. |
| ONB-03 | Sites, branches and mobile units | MVP | ONB-01, HOS-01 | Multi-site centres with collection points and hospital blood departments (linked to their HOS-01 hospital), a registry of mobile units with capacity. |
| ONB-04 | Centre staff and roles | MVP | ACC-08, ONB-01 | The centre admin invites staff and assigns roles (registrar, screener/physician, lab, inventory, moderator, coordinator, admin) scoped to sites. |
| ONB-05 | Centre settings and operational policies | MVP | ONB-01, RUL-01, CTR-05 | Booking window, cancellation notice, walk-in policy (walk-in only, intent plus walk-in, slots) that decides which mode donors see, appointment lead. |
| ONB-06 | Staff Telegram bot (lite centre mode) | MVP | ONB-04, BOT-01, MOD-01, DNR-04, STK-02, ACC-05 | A staff-side bot for invited centre staff: moderation items arrive with Approve, Reject (coded reason) and Ask-for-info buttons; staff confirm. |

### SCH — Scheduling and Capacity

Capacity in a simple donors-per-hour mode or chair-level templates, pools for walk-ins, replacement donors, pledges and drives, appointment and planned-arrival.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| SCH-01 | Slot templates, capacity modes and pools | MVP | ONB-03, SHD-03, CFG-03 | A simple mode (donors per hour per site and donation type) alongside weekly chair-level templates with slot lengths per donation type, capacity pools. |
| SCH-02 | Demand-based capacity controls by blood group | V1 | SCH-01, STK-02 | Caps or priority per group and sex derived from stock and demand, extra visibility and 'request an appointment' for needed groups, 'please wait until. |
| SCH-03 | Appointment management, planned arrivals and arrival monitor | MVP | SCH-01 | Day view of bookings and walk-in intents with search, staff-created bookings for phone and walk-in donors, check-in status, an arrival monitor. |
| SCH-04 | Centre-initiated cancellation and rebooking | MVP | SCH-03, NTF-01 | Cancel a session or individual slots with a coded reason (staff sickness, equipment, transport, blood-type prioritisation), automatic notification. |
| SCH-05 | Mobile session and community venue planning | V1 | ONB-03, SCH-01, SHD-02, SHD-07 | Create sessions at workplaces, universities, mahallas, markets and military units as Events of type mobile session with venue, date, hours, assigned. |
| SCH-06 | Walk-in queue and wait-time management | V1 | SCH-03 | Issue same-day queue tickets, display a queue board, estimate waits from live throughput and prioritise appointment holders over walk-ins, opening. |
| SCH-07 | Offline mode for mobile sessions | V1 | SCH-05, DNR-01, DNR-04, DEF-01 | Behaviour of a mobile session without connectivity: pre-downloaded roster, intents, pledges, QR payloads and each expected donor's deferral status. |

### MOD — Request Moderation and Replacement Cases

The centre is the gate: no request reaches donors until a centre approves it, replacement donations are credited to a patient case by the centre, requests can.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| MOD-01 | Request moderation: approve, reject, transfer | MVP | SHD-04, REQ-01, ONB-04, NTF-01, STK-02, HOS-01, CFG-07 | Inbox of requests addressed to the centre with SLA timers, expected-time-to-decision shown to the requester, likely duplicates highlighted. |
| MOD-02 | Replacement case desk operations | MVP | SHD-06, DNR-01, DNR-04, PUB-10 | The staff side of SHD-06: open a case from an approved request or at the desk, record the hospital-stated quota, record donors who attend 'for. |
| MOD-03 | Pledge tracking and crediting | MVP | MOD-01, RSP-03, DNR-01, SHD-06 | Per request, the list of pledged donors with expected dates and planned visits, matching at check-in by QR, PINFL or intent code, marking credited. |
| MOD-06 | Desk-originated requests and replacement cases | MVP | MOD-01, SHD-06, REQ-05 | A registrar or moderator creates a request plus replacement case at the reception desk or by phone for a family standing in front of them. |
| MOD-07 | After-hours moderation rota and urgent escalation | MVP | MOD-01, ONB-05, TRS-02 | Per-centre moderation hours and an on-call rota; urgent requests submitted outside hours escalate after N minutes to the on-call moderator, then. |

### DNR — Donor Record, Intake and Donation Recording

The donor file staff open a hundred times a day and the on-the-day flow at the desk, screening room and chair: identify the donor, review the questionnaire.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| DNR-01 | Donor lookup and check-in | MVP | DPR-03, ACC-03, LOC-02, SCH-03, DNR-09 | Scan the donor card QR or search by PINFL, document number, phone, intent or request code, or name in either script; create a record for unregistered. |
| DNR-02 | Questionnaire review and screener decision | MVP | RUL-05, DNR-01, PRV-02 | Displays the home-filled or on-site questionnaire with flagged answers and suggested rules, the physician's decision block. |
| DNR-03 | Vitals and screening capture | MVP | DNR-02, RUL-04 | Records Hb/Hct, blood pressure, pulse, temperature, weight and height with automatic threshold checks and warnings, low-Hb deferral with a retest. |
| DNR-04 | Attendance outcome and donation recording | MVP | DNR-01, SHD-03, SHD-05 | Outcome codes (donated, low Hb, samples only, no-donation variants), donation type, volume validated against the rules, start and end time, category. |
| DNR-05 | Adverse reaction recording | V1 | DNR-04, RUL-03 | Records donor reactions by ISBT/IHN category (local, vasovagal, apheresis, allergic, cardiovascular, other), grade, immediate or delayed. |
| DNR-06 | Certificates and document issuance | V1 | DNR-04, CFG-03, PUB-10 | Generates the employer certificate for paid days with the no-hazardous-work clause, the deferred-attendance document for donors rejected at screening. |
| DNR-07 | Legacy donor registry import | MVP | ACC-03, LOC-02, DEF-01, SHD-05 | Upload the centre's legacy records in two passes: first permanent exclusions and active temporary deferrals keyed by PINFL or document, required. |
| DNR-08 | Self-reported donation verification queue | MVP | GAM-01, DNR-07, LOC-02 | Queue where the centre reviews certificate or photo uploads claimed at its sites (GAM-01): SLA timer, side-by-side name matching tolerant of script. |
| DNR-09 | Staff donor record (360 view), flags and contact log | MVP | ACC-03, PRV-02, PRV-03, SHD-05, DPR-01 | One role-scoped staff screen per donor: identity and verification level, category, group/Rh/Kell/phenotype with confirmation source, per-type. |

### DEF — Deferrals, Laboratory and Haemovigilance

Deferrals with automatic end dates, reinstatement and minimised cross-centre visibility, lab results imported in batches and released safely.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| DEF-01 | Deferral management | MVP | RUL-03, DNR-02, NTF-03, PRV-02 | Apply temporary, indefinite (suspended pending review or confirmatory result) or permanent deferrals with a coded reason, automatic end date. |
| DEF-02 | Lab results recording, batch import and release | V1 | DNR-04, PRV-02 | Per-donation results (ABO/Rh confirmation, extended phenotype, ALT, two-stage ELISA then PCR status, other panels) entered in batches or imported. |
| DEF-03 | Positive and indeterminate result workflow | V1 | DEF-02, DEF-01, DEF-07 | A reactive result leads to a confirmatory test and a clinician contact task; a confirmed positive sets permanent deferral, withdraws the donor's. |
| DEF-04 | Plasma quarantine tracking and release | V1 | DNR-04, DEF-02, RUL-01 | Quarantine clock per plasma donation with the duration and recall schedule taken from the rule profile. |
| DEF-06 | Apheresis and component-donor qualification and clearances | V1 | DNR-09, RUL-06, DEF-02, APT-02 | Per-donor programme membership (plasma, platelets, double red cells, granulocytes, immune plasma) with qualification steps and time-limited. |
| DEF-07 | Post-donation information, component withdrawal and look-back | V1 | STK-05, DEF-01, DNR-04 | Centre-side case opened by a donor illness report within 14 days, a later positive or indeterminate result, a retrospective deferral or a staff-found. |
| DEF-08 | Rare phenotype donor registry and emergency call list | V1 | DEF-02, SHD-03, PRV-01, OUT-01 | National registry of phenotyped donors (Rh-negative, Kell-negative, rare antigen combinations, HLA-typed platelet donors) built from lab results. |
| DEF-09 | National health-record cross-check for absolute contraindications | V2 | ACC-04, DEF-01, OPS-03, PRV-01 | With consent, query the Unified Digital Health Platform (PINFL-keyed) or the National Donor Centre exclusion register for diagnoses on the Regulation. |
| DEF-10 | Paid and immune donor programme management | V1 | DEF-06, ONB-05, CTR-05, DNR-04, SHD-05 | Explicit management of the paid and immune-plasma programmes a centre is authorised to run (CTR-05, ONB-05): eligibility to be a paid donor. |

### OUT — Donor Outreach, Appeals and Recall

One centre-side composer for every message a centre sends to a segment, with NTF-05 as the engine and SHD-08 as the only cap rule: manual call lists when.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| OUT-01 | Centre outreach composer | MVP | NTF-05, SHD-08, ONB-04 | The single centre-side screen to compose a message to a saved or ad-hoc segment from NTF-05. |
| OUT-02 | Manual outreach, call lists and cap-exhausted matches | MVP | MOD-01, OUT-01, PRV-02, DNR-09 | When a request has no matches, no pledges or only cap-exhausted matches, staff see the visible list of candidates, search the registry within. |
| OUT-03 | Urgent appeals and shortage alerts | V1 | STK-02, OUT-01, SCH-01 | Declare a shortage per group or component with a level, which proposes extra slots or walk-in bands that staff confirm, publishes a banner. |
| OUT-04 | Recall campaigns and type-specific call-ups | V1 | OUT-01, RUL-02, DEF-01, NTF-05 | Campaign types (lapsed donors, eligible again, plasma retest due, platelet-capable, Rh-negative) with templates, caps and schedules. |

### STK — Stock and Needs

Stock per group and component in status buckets with visible freshness, a published need indicator derived from available stock only, expiry clocks.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| STK-01 | Stock levels by group and component | MVP | ONB-03, SHD-03 | Per-site counts or days of supply per product and group in status buckets (untested or quarantine, available, reserved, issued) with a mandatory. |
| STK-02 | Need level publishing (traffic light) | MVP | STK-01 | Per-group need level critical, needed, sufficient or unknown derived from available-stock bands or set manually (also from the staff bot), automatic. |
| STK-04 | Expiry and shelf-life clocks | V1 | STK-01, SHD-03 | Batch or unit expiry tracking by the component shelf lives in the product catalogue, an upcoming-expiry view and discard recording that feeds urgency. |
| STK-05 | Unit traceability, issue events and batch issues | V1 | DNR-04, STK-01, HOS-01 | Unit identifiers linked to donations with statuses quarantine, available, reserved, issued to a hospital, used, discarded or withdrawn. |

### DRV — Drives, Organisations and Events

Organised collection owned by the centre, built on the shared Event object: drive requests, planning checklists, coordinator access, host counters and reports.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| DRV-01 | Drive requests, approval and event setup | V1 | ACC-09, SCH-05, SHD-07 | Organisations request a donor day (type, size band, dates, venue, on-site or visit to the centre); the centre reviews, approves and schedules it. |
| DRV-02 | Drive planning and checklists | V1 | DRV-01 | Timeline templates (8-12 weeks), minimum donors, over-recruitment guidance, venue requirements, the incentive-approval rule (gifts for all attendees). |
| DRV-04 | Coordinator portal access | V1 | DRV-01, ACC-09, PRV-02 | Organisation coordinators see their roster under confidentiality terms, book or register intents on behalf of donors, send templated reminders, print. |
| DRV-05 | Host counter and post-event report | V1 | DRV-01, DNR-04 | A host-facing live counter on the day (check-in itself reuses DNR-01 and SCH-03 filtered by event code), then an automatic report. |
| DRV-06 | Recruitment kits and partner programme management | V2 | DRV-01, CNT-04 | Templates and posters in three scripts, barometer screens, sector packs, annual partner plans (two donor days a year) and partner recognition tiers. |
| DRV-07 | Blood-typing events as donor acquisition | V1 | SHD-07, DPR-01, NTF-01 | An awareness-event type where a centre or NGO performs express ABO/Rh typing on campuses, at markets and workplaces: the result is written. |
| DRV-08 | Event volunteer roles and shifts | V1 | SHD-07, ACC-09, GAM-03 | Volunteer sign-up for sessions and drives (registration desk, navigation, refreshments, photo, Telegram outreach), shifts per event, volunteer. |

### RPT — Reports, Registers and Recognition Ops

The numbers a centre runs on, the daily close-out that makes them trustworthy and produces the statutory registers, the donor-base view, award and nomination.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| RPT-01 | Centre KPI dashboard | MVP | DNR-04, SCH-03, MOD-01, STK-01 | Appointments, intents and show rate, short-notice cancellations, deferral rate, first-time to regular conversion, donations by type, category. |
| RPT-02 | Donor base and segment analytics | V1 | RPT-01, NTF-05 | Active donors (12 months), group and Rh mix, lapsed donors, plasma and platelet bases, replacement versus voluntary share, quarantine return rate. |
| RPT-03 | Milestone verification and honorary nomination | V1 | GAM-06, GMA-02, DNR-09 | Lists of donors reaching milestones, marking pins collected or mailed, ceremony lists for 14 June, and the centre's part of the Faxriy process. |
| RPT-04 | Regulatory and national registry exports | V2 | RPT-01, DNR-04, DEF-01, RPT-05 | Ministry reports and exports compatible with the national electronic blood accounting system (PINFL, INN/SHIF identifiers), per-unit issue data. |
| RPT-05 | Daily session close-out and statutory registers | MVP | DNR-04, SCH-03, DNR-01 | End-of-day or end-of-session close-out per site: every checked-in donor has an attendance outcome, booked-but-absent appointments and intents become. |

## Portal ADM — Admin Portal

### CTR — Centre Network Management

The platform operator's view of the 14-region hub-and-spoke blood service: registry, onboarding approvals, the policy that says what each facility type may do.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| CTR-01 | Centre registry and regional structure | MVP | SHD-01, LOC-03 | Registry of facilities by type (Republican centre, regional stations, hospital blood departments, departmental stations, private plasma centres). |
| CTR-02 | Centre onboarding approvals | MVP | CTR-01, ACC-08 | Review centre applications and documents, approve or reject, record acceptance of the platform agreement, assign the first administrator and track. |
| CTR-03 | Centre oversight and data quality | V1 | CTR-01, RPT-01, STK-01 | Cross-centre views of moderation backlog, verification backlog, stale stock, unpublished slots, missing close-outs and unanswered requests. |
| CTR-04 | Regional coordinator views | V1 | CTR-01, ACC-07, MOD-07 | A regional role with aggregated dashboards for all centres in a viloyat, the after-hours escalation step for urgent requests, appeals of centre. |
| CTR-05 | Facility-type capability policy | MVP | CTR-01 | Admin matrix of what each facility type may do on the platform: moderate requests, send appeals and broadcasts, publish stock and need levels, record. |

### USR — User Administration and Support

Finding and fixing people, and the support desk from day one: directory, identity review and merge, roles, suspensions, organisation verification, the support.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| USR-01 | User directory and search | MVP | ACC-01, LOC-02 | Search by phone, PINFL, name in either script or Telegram handle; view roles, verification level, consents, flags and an activity summary. |
| USR-02 | Identity review and duplicate merge | MVP | ACC-03, SAF-03 | Review flagged identities and name mismatches, verify manually from documents, and merge duplicate accounts sharing a PINFL or document: both. |
| USR-03 | Role assignment and access administration | MVP | ACC-07 | Assign and revoke roles globally or scoped to a centre, region or organisation, manage admin roles and break-glass access with mandatory. |
| USR-04 | Suspensions and bans | MVP | USR-01, SAF-02, CFG-07 | Suspend or ban accounts with a reason code, duration, channel notification, defined effects on open pledges, requests, appointments, team memberships. |
| USR-05 | Organisation verification | V1 | ACC-09 | Verify organisations from documents, grant permissions (host drives, run teams, manage volunteers), display verified badges and revoke when needed. |
| USR-06 | Support inbox and console | MVP | USR-01, NTF-01 | A support contact route from launch (Telegram support chat, email and a web form) with ticket IDs and a minimal inbox, plus the console: user lookup. |
| USR-07 | Help centre, complaints handling and SLAs | V1 | USR-06, CNT-01 | Help articles, contact routes by purpose (eligibility, app problems, a centre visit, a request), a complaints flow with acknowledgement and response. |
| USR-08 | Feedback surveys and NPS | V1 | NTF-01, DNR-04, LCY-01 | Post-donation survey and periodic NPS sent through Telegram, centre-level and national scores, free-text review and a first-timer follow-up. |
| USR-09 | Deceased-user handling | V1 | USR-01, SHD-05, NTF-01 | Mark a user deceased from a verified report (relative with document, centre, registry feed) with immediate effects: stop every message on every. |

### CFG — Rules and Platform Configuration

Where medical rules, reference data, legal constants, translations, templates, reason codes and rollout flags are edited with versions and effective dates.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| CFG-01 | Rule profile editor and simulation | V1 | RUL-01, RUL-02, RUL-04 | Edit versioned rule profiles (intervals, caps, thresholds, age and volume rules, quarantine parameters) with effective dates, an approval workflow. |
| CFG-02 | Deferral catalogue and questionnaire editor | MVP | RUL-03, RUL-05, LOC-03 | Manage coded deferral reasons, duration types, confidentiality classes and four-language copy, questionnaire versions, question codes and their. |
| CFG-03 | Reference data and legal constants | MVP | SHD-03 | Donation types and products with their attributes, honorary thresholds (40/60), the regular-donor threshold (3 in 12 months), MROT and BRV values. |
| CFG-04 | Localisation workbench | V1 | LOC-01, LOC-03 | Translation management for UI strings and content with missing-translation reports, alphabet variants, a glossary of legal terms and export/import. |
| CFG-05 | Notification templates and channel settings | MVP | NTF-03, NTF-05 | Template editor with preview, sensitivity classes, GSM-7 validation, SMS sender names and approved templates, Telegram bot texts, quiet hours. |
| CFG-06 | Feature flags, kill switches and regional rollout | MVP | CTR-01 | Enable features per region and per centre for a staged launch (Tashkent plus one or two regions first), with admin kill switches for the abuse-prone. |
| CFG-07 | Operational reason-code catalogues | MVP | LOC-03 | One versioned, four-language owner for the coded reasons several features rely on: request rejection and transfer, request closure, report reasons. |

### GMA — Gamification Administration and Recognition Ops

Definitions and governance for everything that motivates donors (badges, tiers, leaderboards, campaigns, referrals, teams) and the recognition operations.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| GMA-01 | Badge and achievement definitions | MVP | LOC-03, SHD-05 | Create badges with criteria (counts, streaks measured against eligibility, windows, centre loyalty, request response, segment criteria by group, Rh). |
| GMA-02 | Tiers and award ladders | MVP | SHD-05, CFG-03 | Configure tier thresholds and names with optional gender-adjusted thresholds and the paid-donation display rule; milestone items, delivery methods. |
| GMA-03 | Leaderboard configuration and moderation | MVP | PRV-01, SHD-01 | Enable scopes (down to district and mahalla) and periods, minimum-participant thresholds and cell-size suppression for every public list, exclusion. |
| GMA-04 | Honorary donor nomination management | V1 | GAM-06, RPT-03, PRV-01 | National consolidation of centre nominations (RPT-03): de-duplication across centres, verification of pre-platform history, capture of the donor's. |
| GMA-05 | Partner offers, points and souvenir catalogue | V2 | SHD-05, GRW-06 | Partners, offers with validity, regions, limits and promo codes, transport-code budgets, souvenir stock and a fulfilment queue, points rules. |
| GMA-06 | Campaign badge and bonus rules | V1 | GMA-01, CNT-03 | Badge windows, bonus rules and targeting attached to a campaign or shortage declared in CNT-03, with results reporting; the calendar and alerts. |
| GMA-07 | Referral, team and league administration | V1 | GRW-01, GRW-02 | Referral contest periods and prizes, team verification and merges, league seasons, awards and fraud review. |
| GMA-08 | Donation evidence verification (platform queue) | MVP | GAM-01, DNR-08 | Platform-side queue for self-reported donations that no centre on the platform can verify (closed or unknown centres, pre-platform history): reviewer. |

### CNT — Content and Communications

Public content, banners, the national campaign calendar with shortage alerts, the emergency mode for mass-casualty events, and the kits and stories.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| CNT-01 | Knowledge base and public content CMS | MVP | LOC-03, PUB-02 | Articles in four languages with versioning, medical review and a publishing workflow, categories, redirects and preview; deferral content stays. |
| CNT-02 | Banners, announcements and home curation | MVP | PUB-01 | Site-wide and regional banners with validity, emergency announcements, impersonation warnings, home-page widget order and bot announcement posts. |
| CNT-03 | Campaign calendar and national alerts | V1 | OUT-03, NTF-05 | National calendar (14 June, the monthly Donor Week, the national monthly campaign), declaration and clearing of national shortage alerts with level. |
| CNT-04 | Media kits, stories and newsletters | V2 | CNT-01, NTF-05 | Downloadable kits and sector packs, donor and recipient stories, thank-you letters and segmented newsletters with tracking. |
| CNT-05 | Mass-casualty emergency mode | V1 | CNT-03, OUT-03, SCH-01, SHD-08 | A declared regional emergency (earthquake, major accident) switches to pre-agreed rules: contact caps lifted for specified groups, 'do not all come. |

### TRS — Trust and Moderation Operations

The operator's moderation desk: reports and held content, national request oversight and routing, fraud and impersonation investigation, and later the intake.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| TRS-01 | Global moderation queue | MVP | SAF-02, MOD-01, USR-04, SAF-05 | Triage of reports, auto-held content, escalated and capped-resubmission requests with an SLA, actions. |
| TRS-02 | Request oversight and cross-centre routing | MVP | SHD-04, CTR-01, HOS-01 | View all requests nationally, own every reassignment and transfer between centres, handle hospitals without a serving centre, act as the final. |
| TRS-03 | Fraud, scam and impersonation investigation | V1 | SAF-01, SAF-03, CNT-02 | Pattern views (phone reuse, cloned stories, rapid pledge and no-show cycles, repeat unknown-relation replacement donors), blocklists for phones. |
| TRS-05 | External request intake from social channels | V2 | REQ-01, MOD-01, BOT-05 | Operations tooling to capture 'qon kerak' posts circulating in Telegram groups and social media. |

### PRA — Privacy and Compliance Administration

The admin workflows behind the PRV primitives: legal texts and consent versions, data-subject requests, legal agreements, disclosure requests, breaches.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| PRA-01 | Consent texts, terms and privacy notices management | MVP | LOC-03 | Versioned consent texts, terms, privacy notices, community rules and scam warnings in four languages with effective dates, diff view, approver. |
| PRA-02 | Data-subject request console, legal hold and retention monitoring | V1 | PRV-04, ACC-06, USR-01 | Tracking of access, correction, objection, export and deletion requests against statutory deadlines with the machine-readable export, legal hold. |
| PRA-03 | Legal agreements and undertakings register | MVP | ACC-07, LOC-03 | Versioned platform terms and a data-processing or joint-operator agreement accepted by a centre's authorised person at onboarding, a per-role. |
| PRA-04 | Authority and third-party disclosure request register | V1 | USR-01, PRV-03, NTF-03 | Intake and tracking of inbound requests for user data from police, prosecutors, courts, the Ministry, hospitals or employers: legal-basis check. |
| PRA-05 | Security incident and personal-data breach register | V1 | PRV-03, NTF-03, OPS-05 | Log incidents (unauthorised access, lost device with a call list, misdirected health-related message, staff over-access, vendor breach), classify. |
| PRA-06 | Access review and sensitive-access anomaly alerts | V1 | USR-03, PRV-03, OPS-01 | Quarterly recertification where each centre admin and the platform admin confirm their active staff list. |

### ANA — Analytics and Reporting

National and regional numbers against the 2030 targets, funnel, retention and trust-and-safety analytics, comparisons with cell-size suppression, and exports.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| ANA-01 | National dashboard | V1 | RPT-01, STK-01, SHD-04 | Donations per 1,000 by region, registered and active donors, requests fulfilled and time to first pledge, stock days and need levels by region. |
| ANA-02 | Funnel, retention, effectiveness and trust-and-safety analytics | V1 | ANA-01 | Registration to first donation to regular donor funnel, retention cohorts, lifecycle-journey and requester-conversion uplift, no-show and deferral. |
| ANA-03 | Regional and centre comparison reports | V1 | ANA-01 | League tables of centres and regions on agreed KPIs, scheduled reports to the Ministry and regional authorities and export, with minimum cell-size. |
| ANA-04 | Data exports and open data | V2 | ANA-01, PRV-04 | Anonymised CSV and API exports, an open statistics feed and public embeddable widgets, all under the suppression rules. |

### OPS — Operations, Integrations and Audit

Running the platform day to day: delivery monitoring with cost by encoding, integration health, the audit viewer, data migration and incident communication.

| ID | Feature | Priority | Depends on | Summary |
|---|---|---|---|---|
| OPS-01 | Audit log viewer and compliance reports | V1 | PRV-03 | Search the audit trail by actor, subject, action and configuration object, produce per-donor data-access reports and export for compliance reviews. |
| OPS-02 | Notification delivery monitoring | MVP | NTF-01 | Delivery and failure rates per channel and template, SMS cost tracking per encoding and per centre budget, bounce handling, numbers marked foreign. |
| OPS-03 | Integration management | V1 | NTF-01, SHD-02 | Configure and monitor SMS gateways, the Telegram bots, the maps provider and, when enabled, OneID/MyID, health-platform and registry integrations. |
| OPS-04 | Data import and migration tools | V1 | CTR-01, USR-02, DNR-07 | Import centre lists, hospital directories, legacy donor registries and historical donations with matching, reconciliation reports and rollback. |
| OPS-05 | System status and incident communications | V1 | CNT-02, NTF-01 | Status page, maintenance mode with user messaging and incident banners across portals and the bots. |

## Dependency overview

### Foundations (most depended-on features)

These features sit under everything else and should be designed first, even if some of their edge cases ship later.

| Feature | Portal | Priority | Direct dependents |
|---|---|---|---|
| SHD-05 Verified donation ledger | PLT | MVP | 23: DEF-10, DNR-04, DNR-07, DNR-09, DPR-04, GAM-01, GAM-02, GAM-03, GAM-04, GAM-05, GAM-06, GAM-07, GMA-01, GMA-02, GMA-05, GRW-01, GRW-02, GRW-06, LCY-04, PUB-10, SHD-06, SHD-07, USR-09 |
| NTF-01 Notification core and delivery channels | PLT | MVP | 20: BOT-02, BOT-06, DRV-07, GAM-03, GRW-04, LCY-04, MOD-01, NTF-02, NTF-03, NTF-04, NTF-05, NTF-07, OPS-02, OPS-03, OPS-05, RSP-03, SCH-04, USR-06, USR-08, USR-09 |
| DNR-04 Attendance outcome and donation recording | BCP | MVP | 17: DEF-02, DEF-04, DEF-07, DEF-10, DNR-05, DNR-06, DRV-05, LCY-01, MOD-02, ONB-06, RPT-01, RPT-04, RPT-05, RSP-04, SCH-07, STK-05, USR-08 |
| ACC-01 Phone-first registration and OTP login | PLT | MVP | 15: ACC-02, ACC-03, ACC-05, ACC-06, ACC-07, BOT-06, GRW-01, LCY-05, NTF-01, PRV-01, REQ-01, SAF-01, SAF-02, SAF-03, USR-01 |
| PRV-01 Consent management for personal and health data | PLT | MVP | 13: ACC-06, DEF-08, DEF-09, DPR-08, DPR-09, GMA-03, GMA-04, GRW-06, LCY-05, NTF-02, PRV-02, PRV-04, PRV-05 |
| LOC-03 Multilingual content model | PLT | MVP | 12: CFG-02, CFG-04, CFG-07, CNT-01, CTR-01, GMA-01, HOS-01, LOC-04, ONB-02, PRA-01, PRA-03, PUB-02 |
| ACC-03 Identity levels and PINFL binding | PLT | MVP | 11: ACC-04, DNR-01, DNR-07, DNR-09, DPR-01, DPR-03, DPR-09, PRV-05, SAF-03, SHD-05, USR-02 |
| DPR-01 Donor profile and medical attributes | DON | MVP | 11: APT-02, DNR-09, DPR-02, DPR-03, DPR-04, DPR-08, DPR-09, DRV-07, GAM-01, RSP-01, RSP-06 |
| SHD-03 Blood group, donation-type and product catalogue | PLT | MVP | 11: CFG-03, DEF-08, DNR-04, DPR-01, RUL-01, RUL-06, SCH-01, SHD-04, SHD-05, STK-01, STK-04 |
| SHD-04 Blood request lifecycle | PLT | MVP | 11: ANA-01, MOD-01, NTF-06, PUB-04, REQ-01, REQ-03, REQ-04, REQ-08, RSP-01, SHD-06, TRS-02 |
| MOD-01 Request moderation: approve, reject, transfer | BCP | MVP | 10: HOS-03, MOD-03, MOD-06, MOD-07, ONB-06, OUT-02, REQ-03, RPT-01, TRS-01, TRS-05 |
| SHD-01 Administrative geography model | PLT | MVP | 10: CTR-01, DPR-01, GAM-05, GMA-03, HOS-01, NTF-05, PUB-01, RSP-06, SHD-02, SHD-07 |
| APT-02 Appointment booking | DON | MVP | 9: APT-03, APT-04, APT-05, BOT-03, DEF-06, ELG-05, GRW-05, GRW-10, SAF-04 |
| LOC-01 Multilingual interface and language switching | PLT | MVP | 9: BOT-01, CFG-04, GRW-08, LOC-02, LOC-03, LOC-04, NTF-03, PUB-01, PUB-06 |
| ACC-07 Role model and permission matrix | PLT | MVP | 8: ACC-08, ACC-09, CTR-04, HOS-02, PRA-03, PRV-02, PRV-03, USR-03 |
| CTR-01 Centre registry and regional structure | ADM | MVP | 8: CFG-06, CTR-02, CTR-03, CTR-04, CTR-05, HOS-01, OPS-04, TRS-02 |
| DEF-01 Deferral management | BCP | MVP | 8: DEF-03, DEF-07, DEF-09, DNR-07, LCY-02, OUT-04, RPT-04, SCH-07 |
| NTF-05 Audience segmentation and broadcast engine | PLT | MVP | 8: CFG-05, CNT-03, CNT-04, NTF-06, OUT-01, OUT-04, RPT-02, RSP-05 |
| RUL-02 Next-eligible-date calculator | PLT | MVP | 8: APT-02, APT-07, CFG-01, DPR-02, LCY-02, OUT-04, RSP-01, RSP-03 |
| ACC-09 Organisation accounts and membership | PLT | V1 | 7: DRV-01, DRV-04, DRV-08, GRW-02, GRW-07, HOS-02, USR-05 |
| HOS-01 Hospital and clinic directory with serving-centre routing | PLT | MVP | 7: HOS-02, MOD-01, ONB-03, REQ-01, SHD-06, STK-05, TRS-02 |
| NTF-03 Template management, sensitivity classes and multilingual rendering | PLT | MVP | 7: APT-04, CFG-05, DEF-01, LCY-01, LCY-02, PRA-04, PRA-05 |

### Cross-portal dependencies

How the portals lean on each other (counted per direct dependency edge between different portals).

| Depends from → on | PLT | DON | BCP | ADM |
|---|---|---|---|---|
| PLT | — | 4 | 5 | 8 |
| DON | 79 | — | 22 | 10 |
| BCP | 63 | 11 | — | 11 |
| ADM | 63 | 8 | 14 | — |

Reading: DON and BCP both stand on PLT (accounts, notifications, rules, geography and now the shared objects); DON needs BCP for anything a centre verifies (check-in, confirmed donations, moderation, stock); BCP needs DON for the artefacts donors create (requests, pledges, intents, self-reported donations); ADM configures what the other three execute, and PLT's few dependencies on ADM are seeded registries and catalogues (centre registry, legal texts, reason codes, leaderboard rules).

### Critical chains

- **Request chain (owner's core ask):** `ACC-01` → `REQ-01` → `MOD-01` (approve, reject or transfer) → `SHD-04` (state) → `RSP-01`/`RSP-05` → `RSP-03` → `MOD-03` → `DNR-04` → `RSP-04`. Nothing reaches donors before `MOD-01`; nothing counts before `DNR-04`; `MOD-07` and `TRS-02` keep the chain alive at night.
- **Desk and replacement chain:** `HOS-01` → `SHD-06` → `MOD-06` (family at the desk) → `REQ-05` (invitation link at submission) → `DNR-01`/`DNR-04` (credited to the case, at any connected centre) → `MOD-02` (certificate, hospital confirmation) → `SHD-05` (counts as a free donation) → `GAM-07` (family entitlement as the long-term substitute for bringing relatives).
- **Visit chain in a walk-in country:** `ONB-01`..`ONB-05` → `SCH-03` (planned arrivals) → `APT-07` (walk-in intent) → `DNR-09`/`DNR-01` → `DNR-02`/`DNR-03`/`DNR-04` → `RPT-05` (close-out) → `LCY-01` (thank-you) → `LCY-02` (eligible again). Slot booking is the upgrade: `SCH-01` → `APT-01` → `APT-02` → `APT-04`.
- **Recognition chain:** `SHD-05` ← `DNR-04` and `GAM-01` → `DNR-08`/`GMA-08`; `GMA-01`/`GMA-02`/`GMA-03` configure `GAM-02`/`GAM-03`/`GAM-05`/`GAM-06`/`GAM-07` (MVP) → `GAM-04`/`GAM-09` and `GRW-*` (V1/V2). Every mechanic reads the ledger; nothing reads self-reported counts.
- **Rules chain:** `SHD-03` → `RUL-01` → `RUL-02`..`RUL-05` → `DPR-02`, `APT-02`, `ELG-01`, `DNR-02`/`DNR-03`, `DEF-01`, `LCY-02`; `RUL-06` and `CFG-01` extend the profile at V1.
- **Trust chain:** `SAF-01`/`SAF-02`/`SAF-03`/`SAF-05` detect and report → `TRS-01` triages → `USR-04` acts → `SAF-04` defines the ladder and the single appeal route (V1).
- **Messaging chain:** `NTF-01` → `NTF-02` → `SHD-08` (contact budget) → `NTF-05` (engine) → `RSP-05`, `OUT-01`..`OUT-04`, `CNT-03`; `NTF-03` sensitivity classes govern `LCY-02`, `DEF-01` notices and closure messages.

## Suggested implementation order

The order below respects every dependency and front-loads the owner's core loop in a walk-in country. Phases 0–2 are the MVP-core (106 features) that can go live in a pilot region (Tashkent plus one or two regions, enabled per region through `CFG-06`); Phases 3–4 complete the MVP (125 features in total), Phase 5 is V1 (85) and Phase 6 is V2 (16). Once Phase 0 is done the work can run as parallel streams (platform, donor, centre/admin); within a phase, each wave lists features whose dependencies are all satisfied, so the features in one wave can be built in parallel.

### Phase 0 — Foundations (platform)

Accounts, roles, legal texts, localisation, geography, catalogue, the shared request and ledger objects, consent, audit, anti-abuse rules, the rules engine and the public knowledge base. Nothing user-visible yet except registration and the public pages. (42 features)

- Wave 1: `ACC-01` Phone-first registration and OTP login, `SHD-01` Administrative geography model, `SHD-03` Blood group, donation-type and product catalogue, `LOC-01` Multilingual interface and language switching
- Wave 2: `ACC-02` Telegram account linking and login, `ACC-03` Identity levels and PINFL binding, `ACC-05` Account security, recovery and dormant-number protection, `ACC-07` Role model and permission matrix, `SHD-02` Maps, geocoding and distance search, `SHD-04` Blood request lifecycle, `NTF-01` Notification core and delivery channels, `LOC-02` Transliteration, dual-script personal data and content script conversion, `LOC-03` Multilingual content model, `SAF-01` Anti-scam safeguards and contact masking, `SAF-02` Report and block, `PUB-01` Public landing and information architecture, `RUL-01` Jurisdiction rule profiles, `CFG-03` Reference data and legal constants
- Wave 3: `SHD-05` Verified donation ledger, `NTF-03` Template management, sensitivity classes and multilingual rendering, `PRV-03` Audit trail, `SAF-03` Rate limiting, bot protection and duplicate accounts, `SAF-05` User-generated content auto-hold and review, `RUL-02` Next-eligible-date calculator, `RUL-03` Deferral catalogue, `RUL-04` Screening thresholds, vitals and age rules, `CFG-07` Operational reason-code catalogues, `PRA-01` Consent texts, terms and privacy notices management, `PRA-03` Legal agreements and undertakings register
- Wave 4: `ACC-08` Staff invitation, onboarding and undertakings, `PRV-01` Consent management for personal and health data, `PUB-02` Eligibility and donation knowledge base, `PUB-10` Document authenticity verification, `RUL-05` Questionnaire definitions and answer mapping
- Wave 5: `ACC-06` Account deletion, correction and consent withdrawal, `NTF-02` Preference centre and messaging consent, `PRV-02` Medical confidentiality and data visibility rules, `PRV-05` Patient consent and representation rules for requests, `CFG-02` Deferral catalogue and questionnaire editor
- Wave 6: `SHD-08` Contact budget and fatigue rule
- Wave 7: `NTF-05` Audience segmentation and broadcast engine
- Wave 8: `CFG-05` Notification templates and channel settings

### Phase 1 — Centre backbone and the desk

The pilot stations exist on the platform with staff, sites, policies, stock and need levels; the desk can look up a donor, screen, record a donation, apply a deferral and close the day; legacy exclusions are loaded; donors have a profile, a card and the bot. (34 features)

- Wave 1: `DPR-01` Donor profile and medical attributes, `BOT-01` Telegram bot onboarding and linking, `CTR-01` Centre registry and regional structure, `USR-01` User directory and search, `USR-02` Identity review and duplicate merge, `USR-03` Role assignment and access administration, `CNT-01` Knowledge base and public content CMS, `CNT-02` Banners, announcements and home curation, `OPS-02` Notification delivery monitoring
- Wave 2: `HOS-01` Hospital and clinic directory with serving-centre routing, `DPR-03` Digital donor card with QR, `DNR-09` Staff donor record (360 view), flags and contact log, `CTR-02` Centre onboarding approvals, `CTR-05` Facility-type capability policy, `USR-06` Support inbox and console, `CFG-06` Feature flags, kill switches and regional rollout
- Wave 3: `ONB-01` Blood centre onboarding and verification
- Wave 4: `ONB-02` Centre profile and public page management, `ONB-03` Sites, branches and mobile units, `ONB-04` Centre staff and roles, `ONB-05` Centre settings and operational policies
- Wave 5: `SCH-01` Slot templates, capacity modes and pools, `STK-01` Stock levels by group and component
- Wave 6: `SCH-03` Appointment management, planned arrivals and arrival monitor, `STK-02` Need level publishing (traffic light)
- Wave 7: `PUB-03` Public centre and city pages, `SCH-04` Centre-initiated cancellation and rebooking, `DNR-01` Donor lookup and check-in
- Wave 8: `DNR-02` Questionnaire review and screener decision, `DNR-04` Attendance outcome and donation recording
- Wave 9: `DNR-03` Vitals and screening capture, `DEF-01` Deferral management, `RPT-05` Daily session close-out and statutory registers
- Wave 10: `DNR-07` Legacy donor registry import

### Phase 2 — Requests, replacement and walk-in intent (the core ask)

Recipients post (online or at the desk), centres approve, reject or transfer around the clock, donors are matched, alerted and pledge, say 'I am coming', are credited at the desk and requests close; staff work from Telegram. (30 features)

- Wave 1: `SHD-06` Replacement case, `PUB-04` Public request board, `DPR-02` Status-driven home dashboard, `DPR-08` Public donor profile and visibility settings, `REQ-01` Blood request creation, `REQ-04` Public request page and sharing, `RSP-06` Donor availability, locations and request preferences, `LCY-02` Deferral status, re-eligibility and interval-end notices, `BOT-02` Bot notifications with quick actions, `OUT-01` Centre outreach composer, `USR-04` Suspensions and bans, `TRS-02` Request oversight and cross-centre routing
- Wave 2: `RSP-01` Donor matching engine, `APT-07` Walk-in intent and donation planning, `BOT-04` Telegram mini app, `MOD-01` Request moderation: approve, reject, transfer, `MOD-02` Replacement case desk operations
- Wave 3: `REQ-03` Requester dashboard and request management, `REQ-05` Replacement donation linkage and family invitations, `RSP-02` Needs feed for donors, `RSP-03` Pledge, acceptance and masked contact exchange, `RSP-05` Request alerts and fatigue controls, `ONB-06` Staff Telegram bot (lite centre mode), `MOD-07` After-hours moderation rota and urgent escalation, `OUT-02` Manual outreach, call lists and cap-exhausted matches, `RPT-01` Centre KPI dashboard, `TRS-01` Global moderation queue
- Wave 4: `MOD-03` Pledge tracking and crediting, `MOD-06` Desk-originated requests and replacement cases
- Wave 5: `RSP-04` Pledge fulfilment and crediting

### Phase 3 — Booking, reminders and the visit loop

Venue finder and slot booking for centres that publish templates, the reminder journey, the self-check, the thank-you and blood-group reveal after the first visit, and verification of donations made before the platform. (11 features)

- Wave 1: `DPR-04` Donation history and confirmation documents, `APT-01` Venue finder and venue pages, `ELG-01` Eligibility self-check wizard, `LCY-01` Post-visit thank-you, aftercare and reaction check, `GAM-01` Self-reported outside and historical donations
- Wave 2: `DPR-05` Confirmed blood group reveal and certificate, `APT-02` Appointment booking, `DNR-08` Self-reported donation verification queue
- Wave 3: `APT-03` Change, cancel and service-side cancellation, `APT-04` Reminder journey and one-tap confirmation, `GMA-08` Donation evidence verification (platform queue)

### Phase 4 — Recognition (MVP complete)

Tiers, badges, leaderboards, the Faxriy tracker and regular-donor status with their admin definitions. (8 features)

- Wave 1: `GAM-06` Faxriy donor progress tracker, `GAM-07` Regular donor status and family entitlement, `GMA-01` Badge and achievement definitions, `GMA-02` Tiers and award ladders, `GMA-03` Leaderboard configuration and moderation
- Wave 2: `GAM-02` Donor status tiers, `GAM-03` Badges and achievements, `GAM-05` Leaderboards (top lists)

### Phase 5 — V1: close the loop and grow

Health results and documents, lab and haemovigilance depth, apheresis qualification, mobile sessions and events, recall campaigns, shortage alerts, lifecycle journeys, impact messages, physical awards, teams, referrals, drives, volunteers, hospital accounts, mini-app parity, compliance tooling and the editors seeded at launch. (85 features)

- Wave 1: `ACC-04` OneID and MyID verified identity, `ACC-09` Organisation accounts and membership, `SHD-07` Event object and attribution codes, `NTF-04` In-app inbox and notification centre, `NTF-06` Regional Telegram channel auto-publishing, `LOC-04` Karakalpak locale and donor-facing English, `PRV-04` Data retention, anonymisation and legal-basis register, `SAF-04` Reliability scoring and sanction ladder, `PUB-05` Global search, `PUB-06` Accessibility and low-bandwidth mode, `RUL-06` Volume, apheresis and clearance rules, `DPR-09` Proxy-managed family donor profiles, `APT-05` Home questionnaire and QR pass, `ELG-03` Travel, medication and vaccine check, `LCY-03` First-donation to regular-donor conversion journey, `GRW-01` Referral programme, `GRW-06` Partner offers catalogue, `GRW-08` Social sharing and shareable cards, `BOT-03` Conversational flows: status, self-check, needs and booking, `BOT-05` Request creation and response in chat, `SCH-02` Demand-based capacity controls by blood group, `SCH-06` Walk-in queue and wait-time management, `DNR-05` Adverse reaction recording, `DNR-06` Certificates and document issuance, `DEF-02` Lab results recording, batch import and release, `OUT-03` Urgent appeals and shortage alerts, `OUT-04` Recall campaigns and type-specific call-ups, `STK-04` Expiry and shelf-life clocks, `STK-05` Unit traceability, issue events and batch issues, `RPT-02` Donor base and segment analytics, `RPT-03` Milestone verification and honorary nomination, `CTR-03` Centre oversight and data quality, `CTR-04` Regional coordinator views, `USR-07` Help centre, complaints handling and SLAs, `USR-08` Feedback surveys and NPS, `USR-09` Deceased-user handling, `CFG-01` Rule profile editor and simulation, `CFG-04` Localisation workbench, `TRS-03` Fraud, scam and impersonation investigation, `PRA-04` Authority and third-party disclosure request register, `ANA-01` National dashboard, `OPS-01` Audit log viewer and compliance reports, `OPS-03` Integration management, `OPS-04` Data import and migration tools, `OPS-05` System status and incident communications
- Wave 2: `HOS-02` Hospital and department accounts and verification, `DPR-06` Benefits and legal documents, `DPR-07` Health results and vitals trends, `APT-08` Walk-in queue ticket and wait estimate, `LCY-04` Impact feedback, `GAM-04` Milestone awards and physical recognition, `GRW-02` Teams, `GRW-04` Host-created virtual campaigns, `SCH-05` Mobile session and community venue planning, `DEF-04` Plasma quarantine tracking and release, `DEF-06` Apheresis and component-donor qualification and clearances, `DEF-07` Post-donation information, component withdrawal and look-back, `DEF-08` Rare phenotype donor registry and emergency call list, `DRV-07` Blood-typing events as donor acquisition, `DRV-08` Event volunteer roles and shifts, `USR-05` Organisation verification, `GMA-04` Honorary donor nomination management, `CNT-03` Campaign calendar and national alerts, `PRA-02` Data-subject request console, legal hold and retention monitoring, `PRA-05` Security incident and personal-data breach register, `PRA-06` Access review and sensitive-access anomaly alerts, `ANA-02` Funnel, retention, effectiveness and trust-and-safety analytics, `ANA-03` Regional and centre comparison reports
- Wave 3: `HOS-03` Department-authored requests and templates, `HOS-04` Department case view and centre liaison, `REQ-08` Post-closure requester conversion journey, `ELG-04` Post-donation illness and adverse-event self-report, `ELG-05` Plasma quarantine recall for donors, `SCH-07` Offline mode for mobile sessions, `DEF-03` Positive and indeterminate result workflow, `DEF-10` Paid and immune donor programme management, `DRV-01` Drive requests, approval and event setup, `GMA-06` Campaign badge and bonus rules, `GMA-07` Referral, team and league administration, `CNT-05` Mass-casualty emergency mode
- Wave 4: `GAM-09` Seasonal campaigns and need-based achievements, `GRW-05` Events calendar, event pages and registration, `DRV-02` Drive planning and checklists, `DRV-04` Coordinator portal access, `DRV-05` Host counter and post-event report

### Phase 6 — V2: scale and ecosystem

Standing requests, leagues, points and transport, ambassadors, pre-members, hospital ordering, registry exports, national health-record checks, media kits, open data, IVR and USSD. (16 features)

- Wave 1: `HOS-05` Hospital ordering and inter-centre stock visibility, `NTF-07` Voice (IVR) channel, `PUB-09` Public statistics and feature voting, `REQ-07` Standing requests for chronic patients, `LCY-05` Pre-member accounts for under-18s, `GRW-03` Leagues and challenges, `GRW-07` Ambassador programme, `BOT-06` SMS and USSD low-tech access, `DEF-09` National health-record cross-check for absolute contraindications, `RPT-04` Regulatory and national registry exports, `GMA-05` Partner offers, points and souvenir catalogue, `CNT-04` Media kits, stories and newsletters, `TRS-05` External request intake from social channels, `ANA-04` Data exports and open data
- Wave 2: `GRW-10` Partner-funded transport for donors, `DRV-06` Recruitment kits and partner programme management

### Working rules for the PRD phase

1. Write PRDs in dependency order inside each wave; a PRD may reference a dependency's PRD for shared rules instead of repeating them, and must reference the shared-domain object PRDs (`SHD-04`..`SHD-08`) rather than restate state machines.
2. Every PRD states: purpose, actors and roles, entry points, the main flow, states and transitions, business rules with the legal or research source, edge cases and how each is handled, notifications sent with the sensitivity class of each outbound message, data captured, the legal basis and operator for each data flow, who may see it, metrics, and what is explicitly out of scope.
3. Every DON PRD carries a channel matrix (web, Telegram bot, mini app, SMS, desk) stating what works where at its priority level, plus an offline and low-literacy section; every BCP PRD states its degraded-connection and paper-fallback behaviour.
4. Rules from Regulation 2556, Resolution 202, PP-348, PP-19, the Labor Code and ZRU-547 are referenced by article so that a later legal change maps to a rule version, not a rewrite; every number a Ministry order can change lives in the rule profile (`RUL-*`) or reference data (`CFG-03`), never in a PRD's prose alone.
5. Where the research marked a fact as inferred or unverified, or where a row of the open-decisions register applies, the PRD says so, links the `OD-` row and names the decision owner (Ministry of Health, Republican Blood Transfusion Center, State Personalization Center, legal, or product).
6. MVP PRDs may depend on seeded configuration (the Uzbekistan rule profile, file-based translations, reason-code catalogues) whose admin editor ships later; they say which seed they assume.


## ID changes in this revision

Earlier references map as follows. Retired IDs are never reused.

| Old ID | New ID or disposition | Why |
|---|---|---|
| RBA-01, RBA-02, RBA-03 | ACC-07, ACC-08, ACC-09 | RBA merged into ACC (identity and access) to make room for the shared-domain and hospital areas |
| RBA-04 | HOS-02 (with the hospital half of USR-05) | Hospital features grouped in one area |
| GEO-01, GEO-02, GEO-03 | SHD-01, SHD-02, SHD-03 | GEO became the shared-domain area that also holds the core objects |
| REQ-02 | SHD-04 | Request lifecycle is a shared object read by three portals |
| GAM-01 | SHD-05 (ledger object) + GAM-01 (self-reported donations, ID kept, scope narrowed) | Ledger is a shared object; the donor-side upload flow stays in GAM |
| MOD-02 | SHD-06 (replacement case object) + MOD-02 (desk operations, ID kept) | Case object shared; staff workflow stays in MOD |
| DRV-03, APT-06 | SHD-07 (event object, codes, pages), DRV-01 (event setup), GRW-05 (donor view, donate with a friend) | Six group-donation constructs collapsed into one Event object |
| REQ-06, MOD-05, STK-06 | HOS-03, HOS-04, HOS-05 | Hospital features grouped in HOS |
| ELG-02, GAM-08, GRW-09 | LCY-02, LCY-04, LCY-05 | New donor-lifecycle area; the post-visit part of APT-04 became LCY-01 |
| DPR-05 | DPR-05 (blood-group reveal, now MVP) + DPR-07 (health results, V1) | Split so the first-donation reward ships at launch |
| MOD-04, STK-03, DEF-05 | OUT-02, OUT-03, OUT-01 (composer) + OUT-04 (recall campaigns) | New outreach area; DEF keeps deferrals, lab and haemovigilance |
| PUB-07, PUB-08 | USR-07, USR-08 (USR-06 keeps the support console and gains the ticket inbox) | Support and feedback grouped with user administration; the nine-area cap per portal left no room for a separate SUP area, so USR is named 'User Administration and Support' |
| TRS-04 | PRA-01 | New privacy and compliance administration area |
| USR-05 | USR-05 (organisations only) | Hospital verification moved to HOS-02 |
| GMA-06 | GMA-06 (badge and bonus rules only) | CNT-03 owns the campaign calendar and alerts |
| RPT-03 | RPT-03 (centre verifies and nominates) | GMA-04 owns national consolidation and the Ministry export |
| CTR-03 | CTR-03 (nudges and data quality only) | TRS-02 owns all request routing and reassignment |
| SAF-04 | SAF-04 (sanction ladder definition) | USR-04 (now MVP) and TRS-01 apply it; one appeal queue |
| NTF-05 | NTF-05 (engine) + SHD-08 (contact budget) | One cap rule shared by alerts, appeals, recall and campaigns |

Priority moves: to MVP — APT-07 (walk-in intent), BOT-04 (mini-app lite), DPR-05 (group reveal), GAM-07 (regular-donor status), USR-04 (suspension mechanics), PRA-01 (consent texts), ACC-06 (deletion and correction), USR-06 (support inbox), CFG-06 (kill switches and regional enablement), SAF-05 (auto-hold slice), DNR-07 (exclusion import first). To V1 — CFG-01 (rule editor), CFG-04 (localisation workbench), ANA-01 (national dashboard), OPS-01 (audit viewer), OPS-03 (integration console), OUT-04 (recall campaign builder), OUT-03 (shortage declarations), SCH-05 and SHD-07 (mobile sessions and events), LOC-04 (donor English, Karakalpak), the wallet passes of DPR-03, the fallback map provider of SHD-02, the reference profiles of RUL-01 and the milestone items of GMA-02. From V2 to V1 — SCH-06 and APT-08 (walk-in queues), GRW-06 (partner offers without points).
