# CNT-03 — Campaign calendar and national alerts

| Field | Value |
|---|---|
| Feature ID | CNT-03 |
| Portal | Admin Portal |
| Area | Content and Communications |
| Priority | V1 |
| Status | Draft |
| Depends on | OUT-03, NTF-05 |
| Related | GAM-09, GMA-06, CNT-05 (depend on this feature); OUT-01, OUT-02, CTR-04, SHD-07, SHD-08, NTF-01, NTF-02, NTF-03, NTF-04, NTF-06, CNT-02, CFG-03, CFG-05, CFG-06, CFG-07, STK-01, STK-02, SCH-01, SCH-05, DRV-01, DRV-05, GRW-04, GRW-05, HOS-01, HOS-02, CTR-01, CTR-03, CTR-05, ONB-02, ONB-03, ONB-05, ONB-06, ACC-01, ACC-05, ACC-07, APT-01, APT-02, APT-07, DPR-02, RSP-02, RSP-06, RUL-02, PUB-01, ANA-01, PRV-03, PRV-04, SAF-01, SAF-05 |

## 1. Summary

CNT-03 gives the platform operator two national instruments and the scale they share. The **national campaign calendar** holds every national campaign [00 §2.10 Campaign]: World Blood Donor Day [00 §2.9 World Blood Donor Day], the day Faxriy badges are presented (Cabinet Resolution 202 (23.07.2014) item 3; `recognition.faxriy.award_day` [01 §12.2]); Donor Week [00 §2.9 Donor Week], the second week of every month under Presidential Resolution PP-348 (09.08.2022) (item unverified); the national monthly campaign of Presidential Resolution PP-19 (20.01.2026) [03 §10]; the low-supply windows that seasonal challenges use [00 §2.9 Seasonal challenge]; and partner campaigns such as Yuksalish's "Biz donormiz!". Each calendar entry produces dated occurrences that centres attach events to, GMA-06 attaches badge windows to and national broadcasts link to, each with a public page and an outcome report. A **national shortage alert** [00 §2.8 National shortage alert] is a `shortage` declaration of scope `national` [02 §14.2]: a platform administrator declares it on the instruction of the Ministry of Health or the Republican Blood Transfusion Center (RBTC), a second administrator approves it, and it carries a level, the donation types and groups that are short, the covered regions, pre-agreed donor and hospital actions, one cross-centre shortage appeal through NTF-05, capacity Tasks for covered centres and an outcome report. CNT-03 also owns the **shortage level scale** that centre, regional and national declarations all use. The models are NHS Blood and Transplant's published stock statuses and its July 2024 national Amber alert, which worked because hospitals had pre-agreed actions (research report nhs-give-blood §2.13, §4), and the campaign calendars that the WHO, DonorUA and DonorSearch anchor on 14 June (drives-and-organizations §2.15). Today Uzbek centres phone donors and post on social networks when stock runs low, and Donor Week runs on television and operator SMS without measurement (uzbekistan-context §2.7, §2.9).

## 2. Goals and non-goals

**Goals**

- G1 An approved national alert is on every surface within `announcement.display_lag_max_minutes` of approval; p90 from submission to `shortage.active` is 60 minutes or less, at any hour.
- G2 Zero alerts active without a recorded instruction and a second approver; zero overlapping national alerts for the same donation type, group and region; zero alerts shown after their end.
- G3 Zero donors receive more than one shortage appeal per alert, or a shortage appeal beyond the contact budget other than own-group opt-ins exempt from caps.
- G4 At least 80% of covered centres answer the capacity Task within `shortage.centre_task_due_hours`; every alert and every occurrence has a final outcome report on time.
- G5 Donor Week and World Blood Donor Day occurrences always follow the CFG-03 dates, exist `national_campaign.generate_ahead_months` ahead and reach centres `national_campaign.centre_notice_days` before they start.

**Non-goals** (owner in brackets): centre and regional declarations with their banners, capacity proposals, shortage appeals and escalation requests (OUT-03, with CTR-04 for regional scope); mass-casualty emergencies, the emergency override, time-window call-ups and the public status page (CNT-05); audiences, staging and broadcast mechanics (NTF-05); caps, exemptions and quiet hours (SHD-08, values in CFG-05); message templates (NTF-03, CFG-05); the banner slot and general announcements (CNT-02); channel posts (NTF-06); events and their codes (SHD-07, SCH-05, DRV-01, GRW-04, GRW-05); badge windows, bonus rules and live challenges (GMA-06, GAM-09); calendar dates (CFG-03); need levels (STK-02); capacity exceptions (SCH-01); hospital ordering and rationing, which Bedonor shows but never enforces (HOS-05, V2); ceremony and honour lists (RPT-03, GMA-04, PUB-09); national statistics (ANA-01, ANA-03).

## 3. Users and roles

| Role | Persona | What the role does in CNT-03 |
|---|---|---|
| `platform_admin` | [00 P9] | Full under [00 §4.6 M55]: drafts, submits, changes and closes national alerts; records instructions; edits the level scale and the calendar as maker; prepares shortage appeals, national campaign broadcasts and announcements. With the broadcast co-approver designation [00 §4.4] approves another administrator's alert, raise, renewal, shortage appeal or national campaign broadcast; as checker approves another administrator's `config_change` |
| `super_admin` | — | Read (M55); receives "No second approver available" Tasks; grants the designation (USR-03) |
| `platform_moderator`, `support_agent` | [00 P10] | `platform_moderator` reads (M55) and handles reports of fake alerts (SAF-02, TRS-01, TRS-03); `support_agent` answers questions from the public pages |
| `regional_coordinator` (V1) | — | Read (M55) for their region; receives notices; sends escalation requests (CTR-04) |
| `centre_admin`, `centre_coordinator` | [00 P8] | Read (M55) for the regions where their centre has sites; `centre_admin` answers capacity and "Inform hospitals" Tasks and publishes linked SCH-01 exceptions; both attach events (SHD-07) and send escalation requests (OUT-03) |
| Other centre roles | [00 P6, P7] | See the staff banner and staff notices; no M55 rights |
| `hospital_dept_user` (V1) | [00 P5] | Receives the hospital notice in the department workspace (HOS-02); no M55 rights |
| `guest`, `donor`, `requester` | [00 P1, P2, P3, P4] | Read public pages, banners and cards ([00 §4.6 M01]); donors receive shortage appeals and national campaign broadcasts within the contact budget |
| `platform_analyst`, `compliance_officer` | — | None in CNT-03; aggregates through ANA-01, audit through OPS-01 |

Every staff action needs an active role assignment, an accepted undertaking and a second factor, checked at the moment of the action ([00 §4.7 SG-4, SG-5, SG-6]).

## 4. User stories

1. As a platform administrator [00 P9] called by the RBTC at 21:00, I want to declare a national alert from pre-approved wording, so that it is live within the hour without waiting for translators.
2. As the second administrator, I want to see exactly what will be published, sent and to whom, with forecasts, so that one person cannot alarm the country by mistake.
3. As a regular donor [00 P2], I want one clear message saying which groups are needed and by when, and no second ask from my centre for the same shortage, so that I am not bombarded.
4. As a first-time donor [00 P1] whose group is not named, I want the page to tell me to keep my usual plans, so that I do not travel for nothing.
5. As a station director [00 P8], I want the alert in my staff bot and a Task asking whether we can add capacity, so that extra slots exist before donors arrive.
6. As a hospital transfusiologist [00 P5], I want the hospital actions agreed for this level from my department workspace or my serving centre, so that the hospital responds as the Ministry planned.
7. As a regional coordinator, I want to escalate my viloyat's shortage to the platform, so that donors in neighbouring regions are asked too.
8. As a platform administrator, I want Donor Week occurrences generated from the official calendar a year ahead, so that nobody types dates and centres can plan.
9. As a centre coordinator, I want to attach our mobile session to Donor Week, so that it appears on the national page and counts in the national campaign's results.
10. As a relative [00 P3] who received a forwarded "national blood alert" asking for money, I want to check its number on the official alerts page, so that I can tell it is fake.
11. As a platform administrator, I want an outcome report comparing donations with the weeks before, so that the Ministry sees whether the alert or national campaign worked.
12. As the declarer, when nobody approves in time, I want to be told that the submission lapsed, so that a stale alert never goes live hours later.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Content › "National alerts" (lists, "Declare a national alert", escalation requests), "Shortage levels" and "Campaign calendar"; approval Tasks also reach the administrator's linked Telegram chat (NTF-01).
- Escalation requests from OUT-03 and CTR-04 and the Task of `shortage.escalation_prompt_hours` [02 §14.2] open a prefilled draft; ANA-01's supply view links to "Declare a national alert" (proposed to ANA-01).
- Blood Center Portal: staff banner, staff notices, Tasks and the read-only calendar; the staff bot carries the notices (ONB-06).
- Public: the banner (CNT-02 slot), the alerts page and alert pages, the campaign calendar and occurrence pages, deep links in shortage appeals and national campaign broadcasts, regional channel posts (NTF-06), bot cards after the person's own command (CNT-02 BR-12), dashboard and needs-feed cards (DPR-02, RSP-02).
- Hospital department workspace (HOS-02) for hospital notices.

### 5.2 Main flow

**A. National alert**

