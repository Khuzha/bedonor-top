# 05 Part 1 — Features of the Platform (PLT) and the Donor and Recipient Portal (DON)

_Part of **05 Feature inventory (226 features)**. Section numbers are those of the full document 05-feature-inventory.md; cite them as before (for example [05 §…])._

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

