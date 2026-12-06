# SCH-01 — Slot templates, capacity modes and pools

| Field | Value |
|---|---|
| Feature ID | SCH-01 |
| Portal | Blood Center Portal |
| Area | Scheduling and Capacity (SCH) |
| Priority | MVP |
| Status | Draft |
| Depends on | ONB-03, SHD-03, CFG-03 |
| Related | Depended on by APT-02 and SCH-03, and from V1 by SCH-02, SCH-05, OUT-03 and CNT-05. Interacts with ONB-01, ONB-02, ONB-04, ONB-05, ONB-06, APT-01, APT-03, APT-04, APT-07, SCH-04, REQ-01, REQ-05, RSP-03, RSP-04, MOD-01, MOD-06, SHD-05, SHD-06, SHD-08, RUL-02, ELG-01, DNR-01, DNR-04, CTR-05, CFG-06, CFG-07, RPT-01, RPT-05, PUB-03, ACC-05, LOC-02, LOC-03, NTF-01, NTF-03, SAF-03, PRV-03; from V1 SHD-07, SCH-06, APT-08, DEF-06, CTR-03, NTF-04, SAF-04 |

## 1. Summary

SCH-01 is where a connected centre states how many donors each of its sites can receive, when, and for which donation type, so that Bedonor offers only times the centre will honour. Per site [00 §2.7 Site] a `centre_admin` picks a capacity mode [00 §2.6 Capacity mode]: simple mode, "N donors per hour" per donation type (or per longer arrival window for slow apheresis types), for stations that think in throughput; or a chair-level weekly template, a register of donor chairs and apheresis devices with weekly lines and a slot length per donation type, for centres that plan equipment. Capacity pools [00 §2.6 Capacity pool] keep places for walk-ins, replacement-case donors, request pledges and, from V1, events. Dated exceptions sit on top of the CFG-03 holiday calendar [00 §2.15 Holiday calendar]: short closures, changed hours, extra or reduced capacity, paused online booking, and the evening sessions that donors who fast need in Ramadan [03 §10], [03 §13]. From the version in force Bedonor generates slots [00 §2.6 Slot] for a rolling horizon; APT-02 books them, SCH-03 works them at the desk and APT-01 shows the resulting hours and visit lengths. A change never drops a plan silently [02 §6.3 inv. 5]: the plans it touches are counted, then kept, avoided by a later start date or handed to SCH-04. SCH-01 serves [00 P8], who must turn a walk-in station into one that can promise times without turning anyone away, [00 P6], who answers "is there a free time?", and donors [00 P1, P2, P3] who need a time that will be kept. Reference practice: NHS Give Blood plans capacity per site, floor and donation type and tracks short-notice cancellations by the service; Lifeblood sets visit lengths by donation type; WellSky assigns staff, vehicles and equipment to sessions; HSA serves appointment holders before walk-ins (research center-operations §2.1; nhs-give-blood §2.6, §2.7, §2.13; national-services §1, §2.3, §2.6). Uzbek stations are walk-in today and qonber.uz calls online applicants back (research uzbekistan-context §2.5), so capacity must coexist with walk-ins from the first day.

## 2. Goals and non-goals