1. The RBTC or the Ministry of Health instructs the operator, or an escalation request arrives. A `platform_admin` opens "Declare a national alert" or "Start from escalation"; a `shortage` of scope `national` is created in `draft`.
2. They record the instruction (BR-4) and set the level, donation types, groups and regions (BR-5), the donor action and come-by date (BR-10) and the duration (BR-7). A context panel shows covered sites per need level for each region and named group (published levels only, never counts or days of supply, STK-01 BR-3), overlapping declarations and site closures in the next two days (ONB-02, CFG-03).
3. Texts compose from the level's approved wording (BR-9), with previews of every surface and message in every language; the shortage appeal panel shows the audience and SMS forecasts (BR-23).
4. Checks run on every save. Overlap, duration, text and instruction errors block (BR-4, BR-6, BR-7, BR-9). Warnings (a region not enabled or without covered sites, most sites closing soon, an SMS forecast beyond the platform line, no agreed hospital actions) need an acknowledgement that the approver sees.
5. Submission with step-up (ACC-05) moves `shortage: draft → pending_approval`; eligible approvers get a Task.
6. The approver reviews the same version with the checklist (BR-11) and approves with step-up: `shortage: pending_approval → active`.
7. At activation: number and pages (BR-13), banners and cards (BR-14), the need-level floor (BR-15), staff notices and capacity Tasks (BR-16), hospital notices (BR-17), regional coordinator notices and channel posts (BR-18), escalation links (BR-19), the shortage appeal (BR-20 to BR-24) and any GMA-06 windows (BR-43).
8. The monitor shows the alert live. Raises follow BR-28, reductions and closure BR-29, further shortage appeal waves BR-26.
9. `shortage.expiry_reminder_hours` before the expiry the declarer is reminded (BR-30). The alert ends by closure or expiry with the effects of BR-31; its outcome report becomes final `shortage.outcome_window_days` later (BR-32).

**B. National campaign calendar**

1. A `platform_admin` creates or edits an entry (BR-33) with its date rule (BR-34) and submits it; another administrator approves the `config_change` (BR-36).
2. The system generates occurrences `national_campaign.generate_ahead_months` ahead (BR-35) and lists public ones from `national_campaign.public_horizon_days` before they start (BR-37).
3. `national_campaign.centre_notice_days` before an occurrence, centres in its regions get a notice (BR-38); they plan capacity and events and attach events (BR-39).
4. The administrator prepares national campaign broadcasts (BR-40), an announcement and the home widget (BR-41); the promotion code works (BR-42); GMA-06 windows open with the occurrence (BR-43).
5. After the end the occurrence's outcome report becomes final (BR-44).

### 5.3 Alternative flows

- **A1 From escalation.** An escalation request (OUT-03 from a centre declaration, CTR-04 from a regional one) appears in the escalation inbox with its source, groups, level and region. "Start national alert" prefills a draft from one or more requests and links their declarations (BR-19); "Decline" needs a reason of up to 300 characters and tells the requester.
- **A2 Returned, refused or lapsed.** A returned submission goes back to `draft`; a refused one, or one undecided after `shortage.approval_sla_hours`, becomes `cancelled` (BR-11, BR-12; codes in OQ-7), and "Copy to new draft" starts again with the same content.
- **A3 No second approver.** The submission waits and `super_admin` is told (BR-12); centres keep their own declarations (OUT-03).
- **A4 Changes while active.** Raises, widenings, renewals and re-openings wait for a second approval while the alert keeps its settings (BR-28); lowering, narrowing and closing take effect at once and are reviewed afterwards (BR-29); further shortage appeal waves need their own approval (BR-26).
- **A5 Calendar variants.** Manual dates for partner campaigns and the national monthly campaign, withdrawal of one occurrence (BR-36), dates moved in CFG-03 (BR-35), and staff-only seasonal windows that GMA-06 and GAM-09 read without a public page (BR-37).

### 5.4 States and transitions

National alerts use the `shortage` machine [02 §14.2] without adding states or transitions ([00 §5.5 RF-3]). Shortage appeals and national campaign broadcasts use `broadcast` [02 §14.3]. The level scale and calendar entries are configuration and change through the `config_change` machine that CFG-03 proposes (CFG-03 §5.4 and its open question 1; here OQ-1). A pending change of an active alert (BR-28) is a record on the alert, not a state. Every transition is audited [02 R-2] and checked at commit [02 R-4].

| State | National meaning | Transitions used here | Who or what triggers | CNT-03 side effects |
|---|---|---|---|---|
| Draft / `shortage.draft` | Being prepared; never public | → `pending_approval` (always: national scope needs two people); → `cancelled` (discarded) | `platform_admin` | Context and previews; source declarations flagged `escalated` (BR-19) |
| Pending approval / `shortage.pending_approval` | Waiting for the co-approver | → `active` (approved); → `draft` (returned); → `cancelled` (refused, or `shortage.approval_sla_hours` passed) | Approver, declarer, `system` | Task and reminder to approvers [personal, T]; outcome to declarer [personal, T] |
| Active / `shortage.active` | In force in the covered regions | → `active` (approved raise, widening or renewal; protective lowering or narrowing); → `closed`; → `expired` | `system`, `platform_admin` | BR-13 to BR-24 and BR-43 |
| Closed / `shortage.closed` | Stood down with a coded reason | → `active` within `shortage.reopen_window_hours`, after approval (BR-28) | `platform_admin` | BR-31; outcome tracking (BR-32) |
| Expired / `shortage.expired` | The expiry passed without renewal | → `active` within `shortage.reopen_window_hours`, after approval (BR-28) | `system` | As closed; declarer told [personal, T] |
| Cancelled / `shortage.cancelled` | Never went live | None | Declarer, approver, `system` | Nothing public; flags of BR-19 cleared |

**Occurrence timing labels** are computed from dates and never set by hand; they are not a lifecycle:

| Label (en / uz-Latn / ru, working) | When | Effect |
|---|---|---|
| Upcoming (kutilmoqda / предстоит) | Before 00:00 of the first day | Listed publicly within `national_campaign.public_horizon_days`; events attach; broadcasts schedulable within `national_campaign.broadcast_lead_days` |
| Running (davom etmoqda / идёт) | 00:00 of the first day to 23:59 of the last | Pages show "Now"; GMA-06 windows open |
| Ended (tugadi / завершена) | After 23:59 of the last day | Outcome report builds (BR-44) |

A withdrawn occurrence carries the flag `withdrawn` (BR-36) whatever its label.

### 5.5 Screens and key UI elements

- **S1 National alerts list.** Tabs Active, Pending, Drafts, Ended: number, level ("Level 2 of 3 · Shortage"), types, groups, regions, state, valid until ("Tashkent time"), declarer, approver, pending-change and "written reference pending" marks. Empty state "No national alert is in force".
- **S2 Alert editor.** Instruction, Level, What is short, Where (regions with their CFG-06 state and covered-site counts), Donor action, Duration, Texts and previews, Shortage appeal and forecast, Context, Checks. A stale save shows "Changed by NAME at HH:MM" and keeps the edits.
- **S3 Review.** S2 read-only with the checklist and acknowledged warnings; "Approve", "Return" and "Refuse" are absent for the declarer and editors.
- **S4 Alert monitor.** State, level history, valid until, pending change; shortage appeal stages and counts; Task answers per centre; covered sites per need level; overlapping declarations; channel posts; GMA-06 rules (read-only); timeline. Actions "Raise or widen", "Renew", "Lower or narrow", "Close" (two clicks and a reason), "Prepare further shortage appeal", "Print view", "Outcome report".
- **S5 Escalation inbox.** Source declaration, scope, groups, level, region, since, requester; "Start national alert", "Decline".
- **S6 Shortage levels.** Every level's fields (section 7), version history with diff, "Edit" (a `config_change`), "Retire".
- **S7 Campaign calendar.** Monday-first month and year grids and a list, filtered by entry, type, visibility, region and label, "expected" dates marked; read-only in the Blood Center Portal for the centre's regions. **S8 Entry editor** previews the next twelve occurrences of its date rule. **S9 Occurrence detail** shows dates, label, flags, attached events, linked broadcasts and announcements, GMA-06 rules, promotion code and outcome, with "Prepare broadcast", "Prepare announcement", "Enter dates", "Withdraw".
- **Public P1 Alerts page.** Active alerts with number, level, groups, types, regions and valid until; "Recently ended" until each outcome report is final; "How to check an alert is genuine" (official handles, CFG-05; Bedonor never asks for money, SAF-01). Empty state "There is no national shortage alert now".
- **Public P2 Alert page.** Number, level icon, word and meaning, types, groups, regions, valid until, last updated; "If your group is named" and "If your group is not named" (BR-10); "Where to donate" (APT-01 filtered to covered sites and named types, then APT-02 or APT-07); level history; after the end "Stood down on DD.MM.YYYY" or "Ended on DD.MM.YYYY". Never counts, hospital names or hospital actions.
- **Public P3 Campaign calendar and P4 occurrence page.** Dates, what happens, how to take part, public events attached in the viewer's region (GRW-05), partner, official basis, share link.
- **Banner and card:** icon, "Level N of M · NAME", groups, regions, "What to do". The **Blood Center Portal staff view** adds staff guidance, hospital actions, the shortage appeal schedule and the Tasks; its print view is one watermarked A4 page ([00 §5.3] DP-5).

