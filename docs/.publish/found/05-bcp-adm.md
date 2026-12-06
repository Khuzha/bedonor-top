# 05 Part 2 — Features of the Blood Center Portal (BCP) and the Admin Portal (ADM)

_Part of **05 Feature inventory (226 features)**. Section numbers are those of the full document 05-feature-inventory.md; cite them as before (for example [05 §…])._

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