- **Goals:**
  - G1: every `site.active` site on "Slots" (ONB-05) has a version with places in force, and at least 95% of its reception days inside the booking window carry donor-bookable places for at least one offered type (proposed; a fully booked day still counts).
  - G2: no plan lost to a capacity or hours change: every appointment, intent and pledge visit that a SCH-01 change touches is kept or handed to SCH-04 with a notice, checked daily by an automated audit [02 §6.3 inv. 5].
  - G3: SCH-01 changes cause fewer than 1 in 100 bookings to be cancelled by the centre inside `appointment.short_notice_hours` [02 §16.4] (proposed; part of RPT-01's short-notice KPI).
  - G4: a `centre_admin` publishes a first simple-mode capacity in a median under 15 minutes (proposed).
  - G5: in pilot regions, during the CFG-03 Ramadan observance period, at least 30% of active public sites offer an evening session (proposed; demand to be confirmed by the RBTC, [03 U15]).
  - G6: at least 50% of replacement-pool and pledge-pool places are taken before their release (proposed), showing that pools match real demand.
- **Non-goals** (owner in brackets): weekly reception hours and last arrival times (ONB-02); walk-in policy, booking window, minimum lead time, intent and walk-in caps, public-holiday reception and opt-in types (ONB-05); site states and closures longer than `capacity.closure_exception_max_days` (ONB-03); national slot defaults and the holiday calendar (CFG-03); which types a site may offer (SHD-03 BR-6, CTR-05); booking, eligibility checks and donor screens (APT-02, APT-03, RUL-02); reminders and waitlist offers (APT-04); the day view, staff-created bookings, priority of appointment holders and no-shows (SCH-03); cancelling plans and the notices that follow (SCH-04); caps by blood group and sex (SCH-02, V1); mobile-session capacity screens (SCH-05, V1); queue tickets and wait estimates (SCH-06, APT-08, V1); shortage declarations and emergency mode (OUT-03, CNT-05, V1); KPI dashboards (RPT-01).

## 3. Users and roles

| Actor | In SCH-01 | Rights |
|---|---|---|
| `centre_admin` [00 P8], whole-centre | Edits drafts, publishes and stops capacity, adds, edits, ends and withdraws exceptions, sets pools and approval, decides on affected plans, for every site of the centre | [00 §4.6 M32] full |
| `centre_admin`, site-limited (ONB-04 BR-1 (b)), for example the head of a hospital blood department | The same, only for the sites in its list; copies capacity only between them | M32 full inside its sites [00 §4.7 SG-6] |
| `centre_registrar` [00 P6] | Reads capacity, pools, exceptions, history and the day capacity view (S5) of the sites in its scope; books against them in SCH-03 | M32 read |
| Other centre roles: `centre_nurse`, `centre_physician` [00 P7], `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator` | No SCH-01 screen; see free times and bookings in SCH-03, MOD-01 and, from V1, SCH-05 under their own rows | M32 none |
| `platform_admin` [00 P9] | Keeps the national slot defaults and the holiday calendar in CFG-03 and, once CFG-03 open question 11 is settled, the `capacity.*` parameters; no capacity rights at MVP (Q-6) | M32 none; M50 |
| `support_agent`, `platform_moderator`, `super_admin`, `regional_coordinator` (V1) | See public hours through APT-01 | M32 none (Q-6) |
| Donors, requesters, invitees, guests [00 P1] to [00 P4] | No screen; meet the results in APT-01, APT-02, APT-07, RSP-03 and REQ-05 | — |
| `system` | Generates slots, starts versions and exceptions, releases pools, assigns chairs, raises Tasks | [02 §1.3] |

## 4. User stories

1. As a station director [00 P8], I want to say "8 whole-blood donors an hour, 4 on Saturdays" without drawing a chair plan, so that we can open bookings in one afternoon.
2. As the `centre_admin` of the RBTC, I want a weekly template for our donor chairs and two apheresis devices, so that two platelet donors are never booked onto one device.
3. As the `centre_admin` of a regional station with one apheresis device and no chair plan, I want "1 platelet donor every 2 hours" in simple mode, so that the device is never double-booked.
4. As a `centre_admin`, I want a share of every hour kept for walk-ins, and places held for replacement donors until the day before, so that the people who come as they always have and the families sent by a hospital are both served.
5. As a relative of a patient [00 P3], I want the family link to offer the times kept for replacement donors, so that the people I bring are seen.
6. As a donor who gives plasma every few weeks [00 P2], I want plasma slots as far ahead as my centre's booking window allows, so that I keep my rhythm.
7. As a student who fasts [00 P1], I want an evening session in Ramadan, so that I can donate after breaking the fast.
8. As a registrar [00 P6], I want today's free places by type and pool, so that I can book a caller on the spot.
9. As the head of a hospital blood department with a site-limited administrator role, I want to manage my department's capacity without touching the station's other sites.
10. Unhappy: as a `centre_admin` reducing capacity, I want to see how many bookings no longer fit and choose to start later, keep them or cancel through SCH-04, so that nobody is dropped silently.
11. Unhappy: as a `centre_admin` during a power cut, I want to close the rest of the day and have every expected donor told, and to reopen at once when the power returns, so that nobody makes a wasted trip and no place is lost.
12. Unhappy: as a `centre_admin`, I want to hear when a national slot length changes, so that I decide whether to adopt it.
13. Unhappy: as a registrar whose desk computer is down, I want the morning's printed list of free places, so that I keep answering callers and enter their bookings later.

## 5. How it works

### 5.1 Entry points

- "Capacity and slots" (Sig'im va vaqtlar / Мощность и слоты) in the Blood Center Portal menu; a "Capacity" link on each site screen (ONB-03 S3) and on the "Visits" tab of ONB-05; "Add a date exception" in the ONB-02 site editor.
- ONB-01 checklist item CL-7 (BR-30) and the ONB-03 BR-7 activation warning "'Slots' without SCH-01 capacity".
- Tasks: ONB-05 BR-11 "No bookable slots", CFG-03 BR-24 calendar impact, the SHD-03 BR-6 list of affected plans, and the Tasks of section 9.
- The portal only, on a desk computer or a phone browser: the staff bot (ONB-06) has no capacity action at MVP (Q-13).

### 5.2 Main flow

1. A site created in ONB-03 gets a capacity setup with no version, no places and a slot length per offered type copied from the catalogue (BR-5).
2. The `centre_admin` opens S1, picks the site and edits its draft (S2): mode, slot lengths, simple rows or chairs and lines, pools and approval flags, with the bulk tools (BR-31).
3. "Preview" (S3) shows a Monday-first week of slots and places per type and day, withheld walk-in places, pool sizes, differences with the version in force and warnings.
4. "Publish" asks "Applies from" and shows the impact on existing plans (BR-25); the commit creates a version, and the other `centre_admin`s covering the site and its `centre_registrar`s are told (BR-28).
5. Bedonor generates slots for every date to the horizon and adds one date each midnight (BR-23).
6. When a donor or a staff member books, the booking flow (APT-02, APT-03, APT-07, RSP-03, REQ-05 or SCH-03) asks SCH-01 for a place: SCH-01 decides the pool (BR-15), checks the slot and the pool (BR-16) and, at a chair site, assigns a chair (BR-12); the first committed booking wins.
7. Dated exceptions (S4) adjust single dates or ranges, each through the same impact check (BR-20, BR-25).
8. Unused pool places become general places at their release time, and freed places return as BR-17 says.

### 5.3 Alternative flows

- **A1 Walk-in and intent sites.** Capacity is optional and only informs planning; hours exceptions still apply (BR-3).
- **A2 Moving to "Slots".** The `centre_admin` publishes capacity first (BR-30), then schedules the ONB-05 policy change (ONB-05 A3).
- **A3 Mode switch.** A new version from a date; bookings keep their times and are counted in the new slots (BR-24).
- **A4 Stop offering slots.** A version without places from a date; existing bookings are kept (BR-4 (d), BR-25 (c)).
- **A5 Same-day closure and early reopening.** A "Closed" exception from now; the day's remaining plans go to SCH-04; "End now" reopens when the cause is fixed (BR-20, BR-25).
- **A6 Ramadan.** A Task before the expected start, then evening-session exceptions over the observance period (BR-22).
- **A7 Approval-required type.** A donor's booking becomes a request that staff accept into the chosen slot (BR-18).
- **A8 Non-public site.** A hospital blood department that is not a public venue keeps the same setup; its slots are reached only through request contexts, family links and staff (ONB-03 BR-5 (c)), so its replacement pool is usually its largest.
- **A9 Suspended centre.** Only protective closures and cancelling a Scheduled version remain possible (BR-1).
- **A10 Paper.** A closure decided at the door is back-entered with its real start before the close-out (BR-20, section 8).
- **A11 V1.** Shortage proposals (OUT-03), emergency time windows (CNT-05), group caps (SCH-02), session capacity (SCH-05) and event pools (SHD-07) (BR-29).

### 5.4 States and transitions

SCH-01 owns no [02] machine and adds no state or transition [00 §5.5 RF-3]. It reads:

| State read | Effect in SCH-01 |
|---|---|
| `centre.onboarding` | Editable; a version may be published before go-live (CL-7, BR-30); nothing is bookable |
| `centre: onboarding → listed` | Draft sites are discarded with their setups (ONB-03 BR-2 (b), BR-14 (c)) |
| `centre.active` | Editable; versions govern its active sites |
| `centre.suspended` | Read-only except protective closures and cancelling a Scheduled version (BR-1); nothing bookable [02 §15.4]; scheduled versions and exceptions still start |
| `centre.closed`, `centre.archived` | Read-only; Scheduled versions and future exceptions cancelled; history kept |
| `site.draft` | Editable; slots computed for previews only (BR-23) |
| `site.active` | Slots generated (BR-23) |
| `site.temporarily_closed` | Editable; no reception and no slot on the closed dates (BR-19 (a)); exceptions on those dates are overridden |
| `site.closed` | Read-only; no slot; Scheduled versions and future exceptions cancelled; the version in force applies again on a re-opening (BR-1) |
| `site.archived` | Read-only history |
| `appointment.requested` | Holds no place [02 §6.1]; counted when its time leaves the hours (BR-25 (a)) |
| `appointment.booked`, `.reminded`, `.confirmed` | Hold a place and count in a pool [02 §6.1] |
| `appointment.checked_in`, `.completed`, `.no_show` | Keep their place for reporting |
| `appointment.cancelled_by_donor`, `.cancelled_by_centre`, `.rescheduled` | Release the place at the commit (BR-17); a successor appointment is a new booking (BR-15) |
| `walk_in_intent.declared`, `.expected_today` | Hold no place; counted for closures and hour changes (BR-25) |
| `walk_in_intent.converted` | Its appointment is a new booking (BR-15, BR-18) |
| `event.*` (V1); `shortage.active`, `.closed`, `.expired` (V1) | Event pool; shortage proposals and review Tasks (BR-29) |

SCH-01 asks for `appointment: requested, booked, reminded or confirmed → cancelled_by_centre` and `walk_in_intent: declared or expected_today → cancelled` only through SCH-04 [02 §6.1], [02 §6.2]. Its own objects carry computed labels, not [02] states (Q-3):

| State (label of a SCH-01 object) | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| Version: Draft | The site's unpublished working copy, based on the latest published version; generates nothing | → Scheduled or In force | `centre_admin` publishes | Impact check (BR-25); version numbered; staff told (BR-28) |
| Version: Scheduled | Starts at 00:00 of a later date | → In force; → removed (cancelled or replaced) | `system` at 00:00 of the date; `centre_admin` | Slots recomputed at the start |
| Version: In force | Governs slots from its start | → Superseded | `system` when the next version starts | Slots generated (BR-23) |
| Version: Superseded | History only | — | — | — |
| Exception: Proposed (V1) | Suggested by OUT-03 or CNT-05 | → Scheduled or In force; → Discarded | `centre_admin`; `system` when the shortage closes or expires | Impact check at publication |
| Exception: Scheduled | Its first date is ahead | → In force; → Withdrawn | `system` at 00:00 of the first date; `centre_admin` | Slots recomputed at every commit |
| Exception: In force | Inside its dates | → Ended (after its last date, or early with "End now"); → Withdrawn for its remaining dates | `system` after the last date; `centre_admin` | Slots recomputed; BR-25 |
| Exception: Ended, Withdrawn, Discarded | History only | — | — | — |

The marker "Overridden by a temporary closure" (BR-20) is not a label: an overridden exception keeps its label and applies again on dates no closure covers.

### 5.5 Screens and key UI elements

- **S1 Capacity home (per site).** Site picker limited to the actor's sites, with the policy chip ("Slots"; "Walk-in intent plus walk-in: capacity is for planning only"; "Walk-in only"); readiness ("Ready for bookings" or what is missing, BR-30); mode; version labels with dates; per type the slot length, places per week, walk-in share and pool sizes; upcoming exceptions; warnings such as "No capacity in force: donors see no free times and can still walk in", "National default changed for PL: 75 → 80 min", "Pool cut on N dates", "Donors cannot book WB: walk-in share 100%", "Over capacity on N dates" and "N bookings on days off" (CFG-03 BR-24). Actions for a `centre_admin`: "Edit draft", "Add exception", "Stop offering slots", "History"; read-only for a `centre_registrar`; in `centre.suspended` only "Closed" exceptions (add, shorten, "End now", withdraw) and "Cancel scheduled version". Empty: "No capacity yet. Donors can walk in; add capacity to offer bookable times." Loading: the site name with placeholders. Error: "Capacity could not be loaded; nothing has changed."
- **S2 Draft editor.** "Based on version N (in force since DD.MM.YYYY)" or "(scheduled from DD.MM.YYYY)". Tabs "Mode and slot lengths", "Capacity" (simple rows shown as "N per hour" or "N every M minutes"; or the chair register and a weekly grid of lines per chair), "Pools" and "Approval". Bulk tools (BR-31): "Copy this weekday to…", "Copy lines to chairs…", "Copy capacity from another site". Inline validation naming the row, chair or line; "Draft saved at HH:MM" or "Not saved, retry".
- **S3 Preview and publish.** Week picker; a grid of days by type with hours, slots and places, withheld walk-in places, pool sizes, differences with the version in force and warnings such as "No PLT slot fits on DD.MM.YYYY"; "Applies from"; the Scheduled-version question (BR-4 (c)); the impact panel with counts per date and pool, never names, and its options; a second confirmation and step-up before plans are cancelled; result "Published: N bookings kept over capacity, M plans handed to SCH-04" or "Not saved, try again".
- **S4 Exceptions.** List by date with kind, label, source (centre, SCH-04, V1 shortage) and markers ("Overridden by a temporary closure", "Entered from paper"); an editor per kind; "End now" for an exception in force today; the same impact panel.
- **S5 Day capacity.** For one date, each slot by type with places, bookings per pool, withheld and free places and "Over capacity by N"; day totals and releases; "Print free places" for today and tomorrow (counts only, watermarked); a link to the SCH-03 day view, which owns the list of people.
- **S6 History.** Versions, exceptions, copies and impact decisions with author, time and values before and after.
- **Elsewhere.** APT-01 "Changes to the usual hours"; APT-02 shows arrival windows ("09:00–10:00") at simple sites and in own-places time, and start times ("09:20") at chair sites; SCH-03 shows "Walk-in places today", walk-in bands and over-capacity flags.

## 6. Business rules

**Scope**

- **BR-1 Who and when.** Each site has one capacity setup from its creation (ONB-03 BR-3) until `site.archived`; mobile units have none. A whole-centre `centre_admin` edits the setup of every site of its centre and a site-limited `centre_admin` (ONB-04 BR-1 (b)) only those of the sites in its list; a `centre_registrar` whose scope covers the site reads it [00 §4.6 M32]; scope is checked at every save and publication [00 §4.7 SG-6]. Editing needs the centre in `centre.onboarding` or `centre.active` and the site in `site.draft`, `site.active` or `site.temporarily_closed`. In `centre.suspended` everything is read-only except two protective actions: adding, shortening, ending early or withdrawing a "Closed" exception (BR-20 (a)), and cancelling a Scheduled version; scheduled items still start (proposed extension of ACC-07 BR-17, Q-11). The setup follows its site: discarding a draft site (ONB-03 BR-14 (c)), including on `centre: onboarding → listed`, discards it; `site: → closed` and `centre: → closed` cancel the Scheduled version and future exceptions and keep the version in force, which applies again if the site is re-opened within `site.reopen_window_days` (ONB-03 BR-14 (a)); nothing cancelled returns. Where CTR-05 or the `OD-04` default bars donor recruitment, ONB-05 BR-8 fixes the site on "Walk-in only" and SCH-01 offers only hours exceptions (BR-20 (a) to (c)).
- **BR-2 What SCH-01 decides.** SCH-01 decides capacity (mode, slot lengths, places), pools, approval-required types, dated exceptions, how exceptions change a date's hours (BR-19) and slot generation. It reads and never edits reception hours (ONB-02 BR-6), walk-in policy and public-holiday reception (ONB-05 BR-9, BR-16), offered types (SHD-03 BR-6), site states (ONB-03) and the calendar (CFG-03 BR-20 to BR-22). A slot implies no eligibility and no medical decision: APT-02 checks RUL-02 at booking, and the examining physician decides donation type and volume on the day (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 21; [02 §1.6 R-11]).
- **BR-3 Where capacity applies.** At a site whose walk-in policy is "Slots" on a date, capacity produces the slots that APT-02 offers and SCH-03 books. At "Walk-in only" and "Walk-in intent plus walk-in" sites capacity is optional: SCH-03 shows planned arrivals against it, from V1 SCH-06 estimates waits from it, and it never refuses an intent, a pledge visit or a walk-in; the intent and walk-in caps stay with ONB-05 BR-14 and BR-15 (ONB-05 Q-10). Hours exceptions apply at every site whatever its policy. Walk-ins are always accepted at the desk [02 §6].

**Versions and slot lengths**

- **BR-4 Drafts, versions and unpublishing.**
  - (a) One draft per site holds unpublished edits. It starts as a copy of the latest published version, the Scheduled one if any, else the one in force, and S2 names its base. Saving or publishing a draft that changed since it was opened is refused with "Changed by NAME at HH:MM; reload".
  - (b) "Publish" creates a version, numbered in sequence per site, that applies "Now", to slots starting after the commit, or from 00:00 of a later date at most `centre_settings.schedule_ahead_max_days` (ONB-05) ahead; nothing is back-dated [00 §2.15 Effective date]. Each slot follows the version in force at its start time.
  - (c) A site has at most one Scheduled version, which can be cancelled until it starts. Publishing a dated version while one is Scheduled replaces it after a warning. Publishing "Now" while one is Scheduled asks "Keep the version scheduled from DD.MM.YYYY?": "Keep" (the default; it replaces the new version on its date, and S3 lists what it will undo) or "Cancel it".
  - (d) "Stop offering slots from DATE" publishes a version without places that keeps slot lengths, chairs and pool settings for a later publication; existing bookings stay (BR-25 (c)).
- **BR-5 Slot lengths.** Per site and donation type the setup holds a slot length in minutes, a multiple of 5 from 15 to 240 (the CFG-03 BR-11 range), copied from `donation_type.<token>.slot_minutes` [01 §2.2] (CNF-02) when the type is first added: at site creation for `standard` types and at the first enablement of a `centre_opt_in` type (ONB-05 BR-18); it is kept while the type is disabled. Plasma (PL) also holds a first-donation slot length, copied from `donation_type.plasma.first_donation_slot_minutes` and never shorter than the PL slot length. Edited values are published with a version and apply from its start; until a version covers a type, readers use the copied value. The slot length is the visit length donors see (APT-01 BR-17, the SHD-03 type card), the default chair time of new lines and the basis of the latest start (BR-8). A later national change never alters a site's value (CFG-03 BR-19): S1 shows "National default changed: X → Y min" with "Reset", which puts the national value into the draft, and the `centre_admin`s covering a site whose setup holds the type get a Task. Autologous donation (AUT) has no slot length because it is never booked (SHD-03 BR-10).
- **BR-6 Modes.** A version has one mode for the whole site, simple or chair (Q-5). Switching mode is a new version (BR-4), and existing bookings follow BR-24.

**Simple mode**

- **BR-7 Simple rows.** Per offered type, one or more rows of: weekdays; hours, either "All reception hours" or a from-to on the five-minute grid; an arrival window of 60 minutes (the default, shown as "per hour") or of 30, 90, 120, 180 or 240 minutes; and donors per window, a whole number from 1 to 60. A window longer than an hour serves slow types at sites with few devices, for example "1 platelet donor every 120 minutes", so that simple mode never promises one device to two donors at once. Rows of one type may not overlap in weekday and time.
- **BR-8 Arrival windows and latest start.** For each date and row, the row's hours are intersected with each reception interval of the date (BR-19). In each resulting range, arrival windows start at the range start and then every window length; each runs to the earlier of its start plus the window length and the range end, and has donors per window × its minutes ÷ window length places, rounded down; a window without a place is not generated. An arrival window, like a chair-time under BR-11, is generated only if it starts no later than the **latest start** of its range: the last arrival time where one applies, that is the weekly one (ONB-02 BR-6 (b)) in the last interval of the weekly hours while no exception has moved that interval's end, or a changed-hours exception's own (BR-20 (b)) in its last interval; otherwise the interval end minus the site's slot length for the type. Donors see an arrival window as a time range ("09:00–10:00").

**Chair mode**

- **BR-9 Chair register.** Each site lists its chairs, numbered C01 to C60 and never reused. Each has a name of 2-40 characters, unique in the site after LOC-02 folding; a kind, `donor_chair` for whole blood (WB) or `apheresis_device` for the apheresis types PL, PLT, RC1, RC2, GRN and MCA [00 §2.3 Apheresis]; and the types it may serve, a non-empty subset of its kind's (keys proposed, Q-1). The register belongs to the draft and its versions: a chair removed in a new version keeps its number unused, and the bookings it held are re-assigned under BR-24.
- **BR-10 Chair lines.** A line gives one chair a weekly pattern: weekdays; a from-to on the five-minute grid; one type the chair serves; a chair time per donor of 10-240 minutes in multiples of 5, defaulting to the site's slot length for the type; and a set-up time between donors of 0-60 minutes in multiples of 5, default 0. Lines of one chair may not overlap on a weekday. A line whose type the site does not offer on a date (SHD-03 BR-6) generates nothing that date.
- **BR-11 Chair slots.** For each date and line, the line's from-to is intersected with each reception interval of the date; in each range, chair-times start at the range start and repeat every chair time plus set-up time; a chair-time is kept if it ends by the range end and starts by the latest start (BR-8). A slot is the set of kept chair-times of one type with the same start at the site; its places are their number. Donors see a start time ("09:20"), which is their arrival time: the chair time models the chair's throughput, not the minute the procedure begins.
- **BR-12 Holding a chair.** A booking at a chair site holds one chair-time. Bedonor assigns the lowest-numbered free chair whose line serves the type at that time and never shows it to donors; the desk seats donors as it sees fit (SCH-03). A PL booking for a donor with no centre-recorded plasma donation in the ledger (SHD-05), or one that staff mark "First plasma donation" in SCH-03, holds its chair for its chair time plus the site's first-donation PL slot length minus its PL slot length: chair-times of that chair starting inside the hold are not free, and a chair-time whose hold would pass its range end is not offered to such a donor. If the ledger cannot be read at booking, the booking is treated as a first plasma donation, never as a shorter one. A mark set or removed after booking changes the hold at once; a booked chair-time that a longer hold now covers is re-assigned under BR-24, or left over capacity (BR-27). At simple sites, and in own-places time at chair sites (BR-21), every booking takes one place and no chair.

**Pools and booking checks**

- **BR-13 Pools.** Per site and type: a **walk-in pool**, a share of 0-100% of the type's places on each date (seed 25%, proposed, Q-4), withheld from donor booking; a **replacement pool** and a **pledge pool**, each 0-500 places per date (seed 0), with "May also use general places" (seed yes) and "Release unused places", either "Never" or 1-168 hours before the date's first reception interval starts (seed `capacity.pool_release_hours_before`); from V1 an **event pool**, set like them, for centre events held at the site (SHD-07). The remaining places are **general places**.
- **BR-14 Daily sizing.** For type T on date D with P places, the walk-in pool withholds W places, P × share rounded down, spread in time order over the n slots of T: slot k (counting from 0) withholds (k+1)·W/n rounded down minus k·W/n rounded down. A slot never withholds more than its places; any remainder goes, in time order, to the slots that still have room. The replacement, pledge and event pools then take, in that order, the lower of their size and the places still left; general places are the rest, possibly none. S3 warns of every date on which a pool is cut. Exceptions may set other pool sizes for their dates (BR-20 (d)).
- **BR-15 Which pool a booking uses.** Decided once, when the booking is made or, for an approval-required type, accepted (BR-18), in this order: (1) replacement, when the plan is linked to a replacement request [00 §2.2 Replacement request] through a pledge visit or the family invitation code (REQ-05), or to a replacement case (SHD-06, MOD-06); (2) pledge, when it serves a pledge visit of any other request (RSP-03); (3) event (V1), when it carries the attribution code of a centre event at the site (SHD-07); (4) general. A booking counts in its pool while the pool has room on its date, and otherwise in general places where allowed. Later changes to its links, such as a rejected request or a withdrawn pledge with the booking kept, never move it; a reschedule and an intent converted into a booking are new bookings for this rule.
- **BR-16 Booking check.** A place in slot S of type T on date D may be booked for pool X only where BR-23 makes S bookable, S has a place that is neither held nor withheld for walk-ins, and X has room on D or may use general places that have room. Donor flows (APT-02, APT-03, APT-07 conversions, RSP-03, REQ-05) never take withheld places; a staff-created booking for today (SCH-03) may. The first committed booking wins [02 §1.6 R-4], and the next donor sees "This time has just been taken" with the next free times (APT-02). A staff-created booking back-entered from paper with its paper reference (section 8) is accepted without a free place and kept over capacity (BR-27). From V1 SCH-02 adds caps by group and sex after this check.
- **BR-17 Release and return.** At a pool's release time the unused part of the replacement, pledge or event pool for that date becomes general places; with "Never" it stays reserved all day. A release that has run stays run when the date's hours change later, and a date without reception hours releases nothing. A place freed by a cancellation or reschedule returns to the pool it counted in before release and to general places after it; in a slot over capacity it first absorbs the excess (BR-27). Pools concern bookings only: walk-ins, intents and check-ins never consume them.
- **BR-18 Approval-required types.** Per site and type, "Donor bookings need centre approval" (seed off) turns every donor-made booking of that type, through APT-02, an APT-07 conversion, RSP-03 or REQ-05, into an `appointment.requested` for the chosen slot, which holds no place [02 §6.1]; staff-created bookings never need approval. A `centre_registrar` or `centre_admin` accepts it into that slot when BR-16 allows, the pool being decided then (BR-15), or declines it with alternatives (SCH-03); a request left unanswered lapses after `appointment.request_response_hours` [02 §16.4]. Turning the flag on or off changes no existing booking or request. GRN and MCA are booked by staff only, whatever the flag (SHD-03 BR-8). Approval per pool is not offered at MVP (Q-7).

**Calendar and dated exceptions**

- **BR-19 Hours of a date.** The reception intervals of a site on date D are computed in this order (as APT-01 BR-8, with ONB-05 BR-16):
  - (a) none while a `site.temporarily_closed` period covers D; no exception can open it;
  - (b) else the base hours: none on a CFG-03 day off for the site's week pattern and region (CFG-03 BR-20, BR-22) unless the site is "Open on public holidays" (ONB-05 BR-16), which gives that weekday's hours; on a moved working day, the hours of the weekday it is worked as; otherwise the ONB-02 weekly hours in force on D;
  - (c) then the date's SCH-01 hours exception, if any: "Closed" all day gives none and "Closed" from-to removes that period from the base hours; "Changed hours" replaces them; "Evening session" keeps the base hours ("As usual"), replaces them with one interval ("Changed") or drops them ("None"), and adds its evening interval.

  A date may thus have up to three intervals. Rows and lines follow the weekday whose hours (b) uses, so a moved working day takes the template of the weekday it is worked as. Observance days and periods never change hours.
- **BR-20 Exceptions.** A `centre_admin` adds exceptions per site for one date or a range of 1 to `capacity.exception_max_range_days` consecutive dates, optionally on chosen weekdays only, from today to 365 days ahead; an exception beyond the generation horizon is stored and applies when generation reaches its dates (kind keys proposed, Q-1):
  - (a) Closed (`closed`): all day or from-to, with a reason from the CFG-07 `centre_cancellation` family: `staff_unavailable`, `equipment`, `transport`, `venue_unavailable`, `utility_failure`, `weather_or_safety` or `other_operational_reason`, which needs a staff note of 10-500 characters (CFG-07 BR-8). All-day closures cover at most `capacity.closure_exception_max_days` consecutive dates; a longer or open-ended closure is refused with "Use a temporary closure of the site" (ONB-03 BR-11; Q-12).
  - (b) Changed hours (`changed_hours`): one or two intervals on the five-minute grid that replace the date's hours, for a shorter or longer day or to open on a day off, with an optional last arrival time.
  - (c) Evening session (`evening_session`): one interval starting at 15:00 or later and after the daytime hours end, ending by 23:59 and at least 30 minutes long, with the daytime "As usual", "Changed" (one interval) or "None (evening only)".
  - (d) Capacity change (`capacity_change`): for chosen types and a from-to inside the date's hours, other donors per window at simple sites, chairs out of use or temporary lines at chair sites, other pool sizes, or several of these.
  - (e) Online booking paused (`online_booking_paused`): for chosen types or all; donor flows (BR-16) offer no slot of those types on those dates, while staff-created bookings, walk-ins and existing plans continue and APT-01 notes the pause.

  Places that (b), (c) or (d) set (BR-21) may be marked "Walk-in only": nobody can book them, and as a walk-in band they only inform SCH-03 and, from V1, SCH-06 and CNT-05. A site has at most one of (a), (b) and (c) per date, capacity changes of one type may not overlap, and no exception may include a date that an ONB-03 closure already covers; a closure committed later overrides the exceptions on its dates (BR-19 (a)) and S4 marks them "Overridden by a temporary closure". An exception is editable until its first date begins; afterwards its remaining dates can be shortened or withdrawn, and one in force today can be ended at once with "End now" (BR-25 (e)). No exception starts in the past, except a same-day "Closed" exception back-entered from paper with its paper reference and real start time before the day's close-out is signed (section 8; [00 §5.3 DP-6]). Every exception passes BR-25.
- **BR-21 Places in exception time.** On a date with an hours exception, the rows and lines of the weekday that BR-19 (b) uses apply clipped to the new hours, and rows set to "All reception hours" cover all of them. For time outside the hours the date would have had without the exception, the exception chooses "Template" (the default, as just described) or "Own places": donors per arrival window per type (BR-7), which chair sites may also use as arrival windows without chairs (BR-12), replacing the template there and optionally marked "Walk-in only". The walk-in share and pools apply to exception places, except in walk-in bands. S4 warns when added time gets no place, for example a Sunday opening at a site without Sunday rows.
- **BR-22 Evening sessions and Ramadan.** An evening session dated inside the CFG-03 Ramadan observance period is labelled "Ramadan evening session", and elsewhere "Evening session". APT-01 lists it, APT-02 offers its slots, and the fasting advice of ELG-01 ([01 §7.4] PQ-12) and the APT-04 tips point to it. Ramadan dates are estimated until announced ([03 §10], [03 U12]): labels follow the period in force, and when CFG-03 moves it the `centre_admin`s of the sites concerned get a Task listing evening sessions now outside it, which never change automatically. `capacity.observance_reminder_days` before the expected start, every `centre_admin` of a centre in `centre.active` with a public site in `site.active` gets the Task "Plan evening sessions". Copy says when to come and never rules on whether donating breaks a fast ([03 §13], [03 U15]).

**Generation and changes**

- **BR-23 Generation.** Slots exist for every date from today to today plus `capacity.generation_horizon_days`, which is never shorter than the longest booking window ONB-05 allows. They are computed from the version in force, the exceptions and the inputs of BR-19, recomputed at the commit of any change to them (SCH-01 changes, ONB-02 hours, ONB-05 policy and holiday reception, ONB-03 closures, CFG-03 calendar and SHD-03 offer changes) and extended by one date at 00:00. Slots are computed wherever a version with places is in force, for planning (BR-3) and previews, but bookable only where the site is `site.active`, its centre is `centre.active` ([02 §15.4]; ONB-05 BR-7 (c)), its walk-in policy is "Slots" on that date (BR-3; ONB-05 BR-10), and for types that pass SHD-03 BR-6 that date. Within that, staff may book any slot whose start has not passed (ONB-05 BR-12), while APT-02 and the other donor flows keep to the booking window and lead time. A publication or recomputation covers every date to the horizon at once; nobody creates slots one by one. CFG-06 switches never change versions or slots; they block the actions they cover [02 §1.6 R-7]. Slots of past times and of days whose close-out is signed (RPT-05) are frozen for reporting.
- **BR-24 Bookings after a change.** A booking keeps its own date, time and type. After any recomputation it counts in the new slot of its type whose time contains its start; at chair sites chairs are re-assigned in the order the bookings were made. A booking is **outside hours** when its start falls outside its date's hours (BR-19), and **over capacity** when it is inside them but the slot containing its start, or that time where no slot remains, has fewer places than the bookings counted there; the most recently made bookings form the excess. Pool counts never refuse or move an existing booking: when a pool shrinks below the bookings counted in it, the extra bookings count in general places, and neither shows a free place until bookings fall below its size.
- **BR-25 Impact of SCH-01 changes.** Before a publication, an exception, or an edit or withdrawal of one commits, S3 or S4 counts per date and pool, never by name: (i) bookings and requested appointments that would be outside hours, which only hours exceptions cause; (ii) intents and pledge visits planned at the site without a booking, on dates closed all day or for the rest of today; (iii) bookings that would be over capacity (BR-24); (iv) intents and plan-less pledge visits on dates whose hours shrink or move. Then:
  - (a) (i) and (ii) go to SCH-04 at the commit, after a second confirmation and a step-up confirmation [00 §2.13 Step-up confirmation]: `appointment: → cancelled_by_centre` from `requested`, `booked`, `reminded` or `confirmed`, `walk_in_intent: → cancelled` and notices to the pledged donors, all with alternatives [personal, T], with the closure's reason, or `centre_cancellation.reception_hours_changed` (proposed by ONB-02 Q-2) for changed hours and evening-only days. Otherwise the `centre_admin` changes the exception.
  - (b) For (iii) the choice is "Keep them", the default, which leaves the bookings valid and the slot over capacity, or "Hand the excess to SCH-04" as in (a) with `centre_cancellation.capacity_reduced` (proposed, Q-2); a version also offers "Apply from DD.MM.YYYY", the day after the last affected date, which affects nothing.
  - (c) "Stop offering slots" counts every later booking under (iii), with "Keep them" as the default.
  - (d) The plans in (iv) stay valid and their donors get "Hours changed for your planned day" (section 9).
  - (e) A change that only adds time or places, such as ending a closure early, opens no dialog and restores nothing that was cancelled; donors told under (d) for those dates are told the restored hours.

  The counts are recomputed at the commit, and the dialog asks again if they changed. The change, the hand-off and the messages commit together or not at all ("Not saved, try again", [00 §5.3 DP-1]). Cancellations inside `appointment.short_notice_hours` count in RPT-01.
- **BR-26 Changes made elsewhere.** SCH-01 recomputes and never cancels: ONB-02 hours versions dispose of their own affected plans (ONB-02 BR-7); a site leaving "Slots" keeps its bookings and offers no new slot (ONB-05 BR-10); a disabled or withdrawn type lists its plans to the `centre_admin` (SHD-03 BR-6); ONB-03 closures cancel through SCH-04; a centre suspension follows [02 §15.4]. When CFG-03 makes a date a day off, its unbooked places disappear unless the site opens on public holidays, and its bookings stay counted, shown in S1 as "N bookings on days off", until the `centre_admin` opens the date with a changed-hours exception or cancels them through SCH-04 (CFG-03 BR-24 Task). When SCH-04 cancels a whole session or a time range that should take no new booking, it records the matching "Closed" exception through BR-20 in the same commit (Q-14); its cancellations of single bookings, such as `blood_group_prioritisation`, change no capacity.
- **BR-27 Over capacity.** Bookings exceed places only through "Keep them" (BR-25 (b), (c)), paper back-entry (BR-16), APT-04's waitlist offer against an unconfirmed booking, and a first-plasma hold or a chair removal that leaves no chair to re-assign (BR-12, BR-24). SCH-03 and S5 show "Over capacity by N", and the slot accepts no further booking until the excess is gone.

**Audit and V1 hooks**

- **BR-28 Audit and staff notices.** Every draft save, publication, cancellation of a Scheduled version, exception, early end, withdrawal, copy, impact decision, pool release, protective action in suspension and back-entry from paper is audited with actor, role, scope, channel, effective time and values before and after (PRV-03; [02 §1.6 R-2]; [00 §4.7 SG-13]). Each publication and exception tells the other `centre_admin`s covering the site and the site's `centre_registrar`s.
- **BR-29 V1 hooks.**
  - (a) OUT-03 and CNT-05 may create Proposed capacity-change, changed-hours or evening-session exceptions linked to an active `shortage` [02 §14.2]; a `centre_admin` publishes, edits or discards them under BR-25, and when the shortage is closed or expires a Task lists the linked exceptions with unused places to keep or withdraw. CNT-05's "pick a time window" uses walk-in bands.
  - (b) SCH-02 adds caps and priority by group and sex after BR-16.
  - (c) SCH-05 gives each mobile-session date a one-day capacity in either mode under these rules, held under its designated site (ONB-03 BR-15); before V1 sessions are walk-in notices (ONB-02 BR-17).
  - (d) The event pool arrives with SHD-07, and a published centre event needs slots or a walk-in band [02 §11.2.1].
  - (e) DEF-06 qualification hides apheresis types in APT-02 from V1; SCH-01 never checks it.

**Readiness and bulk tools**

- **BR-30 Readiness.** A site has capacity when a version with places for at least one type the site offers is in force or Scheduled. ONB-01 CL-7 is "Done" for an opening site on "Slots" when that version starts no later than the centre's preferred go-live date, or today when none is set; ONB-03 BR-7 warns, and ONB-05 BR-11 raises its Task, while no such version gives donor-bookable places on any date inside the booking window. S1 shows "Ready for bookings" or what is missing.
- **BR-31 Bulk tools.** "Copy this weekday to…" copies rows or lines to other weekdays; "Copy lines to chairs…" copies a chair's lines to chairs whose types include theirs; "Copy capacity from another site" replaces the draft's mode, rows or chairs and lines, slot lengths, pools and approval flags with those of the version in force at another site of the centre that the actor covers. Copied chairs get this site's next numbers; rows, lines, pools and flags of types this site does not offer are dropped and listed; nothing applies until "Publish".

**Configurable parameters.** The `capacity.*` parameters are proposed for a new [02 §16] subsection (Q-1). They are seeded; once CFG-03 open question 11 is settled, a `platform_admin` changes them through CFG-03 (CFG-03 BR-28) within these ranges, audited. Site settings are changed by a `centre_admin` covering the site, through drafts and exceptions.

| Parameter or setting | Default | Who can change (range) |
|---|---|---|
| `capacity.generation_horizon_days` (proposed) | 120 days | `platform_admin` (120-365: never below the 120-day maximum of `appointment.booking_window_days`, ONB-05) |
| `capacity.pool_release_hours_before` (proposed) | 24 hours | `platform_admin` (1-168); each pool may override it with "Never" or 1-168, set by the `centre_admin` |
| `capacity.exception_max_range_days` (proposed) | 60 days | `platform_admin` (7-120) |
| `capacity.closure_exception_max_days` (proposed) | 3 days | `platform_admin` (1-7) |
| `capacity.observance_reminder_days` (proposed) | 21 days | `platform_admin` (7-60) |
| Slot length and first-donation PL slot length (site) | `donation_type.<token>.slot_minutes`, `donation_type.plasma.first_donation_slot_minutes` [01 §2.2] (CNF-02) | `centre_admin` (15-240, multiples of 5; first-donation PL not below PL); national values by `platform_admin` in CFG-03 with RBTC sign-off (CFG-03 BR-6) |
| Arrival window and donors per window (simple row) | 60 minutes; donors have no seed | `centre_admin` (30, 60, 90, 120, 180 or 240 minutes; 1-60 donors) |
| Walk-in share (site and type) | 25% (proposed, Q-4) | `centre_admin` (0-100%) |
| Replacement, pledge and, from V1, event pool (site and type) | 0 places | `centre_admin` (0-500) |
| "May also use general places" (per pool) | Yes | `centre_admin` |
| "Donor bookings need centre approval" (site and type) | Off | `centre_admin` |
| Read only: `centre_settings.schedule_ahead_max_days`, `appointment.booking_window_days`, `appointment.min_lead_hours` (ONB-05); `appointment.short_notice_hours`, `appointment.request_response_hours` [02 §16.4]; `site.reopen_window_days` [02 §16.7] | As their owners set | — |

## 7. Data

Visibility: **E** the `centre_admin`s covering the site; **R** `centre_registrar`s whose scope covers the site; **P** donors and the public, only through the APT-01, APT-02 and PUB-03 readers named. SCH-01 holds no donor or patient data except the chair assignment of a booking, and its counts never name a person.

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Site | ONB-03 site | System | One setup per site (BR-1) | E, R |
| Draft | Base version; last saved by and at | System | One per site; a stale save or publication is refused (BR-4) | E; the staff identity is personal (section 10) |
| Version | Number in sequence per site; applies from (a date, or "Now" with its time); label; author; publication time; snapshot of mode, slot lengths, rows or chairs and lines, pools and approval flags | System | BR-4 | E, R |
| Mode | `simple` or `chair` (proposed) | To publish places | BR-6 | E, R |
| Slot lengths | Minutes per type; PL first-donation length | Per type in the setup | 15-240, multiples of 5; first-donation PL not below PL (BR-5) | P as the visit length |
| National-default marker | Type; old value; new value; date | System | BR-5 | E, R |
| Approval flag | Yes or no per type | Yes | BR-18; GRN and MCA always staff-booked | E, R |
| Simple row | Type; weekdays; "All reception hours" or HH:MM-HH:MM; arrival window in minutes; donors per window | Yes | Window 30, 60, 90, 120, 180 or 240; donors 1-60; no overlap per type (BR-7) | E, R |
| Chair | C01-C60; name; kind; types | Yes | Name 2-40 characters, unique after LOC-02 folding; `donor_chair` or `apheresis_device`; types a non-empty subset of the kind's (BR-9) | E, R; never P |
| Chair line | Chair; weekdays; from-to; type; chair time; set-up time | Yes; set-up defaults to 0 | 10-240 and 0-60 minutes, multiples of 5; no overlap per chair (BR-10) | E, R |
| Pools | Walk-in share; replacement, pledge and (V1) event places; "May also use general places"; release ("Never" or hours) | Yes | 0-100%; 0-500; 1-168 hours (BR-13) | E, R |
| Exception: kind and dates | `closed`, `changed_hours`, `evening_session`, `capacity_change` or `online_booking_paused` (proposed); first and last date; weekdays | Yes | Today to 365 days ahead; range limits of BR-20 | E, R; dates P |
| Exception: hours | Intervals on the five-minute grid; last arrival time; daytime option | Per kind | BR-20 (a) to (c) | E, R, P |
| Exception: places | Types; from-to; "Template" or "Own places"; donors per window and window; chairs out of use; temporary lines; pool sizes; "Walk-in only" | Per kind | BR-20 (d), BR-21 | E, R; walk-in bands shown in SCH-03 |
| Exception: reason and texts | `centre_cancellation` code; staff note up to 500 characters, 10-500 with `other_operational_reason`, without personal data | Code for `closed` | CFG-07 BR-8 | Label, times and the reason's public text P (APT-01); note E, R only |
| Exception: provenance | Source (centre, SCH-04, V1 shortage link); label; "Overridden" marker; entered-from-paper flag, paper reference of up to 40 characters, real start time and entering staff member | System; paper fields when back-entered | BR-20, section 8 | E, R |
| Slot (derived) | Site; date; start; end; type; places; withheld; bookings per pool; free places per pool; over-capacity count; source version or exception; display (arrival window, start time, evening session, walk-in band) | System | BR-8, BR-11, BR-14 | Counts only; read by APT-02, APT-01, SCH-03, RPT-01 |
| Chair assignment (derived) | Booking reference; chair; hold end time | System | BR-12, BR-24 | Tied to a person's booking, so personal; staff only (SCH-03); never P; kept and deleted with the appointment (APT-02) |
| Impact record | Change; counts per date, category and pool; options chosen; SCH-04 hand-off reference; actor; time | System | BR-25 | E, R |
| Release record | Site; date; type; pool; places; time | System | BR-17 | E, R; RPT-01 |

**Reference data:** SHD-03 types, flags and the BR-6 offer check; the slot defaults of [01 §2.2]; the CFG-03 calendar (days off, moved working days, week patterns, regional scope, the Ramadan observance period); ONB-02 hours and last arrival times; ONB-05 policy, booking window, holiday reception and opt-in types; ONB-03 sites and states; ONB-04 scopes; the CFG-07 `centre_cancellation` codes; CTR-05 policy.

**Seeded data at MVP:** the CFG-03 seed (the 2026 and 2027 calendars with Islamic dates estimated; the [01 §2.2] slot defaults); SHD-03 version 1; the CFG-07 codes above, with `reception_hours_changed` and `capacity_reduced` still proposed (Q-2); the `capacity.*` parameters and site seeds of section 6. Every SCH-01 editor ships at MVP.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two `centre_admin`s edit one draft | The later save or publication is refused: "Changed by NAME at HH:MM; reload" (BR-4) |
| E-2 | A donor books an affected date while the impact dialog is open | Counts refreshed at the commit and asked again (BR-25) |
| E-3 | Two donors take the last place at once | First commit wins; the other sees the next free times (BR-16) |
| E-4 | Capacity at a walk-in or intent site | Planning figures only; intents are never refused because of it (BR-3) |
| E-5 | "Slots" chosen in ONB-05 with no capacity | ONB-05 BR-11 warning and Task; no free times; walk-ins accepted (BR-30) |
| E-6 | Site leaves "Slots" with future bookings | Kept; no new slots; versions kept for a return (BR-26) |
| E-7 | Opt-in type disabled with bookings | Kept and listed by SHD-03 BR-6; no new slots of it; its slot length is kept for a re-enablement (BR-5, BR-23) |
| E-8 | National slot default changes | Saved values kept; chip and Task; "Reset" optional (BR-5) |
| E-9 | CFG-03 adds a day off on a date with bookings | Free places disappear; bookings stay, shown as "N bookings on days off", until the centre acts (BR-26) |
| E-10 | Next year's calendar not approved | Recurring and estimated entries apply (CFG-03 BR-23) |
| E-11 | Moved working day at a five-day site; a six-day site on the same Saturday | Five-day: hours and template of the weekday worked as; six-day: its own Saturday (BR-19; CFG-03 BR-22) |
| E-12 | Ramadan dates move after evening sessions exist | Labels follow; Task lists sessions now outside; nothing changes by itself (BR-22) |
| E-13 | Evening session past midnight; a range above `capacity.exception_max_range_days`; an all-day closure above `capacity.closure_exception_max_days`; an exception including a date an ONB-03 closure covers; two hours exceptions on a date | Refused, naming the rule; long closures go through ONB-03 (BR-20) |
| E-14 | Same-day power cut with donors checked in | They finish; today's remaining bookings and not-yet-arrived intents go to SCH-04 (BR-25 (a)) |
| E-15 | A closure removes the day's only interval while intents exist | Intents cancelled through SCH-04 with alternatives, never `walk_in_intent.lapsed` |
| E-16 | Pools larger than a short day's places | Cut in the order replacement, pledge, event, with a warning (BR-14) |
| E-17 | Replacement or pledge pool full | General places where allowed, else other dates; walking in is always possible (BR-16) |
| E-18 | Booking linked to a replacement request and carrying an event code (V1) | Replacement pool (BR-15) |
| E-19 | Request rejected after its invitees booked replacement places | Bookings stay in the replacement count; SCH-03 shows their link (BR-15) |
| E-20 | Booking cancelled after its pool released | The place goes to general places (BR-17) |
| E-21 | First-time plasma donor at a chair site; ledger lacks old plasma history | Longer hold; late chair-times not offered; staff may unmark "First plasma donation" (BR-12, Q-9) |
| E-22 | Approval-required booking with no free place at acceptance | Cannot be accepted; declined with alternatives or lapses (BR-18) |
| E-23 | GRN or MCA lines | Never offered to donors; staff book them (BR-18) |
| E-24 | Line with a type the chair cannot serve; overlapping lines or rows | Refused, naming the conflict (BR-7, BR-9, BR-10) |
| E-25 | Reception with a lunch break | Rows and lines clipped per interval; no slot crosses the break (BR-8, BR-11) |
| E-26 | Mode switch with bookings at times the new grid lacks | Counted in the containing slot; excess under BR-25 (BR-24) |
| E-27 | Version due to start inside a temporary closure | Starts anyway; slots from the reopen date (BR-4, BR-19) |
| E-28 | Centre suspended; centre or site closed | Read-only apart from protective closures in suspension; nothing bookable; Scheduled items cancelled at closure (BR-1) |
| E-29 | CFG-06 booking switch off in the region | Slots computed, booking blocked, nothing changes state (BR-23) |
| E-30 | Private plasma centre under `OD-04` | No capacity editor; hours exceptions only (BR-1) |
| E-31 | Non-public hospital blood department site on "Slots" | Not listed; its slots are reached through request contexts and staff (ONB-03 BR-5) |
| E-32 | A compromised `centre_admin` account removes all capacity | Bookings kept by default; cancelling needs a step-up; other administrators told (BR-25, BR-28) |
| E-33 | Fake requests used to take replacement places; donors hoarding bookings | Pool size caps the daily effect; REQ-01 and SAF-03 rate limits; one open appointment per time [02 §6.3 inv. 1]; SAF-04 reliability from V1; the centre may cancel through SCH-04 |
| E-34 | SCH-04 or NTF-01 unavailable at a commit with a hand-off | "Not saved, try again"; nothing published or cancelled (BR-25) |
| E-35 | Device clock in another time zone | Platform time in Asia/Tashkent, labelled "Tashkent time" [02 §1.6 R-5] |
| E-36 | Regional day off, for example in Qoraqalpog'iston Respublikasi | Applies only to sites in that region (BR-19) |
| E-37 | A site-limited `centre_admin` opens or copies the capacity of a site outside its list | Not listed; "Copy capacity from another site" offers only its sites; a direct attempt is refused (BR-1, BR-31) |
| E-38 | Platelets at a simple site with one apheresis device | A row of 1 donor per 120-minute window, never 1 per hour (BR-7) |
| E-39 | Slot length longer than an interval, for example PLT 120 minutes in a 90-minute evening session | No slot of that type there; S3 warns "No PLT slot fits on DD.MM.YYYY" (BR-8, BR-11) |
| E-40 | Walk-in share 100%, or pools leaving no general places | Donors see no free time of that type; staff may still book today and pooled donors their pools; S1 warns; ONB-05 BR-11 Task raised only if no type is donor-bookable (BR-13, BR-30) |
| E-41 | A slot with fewer places than its walk-in share | The remainder goes to the next slots in time order that have room (BR-14) |
| E-42 | A pool cut below the bookings already counted in it | Nothing cancelled and no dialog; the extra bookings count in general places (BR-24) |
| E-43 | An `appointment.requested` timed inside a new closure | Declined through SCH-04 with the closure's reason and alternatives, in the same commit (BR-25 (a)) |
| E-44 | Power returns at 12:00 during a closure until 13:00 | "End now" reopens 12:00-13:00; cancelled plans stay cancelled; donors told under BR-25 (d) get the restored hours (BR-20, BR-25 (e)) |
| E-45 | An ONB-03 temporary closure committed over dates with exceptions | The closure wins on its dates; S4 marks the exceptions "Overridden"; their dates outside the closure still apply (BR-19, BR-20) |
| E-46 | A closed site re-opened within `site.reopen_window_days` | The version in force at closure applies again; the Scheduled version and exceptions the closure cancelled do not return (BR-1) |
| E-47 | Power cut at a suspended centre | A "Closed" exception is still possible as a protective action; SCH-04 cancels the plans in it (BR-1, Q-11) |
| E-48 | Onboarding abandoned (`centre: onboarding → listed`) | Draft sites are discarded with their setups (BR-1) |
| E-49 | SHD-05 ledger unreadable at a plasma booking at a chair site | Treated as a first plasma donation, never shorter (BR-12) |
| E-50 | "First plasma donation" marked after booking while the chair's next chair-time is booked | That booking moves to another free chair; if none, the slot shows over capacity (BR-12, BR-27) |
| E-51 | A chair removed in a new version while it holds bookings | Re-assigned in booking order; the rest are counted over capacity under BR-25 (b) (BR-9, BR-24) |
| E-52 | "Now" publication while a version is Scheduled | Asked to keep it (default) or cancel it; S3 lists what the Scheduled version will undo (BR-4) |
| E-53 | Copying capacity from a site that offers a type this site does not | That type's rows, lines and pools are dropped and listed (BR-31) |
| E-54 | Paper closure back-entered after the day's close-out was signed | Refused; absent donors' no-shows are corrected under the DNR-04 and SCH-03 reversal rules (BR-20; [02 §6.1]) |
| E-55 | Evening session on a public holiday, daytime "As usual", at a site closed on holidays | Evening interval only (BR-19 (c)) |
| E-56 | Partial closure 11:00-12:00 inside 08:00-16:00 | Intervals 08:00-11:00 and 12:00-16:00; no slot crosses the gap (BR-19 (c)) |
| E-57 | A pool released before an hours exception moves the opening later | The release stays run; no second release (BR-17) |
| E-58 | Approval turned on with existing bookings, or off with requests pending | Bookings unchanged; pending requests stay for a staff decision or lapse (BR-18) |
| E-59 | Exception set beyond the generation horizon | Stored as Scheduled; applied when generation reaches its dates (BR-20, BR-23) |
| E-60 | SCH-04 cancels a whole afternoon session | SCH-04 records the matching "Closed" exception in the same commit, so no new booking lands there (BR-26, Q-14) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Edit, preview, publish, exceptions | Saved only when confirmed, else "Not saved, try again" (DP-1); counts refreshed at the commit | Waits; the version in force keeps governing | None needed | Done online; nothing back-dated (BR-4) |
| Same-day closure or shorter hours | The portal on a phone over mobile data | Sign at the door; the `centre_registrar` phones the day's arrivals from the morning's watermarked SCH-03 printout | Handwritten notice with the hours or another site; the time noted in the Regulation 2556 daily donor log (DP-5) | "Closed" exception back-entered with its real start and paper reference, marked "entered from paper" (BR-20; DP-6, DP-9), before the close-out; its plans handed to SCH-04 as centre cancellations, never `appointment.no_show` or `walk_in_intent.lapsed`; after a signed close-out, corrections follow DNR-04 (E-54) |
| Reopening after the cause is fixed | "End now" from a phone | Door sign changed; callers told to come | Time noted in the daily donor log | "End now" entered when back online; nothing cancelled returns (BR-25 (e)) |
| Desk answers "is there a free time?" | Last loaded S5 or SCH-03 view with its time | Callers told to walk in, which is always accepted | The morning's S5 printout of free places for today and tomorrow, counts only, watermarked | Phone bookings noted on it are entered as staff-created bookings with the paper reference; a place taken meanwhile leaves them over capacity, kept (BR-16, BR-27) |
| Midnight generation, version and exception starts, pool releases | Run by the platform | Run on return in time order; due releases applied at once | None | Bookings made meanwhile are checked at their commit (BR-16) |
| Hand-off to SCH-04 | Part of the commit | Not possible; the change waits | Phone calls from the printout for same-day cases | As SCH-04 |

## 9. Notifications and integrations

Messages go through NTF-01 with NTF-03 templates: staff messages by the staff bot (ONB-06) and portal Task; donor messages by bot with SMS fallback, in GSM-7 Latin unless the donor chose Cyrillic [00 §5.1 MS-4]; cascades override all of them [00 §5.1 MS-6], and the class is a floor that NTF-02 preferences and SHD-08 quiet hours may only tighten (MS-8). Exception labels and reason texts on venue pages are `public` content that APT-01 and PUB-03 render; they are not sent. SCH-01 sends no `health` message.

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Notes |
|---|---|---|---|---|---|---|---|
| Hours changed for your planned day | BR-25 (d), (e) | Donors with `walk_in_intent.declared` or `walk_in_intent.expected_today`, or a pledge visit without a booking, at the site on that date | `personal` | T | Bot, SMS fallback; inbox from V1 (NTF-04) | At the commit; one per donor, date and commit; held until quiet hours end (SHD-08) unless the date is today or tomorrow | Site, date, new hours and the reason's public text; nothing about health or a patient [00 §5.1 MS-3] |
| Plans cancelled, with alternatives | BR-25 (a), (b) | Donors | `personal` | T | As SCH-04 | As SCH-04 | Sent by SCH-04, not by SCH-01 |
| Capacity published or changed | BR-4, BR-20, BR-28 | Other `centre_admin`s covering the site; the site's `centre_registrar`s | `personal` | T | Staff bot (ONB-06), portal | At the commit; one per commit | What changed, from when, impact counts and decisions |
| Plan evening sessions | BR-22 | `centre_admin`s of centres in `centre.active` with a public site in `site.active` | `personal` | T | Task, staff bot | Once per centre and observance period, `capacity.observance_reminder_days` before the expected start | Dates marked "expected" until announced |
| Evening sessions outside the Ramadan period | BR-22 | `centre_admin`s covering the sites | `personal` | T | Task | When CFG-03 moves the period | Exceptions listed |
| National slot length changed | BR-5 | `centre_admin`s covering sites whose setup holds the type | `personal` | T | Task | When the CFG-03 change takes effect; one per centre and change | Old and new value; "Reset" link |
| Proposed capacity; unused extra capacity (V1) | BR-29 (a) | `centre_admin`s covering the site | `personal` | T | Task, staff bot | On proposal; when the shortage closes or expires | Shortage reference |

**Calls:** ONB-02 (hours), ONB-03 (sites, states, closures), ONB-04 (scopes), ONB-05 (policy, window, holiday value, opt-in types), SHD-03 (types, flags, BR-6), SHD-05 (first plasma donation), CFG-03 (calendar, slot defaults), CFG-07 (reasons), CTR-05, CFG-06, SCH-04 (hand-offs), ACC-05 (step-up), LOC-02, LOC-03, NTF-01, NTF-03, PRV-03. **Read by:** APT-01, APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04, REQ-05, RSP-03, RSP-04, MOD-01 and MOD-06 (free places at a donation site, counts only), ONB-01 (CL-7), ONB-03 (BR-7), ONB-05 (BR-11), CFG-03 (preview counts), PUB-03, RPT-01, RPT-05; from V1 SCH-02, SCH-05, SCH-06, APT-08, OUT-03, CNT-05, SHD-07, CTR-03.

## 10. Permissions and privacy

- **Rights** as section 3 sets out, from [00 §4.6] M32, with site-limited `centre_admin`s confined to their sites (ONB-04 BR-1 (b)); platform roles have none at MVP (Q-6). Safeguards: a second factor [00 §4.7 SG-4], the undertaking (SG-5), scope at every action (SG-6), the CTR-05 policy and CFG-06 switches above every role (SG-7), a second confirmation and step-up before plans are cancelled (BR-25), and count-only, watermarked printouts (SG-8).
- **Data, legal basis and operators** [00 §5.4 LC-8], under `OD-14`:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Capacity setups, versions, chairs, pools, exceptions, slot counts | Organisation data and aggregates, not personal | Platform agreement accepted by the authorised signatory (PRA-03) | Centre for content; platform for publication and generation | For the life of the site, then while reports or audit entries refer to them; PRV-04 sets the period from V1 |
| Staff identities in drafts, history, Tasks and audit | Personal, ordinary | Staff undertaking and platform agreement, a contract ground of Personal Data Law ZRU-547 (2019) Art. 18 as the research reports it (unverified; owner: legal) | Platform | PRV-03; PRV-04 from V1 |
| Donor contact and plan behind "Hours changed for your planned day" | Personal, ordinary | Performance of the plan the donor made under the platform terms (same ground) | Platform | NTF-01 delivery log |
| Chair assignment of a booking | Personal; health-derived, because its hold end can reveal a first plasma donation | The booking's basis (APT-02) and PRV-01 under `OD-09` | Platform, as for the booking | Kept and deleted with the appointment |
| Whether a donor has a centre-recorded plasma donation (BR-12) | Special (health) data, ZRU-547 Art. 25 | Read inside APT-02 and SCH-03 under their basis (PRV-01, `OD-09`); SCH-01 keeps only the hold end | Centre, as operator of medical records | Not kept by SCH-01 |

- **No health data on SCH-01 screens.** Counts never name anyone and booking-level views, including chair assignments, stay in SCH-03 under PRV-02, so SCH-01's screens do not engage the medical secrecy of Health Law 265-I Art. 45. SCH-01 asks for no consent of its own.
- **Audit events** (BR-28; PRV-03): draft saves, publications, Scheduled-version cancellations, exceptions, early ends, withdrawals, copies, impact decisions with their SCH-04 references, pool releases, protective actions in suspension and back-entries from paper.

## 11. Localization and regional notes

- Working labels (proposed; final through LOC-03 and, from V1, CFG-04): capacity (sig'im / мощность приёма); simple mode (oddiy rejim / простой режим); chair-level template (kreslolar bo'yicha haftalik jadval / недельный шаблон по креслам); chair (donor kreslosi / донорское кресло); apheresis device (aferez apparati / аппарат для афереза); arrival window (kelish oralig'i / окно прибытия); walk-in pool (yozilmasdan keluvchilar uchun joylar / места для пришедших без записи); replacement pool (o'rnini to'ldiruvchi donorlar uchun joylar / места для замещающих доноров); pledge pool (va'da bergan donorlar uchun joylar / места для доноров по откликам); evening session (kechki qabul / вечерний приём); Ramadan evening session (Ramazon oyidagi kechki qabul / вечерний приём в Рамадан); "Online booking paused" (onlayn yozilish to'xtatilgan / онлайн-запись приостановлена); "Walk-in only" (faqat yozilmasdan / только без записи).
- Times are Asia/Tashkent on the 24-hour clock and a five-minute grid, dates DD.MM.YYYY and week grids Monday-first [03 §9]; an arrival window reads "09:00–10:00" in every locale, and counts follow the locale's number format [03 §9].
- The staff screens and Tasks come in uz-Latn, uz-Cyrl, ru and en at MVP [03 §8]; Karakalpak arrives with LOC-04 (V1).
- Week patterns (five-day or six-day) follow ONB-05 BR-34 and CFG-03 BR-22, and regional days off apply by the site's region [03 §3]; whether decrees distinguish the two patterns is (unverified; owner legal).
- Ramadan (about 08.02-09.03.2027, estimated [03 §10], [03 U12]) brings evening sessions after the fast is broken, and copy never gives a religious ruling [03 §13]. Donor Week in the second week of each month and 14 June [03 §10] are typical capacity-change dates.
- Chair names are staff-only free text in any script and fold across scripts for uniqueness (LOC-02). Donor SMS use GSM-7 Latin unless the donor chose Cyrillic [03 §5].

## 12. Analytics and success metrics

- **Events** (no personal data): `capacity_draft_saved`; `capacity_published` (mode, types, places per week per type, pools, lead days, impact counts, option chosen); `capacity_publish_refused` (reason); `capacity_stopped`; `capacity_scheduled_cancelled`; `capacity_copied` (types dropped); `slot_exception_created` (kind, days, walk-in band, source, shortage link from V1); `slot_exception_withdrawn`; `slot_exception_ended_early`; `slot_length_reset`; `pool_released` (type, pool, places, hours before opening); `slots_generated` (daily places and withheld places per site and type); `over_capacity_kept` (count); `slot_hold_extended` (count only); `slot_taken_race` (reported by APT-02 and SCH-03).
- **KPIs:** G1 to G6; utilisation (booked ÷ offered places) per site, type and weekday; withheld walk-in places against walk-ins checked in (DNR-01); pool places taken before release; bookings kept over capacity per 1,000 bookings; short-notice centre cancellations caused by SCH-01 per 1,000 bookings; days from an ONB-05 "Slots" decision to the first version; attendance at evening sessions during the Ramadan period; closures ended early and their median duration.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, E-28, E-30 | Centre A suspended with a version Scheduled from 13.11.2026; a private plasma centre under `OD-04`; a `centre_registrar` scoped to site S | Each opens S1 and tries to edit; 00:00 on 13.11 passes | A offers only "Add exception" (Closed) and "Cancel scheduled version", its version turns In force and no slot is bookable; the plasma centre sees only hours exceptions; the registrar sees S with no "Edit draft" |
| AC-2 | BR-2, BR-3, E-4, E-5 | Site S on "Walk-in intent plus walk-in" with WB 4 per hour giving 36 places on 12.11.2026, no intent cap and 36 intents; site T on "Slots" with no version | A donor declares a 37th intent at S; a donor opens T in APT-02 | The intent is accepted, S5 shows 36 places as planning figures and APT-02 offers S no slot; T shows no free times, its S1 warns "No capacity in force", and both sites accept walk-ins |
| AC-3 | BR-4, E-1 | Admin A opened S's draft at 10:00 and admin B saved it at 10:05; version 4 Scheduled from 01.12.2026 | A saves; A reloads and publishes from 15.11.2026 | The first save is refused "Changed by B at 10:05; reload"; the dated publication warns and replaces version 4; past dates are not offered |
| AC-4 | BR-4, BR-25 (c) | 20 bookings at S between 20.11 and 30.11.2026 | "Stop offering slots from 20.11" is published | The dialog counts 20 over capacity with "Keep them" preselected; no slot is offered from 20.11; the 20 bookings stay; slot lengths, chairs and pools remain |
| AC-5 | BR-5, E-8 | S holds PL 75 minutes copied from the catalogue | CFG-03 sets `donation_type.plasma.slot_minutes` to 80 | S and APT-01 keep 75; S1 shows "National default changed: 75 → 80 min"; the `centre_admin`s covering S get a Task; after "Reset" and publication APT-01 shows 80 |
| AC-6 | BR-6, BR-24, E-26 | Simple WB with a booking in the 09:00–10:00 arrival window on 02.12.2026 | A chair version from 01.12 with 20-minute WB chair-times at 08:50 and 09:10 on two chairs is published | The booking keeps 09:00 and counts in the 08:50 slot; a third booking there would be over capacity and shown in the dialog |
| AC-7 | BR-7, BR-8, E-25 | Monday hours 08:00-12:00 and 13:00-16:30, last arrival 16:00; WB slot length 60; a row WB Monday-Friday, all reception hours, 8 per hour | Slots are generated for Monday 16.11.2026 | Arrival windows 08:00, 09:00, 10:00, 11:00, 13:00, 14:00 and 15:00 with 8 places each and 16:00–16:30 with 4; none crosses 12:00-13:00 |
| AC-8 | BR-7, BR-9, BR-10, E-24 | Two WB rows covering Monday 09:00-10:00; a PL line on donor chair C01; two lines of device C03 overlapping on Tuesday; a new chair "Кресло 2" beside C02 "Kreslo 2" | Each is saved | Each is refused, naming the row, the chair kind, the line or the name |
| AC-9 | BR-11 | Tuesday hours 08:00-16:00; PLT slot length 120; device C03 line PLT 09:00-15:00, chair time 120, set-up 15 | Slots are generated for Tuesday 17.11.2026 | PLT slots at 09:00 and 11:15 with one place each; 13:30 is not generated because it would end at 15:30 |
| AC-10 | BR-12, E-21 | Device C04 line PL 09:00-14:00, chair time 75; PL slot lengths 75 and first-donation 90; hours 08:00-16:00 | A donor with no centre-recorded plasma donation books 09:00; then a returning plasma donor and a second first-time donor look | C04 is held until 10:30, so its 10:15 is not free; the returning donor is offered 11:30 and 12:45; the first-time donor is offered 11:30 but not 12:45, whose hold would end at 14:15 |
| AC-11 | BR-13, BR-14, E-16 | WB on 12.11.2026 with 10 arrival windows of 4 places; walk-in share 25%; replacement pool 8; pledge pool 30 | Sizes are computed | One place withheld in each arrival window (10); replacement 8; pledge cut to 22; general 0; S3 warns "Pledge pool cut on 12.11.2026" |
| AC-12 | BR-15, E-18, E-19, E-33 | A booking through a replacement request's family code; a booking serving a pledge visit of another request and carrying a V1 event code; 6 invitee bookings of a replacement request | The bookings commit; the request is then rejected | The first counts in the replacement pool, the second in the pledge pool; the 6 stay in the replacement count, SCH-03 shows their link, and only the centre can cancel them through SCH-04 |
| AC-13 | BR-16, E-17 | On 13.11.2026 the replacement pool is full and may use general places, which are free; the pledge pool is full and may not | An invitee and a pledged donor try 13.11 | The invitee is booked in general places; the pledged donor is refused with the next dates and told walk-ins are welcome |
| AC-14 | BR-16 | Tomorrow's 09:00 WB slot has 4 places, 1 withheld, 3 booked | A donor tries it in APT-02 and the `centre_registrar` tries a staff-created booking today; at 07:30 the next day the registrar books a caller for it | The donor sees 09:00 as full and today's staff booking is refused; the next morning's staff-created booking takes the withheld place |
| AC-15 | BR-16, E-3 | One free place at 10:00 | Two donors commit within the same second | One is booked; the other sees "This time has just been taken" with the next free times |
| AC-16 | BR-17, E-20 | Replacement pool 6 with 2 used on 13.11.2026; the date's first interval starts at 08:00; release 24 hours | 08:00 on 12.11 passes; one of the two is then cancelled | 4 places become general at 08:00 on 12.11; the cancelled place goes to general places |
| AC-17 | BR-17 | Pledge pool 4 with release "Never" | General donors fill 13.11 | The 4 pledge places are never offered to them; walk-ins and check-ins are unaffected |
| AC-18 | BR-18, E-22, E-23 | PLT needs centre approval; GRN lines exist | A donor asks for PLT on 14.11 and the registrar accepts; a second request arrives with no PLT place free; a donor looks for GRN | The first is `appointment.requested` holding no place, then booked into its slot; the second cannot be accepted and is declined with alternatives or lapses after `appointment.request_response_hours`; GRN is never offered to donors |
| AC-19 | BR-19 | Monday 08.03.2027 is a CFG-03 day off; site A is closed on public holidays, site B open; site C has a changed-hours exception 10:00-14:00 | Slots are generated | A has none; B has Monday's hours and template; C has only 10:00-14:00 with Monday's template clipped |
| AC-20 | BR-19, E-11 | A Saturday recorded as a five-day moved working day worked as Monday; five-day site F without Saturday hours; six-day site X | Slots are generated for that Saturday | F uses Monday's hours and template; X uses its own Saturday |
| AC-21 | BR-20, E-13 | A 75-day capacity change; an evening session 21:00-00:30; a closed exception including a date of an ONB-03 closure; changed hours and a closure on one date | Each is saved | Each is refused, naming the rule it breaks |
| AC-22 | BR-20 (a), BR-25 (a) | Closed all day on 20.11.2026 for `equipment`, with 12 bookings, 5 intents and 2 pledge visits without a booking | The `centre_admin` publishes | Counts per date without names; after the second confirmation and step-up one commit has SCH-04 cancel the 12 appointments and 5 intents with `centre_cancellation.equipment` and tell the 2 pledged donors, all with alternatives; 20.11 has no slot; APT-01 shows "Closed" with the reason's public text |
| AC-23 | BR-25 (a), E-14, E-15 | At 10:15 the power fails; 3 donors are checked in; 8 bookings and 4 not-yet-arrived intents remain today | "Closed" from 10:15 to the end of the day is published | The 3 attendances continue; the 8 bookings and 4 intents go to SCH-04 with `centre_cancellation.utility_failure`, flagged short notice for RPT-01; none becomes `appointment.no_show` or `walk_in_intent.lapsed` |
| AC-24 | BR-25 (b) | Walk-in share 0%; a version cutting WB from 8 to 6 per hour from 01.12.2026; 7 bookings at 09:00 on 03.12 and 8 on 10.12 | The `centre_admin` publishes | The dialog offers "Apply from 11.12.2026", "Keep them" (preselected) and "Hand the excess to SCH-04"; "Keep them" leaves "Over capacity by 1" and "by 2", sends nothing and blocks further bookings there; the hand-off sends the 3 most recently made to SCH-04 with `centre_cancellation.capacity_reduced`, or until Q-2 `other_operational_reason` noted "Capacity changed" |
| AC-25 | BR-20 (b), BR-25 (a), (d) | Usual hours 08:00-16:00; changed hours 08:00-12:00 on 24.11.2026; 3 bookings at 14:00 and 6 intents | Published | The 3 bookings go to SCH-04 with `centre_cancellation.reception_hours_changed`, or until CFG-07 adds it `other_operational_reason` noted "Reception hours changed"; the 6 intents stay and each donor gets "Hours changed for your planned day" with 08:00-12:00 |
| AC-26 | BR-25, E-2 | The dialog shows 12 affected bookings | A donor books an affected slot before the commit | The commit shows 13 and asks again |
| AC-27 | BR-25, E-34 | SCH-04 is unavailable | A closure with bookings is published | "Not saved, try again"; no exception, cancellation or message exists |
| AC-28 | BR-21, BR-22, E-12 | CFG-03 Ramadan period 08.02-09.03.2027, estimated; an evening session 19:00-22:00 on those dates, daytime as usual, with own places of WB 6 per hour; walk-in share 25% | Slots are generated; CFG-03 then moves the period to 09.02-10.03 | Evening arrival windows 19:00, 20:00 and 21:00 with 6 places each and walk-in places withheld under BR-14, labelled "Ramadan evening session"; after the move 08.02 reads "Evening session", the `centre_admin`s get a Task and no exception changes |
| AC-29 | BR-22 | Ramadan expected from 08.02.2027; `capacity.observance_reminder_days` 21 | 18.01.2027 begins | Every `centre_admin` of a centre in `centre.active` with a public active site gets "Plan evening sessions", dates marked "expected" |
| AC-30 | BR-20, BR-21 | Usual Monday hours 08:00-16:00 with a simple row on "All reception hours"; changed hours 08:00-19:00 on 14.06.2027 whose added time has own places of 10 per hour marked "Walk-in only" | Slots are generated; a donor opens APT-02 | 08:00-16:00 keeps the template; 16:00-19:00 adds 30 walk-in places shown in S5 and SCH-03 and offered to nobody; APT-01 shows the longer hours |
| AC-31 | BR-20 (e) | Online booking paused for WB on 25.11.2026, with 5 bookings | A donor in APT-02, a pledged donor in RSP-03 and a `centre_registrar` try 25.11 | The two donors see no WB time on 25.11; the registrar can book; the 5 bookings are unchanged; APT-01 notes the pause |
| AC-32 | BR-23, E-29, E-35 | Horizon 120 days; a "Walk-in only" site with a version; a suspended centre; CFG-06 donor booking off in one region; a donor whose phone uses another time zone | 00:00 passes; the donor opens APT-02 | The date 120 days ahead gains slots at every site with a version with places, bookable only at "Slots" sites of active centres; the suspended centre offers none; in the switched-off region slots exist, booking is blocked and nothing changes state; times show as Tashkent time |
| AC-33 | BR-26, E-9 | CFG-03 approves 30.12.2026 as an additional day off; site S, closed on holidays, has 9 bookings and 30 free places that day | The calendar is approved | The 30 free places disappear; the 9 stay counted and S1 shows "9 bookings on days off"; the CFG-03 Task carries the counts; a changed-hours exception reopens the date with its template, or SCH-04 cancels |
| AC-34 | BR-26, E-6, E-7 | 40 future bookings at S; ONB-05 moves S to "Walk-in intent plus walk-in" from 01.12.2026; PL disabled at S with 3 bookings | Both take effect | No new slot from 01.12 and the 40 stay counted; PL offers no new slot and its 3 stay, listed by SHD-03 BR-6; versions and the PL slot length remain for a return |
| AC-35 | BR-27 | A slot over capacity by 1 | One of its bookings is cancelled | The freed place absorbs the excess and the slot shows no free place |
| AC-36 | BR-28, E-32 | Admin A publishes a version without places over 40 bookings | A commits with "Keep them", then tries to hand them to SCH-04 | The audit holds values before and after; the other `centre_admin`s covering the site and its registrars are told with counts; the hand-off needs the second confirmation and a step-up code |
| AC-37 | BR-29 (V1) | An active centre shortage for O RhD-negative proposes 8 extra WB places a day on 15.11-17.11.2027 | The `centre_admin` publishes it; the shortage is closed on 16.11 with 5 places unused on 17.11 | Proposed becomes In force; a Task lists the 17.11 exception to keep or withdraw |
| AC-38 | Degraded: same-day closure | A paper closure from 09:00 is back-entered at 14:00 with its paper reference, before the close-out | Saved | "Entered from paper" with a 09:00 start; plans from 09:00 handed to SCH-04 as centre cancellations, never no-shows or lapses |
| AC-39 | BR-16, BR-27, degraded free-time printout | A phone booking for 11:00 noted on the morning printout while the portal was down; the place was booked online meanwhile | It is entered as a staff-created booking with the paper reference | Accepted and kept over capacity by 1, shown in S5 and SCH-03 |
| AC-40 | E-31 | A non-public hospital blood department site on "Slots" with a replacement pool | A donor searches the finder; an invitee opens the family link | The site is not listed; the invitee is offered its replacement places |
| AC-41 | E-27 | A version Scheduled from 01.12.2026 at a site temporarily closed from 25.11 to 05.12 | 00:00 on 01.12 and 06.12 pass | The version is In force from 01.12; slots appear from 06.12 |
| AC-42 | E-10, E-36 | The 2027 calendar unapproved on 01.01.2027; a regional day off in Qoraqalpog'iston Respublikasi | Slots are generated | Recurring and estimated entries apply; only sites in that region lose the day |
| AC-43 | BR-1, BR-31, E-37 | Station R with sites 01 and 02; a site-limited `centre_admin` H whose list is site 02 | H opens S1 and "Copy capacity from another site"; H tries to edit site 01 | Only site 02 is listed; site 01 is not offered as a source; the edit is refused |
| AC-44 | BR-7, BR-8, E-38 | Simple site; Tuesday hours 08:00-16:00; PLT slot length 120; a row PLT Tuesday 09:00-15:00 with a 120-minute window and 1 donor per window | Slots are generated for Tuesday 17.11.2026 | PLT arrival windows 09:00–11:00, 11:00–13:00 and 13:00–15:00 with one place each; S2 shows "1 every 120 minutes" |
| AC-45 | BR-20 (a), E-13 | `capacity.closure_exception_max_days` 3 | A `centre_admin` adds "Closed" all day from 23.11 to 27.11.2026, then a one-day closure with `other_operational_reason` and no note | The first is refused with "Use a temporary closure of the site" and a link to ONB-03; the second waits for a note of 10-500 characters |
| AC-46 | BR-25 (a), E-43 | PLT needs approval; an `appointment.requested` for 14:00 on 26.11.2026 | A "Closed" exception from 13:00 to the end of 26.11 for `equipment` is published after the confirmations | In the same commit SCH-04 declines the request with `centre_cancellation.equipment` and alternatives |
| AC-47 | BR-20, BR-25 (e), E-44 | On 19.11.2026 a "Closed" exception 10:15-13:00 for `utility_failure` sent 4 bookings to SCH-04, and 3 donors with intents that day got "Hours changed for your planned day" | At 12:00 the `centre_admin` chooses "End now" | No dialog opens; 12:00-13:00 is open again with its template places; the 4 cancelled bookings stay cancelled; the 3 donors are told the restored hours |
| AC-48 | BR-1, E-47, E-48 | Centre A suspended, with 6 bookings at site S this afternoon; centre B abandons onboarding with a draft site D | A's `centre_admin` adds "Closed" from 13:00 to the end of today for `utility_failure`; B moves to `centre.listed` | A's closure commits after the confirmations and SCH-04 cancels the 6 bookings; every other S1 action at A stays disabled; D and its setup are discarded |
| AC-49 | BR-1, E-46 | Site S closed on 02.11.2026 with version 4 in force, a version Scheduled from 01.12 and a closure exception on 10.12 | S is re-opened on 20.11.2026 within `site.reopen_window_days` | Version 4 applies again; the Scheduled version and the 10.12 exception stay cancelled |
| AC-50 | BR-24, E-42 | On 03.12.2026 the replacement pool is 8 with 6 replacement bookings, and general places are 20 with 15 booked | A version cuts the replacement pool to 4 | No pool dialog opens and nothing is cancelled; 4 bookings count in the replacement pool and 2 in general places, now 17 of 24; the replacement pool shows no free place |
| AC-51 | BR-12, E-49, E-50 | Devices C04 and C05 each with a PL line 09:00-14:00, chair time 75; PL slot lengths 75 and first-donation 90; on C04 a returning donor holds 11:30 and another 12:45; C05 is free at 12:45 | A donor books 09:00 while SHD-05 cannot be read; staff then mark the 11:30 donor "First plasma donation" | The 09:00 booking takes C04 and holds it until 10:30; the 11:30 hold runs to 13:00 and the 12:45 booking moves to C05; had C05 been booked, 12:45 would show "Over capacity by 1" |
| AC-52 | BR-9, BR-24, E-51 | WB donor chairs C01-C03 with 20-minute lines; on 03.12.2026 C02 and C03 hold bookings at 10:00 and C01 is free; all three hold bookings at 10:20 | A version removing C03 from 01.12 is published | C03's number stays unused; both 10:00 bookings keep a chair after re-assignment in booking order; the 10:20 slot, now 2 chairs for 3 bookings, is over capacity by 1 and the dialog offers "Keep them" or the hand-off |
| AC-53 | BR-4 (c), E-52 | Version 3 in force; version 4 Scheduled from 01.12.2026 | The admin publishes a draft "Now" | S3 asks "Keep the version scheduled from 01.12.2026?" with "Keep" preselected and lists what version 4 will undo; with "Keep", version 5 applies now and version 4 still starts on 01.12; with "Cancel it", version 4 is removed |
| AC-54 | BR-31, E-53 | Site A offers WB and PL; site B offers WB only; B's `centre_admin` covers both | B's admin copies capacity from A | B's draft gets A's mode, WB rows, WB slot length, pools and approval flag; PL rows, pools and flag are dropped and listed; nothing applies until "Publish" |
| AC-55 | BR-30 | Centre in `centre.onboarding` with preferred go-live 01.12.2026; site S on "Slots" with a version with WB places Scheduled from 01.12; site T on "Slots" with one Scheduled from 05.12 | ONB-01 computes CL-7 | S meets CL-7; T does not, so CL-7 is not "Done", and S1 at T reads "Starts after the go-live date" |
| AC-56 | BR-23 | CFG-03 lists `capacity.generation_horizon_days` | A `platform_admin` sets it to 90 | Refused: the range is 120-365 because `appointment.booking_window_days` may reach 120 |
| AC-57 | BR-13, BR-14, BR-16, E-40, E-41 | A WB row on all reception hours at 4 per hour and changed hours 08:00-10:15 with last arrival 10:00 on 25.11.2026 give arrival windows of 4, 4 and 1 places; walk-in share 50% | Sizes are computed; the share is then set to 100% | 4 withheld: 2 at 08:00, 1 at 09:00 and 1 at 10:00; at 100% all 9 are withheld, APT-02 shows no WB time on 25.11, S1 warns "Donors cannot book WB", and on 25.11 a staff-created booking may still take one |
| AC-58 | BR-19 (c), E-55, E-56 | Site X, closed on public holidays, with weekday hours 08:00-16:00; 08.03.2027 a CFG-03 day off inside the Ramadan period with an evening session 19:00-22:00, daytime "As usual", own places of WB 6 per hour; on 09.03.2027 "Closed" 11:00-12:00 for `staff_unavailable` | Slots are generated | 08.03 has only 19:00-22:00, labelled "Ramadan evening session"; 09.03 has 08:00-11:00 and 12:00-16:00, and no window crosses 11:00-12:00 |
| AC-59 | BR-18, E-58 | PLT needs centre approval at S | A pledged donor books a PLT visit through RSP-03; a `centre_registrar` creates a PLT booking for a caller; the flag is then turned off with one request pending | The pledge booking is `appointment.requested` holding no place; the registrar's is `appointment.booked`; the pending request stays for a decision or lapses after `appointment.request_response_hours` |
| AC-60 | BR-20, BR-23, E-59 | Horizon 120 days; today 24.10.2026 | A capacity change for 01.06.2027 is added; 00:00 on 01.02.2027 passes | It is saved as Scheduled with no slot yet; its places appear when 01.06.2027 enters the horizon on 01.02.2027 |
| AC-61 | BR-26, E-60 | SCH-04 adopts Q-14 | SCH-04 cancels the afternoon session 13:00-16:00 of 03.12.2026 for `staff_unavailable` | The same commit records a "Closed" exception 13:00-16:00 with that reason and source SCH-04; no new booking can land there |
| AC-62 | BR-20, E-54 | The close-out of 19.11.2026 was signed at 17:00 | At 18:00 a paper closure from 09:00 that day is back-entered | Refused with "The day is closed out"; no plan changes, and absent donors are corrected under the DNR-04 and SCH-03 reversal rules |
| AC-63 | BR-8, E-39 | PLT slot length 120; an evening session 19:00-20:30 on 16.02.2027 with own places of PLT 1 per 120 minutes | Slots are generated | No PLT window exists that evening (latest start 18:30); S3 warns "No PLT slot fits on 16.02.2027" |
| AC-64 | BR-19 (a), BR-20, E-45 | A changed-hours exception 08:00-19:00 on 10.12.2026 | An ONB-03 temporary closure from 08.12 to 12.12.2026 is committed | 10.12 has no hours and no slot; S4 marks the exception "Overridden by a temporary closure" |
| AC-65 | BR-17, E-57 | The replacement pool for 13.11.2026 was released at 08:00 on 12.11 (first interval at 08:00, release 24 hours) | At 10:00 on 12.11 a changed-hours exception moves the 13.11 opening to 11:00 | No second release happens; the released places stay general |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | No capacity editor at private plasma centres (BR-1) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy, read at every action |
| `OD-09` | Basis for reading a donor's plasma history and for the chair assignment's hold end (section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Read only inside APT-02 and SCH-03 |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRA-03 terms |
| CNF-02 | Slot lengths (BR-5) | WB 60, plasma 75 (first 90), platelets 120, red cells 60/90, granulocytes 120, multicomponent 120 minutes | RBTC | CFG-03 parameters; site values |
| CNF-04 | Apheresis types in chairs, lines and pools (BR-9, BR-10) | Offered only where a centre enables them (ONB-05) | RBTC | ONB-05 enablement, read through SHD-03 BR-6 |
| [03 U12] | Ramadan labels and reminder (BR-22) | CFG-03 estimated dates, "expected" until announced | CFG-03 maker with the official source | Calendar entries; labels follow the period in force |
| [03 U15] | Demand for evening sessions; religious views on donating while fasting (BR-22, G5) | Sessions optional per centre; copy never rules on fasting | RBTC with a religious adviser ([01 §7.4] PQ-12) | Exceptions; NTF-03 templates |
| [02 §17 OI-04] | Appointment parameters read (section 6) | [02 §16.4] and the ONB-05 proposals | APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04 | Parameters |
| CFG-03 open question 11 | Runtime editing of the `capacity.*` parameters (section 6) | Seeded; edited through CFG-03 BR-28 once settled, within section 6's ranges | Lead product manager | Parameters |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Adopt the five `capacity.*` parameters in a new [02 §16] subsection; the exception kinds and the keys `simple`, `chair`, `donor_chair` and `apheresis_device`; the glossary terms Chair, Chair time, Arrival window, Capacity version, Dated exception, Walk-in band and Over-capacity booking [00 §1.5]; and "donors per hour" in [00 §2.6 Capacity mode] read as the default arrival window? | Yes, as sections 6 and 7 define them | Lead product manager |
| Q-2 | Add `centre_cancellation.capacity_reduced` (group scp) to CFG-07, beside ONB-02's proposed `reception_hours_changed`? | Yes; until then `other_operational_reason` with the staff note "Capacity changed" or "Reception hours changed" | CFG-07 owner; lead product manager |
| Q-3 | Should capacity versions and exceptions become a [02] machine? | No: no other machine reacts to them, so computed labels suffice, as for ONB-05 versions | Owner of 02-lifecycles |
| Q-4 | Is 25% the right walk-in share seed for sites moving to "Slots"? | Yes for the pilot; review after three months of utilisation and walk-in data | RBTC with pilot centres |
| Q-5 | Mixed modes per donation type (simple for whole blood, chairs for apheresis)? | Not at MVP: one mode per site, with longer arrival windows for slow types (BR-7); revisit at V1 if pilots ask | Product with the RBTC |
| Q-6 | M32 gives platform roles nothing: should `support_agent` read capacity to explain "no free times", and `platform_admin` act on behalf during onboarding (CL-7) and under CTR-03 (V1)? | Support read: yes, as a note to M32; acting on behalf from V1 only, recorded under SG-9; until then CL-7 is done by the centre or waived (ONB-01) | ACC-07 owner |
| Q-7 | [02 §6.1] mentions approval for "a pool or type": offer approval per pool? | Per type only at MVP | APT-02 author |
| Q-8 | A site-wide limit on arrivals per hour across types, for the physician's screening rate at chair sites? | Not at MVP; simple mode covers throughput | RBTC with pilot centres |
| Q-9 | Should self-reported plasma donations (GAM-01) make a donor "not first" under BR-12? | No: only centre-recorded donations count, so a first-timer is never under-timed; staff can override in SCH-03 | RBTC |
| Q-10 | Should ONB-05's walk-in cap default to the walk-in pool's daily places when it is empty? | No: they are different signals, both shown in SCH-03 | SCH-03 and ONB-05 authors |
| Q-11 | Add SCH-01's protective actions in `centre.suspended` (adding, ending or withdrawing a "Closed" exception; cancelling a Scheduled version) to ACC-07 BR-17's finish-the-day set, as ONB-03 Q-7 asks for temporary closures? | Yes; otherwise donors holding plans during `centre.suspension_grace_days` arrive at a closed door | ACC-07 owner with the lead product manager |
| Q-12 | Where does a SCH-01 closure end and an ONB-03 temporary closure begin? | Partial-day closures and all-day closures of up to `capacity.closure_exception_max_days` consecutive dates are SCH-01 exceptions; longer ones are ONB-03 temporary closures; ONB-03 BR-11 (e) to say so | ONB-03 author with the lead product manager |
| Q-13 | Should the staff bot (ONB-06) offer "Close the rest of today" and "End now" as a second channel [00 §5.3 DP-4]? | Not at MVP: the portal works in a phone browser; revisit at V1 with pilot feedback | ONB-06 author |
| Q-14 | Should SCH-04's cancellation of a whole session or time range record the matching SCH-01 "Closed" exception in the same commit (BR-26)? | Yes, so that hours and capacity keep one owner and no new booking lands in cancelled time | SCH-04 author |
| Q-15 | Reader changes for APT-01 BR-8 and BR-10: dates with up to three intervals, partial closures, arrival windows longer than an hour, ONB-05's holiday value and the "Online booking paused" note? | Adopt | APT-01 author |