Donor-facing steps, by channel, at V1 ([00 §5.2] format):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: see an active alert or national campaign | Complete (banner, P1 to P4) | Partial: card after the person's own command (CNT-02 BR-12); shortage appeal if in the audience | Complete | Notify (shortage appeal only) | Assisted (staff view, printed page) |
| Read what to do for my group | Complete | Handoff → mini app | Complete | None | Assisted |
| Find a covered site, book or plan a visit | Complete (APT-01, APT-02, APT-07) | Complete (BOT-03) | Complete | None | Assisted (staff-created booking, SCH-03) |
| Check that an alert is genuine | Complete (number on P1) | Complete ("Help", official handles) | Complete | None | Assisted |
| Recovery: alert ended or occurrence withdrawn | Complete (ended page with history) | Complete (same page) | Complete | None | Assisted |

## 6. Business rules

**Shortage level scale**

- **BR-1 One scale.** CNT-03 owns the shortage level scale that every `shortage` declaration reads, at scope `centre` and `regional` (OUT-03, CTR-04) and `national`, and that CNT-05 may reuse ([02 §14.2]; [02 §17] OI-17): two to five levels in severity order. Until CNT-03 ships, OUT-03 reads the seed of section 7 from configuration.
- **BR-2 Words, not colours.** A level always shows its icon, its name and "Level N of M"; colour may support the word but never carries the meaning alone and never reuses the need-level colours, so that a declaration is not read as a site's need level [02 §14.1].
- **BR-3 Scale changes.** Every change is a `config_change` version made by one `platform_admin` and approved by another (ACC-07 BR-21). A change to hospital actions is refused without the agreeing body (Ministry of Health or RBTC), its reference and date. A level used by a declaration in `pending_approval` or `active` cannot be removed, only retired, which stops new use. Declarations keep the scale version they were approved under until their next level change.

**Declaring a national alert**

- **BR-4 Instruction.** Only a `platform_admin` drafts a national alert [00 §4.6 M55], on an instruction from the Ministry of Health or the RBTC (OQ-2). The draft records the body, the official's name and position, when it was received, the channel (letter, official message, phone call, meeting) and, for a letter or official message, its reference. A phone or meeting instruction may go ahead without one; the alert then shows "written reference pending" on S1, S4 and in the outcome report until it is added.
- **BR-5 What and where.** An alert names one level allowed for national scope, one or more SHD-03 donation types the donor gives, one or more of the eight ABO and RhD groups or "all groups", and its covered regions: all 14 regions of [03 §3] or a list of at least one. Regions not enabled for donors in CFG-06 may be named; the effects of BR-14 to BR-27 apply only in enabled regions, and P2 says where Bedonor services operate (OQ-9).
- **BR-6 One alert per need.** For any combination of donation type, group and region, at most one national alert is in `pending_approval` or `active`. An overlapping submission is refused, naming the other alert, which is changed instead (BR-28). Centre and regional declarations may overlap a national alert and stay separate objects ([02 §14.2.2] invariant 4).
- **BR-7 Duration.** The declarer chooses a whole number of days from 1 to `shortage.max_duration_days` (national value), defaulting to the level's default duration. "Valid until" is the activation time plus the duration, so a late approval never shortens the alert.
- **BR-8 Covered sites.** A site is covered while it is in `site.active` [02 §9.2] in a covered region, its centre is in `centre.active` [02 §9.1], the capability policy lets its facility type receive donors and shortage appeals (CTR-05; private plasma centres excluded unless licensed, `OD-04` default) and it offers at least one named donation type (ONB-05). Sites in `site.temporarily_closed` appear as closed. A covered centre has at least one covered site.
- **BR-9 Public wording.** Every public text (banner, pages, cards, channel posts, shortage appeal) is composed from the level's approved wording with the variables level, donation types, groups, regions, come-by date, valid until and number. An optional public addition passes the SAF-05 checks (no phone numbers, no links other than Bedonor's, no money or reimbursement wording). No public text carries stock counts or days of supply (STK-01 BR-3), hospital or patient names, or emotive wording ([00 §5.6 WR-10]).
- **BR-10 Donor actions.** Donors of named groups get one action, defaulting from the level: `book` ("book or plan a visit at a covered site before DD.MM.YYYY", the come-by date being the valid-until date or an earlier date the declarer sets) or `wait_to_be_contacted` ("please do not come now; your centre will contact you") when sites cannot absorb extra donors. Time-window arrivals belong to CNT-05 and are not offered here. Donors of other groups always read "Your group is not named; please keep to your usual plans" ([02 §14.2.2] invariant 7).

**Approval**

- **BR-11 Two people, one review.** Submission needs step-up. The approver is another `platform_admin` with the broadcast co-approver designation [00 §4.4] who neither drafted nor edited the version, confirms with step-up and approves that exact version with its shortage appeal settings (ACC-07 BR-21; [00 §4.7 SG-3]). The checklist asks: instruction recorded; level, types, groups, regions and duration match it; previews read in every language; warnings acceptable. "Return" needs a comment of 10 to 500 characters; "Refuse" needs a CFG-07 code (OQ-7).
- **BR-12 Approval time.** A submission undecided after `shortage.approval_sla_hours` (national value, counted at any hour) becomes `cancelled` with reason `approval_sla_passed`; approvers are reminded when half that time has passed. With no eligible approver the submission waits as "No second approver available" and `super_admin` gets a Task; the second person is never waived (ACC-07 BR-21).
- **BR-13 Number and pages.** At activation the alert gets the number NA-YYYY-NNN, sequential per calendar year, a P2 page and a line on P1. Numbers of cancelled drafts are never used, so the sequence has no gaps.

**Effects while active**

- **BR-14 Banners and cards.** Within `announcement.display_lag_max_minutes` of activation and of every change, the alert takes level (3) of the CNT-02 banner slot (CNT-02 BR-10) on public, signed-in and staff surfaces wherever the viewer's region (CNT-02 BR-9) is covered; it cannot be dismissed and collapses to one line after the first view on a device. Bot cards follow CNT-02 BR-12. DPR-02 and RSP-02 show an alert card to signed-in donors with a home, second or valid temporary location (RSP-06) in a covered region; whether it says that the donor's own group is named is DPR-02's decision under its health-data rules ([00 §2.12 Health data]).
- **BR-15 Need-level floor.** For the alert's life STK-02 applies the floor `needed` to the named groups at covered sites ([02 §14.1.2] invariant 5; [02 §17] OI-23). The alert never sets `critical` and never hides `unknown`. National and regional views show it as a labelled banner beside the per-site levels, never as a merged colour ([02 §14.1.2] invariant 6).
- **BR-16 Centres.** Staff of covered centres get a staff notice at activation and at every change. The `centre_admin` of each covered centre gets a capacity Task due `shortage.centre_task_due_hours` later, answered "Extra capacity published" by linking at least one SCH-01 exception tied to the alert (SCH-01 BR-29 (a); OQ-10) or "No extra capacity possible" with a reason of up to 300 characters. An unanswered Task shows "No answer" and blocks nothing.
- **BR-17 Hospitals.** When the level has agreed hospital actions (BR-3), a hospital notice with them and any hospital addition goes to the `hospital_dept_user` accounts of verified departments (HOS-02) in covered regions, and the serving centre (HOS-01) of every hospital there without a verified department gets an "Inform hospitals" Task, due `shortage.centre_task_due_hours` later, with a printable notice. Hospital actions never appear on public pages (OQ-4). Bedonor records delivery and answers and never checks or enforces what hospitals do.
- **BR-18 Regional coordinators and channels.** `regional_coordinator` holders of covered regions get a notice and read S4 for their region (CTR-04). NTF-06 posts the alert in each covered region's channel at activation, edits the post at every change and edits it to the ended state at the end ([02 §14.2]).
- **BR-19 Escalation links.** Starting a draft from escalation requests links their source declarations and sets their flag `escalated` ([02 §14.2]); their declarers are told when the national alert activates or is cancelled, and the flag clears on cancellation. Sources keep their own lifecycle and are never closed by the national alert.

**Shortage appeals**

- **BR-20 Creation.** A level's shortage appeal policy is `automatic`, `optional` or `none`. With `automatic` (or `optional` and ticked) and the action `book`, activation creates one broadcast of purpose `shortage_appeal` linked to the alert from the approved settings. The alert's approval counts as its approval (same version, approver not the author), so it passes `broadcast: draft → pending_approval → scheduled` in the same commit ([02 §14.3.2] invariant 2). `wait_to_be_contacted` creates no shortage appeal.
- **BR-21 Audience.** NTF-05 evaluates the audience at every stage. A donor is included who has a home, second or valid temporary location or a preferred centre (RSP-06) in a covered, enabled region with at least one covered site; has a named group at a confirmation level the declarer included [00 §2.4 Group confirmation level], by default express-typed and lab-confirmed (OQ-8); has a next eligible date (RUL-02) for a named donation type on or before the come-by date ([02 §14.2.2] invariant 5); and passes NTF-05's send-time checks of consent, the NTF-02 shortage-appeals preference, account and phone state, deferral and self-deferral, and availability ([02 §14.3.2] invariant 3).
- **BR-22 Once per alert and per overlap.** A donor receives at most one shortage appeal per national alert, and none when, during the alert, they were already sent a shortage appeal from any active declaration (centre, regional or national) naming one of its groups and covering one of their regions; such donors count as "already asked" ([02 §14.2.2] invariant 4). Own-group opt-in donors are exempt from caps, not from this rule.
- **BR-23 Budget and timing.** Shortage appeals count in the SHD-08 shortage-appeals class (`contact_budget.shortage_appeals.*` and `contact_budget.all_classes.*`, CFG-05 BR-22), wait for the end of quiet hours (`quiet_hours.*`, CFG-05 BR-23) and fall back to SMS under `sms.budgeted_fallback.<budget class>` on the platform line (CFG-05 BR-25). The draft shows the forecast: reachable, capped, exempt, already asked, no reachable site, and SMS segments against the line's remaining balance. When the line is spent, SMS fallback stops while Telegram and inbox delivery continue ([02 §14.3]).
- **BR-24 Content and delivery.** The shortage appeal uses the level's NTF-03 template of class `personal`: donation types and groups needed, regions, come-by date, number and a deep link to "Where to donate" on P2. It never states the donor's own group or any medical data, and its SMS variant is GSM-7 Latin unless the person chose Cyrillic ([00 §5.1 MS-4]). NTF-05 stages delivery (`broadcast.first_stage_percent`, `broadcast.stage_interval_minutes`).
- **BR-25 Responses.** Bookings (`appointment.booked`) and walk-in intents (`walk_in_intent.declared`) made through a shortage appeal link within `broadcast.response_window_days` count as responses ([02 §14.3.2] invariant 8) and go to the contact log (OUT-01).
- **BR-26 Further waves.** A `platform_admin` may prepare a further shortage appeal linked to the alert, for example after a widening or for donors newly eligible; it is a new broadcast that needs two-person approval within `broadcast.approval_timeout_hours` (shortage-appeal value) and reaches only donors not yet asked under BR-22.
- **BR-27 Stop with the alert.** When the alert leaves `active`, linked shortage appeals not yet sending become `broadcast.cancelled` with reason `shortage_ended`, and sending ones stop after the current stage ([02 §14.2]).

