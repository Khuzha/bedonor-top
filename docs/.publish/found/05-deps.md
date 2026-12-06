# 05 Part 3 — Dependency overview, implementation order and ID changes

_Part of **05 Feature inventory (226 features)**. Section numbers are those of the full document 05-feature-inventory.md; cite them as before (for example [05 §…])._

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