**Changes and end**

- **BR-28 Raising, widening, renewal and re-opening.** Raising the level, adding donation types, groups or regions, renewing (a new duration from approval, within `shortage.max_duration_days`) and re-opening a closed or expired alert within `shortage.reopen_window_hours` need a second approval under BR-11 and BR-12; until then the alert keeps its current settings and state. Each approved change repeats BR-14 to BR-18 and offers BR-26 for newly covered donors; a re-opening resends no shortage appeal.
- **BR-29 Lowering, narrowing and closing.** Lowering the level, removing donation types, groups or regions and closing (`shortage: active → closed` with a CFG-07 code, OQ-7) are protective actions one `platform_admin` takes with step-up and a reason (ACC-07 BR-22). The other administrators are told and one reviews the action within `shortage.protective_review_hours`. An alert keeps at least one type, group and region; removing the last one is a closure.
- **BR-30 Expiry.** `shortage.expiry_reminder_hours` before the expiry the declarer and the other administrators are reminded; without renewal the alert becomes `shortage.expired` at the valid-until time.
- **BR-31 End effects.** At `closed` or `expired` the banner leaves every surface within `announcement.display_lag_max_minutes`; P2 shows the ended state and history; channel posts are edited; the floor ends; BR-27 applies; centres, hospitals and regional coordinators get an end notice; covered centres get the SCH-01 review Task for unused linked exceptions; GMA-06 windows close; and donors who responded get one closing message that thanks them and, where a booking or intent is still ahead, says that it stays.
- **BR-32 Outcome report.** It builds from the end and is final `shortage.outcome_window_days` later: level, type, group, region and duration history; the instruction; shortage appeal counts (planned, delivered, failed, capped, exempt, already asked, no reachable site) and responses; `donation.verified` [02 §7.2] donations of named types and groups at covered sites per day against a baseline of the `shortage.outcome_baseline_days` before activation scaled to the alert's length; first-time donors among them (`donor_status.first_time`); Task answers and extra places published; hospital notices and Tasks; covered sites per need level for the named groups at activation and at the end. Counts between 1 and K − 1, K being `disclosure.min_cell_size_count` (GMA-03), show "fewer than K" on every screen and export.

**National campaign calendar**

- **BR-33 Entries.** An entry has an immutable key, a type (`anchor_day`, `recurring_window`, `seasonal_window`, `partner_campaign`, `other`), texts in every required language, an optional official basis ([00 §5.4] form) and partner, regions (national or a list), a visibility (`public` or `staff`), one date rule (BR-34) and four switches: allow event attachment, allow badge rules, notify centres, issue a promotion code.
- **BR-34 Dates.** One date rule per entry: (a) a CFG-03 observance read live (World Blood Donor Day, Donor Week days, the Ramadan period; CFG-03 BR-20), optionally widened by 0 to 7 days before and after; (b) fixed yearly dates DD.MM to DD.MM, which may cross 31 December; (c) manual date ranges entered per year. CNT-03 never keeps its own copy of a CFG-03 date.
- **BR-35 Occurrences.** Occurrences are kept generated `national_campaign.generate_ahead_months` ahead and run from 00:00 of the first day to 23:59 of the last. When a CFG-03 date changes, occurrences not yet started move with it; a running occurrence keeps its start and takes the new end if it is still ahead. Occurrences on estimated CFG-03 dates show "expected" (CFG-03 BR-21); in a year without an approved CFG-03 calendar they come from its recurring and estimated entries (CFG-03 BR-23).
- **BR-36 Changes and withdrawal.** Creating, editing or ending an entry, entering manual dates and withdrawing one occurrence are `config_change` versions approved by a second `platform_admin` (OQ-1). Withdrawal clears the flag `attached_campaign` of attached events and tells their owners (event states unchanged, [02 §11.2.2] invariant 10), cancels linked broadcasts not yet sending (reason `linked_object_ended`) and closes GMA-06 windows.
- **BR-37 Public listing.** Occurrences of `public` entries appear on P3 and their P4 page from `national_campaign.public_horizon_days` before the start until their outcome report is final. Entries with `staff` visibility appear only in S7 and the Blood Center Portal calendar.
- **BR-38 Centre notice.** For entries with "notify centres", `national_campaign.centre_notice_days` before each occurrence the `centre_admin` and `centre_coordinator` holders of centres with a site in `site.active` in its regions get a notice with the dates and links to SCH-01, SCH-05, DRV-01 and OUT-01.
- **BR-39 Attaching events.** An event's owner (SHD-07) may set its flag `attached_campaign` to one occurrence when the entry allows attachment, the occurrence is neither withdrawn nor ended, a session date (or a virtual campaign's window) overlaps it, the venue (or the virtual campaign's region) lies in its regions and the event is not `on_hold`. Attachment never changes the event's state ([02 §11.2.2] invariant 10); private events may attach but are never listed ([02 §11.2.2] invariant 7).
- **BR-40 National campaign broadcasts.** Up to `national_campaign.max_broadcasts_per_occurrence` NTF-05 broadcasts of purpose `campaign` may link to an occurrence, sent from `national_campaign.broadcast_lead_days` before its start to its end. They count in the promotional class (`contact_budget.promotional.*`), have no SMS fallback while `sms.budgeted_fallback.<budget class>` is off for promotional messages, and always need two-person approval [00 §4.4]. A donor already sent a national campaign broadcast for an overlapping occurrence is skipped, and while a national alert is active, donors in its BR-21 audience are skipped, so that nobody receives a promotional ask and a shortage ask together.
- **BR-41 Announcements and home.** "Prepare announcement" creates a CNT-02 information draft from its Donor Week or generic preset, prefilled with the occurrence and its link; CNT-02 owns its approval, display and channel posts. CNT-03 supplies a "National campaigns" home widget (current and next occurrence for the viewer's region) that CNT-02 may place in PUB-01 layouts.
- **BR-42 Promotion codes.** For entries that issue one, each occurrence gets one code in the ACC-01 promotion-code list, labelled with the occurrence title and valid from `national_campaign.broadcast_lead_days` before the start to `broadcast.response_window_days` after the end; registrations through it record the source `promotion_link` (ACC-01 BR-19). CNT-03 edits that list's national campaign codes from V1.
- **BR-43 Badge hooks.** GMA-06 attaches badge windows and bonus rules to occurrences of entries that allow them and to national alerts, reading their dates, regions, groups and states; GAM-09 shows them as live challenges. CNT-03 shows attached rules read-only and never evaluates them.
- **BR-44 Occurrence outcome.** Final after the later of `broadcast.response_window_days` and `event.attribution_window_days` past the end: verified donations collected in its regions during the occurrence, per region and donation type, against the `national_campaign.outcome_baseline_days` before the start scaled to its length; first-time donors; registrations with its promotion code; attached events by state with their reported totals (DRV-05); national campaign broadcast counts and responses. Suppression as in BR-32.
- **BR-45 Launch seed.** V1 starts with the seed levels and entries of section 7 as version 1, source "seed".

**Cross-cutting**

- **BR-46 Time.** Every date and time is entered, stored and shown in Asia/Tashkent and labelled "Tashkent time" ([01 §1.4 R-DATE-01], [02 R-5]).
- **BR-47 Concurrency.** Of two concurrent decisions the first committed wins and the other actor sees the current state ([02 R-4]); the level scale and each entry have at most one open `config_change`.
- **BR-48 Mass-casualty emergencies.** While a CNT-05 emergency is active in a covered region, national shortage appeal stages skip donors whose only covered region is that one; CNT-05's staggered call-ups reach them, and its banner ranks first (CNT-02 BR-10) (proposed to CNT-05).
- **BR-49 Audit.** Every save, submission, decision, activation, change, protective action and review, closure, expiry, re-opening, Task answer, occurrence change, attachment and hand-off is audited with actor, role, scope and reason (PRV-03, [02 R-2]).

**Parameters.** Values from [02 §16.12] change only on the decision of that document's owner with the OI-17 owners ([02 §17] OI-17); CFG-05 and CNT-02 values are edited in those features. New names are proposed: `shortage.*` additions for [02 §16.12], `national_campaign.*` as product configuration for the index of shared names [00 §7], which a `platform_admin` changes through `config_change` with a second approver.

| Parameter | Default | Who can change | Status |
|---|---|---|---|
| `shortage.approval_sla_hours` | National: 2 hours at any time | 02 owner with OI-17 owners | [02 §16.12] |
| `shortage.max_duration_days` | National: 30 | Same | [02 §16.12] |
| `shortage.expiry_reminder_hours` | 24 | Same | [02 §16.12] |
| `shortage.escalation_prompt_hours` | 48 | Same | [02 §16.12] |
| `shortage.reopen_window_hours` | 72 | Same | [02 §16.12] |
| `shortage.outcome_window_days` | 14 | Same | [02 §16.12] |
| `shortage.centre_task_due_hours` | 24 | Same | Proposed for [02 §16.12] |
| `shortage.protective_review_hours` | 24 | Same | Proposed for [02 §16.12] |
| `shortage.outcome_baseline_days` | 28 | Same | Proposed for [02 §16.12] |
| `broadcast.approval_timeout_hours`; `broadcast.first_stage_percent`; `broadcast.stage_interval_minutes`; `broadcast.response_window_days` | 2 for shortage appeals, 24 otherwise; 10; 30; 14 | Same | [02 §16.12] |
| `event.attribution_window_days` | 14 | Same | [02 §16.9] |
| `contact_budget.shortage_appeals.*`, `contact_budget.promotional.*`, `contact_budget.all_classes.*`, `quiet_hours.*`, `sms.budgeted_fallback.<budget class>`, `sms_budget.platform_monthly_segments_count` | As CFG-05 | `platform_admin` in CFG-05 | CFG-05 |
| `announcement.display_lag_max_minutes` | 5 | `platform_admin` in CNT-02 | CNT-02 |
| `disclosure.min_cell_size_count` | As GMA-03 | `platform_admin` in GMA-03 | GMA-03 |
| `national_campaign.generate_ahead_months` | 12 | `platform_admin` with a second approver | Proposed |
| `national_campaign.public_horizon_days` | 60 | Same | Proposed |
| `national_campaign.centre_notice_days` | 14 | Same | Proposed |
| `national_campaign.broadcast_lead_days` | 7 | Same | Proposed |
| `national_campaign.max_broadcasts_per_occurrence` | 2 | Same | Proposed |
| `national_campaign.outcome_baseline_days` | 28 | Same | Proposed |

## 7. Data

**Shortage level (one row per level of the scale)**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Code | Text key | Yes | `level_1` to `level_5`, unique, immutable | Internal |
| Order | Integer | Yes | 1 to 5, unique, no gaps; higher is more severe | "Level N of M" |
| Name; meaning | Text per language | Yes | Up to 40 and 200 characters; uz-Latn, uz-Cyrl ("Cyrillic reviewed"), ru, en; Karakalpak from LOC-04 | Public |
| Icon | Enumeration | Yes | One of a fixed set, unique per level | BR-2 |
| Scopes | Set | Yes | `centre`, `regional`, `national` | BR-1 |
| Default donor action; shortage appeal policy | Enumerations | Yes | `book`, `wait_to_be_contacted`; `automatic`, `optional`, `none` | BR-10, BR-20 |
| Default duration | Whole days | Yes | 1 to the largest `shortage.max_duration_days`; capped by each scope's own value | BR-7 |
| Staff guidance | Text per language | No | Up to 1,000 characters | Staff view only |
| Hospital actions | Text per language | No | Up to 1,000 characters; uz-Latn and ru required when present | Hospitals and centres only (BR-17) |
| Hospital actions agreement | Body, reference, date | When hospital actions exist | Ministry of Health or RBTC; reference up to 64 characters | Platform roles |
| Retired | Flag | Yes | Retired levels allow no new use | BR-3 |

**National alert** (a `shortage` of scope `national`)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Number | Text | System | NA-YYYY-NNN at activation | Public |
| Level and scale version | Reference | Yes | A non-retired level allowing `national` | Public |
| Donation types; groups | Sets | Yes | SHD-03 donation types the donor gives; the eight ABO and RhD groups or all | Public |
| Covered regions | Set | Yes | All 14 or at least one ISO 3166-2 code [03 §3] | Public |
| Donor action; come-by date | Enumeration; date | Yes | BR-10; between activation and valid until | Public |
| Duration; valid until | Days; date-time | Yes; system | BR-7 | Public |
| Instruction | Body; official's name and position (up to 200 characters); received at; channel; reference (up to 64 characters); attachment (PDF, JPG or PNG up to 10 MB) | All but reference (required for letters and official messages) and attachment | BR-4 | Platform roles; centres see body and date only |
| Public addition; hospital addition | Text per language | No | Up to 300 and 500 characters; SAF-05 checks; the hospital addition needs the instruction reference | Public; hospitals and centres |
| Shortage appeal settings | Include; confirmation levels; channels; send time (now or a time before the come-by date); template key | When the policy is not `none` | BR-20 to BR-24 | Platform roles |
| Source declarations | References | No | `shortage` of scope `centre` or `regional` | BR-19 |
| State, pending change, history, decisions with comments and codes, declarer, approver, reviewer | — | System | [02 §14.2]; declarer ≠ approver | Platform roles |

**Task answers**: capacity (`extra_capacity_published` with linked SCH-01 exceptions, or `no_extra_capacity` with a reason of up to 300 characters and no personal data); "Inform hospitals" (per hospital: informed by phone, printout or visit, or not reached, with the date). Visible to platform roles, the centre and the region's `regional_coordinator`.

**National campaign entry and occurrence**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Key; type | Text key; enumeration | Yes | snake_case, unique, immutable; BR-33 types | — |
| Title; summary; description; how to take part | Text per language | Title and summary always; the rest for `public` entries | Up to 80, 240, 2,000 and 600 characters; SAF-05 checks | Public for `public` entries |
| Official basis; partner | Text; ACC-09 organisation or name | No | [00 §5.4] citation form; name up to 120 characters | Partner hidden if its verification is revoked (USR-05) |
| Regions; visibility | Set; enumeration | Yes | National or ISO codes; `public`, `staff` | — |
| Date rule | Enumeration with values | Yes | BR-34 | — |
| Switches | Four flags | Yes | BR-33 | — |
| Occurrence identifier | Text | System | `<key>-YYYY-MM` for monthly entries, `<key>-YYYY` otherwise | — |
| Start and end dates; date status | Dates; enumeration | System | End ≥ start; `official` or `expected` | — |
| Timing label; `withdrawn` with reason | Derived; flag and text | System; by `config_change` | Section 5.4; BR-36 | — |
| Promotion code; links | Text; references | System | ACC-01 list; events, broadcasts, announcements, GMA-06 rules | — |

**Seed levels** (proposed working wording, [02 §17] OI-17; hospital actions empty until agreed, OQ-3):

| Code | Name (en / uz-Latn / ru, working) | Meaning (public) | Action; shortage appeal; duration | Model |
|---|---|---|---|---|
| `level_1` | Low supply (zaxira kamaygan / запас снижен) | Supply of the named groups is lower than usual; centres still meet hospital needs | `book`; optional; 14 days | NHSBT Pre-Amber |
| `level_2` | Shortage (tanqislik / дефицит) | Supply of the named groups is short and some planned treatment may be affected | `book`; automatic; 14 days | NHSBT Amber |
| `level_3` | Severe shortage (jiddiy tanqislik / острый дефицит) | Supply of the named groups is severely short and treatment is affected | `book`; automatic; 7 days | NHSBT Red |

**Seed entries**

| Key | Type | Date rule | Visibility | Switches | Basis |
|---|---|---|---|---|---|
| `world_blood_donor_day` | `anchor_day` | CFG-03 observance World Blood Donor Day (`recognition.faxriy.award_day` [01 §12.2]) | `public` | All on | Resolution 202 item 3 |
| `donor_week` | `recurring_window` | CFG-03 Donor Week days (second Monday and six days after; CFG-03 open question 9) | `public` | All on | PP-348 (item unverified) |
| `national_monthly_campaign` | `recurring_window` | Manual; no occurrences until dates are entered (OQ-5) | `public` | All on | PP-19 (item unverified) |
| `summer_low_supply`, `new_year_low_supply`, `navroz_low_supply` | `seasonal_window` | Fixed yearly 01.07-31.08, 25.12-10.01, 14.03-28.03 (proposed, OQ-6) | `staff` | Attachment and badge rules on | [03 §10], GAM-09 |
| `ramadan_low_supply` | `seasonal_window` | CFG-03 Ramadan observance period | `staff` | Attachment and badge rules on | [03 §10], [03 §13] |
| `biz_donormiz` | `partner_campaign` | Manual (February in 2025) | `public` | All on | Yuksalish movement [03 §10] |

All seeds are national. **Reference data:** regions (SHD-01, [03 §3]); donation types and groups (SHD-03); the holiday calendar (CFG-03); regional enablement (CFG-06); reason codes (CFG-07); centres, facility types and capabilities (CTR-01, CTR-05); sites and hours (ONB-02, ONB-03); hospitals and serving centres (HOS-01); template keys (NTF-03); the promotion-code list (ACC-01).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators submit overlapping drafts at once | The first committed wins; the other is refused, naming the alert (BR-6, BR-47) |
| E-2 | The declarer tries to approve | "Approve" is absent; "Someone else must do this" (BR-11) |
| E-3 | The approver acts after the approval time | "This is no longer possible" with the current state `cancelled` ([02 R-4]) |
| E-4 | No second approver at night | Waits; `super_admin` Task; centres can still declare centre shortages, which need no platform approval (OUT-03) (BR-12) |
| E-5 | Approval at 23:10 | Pages, banners and staff and hospital notices go at once; the shortage appeal waits for the end of quiet hours (BR-23) |
| E-6 | The Ministry withdraws its instruction | Close with reason `instruction_withdrawn` (BR-29, OQ-7) |
| E-7 | Instruction by phone | Allowed; "written reference pending" until a reference is added (BR-4) |
| E-8 | A named region is not enabled in CFG-06 | Listed on P2; no banners, Tasks or shortage appeal there (BR-5) |
| E-9 | A covered region has no covered site | Warning on the draft; its donors count as "no reachable site"; P2 lists sites in other covered regions (BR-8, BR-21) |
| E-10 | Private plasma centre or a facility type barred by CTR-05 | Not covered (BR-8, `OD-04`) |
| E-11 | A centre is suspended or a site closes during the alert | It leaves the covered sites at once; its open Task is withdrawn; P2 updates |
| E-12 | Public holiday or Ramadan | P2 shows each site's hours and holiday closures (ONB-02, CFG-03); CFG-05's Ramadan quiet-hours exception applies; copy never rules on fasting [03 §13] |
| E-13 | Platform SMS line spent | SMS fallback stops, Telegram and inbox continue; one administrator may top up (CFG-05 BR-27) |
| E-14 | Gateway outage while sending | NTF-05 pauses and resumes (OPS-02); delivered messages stay delivered |
| E-15 | Donor already asked by an overlapping centre declaration | Skipped as "already asked" (BR-22) |
| E-16 | Donor with only a valid temporary location in a covered region | Included while it is valid (BR-21) |
| E-17 | Donor eligible only after the come-by date, deferred or self-deferred | Excluded (BR-21) |
| E-18 | Suspended, banned, deleted, merged or deceased account; dormant or foreign-marked number | Excluded by NTF-05's send-time checks; nothing `personal` reaches a dormant number ([02 §14.3.2] invariant 3; [00 §5.1 MS-5, MS-6]) |
| E-19 | Donor with Telegram only, SMS only or neither | NTF-01 cascade: bot first, SMS fallback, inbox always |
| E-20 | A guest opens a forwarded shortage appeal link | P2 shows both the named and the not-named guidance |
| E-21 | Donor books after the alert ended | An ordinary booking, counted as a response inside the response window (BR-25) |
| E-22 | Alert ends while the shortage appeal is sending | Stops after the current stage (BR-27) |
| E-23 | Scale changed during an alert | The alert keeps its version until its next level change (BR-3) |
| E-24 | Level without agreed hospital actions | No hospital notice; the staff view says so; warning on the draft (BR-17) |
| E-25 | A fake "national alert" asking for money or a call circulates in Telegram groups | P1 lists only real numbers; pages carry the scam warning (SAF-01); reports go to SAF-02 and look-alike channels to TRS-03 |
| E-26 | CNT-05 emergency in a covered region | Both stay separate; CNT-05's banner first; that region skipped by shortage appeal stages (BR-48) |
| E-27 | Escalations from two regions | One draft links both sources; both are flagged (BR-19) |
| E-28 | Re-opening after `shortage.reopen_window_hours` | Refused; a new alert is needed |
| E-29 | Close-outs missing when the report builds | Marked "provisional" with the sites missing close-outs (RPT-05) until final (BR-32) |
| E-30 | Next year's CFG-03 calendar not approved | Occurrences from recurring and estimated entries, shown "expected" (BR-35) |
| E-31 | Estimated Ramadan dates announced differently | Occurrences and GMA-06 windows move; running ones keep their start (BR-35) |
| E-32 | Occurrence withdrawn with events and broadcasts linked | BR-36 |
| E-33 | Overlapping occurrences (Donor Week and a partner campaign) | Both shown; campaign broadcasts skip donors reached for the other (BR-40) |
| E-34 | Partner organisation loses verification | Partner hidden on P4; the entry is flagged for review |
| E-35 | Missing translation | Submission blocked; Karakalpak and donor English use the LOC-03 whole-item fallback |
| E-36 | Two administrators edit one entry | One open `config_change`; the second sees "Changed by NAME at HH:MM" (BR-47) |
| E-37 | Event outside the occurrence's dates or regions, or `on_hold` | Attachment refused (BR-39) |

**Centres on poor connections.** Staff notices also arrive in the staff bot (ONB-06) and the print view goes up at the desk ([00 §5.3] DP-5). A centre that cannot open its Tasks answers by phone to its regional coordinator or the platform administrator, who records the answer on its behalf under CTR-03 with a reason ([00 §4.7 SG-9]). **Donors offline or with low literacy.** Shortage appeals carry one action in plain words; the GSM-7 Latin SMS holds the number and come-by date; people without a smartphone hear of the alert at the desk or from the printed page; alert pages are text without images.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Approval request and reminder | Submission; half of `shortage.approval_sla_hours`; pending change | Designated `platform_admin` holders other than the declarer | `personal` | T | Admin Portal Task; Telegram | Summary only |
| Decision | Approved, returned, refused, lapsed | Declarer | `personal` | T | Admin Portal; Telegram | Comment or code |
| No second approver | BR-12 | `super_admin` holders | `personal` | T | Task; Telegram | ACC-07 BR-21 |
| Alert in force, changed, ended | Activation, change, end | Staff of covered centres | `public` | T | Blood Center Portal; staff bot | Staff view link |
| Capacity Task and reminder | Activation; half the due time | `centre_admin` of covered centres | `public` | T | Task; staff bot | BR-16 |
| Hospital notice | Activation, change, end | `hospital_dept_user` of verified departments in covered regions | `public` | T | Department workspace; Telegram; SMS fallback | Never public (BR-17) |
| "Inform hospitals" Task | Activation, change | `centre_admin` of serving centres | `public` | T | Task; staff bot; print | BR-17 |
| Regional coordinator notice | Activation, change, end | `regional_coordinator` of covered regions | `public` | T | Admin Portal; Telegram | BR-18 |
| Shortage appeal | Activation; further wave | Donors in the BR-21 audience | `personal` | B (shortage appeals) | Bot, SMS fallback, inbox (NTF-04) | Never the donor's own group |
| Closing message | `→ closed`, `→ expired` | Donors who responded | `personal` | B (shortage appeals) | Bot, SMS fallback, inbox | Booking stays |
| Expiry reminder | `shortage.expiry_reminder_hours` before | Declarer and administrators | `personal` | T | Admin Portal; Telegram | Renew or let expire |
| Protective review Task | BR-29 | Other administrators | `personal` | T | Task | BR-29 |
| Escalation outcome | Linked alert active or cancelled; request declined | Source declarers or requesters | `personal` | T | Their portal; Telegram | BR-19, A1 |
| Configuration approval | `config_change: draft → pending_approval` | Other administrators | `personal` | T | Task; Telegram | Scale, entries, dates, withdrawals |
| Centre notice of a national campaign | `national_campaign.centre_notice_days` before | `centre_admin`, `centre_coordinator` in its regions | `public` | T | Blood Center Portal; staff bot | BR-38 |
| Attachment cleared | Withdrawal or moved dates | Event owner | `personal` | T | Owner's portal; Telegram | Event unchanged |
| National campaign broadcast | Scheduled broadcast | Its audience | `personal` | B (promotional) | Bot, inbox; SMS off by default | BR-40 |

Pages, banners, bot cards and channel posts are `public` feed items, not messages ([02 §1.5] Feed). **Calls:** NTF-05 (audiences, approval records, staging), SHD-08 and CFG-05 (caps, quiet hours, platform line), NTF-01, NTF-02, NTF-03, NTF-04, CNT-02 (slot, presets, widget placement), NTF-06, STK-02 (levels, floor), SCH-01 (linked exceptions, review Tasks), OUT-03 (`shortage` machine, escalation requests, codes), CTR-04, CTR-01, CTR-05, ONB-02, ONB-03, HOS-01, HOS-02, SHD-01, SHD-03, SHD-05 (verified donations), CFG-03, CFG-06, CFG-07, ACC-01, ACC-05, ACC-07, SAF-05, APT-01, APT-02, APT-07, GRW-05, PRV-03, LOC-01 to LOC-04. **Called by:** OUT-03 and CTR-04 (escalation, scale), GMA-06, GAM-09, CNT-05, DPR-02, RSP-02, PUB-01, PUB-03, PUB-09 (award-day links), SHD-07, SCH-05, DRV-01, GRW-04 (attachment), ANA-01 and ANA-03 (alerts, occurrences, outcome reports).

## 10. Permissions and privacy

| Capability | Roles | Basis |
|---|---|---|
| Draft, submit, lower, narrow and close national alerts; record instructions; prepare further shortage appeals | `platform_admin` | [00 §4.6 M55] |
| Approve alerts, raises, renewals, re-openings, further shortage appeals and national campaign broadcasts | Another `platform_admin` with the broadcast co-approver designation | M55; [00 §4.4]; [00 §4.7 SG-3] |
| Edit the scale and the calendar (maker); approve another's change (checker) | `platform_admin` | M55; ACC-07 BR-21 |
| Read alerts, monitors, outcome reports and calendar | `super_admin`, `platform_moderator`; `centre_admin` and `centre_coordinator` for their regions; `regional_coordinator` for their region | M55 |
| Answer Tasks and link SCH-01 exceptions | `centre_admin` | M55 read; SCH-01 |
| Attach events | Event owners (SHD-07) | SHD-07 |
| Public pages, banners, cards | Everyone | [00 §4.6 M01] |

| Data | Nature | Legal basis and operator |
|---|---|---|
| Scale, alert content, calendar, pages | Not personal | — |
| Declarer, approver and reviewer identities; Task answers | Personal (staff) | Employment and undertaking (PRA-03); platform operator (`OD-14` default) |
| Instructing official's name, position, reference and attachment | Personal (official acting in office) | Documentation of the operator's agreements with the Ministry of Health and the RBTC (PRA-03), recorded in PRV-04's register of processing (Personal Data Law ZRU-547 (2019)) |
| Audience evaluation: groups, eligibility, locations | Health data (ZRU-547 Art. 25) and personal data | NTF-05's basis: health-data consent (PRV-01; form per `OD-09` default) evaluated without disclosure to staff; ordinary-data consent for contact routes; operators per `OD-14` default; Telegram and SMS gateways as processors |
| Delivery and response records | Personal | NTF-05 and NTF-01; reduced to aggregates after `broadcast.archive_after_days` (PRV-04) |
| Outcome reports | Suppressed aggregates | Anonymised statistics |

Medical secrecy (Health Law 265-I Art. 45): no page, banner or message states a person's group, eligibility or deferral; staff, hospitals and regional coordinators see aggregates only. Retention (proposed to PRV-04): alerts, occurrences and outcome reports are kept as aggregate records; instruction attachments and staff names are removed five years after the end. Audit events (BR-49): `national_alert_saved`, `_submitted`, `_decided`, `_activated`, `_changed`, `_protective_action`, `_reviewed`, `_closed`, `_expired`, `_reopened`; `capacity_task_answered`; `hospital_task_answered`; `national_campaign_entry_changed`; `occurrence_withdrawn`; `event_attached`; `handoff_created`.

## 11. Localization and regional notes

- Public texts are required in uz-Latn, uz-Cyrl (derived by LOC-02 and ticked "Cyrillic reviewed") and ru, and in en for staff and, with LOC-04, donors; Karakalpak and donor English fall back whole-item (LOC-03). Because alerts compose from pre-approved level wording, an alert never waits for translation; only optional additions need each language.
- Level names and labels are working terms until reviewed in LOC-03 and the CFG-04 glossary. Russian uses established terms (дефицит, донация); tone is official and non-emotive, without officials' or celebrities' quotes in alert texts [03 §13].
- Region names come from [03 §3]; Toshkent shahri and Toshkent viloyati are separate regions; Karakalpakstan's station is in Nukus. Group labels come from SHD-03.
- Dates DD.MM.YYYY, 24-hour times, "Tashkent time", Monday-first calendars [03 §9]; Donor Week days follow CFG-03.
- SMS variants are GSM-7 Latin with plain apostrophes (o', g'), no health terms [03 §5]; Ramadan copy gives practical hours only [03 §13].

## 12. Analytics and success metrics

Events: those of section 10 plus `alert_page_viewed`, `banner_shown`, `where_to_donate_opened`, `shortage_appeal_response` (booking or intent), `occurrence_page_viewed`, `promotion_code_registration`. KPIs: submission to `active` p90 at most 60 minutes (G1); zero overlaps, unrecorded instructions or self-approvals (G2); zero second shortage appeals per donor per alert (G3); capacity Tasks answered on time at least 80% (G4); named-group donations at covered sites during alerts against baseline, reported for 100% of alerts; shortage appeal response rate per level; share of covered sites leaving `critical` during an alert; Donor Week donations against baseline per region; registrations per promotion code; occurrences with attached events per region; reports of fake alerts per month.

## 13. Acceptance criteria

| AC | Given | When | Then | Covers |
|---|---|---|---|---|
| AC-1 | The seeded scale, before CNT-03 ships | OUT-03 drafts a centre declaration | Three levels are offered as "Level N of 3 · NAME" with icons, none in need-level colours | BR-1, BR-2 |
| AC-2 | `level_2` used by an active alert | An administrator removes it; then retires it | Removal refused; retirement accepted; the alert keeps its version | BR-3, E-23 |
| AC-3 | Hospital actions edited without an agreement reference | Submitted | Refused naming the missing field | BR-3 |
| AC-4 | A draft without an instructing body | Submitted | Refused | BR-4 |
| AC-5 | A phone instruction without reference | Approved | Active with "written reference pending" on S1, S4 and the report | BR-4, E-7 |
| AC-6 | Regions include one not enabled in CFG-06 | Activated | Listed on P2 with "Bedonor services are not yet available here"; no banners, Tasks or shortage appeal there | BR-5, E-8 |
| AC-7 | NA-2026-001 active for whole blood O Rh− in UZ-AN | A draft for whole blood O Rh− and B Rh− in UZ-AN and UZ-NG is submitted; then one for platelets O Rh− in UZ-AN | First refused naming NA-2026-001; second accepted | BR-6 |
| AC-8 | Two overlapping submissions in the same second | Both commit | One accepted, the other refused | BR-6, BR-47, E-1 |
| AC-9 | Duration 40 days; maximum 30 | Saved | Refused | BR-7 |
| AC-10 | Duration 14 days, approval 3 hours after submission | Activated | Valid until is activation plus 14 days | BR-7 |
| AC-11 | An unlicensed private plasma centre site in a covered region | Activated | Not covered: no Task, not on P2 | BR-8, E-10 |
| AC-12 | A public addition containing "+998 90 123 45 67" or reimbursement wording | Saved | Held by SAF-05; submission blocked | BR-9 |
| AC-13 | Action `wait_to_be_contacted` | Activated | No shortage appeal; P2 shows the wait text and the not-named text | BR-10, BR-20 |
| AC-14 | The declarer | Opens the review | No "Approve"; "Someone else must do this" | BR-11, E-2 |
| AC-15 | A returned submission edited and resubmitted | Reviewed | A new approval is required for the new version | BR-11, A2 |
| AC-16 | Submitted at 02:00; national SLA 2 hours | No decision by 04:00; an approver opens the review at 04:05 | Reminder at 03:00; `cancelled` with `approval_sla_passed` at 04:00; declarer told; at 04:05 "This is no longer possible" with the state `cancelled` | BR-12, E-3 |
| AC-17 | The only designated administrator is the declarer | Submitted | "No second approver available"; `super_admin` Task; never activated without a second person | BR-12, E-4 |
| AC-18 | Approval | Activation | Number NA-2026-002 assigned; P2 live; banner on a covered region's pages within the display lag, absent elsewhere; staff banner for staff of covered sites | BR-13, BR-14 |
| AC-19 | Donor with home UZ-SA (not covered) and valid temporary location UZ-NG (covered) | Opens the dashboard | Alert card shown | BR-14, E-16 |
| AC-20 | A covered site's O Rh− level `sufficient` | Alert naming O Rh− active; then closed | Shows `needed`; afterwards the derived level returns | BR-15 |
| AC-21 | Capacity Task due 24 hours | One centre answers "No extra capacity possible" with a reason; another does not answer | Answer recorded; "No answer" at the due time; nothing blocked | BR-16 |
| AC-22 | A level with agreed hospital actions; one hospital with a verified department, one without | Activated | Notice to the department users; "Inform hospitals" Task to the second hospital's serving centre; actions absent from P2 | BR-17 |
| AC-23 | A level without agreed hospital actions | Activated | No hospital notice; draft warning acknowledged | BR-17, E-24 |
| AC-24 | Two covered regions | Activation, a raise, closure | Channel post in each region; edited at the raise; edited to ended at closure | BR-18, BR-31 |
| AC-25 | A draft started from a centre declaration's escalation | Lapses | The source's `escalated` flag clears; its declarer is told | BR-19 |
| AC-26 | Escalation requests from a UZ-AN centre declaration and a UZ-NG regional declaration | One draft is started from both | Both sources are linked and flagged `escalated`; neither is closed when the alert activates | BR-19, E-27 |
| AC-27 | `level_2` (automatic), action `book` | Approved | A `shortage_appeal` broadcast is created and `scheduled` in the same commit with the alert's approver recorded | BR-20 |
| AC-28 | Donors: A lab-confirmed named group, eligible before the come-by date; B self-declared; C eligible after the come-by date; D self-deferred; E suspended; F home outside, preferred centre inside | Stage evaluated | A and F included; B, C, D, E excluded | BR-21, E-17, E-18 |
| AC-29 | Donor sent a centre shortage appeal for O Rh− in UZ-AN yesterday under an active declaration; an own-group opt-in donor | The national shortage appeal stages | First skipped as "already asked"; the opt-in donor gets exactly one shortage appeal despite a full cap | BR-22, E-15 |
| AC-30 | Approval at 23:10, quiet hours 22:00-08:00 | Activation | Pages and staff notices at once; shortage appeal starts at 08:00 | BR-23, E-5 |
| AC-31 | SMS forecast above the platform line's balance | Draft and review | Warning shown; when the line is spent, SMS stops and Telegram continues | BR-23, E-13 |
| AC-32 | An uz-Latn donor without Telegram; a donor with a linked chat; a donor with neither a linked chat nor a usable number | The shortage appeal stage sends | First gets a GSM-7 Latin SMS with groups, come-by date, number and link and no own group; second gets the bot message; third finds it only in the inbox | BR-24, E-19 |
| AC-33 | Donor books via the shortage appeal link on day 3; another via the finder without a link; a third via the link two days after closure | Report built | First and third are responses (inside `broadcast.response_window_days`), the third an ordinary booking; second is not a response, but its donation counts | BR-25, BR-32, E-21 |
| AC-34 | A further wave | Submitted | Second approval required; already-asked donors excluded | BR-26 |
| AC-35 | Shortage appeal scheduled for 08:00; another sending | Alert closed at 07:00 | First `cancelled` with `shortage_ended`; second stops after its stage | BR-27, E-22 |
| AC-36 | `level_1` active | Raise to `level_2` submitted, then refused | Stays `level_1` throughout | BR-28 |
| AC-37 | Closed in error 10 hours ago; another 80 hours ago (window 72) | Re-opening submitted | First returns to `active` after approval with no shortage appeal resent; second refused | BR-28, E-28 |
| AC-38 | An active alert | One administrator lowers the level with step-up and a reason | Immediate; others told; review Task due in `shortage.protective_review_hours`; removing the last region offers only "Close" | BR-29 |
| AC-39 | Valid until 20.11.2026 18:00 | Time passes without renewal | Reminder at 19.11.2026 18:00; `expired` at 18:00 with end effects | BR-30 |
| AC-40 | A responder with a booking on 22.11.2026 | Alert closes on 20.11.2026 | Closing message says the booking stays; booking unchanged | BR-31 |
| AC-41 | A region-group cell of 3 donations; K = 5 | Report viewed or exported | "Fewer than 5"; final `shortage.outcome_window_days` after the end; "provisional" before | BR-32, E-29 |
| AC-42 | CFG-03 Donor Week November 2026 = 09.11-15.11 | Occurrences generated | `donor_week-2026-11` runs 09.11.2026 00:00 to 15.11.2026 23:59 | BR-34, BR-35 |
| AC-43 | CFG-03 moves an upcoming week; then shortens a running one | Change approved | Upcoming occurrence moves; running one keeps its start, takes the new end | BR-35, E-31 |
| AC-44 | `new_year_low_supply` | Generated | One occurrence 25.12.2026-10.01.2027 | BR-34 |
| AC-45 | An occurrence with an attached event and a scheduled broadcast | Withdrawn | Flag cleared, owner told, event state unchanged; broadcast cancelled with `linked_object_ended` | BR-36, E-32 |
| AC-46 | A public occurrence 70 days ahead (horizon 60); a staff entry | P3 rendered | First appears from 60 days ahead; staff entry never | BR-37 |
| AC-47 | Donor Week with "notify centres" | 14 days before | `centre_admin` and `centre_coordinator` of centres with active sites in its regions notified | BR-38 |
| AC-48 | Events: one in UZ-SA for a UZ-TK-only occurrence; one `on_hold`; one private | Attachment attempted | First two refused; private attaches but is not listed | BR-39, E-37 |
| AC-49 | Two national campaign broadcasts already linked; a donor in an active alert's audience; a donor already sent a broadcast for an overlapping partner-campaign occurrence | A third is prepared; the second sends | Third refused; both donors skipped; both occurrences stay listed | BR-40, E-33 |
| AC-50 | An occurrence with a promotion code | Someone registers through its link | Source `promotion_link`; code valid within BR-42 dates; "Prepare announcement" opens a prefilled CNT-02 draft | BR-41, BR-42 |
| AC-51 | GMA-06 rules on an occurrence and on an alert | Occurrence ends; alert closes | Windows close per GMA-06; CNT-03 shows the rules read-only | BR-43 |
| AC-52 | An ended occurrence | Later of the two windows passes | Report final with baseline, first-time donors, code registrations, events and broadcasts | BR-44 |
| AC-53 | A CNT-05 emergency in UZ-FA, covered by the alert | Next shortage appeal stage | Donors whose only covered region is UZ-FA skipped | BR-48, E-26 |
| AC-54 | Any decision or Task answer | Saved | Audit entry with actor, role, scope and reason; times labelled "Tashkent time" | BR-46, BR-49 |
| AC-55 | A forwarded message cites NA-2026-099, which does not exist | Someone checks P1 | No such number listed; scam warning shown | E-25 |
| AC-56 | An entry with "allow event attachment" and "issue a promotion code" off | An event owner tries to attach; an occurrence is generated | Attachment refused; no code issued; the entry key cannot be edited | BR-33 |
| AC-57 | V1 launch | S6 and S7 open | Three seed levels and the seed entries of section 7 are version 1 with source "seed"; `national_monthly_campaign` has no occurrences | BR-45 |
| AC-58 | An active alert; the Ministry withdraws its instruction | An administrator closes it with `instruction_withdrawn` and step-up | `closed` with that code; BR-31 effects run; another administrator gets a review Task | BR-29, E-6 |
| AC-59 | A covered region with no covered site offering the named type | Draft saved; then activated | Warning on the draft; its donors count as "no reachable site"; P2 lists covered sites in other covered regions | BR-8, BR-21, E-9 |
| AC-60 | A covered centre with an open capacity Task | The centre becomes `centre.suspended` | Its sites leave the covered sites and P2 at once; its open Task is withdrawn | BR-8, BR-16, E-11 |
| AC-61 | An alert active over 1 January and during Ramadan | P2 renders on 1 January; a shortage appeal stage falls at 08:30 in Ramadan | Holiday closures shown per site; the stage waits for CFG-05's Ramadan quiet-hours end | BR-23, E-12 |
| AC-62 | A shortage appeal sending | The SMS gateway fails | NTF-05 pauses and resumes when the gateway recovers; delivered messages stay delivered and counted | BR-23, E-14 |
| AC-63 | A guest opens a forwarded shortage appeal link | P2 renders | Both the named and the not-named guidance are shown, with "Where to donate" | BR-10, E-20 |
| AC-64 | Next year's CFG-03 calendar not approved by 1 January | Occurrences are generated | Donor Week occurrences come from the recurring entry and show "expected" | BR-35, E-30 |
| AC-65 | A partner campaign whose organisation loses verification (USR-05) | P4 renders | Partner name hidden; the entry flagged for review on S7 | BR-33, E-34 |
| AC-66 | An entry missing its Russian description; a Karakalpak viewer | Submitted; P4 renders | Submission blocked naming the language; the Karakalpak viewer sees the whole item in the LOC-03 fallback language | BR-33, E-35 |
| AC-67 | An administrator has an open change on `donor_week` | A second administrator edits the same entry | Blocked by the open `config_change`; on a stale save "Changed by NAME at HH:MM" is shown and the edits kept | BR-47, E-36 |

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Adopt CFG-03's `config_change` machine for the level scale and calendar entries? | Yes, with the flag `withdrawn` on occurrences | Lead product manager (with CFG-03 open question 1) |
| OQ-2 | Who may instruct a national alert, and in what form? | The Ministry of Health or the RBTC; written reference recorded, phone allowed with reference pending | Ministry of Health with the RBTC |
| OQ-3 | Level wording and the hospital actions agreed per level | Three NHSBT-modelled levels; hospital actions empty until agreed, no hospital notice meanwhile | Ministry of Health and RBTC with hospitals |
| OQ-4 | Are hospital actions public? | No; hospitals and centres only | Ministry of Health |
| OQ-5 | Dates of the PP-19 national monthly campaign | No occurrences until the Ministry announces dates | Ministry of Health |
| OQ-6 | Which low-supply windows and dates? | As seeded, staff-only until GAM-09 publishes a challenge | RBTC |
| OQ-7 | National reason codes in CFG-07's `shortage_closure` family | Closure: `stock_recovered`, `superseded_by_broader_declaration`, `declared_in_error`, `instruction_withdrawn`; cancellation: `discarded_by_declarer`, `approval_refused`, `approval_sla_passed`; refusal: `instruction_unclear`, `scope_not_matching_instruction`, `wording_needs_changes`, `other` | OUT-03 with CFG-07 |
| OQ-8 | Self-declared groups in national shortage appeals | Excluded unless the declarer includes them | RBTC |
| OQ-9 | May alerts name regions where Bedonor is not live? | Yes, on P2 only | Product with the RBTC |
| OQ-10 | SCH-01 BR-29 (a) to list CNT-03 for exceptions linked to a national `shortage` | Yes | Product (SCH-01) |
| OQ-11 | Share outcome reports beyond platform roles and centres? | Exported to the Ministry on request; public summary only through PUB-09 (V2) | Ministry of Health with product |

Rows of the foundation registers this PRD depends on ([00 §5.5 RF-5]):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| [02 §17] OI-17 | Shortage and broadcast timers; the level scale | [02 §16.12] values; three NHSBT-modelled levels | STK-02, OUT-03, CNT-03, CNT-05, NTF-05 | Parameters; scale as configuration (BR-1 to BR-3) |
| [02 §17] OI-23 | Need-level floor during an alert | Floor `needed` applies | STK-02 with OUT-03 | STK-02 rule; BR-15 reads it |
| `OD-04` | Private plasma centres not covered | Profile only unless licensed | Ministry / RBTC | CTR-05 capability entry (BR-8) |
| `OD-09` | Health data in shortage appeal audiences | Tiered consent; health-data consent at the desk or via OneID | Legal / State Personalization Center | NTF-05 consent checks (BR-21) |
| `OD-14` | Operators of the data in section 10 | Platform operates messaging; centres operate medical records | Legal | PRV-04 register |
| CFG-03 open question 9 | Donor Week days | Second Monday and the six days after | RBTC | CFG-03 calendar entries (BR-34) |
