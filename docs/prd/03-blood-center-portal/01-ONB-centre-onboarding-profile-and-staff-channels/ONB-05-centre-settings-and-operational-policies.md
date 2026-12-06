# ONB-05 — Centre settings and operational policies

| Field | Value |
|---|---|
| Feature ID | ONB-05 |
| Portal | Blood Center Portal |
| Area | Centre Onboarding, Profile and Staff Channels (ONB) |
| Priority | MVP |
| Status | Draft |
| Depends on | ONB-01, RUL-01, CTR-05 |
| Related | APT-07, MOD-07 and DEF-10 (V1) depend on this feature; ONB-02, ONB-03, ONB-04, SHD-03, SHD-06, SHD-08, SCH-01, SCH-03, SCH-04, APT-01, APT-02, APT-03, APT-04, MOD-01, MOD-02, MOD-06, REQ-01, REQ-04, REQ-05, RSP-01, RSP-03, RSP-04, DNR-01, DNR-04, DNR-09, RPT-05, PUB-03, CFG-03, CFG-05, CFG-06, CFG-07, OPS-02, LOC-01, LOC-02, ACC-05, ACC-07, PRV-03, LCY-01, LCY-02, GAM-07; V1: CFG-01, SAF-04, DPR-06, DNR-06, DEF-06, RPT-03, CTR-03, CTR-04, LOC-04, SCH-05 |

## 1. Summary

ONB-05 is where a connected centre [00 §2.7 Connected centre] decides how donors reach each of its sites and how it runs on Bedonor, inside its capability policy (CTR-05) and the national rule profile (RUL-01). Per site it holds the walk-in policy [00 §2.6 Walk-in policy] that decides whether donors walk in, declare a walk-in intent or book a slot; the booking window and minimum lead time; daily intent and walk-in caps; public-holiday reception; the opt-in donation types the site collects; and the texts donors and families read before they come (what to bring, replacement-donation intake hours, intake documents and default request instructions). Per centre it holds the cancellation notice; moderation hours [00 §2.7 Moderation hours] with a duty phone and moderation SLA targets; the need profile [00 §2.2 Need profile]; the paid and immune-plasma programmes [00 §2.3 Donation programme]; the SMS sender and printout languages; the meal form; local tightening of medical rules, approved by a centre physician; and the platform parameters that owner features let a centre tighten. It also fixes which hours count as working time for every centre timer [02 R-5]. Everything is seeded at ONB-01 approval, so a station can go live on defaults (ONB-01 CL-6), and no settings change ever drops a donor's plan silently. It serves [00 P8], whose donors mostly walk in today [00 §2.6 Walk-in], and spares [00 P1] to [00 P4] wasted trips. Comparable practice: NHS Give Blood sets a donor cancellation notice, a booking search window and capacity per site (research nhs-give-blood §2.4, §2.6, §2.7); DonorUA notes that some centres demand a higher minimum weight than the national rule, which is a local tightening (research matching-platforms §2.1); DonorSearch filters centres by evening and Saturday reception (research center-operations §2.8); qonber.uz takes a date and time online and then calls the donor back, which the walk-in intent replaces (research uzbekistan-context §2.5).

## 2. Goals and non-goals

- **Goals:**
  - G1: at least 90% of centres go live with settings confirmed by a `centre_admin` (ONB-01 CL-6 "Done", not waived).
  - G2: no plan dropped silently: zero appointments, intents or pledge visits cancelled by a settings change, except those a `centre_admin` explicitly hands to SCH-04, with notices, under BR-16 or BR-18 ([02 §6.3] inv. 5; [02 §9.2.3] inv. 4).
  - G3: no effective value looser than the rule profile in force: zero breaches in a daily automated check ([01 §1.5] R-OVR-01), shared with CFG-01 from V1.
  - G4: at least 60% of active public sites on "Walk-in intent plus walk-in" or "Slots" six months after their region opens (proposed).
  - G5: at least 90% of requests decided within the moderation SLA target in force at submission (shared with MOD-01).
  - G6: fewer than 1 support ticket per 1,000 plans about being unable to plan or book because of a setting.
- **Non-goals** (owner in brackets): reception hours, the hours-change dialog, contacts and notices (ONB-02); site creation, visibility, the primary site and closures (ONB-03); staff, roles, designations (including the proposed medical lead) and on-call rota membership (ONB-04); the on-call rota schedule, escalation timers and CL-9 (MOD-07); auto-approval of desk-authored and verified-department requests (configured in MOD-07 under `OD-07`; applied by MOD-06 and, from V1, HOS-03); slot templates, capacity modes, capacity pools and dated exceptions (SCH-01); planned arrivals and what the desk does once the walk-in cap is reached (SCH-03); cancelling and rebooking plans (SCH-04); capabilities per facility type (CTR-05); rule-profile values and their editor (RUL-01; CFG-01, V1); the deferral catalogue and questionnaires (CFG-02); templates, contact-budget values, quiet hours, SMS caps and top-ups (CFG-05, SHD-08); SMS usage, cost and forecast figures (OPS-02); reminder timings ([02 §16.4], APT-04); the request visiting window (REQ-01 BR-14, which reads BR-30); outreach approval rules (OUT-01); programme membership, immunisation and titres (DEF-06, DEF-10, V1); documents (DNR-06, V1); stock granularity (STK-01); mobile-session modes (SCH-05, V1).

## 3. Users and roles

| Actor | Who | In ONB-05 |
|---|---|---|
| `centre_admin` | [00 P8] or the deputy who administers | Edits every setting of its centre; schedules, cancels and restores versions; confirms settings (CL-6); proposes, changes and ends centre values; picks the SMS sender; requests a cap change [00 §4.6 M38] |
| `centre_physician` | [00 P7] | Reads; when the assignment covers the whole centre, approves or rejects a centre value proposed by someone else (BR-22; proposed note to M38, Q-2) |
| Other centre roles | `centre_registrar`, `centre_nurse`, `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator` ([00 P6]) | Read settings and history; print the settings sheet (M38) |
| `platform_admin` | [00 P9] | Edits on the centre's behalf only in `centre.onboarding` (from V1 also through CTR-03); never confirms settings and never proposes, approves or ends a centre value; keeps the seed and the `centre_settings.*` parameters; reads every centre's values (BR-25) |
| `support_agent`, `super_admin`; `regional_coordinator` (V1, own region) | [00 P10], [00 §4.3] | Read (M38), for example to explain why a donor cannot book further ahead |
| `platform_moderator` | [00 P10] | No ONB-05 screen (M38 none); sees the duty phone inside MOD-07 escalation items (BR-27) |
| `compliance_officer` | [00 §4.3] | No ONB-05 screen; ONB-05's audit entries sit in PRV-03 (viewer OPS-01, V1) |
| `system` | Timers | Applies scheduled versions, withdraws stale proposals, raises Tasks |
| Donors, requesters, guests | [00 P1] to [00 P4] | No ONB-05 screen; they meet its effects in APT-01, APT-02, APT-07, REQ-01, REQ-04, REQ-05 and PUB-03 |

## 4. User stories

1. As a station director [00 P8], I want my main building on walk-in intents now and on slots from a chosen Monday, without losing a single donor's plan, so that the switch is safe.
2. As a centre administrator, I want to apply our practice for the annual whole-blood cap for men, with our physician's sign-off, so that donors are not booked for visits our physicians will refuse (CNF-16).
3. As a centre administrator, I want families to see when relatives are received and what to bring before they come, so that nobody is turned away at the door.
4. As a centre moderator [00 P6], I want our moderation hours to drive the expected time to decision, so that families are told the truth.
5. As a centre physician [00 P7], I want every medical tightening to need a physician's approval, so that medical policy stays with physicians.
6. As a deputy, I want to see our SMS usage, cost and forecast and ask for more before the budget runs out.
7. Unhappy: as a centre administrator, I want a warning that switching a site to slots without capacity leaves donors with no free times.
8. Unhappy: as a centre administrator, I want to see who already planned plasma or a holiday visit before I stop offering it, so that I can wait for their visits or cancel them with an explanation instead of leaving them at a closed door.
9. Unhappy: as a director, I want every administrator told when someone switches on the paid programme or changes the SMS sender, and the previous values restorable, so that a hijacked account is noticed and undone.

## 5. How it works

### 5.1 Entry points

- "Settings" (Sozlamalar / Настройки) in the Blood Center Portal menu; "Site settings" on each site screen of ONB-03.
- ONB-01 checklist item CL-6.
- The Tasks and messages of section 9 (centre-value approvals, "No bookable slots", "Blocked by the capability policy", plans for a type no longer offered), which open the portal; the staff bot (ONB-06) carries the link only, and approvals happen in the portal.
- Read-only chips that link here: the walk-in policy in ONB-02 BR-11, the MOD-07 rota screen, SHD-03's list of affected plans; CFG-05's SMS budget warnings.
- The Admin Portal centre view, for a `platform_admin` acting on behalf during onboarding or reading.

### 5.2 Main flow

1. ONB-01 approval (`centre: pending_verification → onboarding`, ONB-01 BR-10) creates the centre's settings record and one site record per site draft from the seed (BR-5); seeded sections show "Seeded — check".
2. A `centre_admin` opens Settings from CL-6, reviews each section, edits and saves; each save validates the section and creates a version (BR-3, BR-4).
3. The admin presses "Confirm settings" and CL-6 turns "Done" (BR-6).
4. At go-live (ONB-01 BR-14) the versions in force start to govern donor-facing behaviour at the sites that open (BR-7).
5. Later the admin edits a section, chooses "Applies from" (now or a date), reads the impact preview (S5) and saves. Plans already made stay valid unless the admin explicitly hands them to SCH-04 (BR-16, BR-18); the other administrators are told (BR-37); each reader takes the version that BR-3 (e) names for it.

### 5.3 Alternative flows

- **A1 On behalf.** A `platform_admin` fills settings during `centre.onboarding` from the facility's answers, with a reason; confirmation stays with a `centre_admin` (BR-2, BR-6).
- **A2 Medical tightening.** Proposal, physician approval, effective date and honoured plans (BR-21 to BR-25).
- **A3 Scheduled policy switch.** For example "Slots" from next Monday, after SCH-01 capacity is set: from the save, plans for dates from Monday are bookings and earlier dates stay intents (BR-3, BR-10, BR-11).
- **A4 New site after go-live.** It starts on centre defaults (BR-1).
- **A5 Profile-only centre** (`OD-04`). Reduced sections (BR-8).
- **A6 Cap-change request.** Answered in CFG-05 (BR-32).
- **A7 Withdrawing an opt-in type or closing on public holidays with plans.** The admin applies the change after the last affected plan or hands the plans to SCH-04 (BR-16, BR-18).
- **A8 Restore.** From History a `centre_admin` loads an earlier version into the save dialog as a new version (BR-3).
- **A9 Withdrawal and re-application.** At `centre: onboarding → listed` the settings are discarded; a later approval seeds a new record (BR-1, BR-7).

### 5.4 States and transitions

ONB-05 owns no [02] machine and adds no state or transition [00 §5.5 RF-3]. It reads `centre` [02 §9.1] and `site` [02 §9.2]:

| State read | Effect in ONB-05 |
|---|---|
| `centre.listed`, `centre.pending_verification`, `centre.needs_changes` | No settings record (BR-1) |
| `centre.onboarding` | Editable; nothing reaches donors (ONB-01 BR-15); CL-6 open. `centre: onboarding → listed` discards the record with the other onboarding data (ONB-01 BR-16 (b)) |
| `centre.active` | Editable; the versions govern its `site.active` sites |
| `centre.suspended` | Read-only except cancelling a scheduled version or withdrawing a proposal; scheduled versions still take effect; staff-side readers keep using the versions (BR-7) |
| `centre.closed` | Read-only; at `centre: → closed` scheduled versions are cancelled and open centre values withdrawn or cancelled; `centre: closed → active` within `centre.reopen_window_days` restores editing, not what the closure ended ([02 §15.1] CS-4) |
| `centre.archived` | Read-only, kept with the centre record (section 10) |
| `site.draft` | Editable; its walk-in policy and offered types belong to the activation minimum ([02 §9.2.1]; ONB-03 BR-7 (c)); a discarded draft takes its record with it (ONB-03 BR-14) |
| `site.active`, `site.temporarily_closed` | Editable; in force (a closed period takes no plans, ONB-03 BR-11) |
| `site.closed` | Read-only; scheduled versions cancelled at `site: → closed`; `site: closed → active` (ONB-03 BR-14) restores editing and the versions in force at closure, with a review Task |
| `site.archived` | Read-only |
| Open `appointment.*` and `walk_in_intent.*` states | Counted for previews and caps; never changed by ONB-05 (only SCH-04 cancels, BR-16, BR-18) |

**Centre values** (BR-21 to BR-25) use the `config_change` machine that CFG-03 proposes for configuration and that is not yet in [02] (CFG-03 open question 1), with ONB-05's actors:

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | A proposal being prepared | → `pending_approval`; discarded by the proposer or after `reference_data.draft_expiry_days` | Proposing `centre_admin`; `system` | None |
| `pending_approval` | Waiting for an eligible physician (BR-22 (c)) | → `scheduled` (approved before its date); → `active` (approved on or after its date); → `rejected`; → `withdrawn` | Eligible `centre_physician`; any `centre_admin` withdraws; `system` at expiry or at centre closure | Task to eligible physicians; one reminder at half of `centre_settings.tightening_approval_expiry_days` |
| `scheduled` | Approved; in force from 00:00 of its date and already used for plans dated on or after it (BR-23) | → `active` at 00:00 of its date; → `cancelled` | `system`; any `centre_admin`; `system` at centre closure | Physicians told of a cancellation |
| `active` | In force; may carry the computed label "Superseded by the national value" (BR-25) | → `superseded` when the next approved change for the parameter (a new value or an "End" change) takes effect | `system` | Readers recompute ([02 R-10]) |
| `superseded` | Replaced; answers for its period | None | — | None |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect | None | — | Proposer and `centre_admin`s told |

Other settings versions carry computed labels, not states: "In force", "Scheduled", "Superseded", "Cancelled".

### 5.5 Screens and key UI elements

- **S1 Settings home:** sections with summaries and chips ("Seeded — check", "Scheduled from DD.MM.YYYY", "Awaiting physician approval", "Blocked by the capability policy", "Not enabled in your region"); the "Confirm settings" banner; "History"; "Print settings sheet".
- **S2 Site settings:** a site picker and the tabs "Visits" (policy, window, lead time, caps, holidays), "Donation types" and "Donor texts" (what to bring, intake hours, intake documents, default instructions); each inheritable field shows "Centre default" or "Set for this site" with "Use centre default" (BR-1).
- **S3 Centre sections:** "Visits" (cancellation notice and the centre defaults of inheritable site settings); "Requests" (moderation-hours grid and holiday option, the read-only after-hours path with the MOD-07 rota of the next seven days, duty phone and owner, SLA targets); "Replacement donation" (need profile); "Programmes"; "Messaging and printouts" (printout languages, sender, SMS panel, "Request a cap change"); "Meal"; "Platform parameters".
- **S4 Medical rules:** per tightenable parameter, the national value with its level and article [01 §1.5], the centre value with dates and `config_change` state, and the number of open plans dated on or after the effective date that the value would affect (counts only, never names); "Propose"; for eligible physicians "Approve" (step-up) and "Reject".
- **S5 Save dialog:** "Applies from" (now or a date); impact preview per date ("N bookings and M intents stay valid; no plan will be cancelled"), counts only; for BR-16 and BR-18 the options "Apply from DD.MM.YYYY" and "Apply on the chosen date and cancel N plans"; when the section has a scheduled version, "Also apply this change to the version scheduled from DD.MM.YYYY" (BR-3 (c)); warnings that need a tick.
- **S6 History:** versions per section with author, on-behalf reason, saved time, effective time and the values before and after; "Cancel scheduled change"; "Restore these values" (BR-3 (d)).
- **States:** "Saved at HH:MM" or "Not saved, retry" [00 §5.3 DP-1]; "Settings could not be loaded; nothing has changed"; read-only banners for suspended and closed centres; "No centre rule in force"; times labelled "Tashkent time" on a device in another time zone (LOC-01 BR-15).

## 6. Business rules

**General**

- **BR-1 Records, sections and inheritance.** (a) A centre has one settings record from ONB-01 approval. It is discarded with the other onboarding data at `centre: onboarding → listed` (ONB-01 BR-16 (b)), kept read-only from `centre.archived`, and never exists for registry-only entries; a later approval seeds a new record (BR-5). Each site has one record from its creation (ONB-03) until it is archived or its draft is discarded (ONB-03 BR-14); mobile units have none. (b) Settings are grouped in sections, each saved and versioned as a whole:

| Section | Scope | Settings | Scheduling |
|---|---|---|---|
| Visits (site) | Site | Walk-in policy, booking window, lead time, intent cap, walk-in cap, holiday reception | Yes |
| Donation types | Site | Opt-in types | Yes |
| Donor texts | Site | What to bring, intake hours, intake documents, default instructions | Yes |
| Visits (centre) | Centre | Cancellation notice; centre defaults of the inheritable site settings | Yes |
| Requests | Centre | Moderation hours and holiday option, duty phone, SLA targets | Yes, except the duty phone |
| Replacement donation | Centre | Need profile | Yes |
| Programmes | Centre | Paid programme, immune-plasma programme | Yes |
| Messaging and printouts | Centre | Printout languages, SMS sender | No: effective at once |
| Meal | Centre | Meal form | Yes |
| Platform parameters | Centre | BR-35 values | Yes |
| Medical rules | Centre | Centre values, one `config_change` per parameter | Through approval (BR-22) |

(c) Inheritable site settings (walk-in policy, booking window, lead time, both caps, holiday reception, what to bring, intake documents, default instructions) hold either "Centre default", which follows the centre default including its later versions, or a value set for the site; "Use centre default" removes the site value. Opt-in types and intake hours are always per site. A site added after go-live starts on centre defaults, no opt-in type and "Same as reception hours".

- **BR-2 Who edits.** A `centre_admin` edits its own centre; the centre's other staff, `support_agent`, `super_admin` and, from V1, the region's `regional_coordinator` read [00 §4.6 M38]. A `platform_admin` edits on the centre's behalf only in `centre.onboarding` (from V1 also through CTR-03) with a reason of 10-500 characters, recorded as acting on behalf [00 §4.7 SG-9] and notified to every `centre_admin`; it never confirms settings (BR-6) and never proposes, approves or ends a centre value (BR-22). Role and scope are checked at every save [00 §4.7 SG-6]. Settings are edited only in the Blood Center Portal, never in the staff bot.

- **BR-3 Versions.** (a) Each save of a section creates a version effective at the commit ("Now") or at 00:00 Asia/Tashkent of a chosen later date no more than `centre_settings.schedule_ahead_max_days` ahead; nothing is back-dated [00 §2.15 Effective date]. (b) A section has at most one scheduled version per scope; scheduling another asks to replace it; a scheduled version can be cancelled until it takes effect. (c) Versions are whole-section snapshots. A "Now" save of a section that has a scheduled version asks "Also apply this change to the version scheduled from DD.MM.YYYY?" (default yes); with "No", S5 states that the scheduled snapshot will replace the section on its date. (d) "Restore these values" in S6 loads an earlier version into S5 as a new version under the normal checks; history is never rewritten, and a text removed by TRS-01 or a sender no longer assigned is not restored. (e) Which version a reader takes:

| Setting | Version read | Readers |
|---|---|---|
| Walk-in policy, opt-in types, holiday reception, intent cap, intake hours | In force on the visit date, from the moment the version is saved (scheduled versions included) | APT-01, APT-02, APT-07, SHD-03 BR-6, SCH-01, SCH-03, RSP-03, REQ-05 |
| Booking window, lead time, intent planning horizon | In force at the commit of the planning action | APT-02, APT-03, APT-07, RSP-03 |
| Walk-in cap | In force on the day of check-in | SCH-03, DNR-01 |
| Cancellation notice | Stored at booking, and in force at cancellation (BR-13) | APT-02, APT-03; SAF-04 (V1) |
| Need profile, default instructions | In force at the request's approval, the desk creation or the case opening | MOD-01, MOD-06, MOD-02 |
| Moderation hours, SLA targets | Target in force at submission; hours in force while each clock runs (BR-26) | MOD-01, MOD-07 |
| Programmes, meal form | In force at the donation's event time, the original time for paper back-entry [00 §5.3 DP-6] | DNR-04, RPT-05; DNR-06, DPR-06, DEF-10 (V1) |
| Centre values | In force or scheduled for the visit or decision date (BR-23) | RUL-01, RSP-01, APT-02, APT-07, DNR-02, DNR-03 |
| Printout languages, sender, duty phone, platform parameters | In force at print, send or display | PUB-03, ONB-02, NTF-01, MOD-07, owner features |

- **BR-4 Saving and concurrency.** A save validates and commits one section, all or nothing: "Saved at HH:MM" appears only once confirmed, else "Not saved, retry" [00 §5.3 DP-1]. A save of a section changed since it was opened is refused with "Changed by NAME at HH:MM; reload". If data a check needs cannot be read (CTR-05, RUL-01, ONB-02, SHD-03, SCH-01 or the open plans), the save is refused with "Could not check the rules; nothing has changed". Checks rerun at the commit [02 R-4].

- **BR-5 Seed.** ONB-01 approval creates the records from the versioned seed [00 §2.15 Seeded configuration] with the defaults of the table below. Moderation hours copy the CTR-01 entry's weekly hours, which come from [03 §2]; an entry without weekly hours gets the [03 §2] hours of its kind (the RBTC's for the Republican centre, the regional stations' for every other type). Each seeded section shows "Seeded — check" until a person saves it or confirms settings.

- **BR-6 Confirmation and CL-6.** "Confirm settings" is available to a `centre_admin` while no section has a validation error. It records the account and time, clears every "Seeded — check" and makes ONB-01 CL-6 "Done"; later edits never undo it. A `platform_admin` may instead waive CL-6 under ONB-01 BR-11 (b), and the seed then applies. After go-live the button stays available while any "Seeded — check" remains; it clears the chips, and the read-only checklist keeps its final status (ONB-01 BR-14 (e)).

- **BR-7 Centre and site states.** (a) Centre sections are editable in `centre.onboarding` and `centre.active`; a site's sections are editable while, in addition, the site is in `site.draft`, `site.active` or `site.temporarily_closed`. Everything is read-only in `centre.suspended` (except cancelling a scheduled version or withdrawing a proposal), `centre.closed` and `centre.archived`, and a site's sections in `site.closed` and `site.archived`. (b) Scheduled versions take effect during a suspension. `centre: → closed` cancels scheduled versions and lets `system` withdraw pending and cancel scheduled centre values; `site: → closed` cancels the site's scheduled versions. A re-opening restores editing and the versions in force at closure, never what the closure ended ([02 §15.1] CS-4); a re-opened site raises a review Task. (c) Donor-facing planning reads the versions only at `site.active` sites of `centre.active` centres (ONB-01 BR-15). Staff-side readers (DNR-04, RPT-05, the desk checks of RUL-01) read them whenever staff may record, including the close-out work allowed in `centre.suspended` [02 §9.1.1].

- **BR-8 Capability policy and switches.** (a) An option can be chosen only while CTR-05 allows it for the centre's facility type, and at a hospital blood department site for the site-level row that ONB-03 BR-4 (f) names (proposed, ONB-03 Q-4; Q-13) [00 §4.7 SG-7]. ONB-05 reads these CTR-05 capabilities: recruit donors, moderate requests, record donations, recruit paid donors, collect each donation type, and run an immune-plasma programme (proposed, Q-15). (b) When a CTR-05 change removes an option in use, the stored value shows "Blocked by the capability policy", stops having effect at once and every `centre_admin` is told. The effective value is then "Walk-in only" for a policy that needs donor recruitment, "not offered" for an opt-in type (SHD-03 BR-6; plans of that type are listed in a Task to act through SCH-04), "off" for a programme, and "no effect" for the "Requests" and "Replacement donation" sections and for centre values when moderation or recording is removed. If the option is allowed again, it takes effect only after a `centre_admin` saves it again. (c) CFG-06 switches never limit what can be saved [02 R-7]: a value for a feature that is off in the region is stored with the chip "Not enabled in your region" and acts once the switch is on. (d) A centre whose policy excludes donor recruitment (private plasma centres by default, `OD-04`) sees "Messaging and printouts", "Platform parameters" and holiday reception, plus "Programmes", "Meal" and "Medical rules" where CTR-05 lets it record donations; its sites are fixed on "Walk-in only". A centre without request moderation has no "Requests" or "Replacement donation" section and its sites have no intake rules (BR-30). Sections that a later capability adds appear with seed values marked "Seeded — check".

**Visits**

- **BR-9 Walk-in policy.** Each site has one of three values, which decides the APT-01 BR-18 action panel and which plans exist. Walk-ins without any record are always accepted at the desk [02 §6].

| | Walk-in only (`walk_in_only`) | Walk-in intent plus walk-in (`intent_and_walk_in`) | Slots (`slots`) |
|---|---|---|---|
| Donor walk-in intents (APT-07) | Not offered | Offered | Not offered; open intents may convert ([02 §6.2]) |
| Donor bookings (APT-02) | Not offered | Not offered | Offered under BR-12 |
| Staff-created plans (SCH-03) | None | Intents | Bookings |
| Pledge visits and family invitees (RSP-04, REQ-05) | Expected arrival on the chosen date | Walk-in intent | Appointment |
| Unplanned walk-ins | Accepted | Accepted | Accepted; appointment holders served first ([02 §6.3] inv. 4) |

Mobile sessions follow SCH-05 (V1); before V1 they are walk-in notices (ONB-02 BR-17).

- **BR-10 Policy changes keep plans.** From its save, a policy version governs new plans for visit dates on or after its effective date (BR-3 (e)). Appointments, intents and pledge visits committed before the save stay valid, keep their reminders (APT-04) and are served under [02 §6.3] inv. 4; a policy change cancels and converts nothing, so it routes nothing through SCH-04 [02 §9.2.1]. For dates from the effective date SCH-01 offers no new slots at a site that leaves "Slots", and at a site that moves to "Slots" donors may convert open intents (APT-07). The same holds when a scheduled version is replaced or cancelled: plans made under it stay valid. S5 shows the plans that stay valid, per date. While a different policy is scheduled, APT-01 adds "From DD.MM.YYYY: POLICY" to the venue page (Q-8).

- **BR-11 Slots without capacity.** "Slots" may be saved while SCH-01 has no capacity at the site, after the ticked warning "No bookable slots yet: donors will see no free times and can still walk in" (as ONB-01 CL-7 and ONB-03 BR-7). While a `site.active` site of a `centre.active` centre is on "Slots" and SCH-01 has published no capacity for any date inside its booking window, every `centre_admin` gets a Task at once and again every `centre_settings.no_slots_reminder_days` until capacity exists or the policy changes. A site whose slots are all booked raises no Task.

- **BR-12 Booking window and lead time.** APT-02 offers a donor only slots that start at least `appointment.min_lead_hours` (calendar hours) after the commit and fall on or before today plus `appointment.booking_window_days` (Asia/Tashkent). A donor's reschedule (APT-03) and pledge visits and family invitees booked at a "Slots" site (RSP-03, REQ-05) follow the same rule; a pledge date outside it is refused with the earliest and latest bookable dates (Q-8). `appointment.min_lead_hours` must be lower than `appointment.booking_window_days` × 24. Staff-created bookings (SCH-03) are bound only by published capacity and a start not yet passed. Changes never affect existing bookings. Intents follow `walk_in_intent.planning_horizon_days`, which a centre may lower (BR-35).

- **BR-13 Cancellation notice.** `appointment.cancellation_notice_hours` is centre-level. The value in force at booking is stored on the appointment and shown in its confirmation (APT-02). A donor cancellation is a late cancellation [00 §2.6 Late cancellation] when it commits less than N hours before the slot start, N being the shorter of the stored value and the value in force at the cancellation; exactly N hours before is on time (SAF-04 BR-2, which reads it from V1). A reschedule is never a late cancellation ([02 §6.1]).

- **BR-14 Daily intent cap.** At a site on "Walk-in intent plus walk-in", `walk_in_intent.daily_cap_count` limits donor intents per date, counting the site's intents for that date in `walk_in_intent.declared`, `walk_in_intent.expected_today` and `walk_in_intent.arrived`. At the cap APT-07 refuses a new donor intent without a pledge, case or event code for that date ("This day is fully planned: choose another day, or just come"); intents with a code and staff-created intents are always accepted and counted. Of simultaneous intents for the last place the first committed wins [02 R-4]. Lowering the cap cancels nothing. At other policies the cap is kept but neither shown to donors nor applied.

- **BR-15 Daily walk-in cap.** `site.walk_in_daily_cap_count` counts the day's check-ins at the site attached to no appointment, intent, pledge visit, request or case code or, from V1, event code (DNR-01). At the cap the desk sees "Walk-in cap reached" and SCH-03's priority rule applies; nobody is refused automatically, and what the desk tells later walk-ins is SCH-03's.

- **BR-16 Public holidays.** (a) Each site is "Closed on public holidays" or "Open on public holidays with that weekday's hours". "Open" turns a CFG-03 day off for the site's week pattern and region (BR-34 (b)) into a reception day with that weekday's ONB-02 hours, for APT-01 BR-8, SCH-01 and working-day counts. A SCH-01 dated exception wins over both values; a weekday without ONB-02 hours stays closed; observance days (CFG-03 BR-20) never close a site; a calendar change never cancels anything (CFG-03 BR-24). (b) A change from "Open" to "Closed" is checked like an hours change (ONB-02 BR-7): if open plans fall on public holidays that become closed, S5 shows counts per date and offers (1) "Apply from DD.MM.YYYY", the day after the last affected holiday, or (2), after a second confirmation, "Apply on the chosen date and cancel N plans", handed to SCH-04 with the reason of Q-16, which tells each donor, and donors with pledge visits planned there on those dates, with alternatives [personal, T]. The check reruns at the commit.

- **BR-17 What to bring and text checks.** (a) An optional site note follows, and never replaces, the PUB-02 summary of the identity documents of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12, on venue pages (APT-01) and in plan confirmations and the final reminder (APT-04). (b) Every donor text of this feature passes the ONB-02 BR-13 checks as ONB-02 defines them: phone numbers other than the centre's published ones, card numbers, links other than those ONB-02 allows and money amounts are refused naming the problem; SAF-05's hold patterns (money, transport-money or bank wording, profanity) hold the text for TRS-01; no text may name a patient or donor. (c) A held new text is not shown and a held edit leaves the previous text live; on `report: → dismissed` the held text goes live if it is still the latest, and on `report: → actioned` it is discarded and the author is told (ONB-02 BR-13 (c), (d)).

**Programmes and donation types**

- **BR-18 Opt-in donation types.** (a) Per site a `centre_admin` enables the `centre_opt_in` types of SHD-03 that CTR-05 lets the site collect (AUT only at a hospital blood department site, SHD-03 BR-10); the SHD-03 BR-6 offer check reads them (CNF-04). Enabling applies at once to plans for dates from its effective date. `standard` types are not switchable here (Q-6). (b) Disabling blocks new actions, recording included, for dates from its effective date (SHD-03 BR-6) and never cancels by itself. Because the desk could not record the type for plans already made, S5 lists the open appointments, intents and pledge visits of that type at the site dated on or after the chosen date and offers (1) "Disable from DD.MM.YYYY", the day after the last of them, or (2), after a second confirmation, "Disable on the chosen date and cancel N plans", handed to SCH-04 with the reason of Q-16 and notices to the donors [personal, T]. A disable with no affected plan applies as chosen.

- **BR-19 Paid programme.** Off by default and offered only where CTR-05 lets the facility type recruit paid donors (`OD-04`); switching it on needs a step-up confirmation [00 §2.13 Step-up confirmation]. While it is on, DNR-04 may record the basis "paid" at the centre's sites (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 8; [01 §2.3] R-CAT-01) and RPT-05 includes the paid-donor register; while it is off, DNR-04 offers only "free". The programme never appears on public pages or in donor messages, and donors see "paid" only on their own records (`OD-03`). Switching it on or off changes no record: a donation recorded as free while the programme was off is changed only through DNR-04's correction route with a second approver [00 §4.4 Second approver]. DEF-10 (V1) manages memberships.

- **BR-20 Immune plasma programme.** Off by default; offered only where CTR-05 lets the facility type run an immune-plasma programme (proposed capability; until CTR-05 defines it, the paid-recruitment capability stands in, since immune donors are normally paid [01 §2.3]; Q-15) and plasma (PL) is enabled at one or more sites (Regulation 2556 Arts. 11, 34, 38-39). Switching it on needs a step-up confirmation. At MVP it is a declaration shown on the staff donor record (DNR-09) and read by DEF-10 from V1, with no donor-facing effect. Disabling PL at the last site marks it "Inactive: no site offers plasma".

**Medical tightening**

- **BR-21 What may be tightened.** Only rule-profile parameters that RUL-01 marks centre-tightenable with a stricter direction (Q-3). At MVP: interval durations `interval.*_days` and `interval.*_months` (longer) and `interval.plasma_break.after_procedures_count` (lower); `cap.*` counts and volumes (lower); `eligibility.age.routine_max_years`, `eligibility.age.physician_approval_max_years` and `eligibility.age.first_time_max_years` (lower); `eligibility.weight.min_kg`, `eligibility.height.min_cm`, `eligibility.hb.*_min_g_per_l` and `eligibility.hct.*_min_percent` (higher); the minimums of `eligibility.bp.*`, `eligibility.pulse.*` and `eligibility.temperature.*` (higher) and their maximums (lower). Flags, enumerations and lists are never tightenable (for example `interval.undercollected_counts_as_donation`, `interval.autologous_counts_as`, `interval.multicomponent_rule`, `cap.counting_window`, `cap.red_cell_equivalents`, `eligibility.pulse.regular_rhythm_required`), nor, at MVP, deferral durations, questionnaire mappings, clearances, volumes and quarantine (Q-4).

- **BR-22 Proposal and approval.** (a) A `centre_admin` proposes a value strictly stricter than the profile value in force on the effective date, with a justification of 20-1,000 characters, an optional source file (PDF, JPEG or PNG, up to 10 MB) and an effective date from today to `centre_settings.schedule_ahead_max_days` ahead; S4 shows the national value, its article and its level [01 §1.5]. (b) Refused, each with its own message: a value equal to or looser than that profile value, showing the national value and article; a value that, with the other effective values at the centre on that date, makes a range empty (a minimum at or above its maximum); a second open change (draft, pending or scheduled) for the same parameter, naming the open one; a proposal while no eligible approver exists ("A physician with access to the whole centre must approve: ask a centre administrator to extend a physician's scope in ONB-04"). (c) The eligible approver is a `centre_physician` of the centre whose usable assignment covers the whole centre and who is not the proposer; the medical lead (ONB-04 BR-15, proposed), when designated, is listed first in the Task. The approver approves with a step-up confirmation or rejects with a note of 10-500 characters, in the Blood Center Portal only, extending [00 §4.7 SG-1] and SG-3 (proposed, Q-2). At approval the checks of (b) rerun against the profile then in force; a value no longer stricter is refused with "No longer stricter than the national value". (d) Approval after the proposed date makes the value effective at once. `system` withdraws a proposal still undecided after `centre_settings.tightening_approval_expiry_days`. (e) Changing a value, or ending it with an "End" change (no value, so no strictness or range check), follows the same path; any `centre_admin` may withdraw a pending proposal or cancel a scheduled value, and the centre's physicians are told. At most one centre value per parameter is in force. A proposer or approver who later loses the role changes nothing already decided; a pending proposal whose proposer left can still be decided or withdrawn [00 §4.7 SG-6].

- **BR-23 Effective value.** At the centre's sites on date D the effective value is the stricter of the profile value and the centre value in force or scheduled for D ([01 §1.5] R-OVR-01; [01 §3.1] R-INT-11). RUL-01 applies it to every evaluation of an action dated there (bookings, intents and pledge visits, and the desk checks of RUL-02 and RUL-04) and reports it as "Centre rule" beside the national value, so that screens can explain why [00 §2.5 Rule evaluation]. Other centres and the national next-eligible date on the donor's home (DPR-02) are unaffected; planning screens add "At CENTRE from DATE" (APT-01, APT-02, APT-07), and RSP-01 applies the value to requests whose donation site is at the centre (Q-8). A date resting on self-declared data only warns ([02 §6.3] inv. 1; R-OVR-03); only data recorded by a connected centre blocks.

- **BR-24 Strength and honoured plans.** The part of a centre value beyond the profile value is level L3 at the centre [01 §1.5]: it blocks donor bookings, intents and pledge visits dated on or after the value's date when the blocking date rests on centre-recorded data, and at the desk a `centre_physician` may override it for one visit with a recorded justification (R-OVR-02); the profile value keeps its own level. Plans committed before the approval commit are honoured: S4 shows their count, check-in shows "Planned before the centre rule of DD.MM.YYYY" and the physician decides. A tightening never cancels a plan.

- **BR-25 National changes and oversight.** When a profile version makes the profile value equal to or stricter than a centre value, the centre value has no effect while that lasts and shows "Superseded by the national value"; every `centre_admin` gets a Task to end it, which warns that the value applies again if the national value later becomes looser. Its `config_change` state stays `active` until an "End" change takes effect. A `platform_admin` sees every centre value in force with its justification, as input for the [01 §17] owners (for example CNF-16), and cannot change it.

**Requests and replacement donation**

- **BR-26 Moderation hours.** Only for centres whose CTR-05 capabilities include request moderation: a weekly grid of zero to two intervals per weekday on a five-minute grid, with at least one interval in the week (00:00-23:59 means a whole day, and every day so means round the clock), and a holiday option, "No moderation on public holidays" or "Usual hours on public holidays". The grid follows the six-day calendar pattern when it has Saturday intervals, else the five-day one (CFG-03 BR-22). The hours define moderation working time (BR-34) for `request.moderation_sla_standard_working_hours` and "outside moderation hours" for the MOD-07 escalation chain (`OD-06`). A change recomputes running clocks from its commit and never moves a due time earlier. MOD-07 owns the on-call rota, the escalation timers and CL-9, which reads these hours (Q-12).

- **BR-27 After-hours path and duty phone.** S3 shows, read-only, the `OD-06` chain and the MOD-07 rota for the next seven days with uncovered hours flagged. An optional duty phone (E.164, mobile or landline [03 §5]) has an owner: "Centre line", which the saving `centre_admin` ticks as in ONB-02 BR-8 (b), or "Staff member's number", linked to an ACC-08 assignment of the centre. The linked holder is told [personal, T], and the number is removed, with a Task to every `centre_admin`, when that holder's last assignment at the centre ends. The phone is shown to the centre's staff and, inside MOD-07 escalation items, to the `regional_coordinator` (V1) and the `platform_moderator` (Q-9); it is never public and appears on the settings sheet only as a centre line.

- **BR-28 SLA targets.** A centre may set `request.moderation_sla_urgent_minutes` and `request.moderation_sla_standard_working_hours` within the bounds of the table below; the stricter of the centre and platform values [02 §16.1] applies, so a later platform value stricter than the centre's wins. MOD-01 shows the expected time to decision [00 §2.16 Moderation SLA] and nudges from the value in force at submission.

- **BR-29 Need profile.** The centre default for replacement requests and cases has two parts: groups, "Any group" ([01 §10.6] M-01) or one to seven of the eight ABO/RhD groups; and components, "Any component" or one or more of the SHD-03 requestable components that the centre's sites collect. It is never tied to the patient's group ([02 §3.4] inv. 3; [03 §11]), which settles the inventory's "whether the group must match". MOD-01 applies it as the default at approval and MOD-06 at desk creation, and MOD-02 may set a case's own profile; a change applies to requests approved and cases opened afterwards, never to existing ones. Crediting enforces each request's and case's own profile (RSP-04; [02 §5.2] inv. 2). PUB-03 BR-12 and REQ-04 show it. A component no longer collected at any site of the centre shows "Not collected", is left out of MOD-01's default and raises a Task to every `centre_admin`.

- **BR-30 Intake rules.** Per site: intake hours for replacement donors, "Same as reception hours" (default) or a custom grid inside the site's ONB-02 hours, on reception days only (BR-16); a documents note for replacement donors; and default request instructions. PUB-03 BR-12, REQ-04, REQ-05 invitations and MOD-06 printouts show them; the instructions pre-fill each request's instructions at approval (MOD-01) and desk creation (MOD-06), where they stay editable; the donation site's intake hours are the default visiting window of REQ-01 BR-14. A plan with a request or case code on a day without intake hours gets a warning in APT-02 and APT-07, never a block, and crediting never depends on intake hours. When ONB-02 hours later exclude part of a custom grid, the overlap applies and every `centre_admin` gets a Task.

**Messaging, printouts and meals**

- **BR-31 Printout languages.** uz-Latn always; the centre adds one or both of uz-Cyrl and ru (en and Karakalpak with LOC-04, V1). Printouts without a named addressee print uz-Latn plus the chosen languages, always in the order uz-Latn, uz-Cyrl, ru: QR sheets (PUB-03 BR-23) and notices (ONB-02 BR-15 (f)). A printout for a named person follows that person's language, and a staff printout the printer's `staff_language` (LOC-01 BR-13). Registry-only entries have no setting (PUB-03 BR-23 applies its own default).

- **BR-32 SMS sender and budget.** (a) The centre uses the platform sender or a sender that CFG-05 registered and assigned to it (CFG-05 BR-20) for messages on its budget line (CFG-05 BR-25), from the next send. (b) When CFG-05 suspends or unassigns that sender, CFG-05 moves the centre to the platform sender and tells its `centre_admin` holders (CFG-05 BR-20); S3 then shows "Your sender is not available; the platform sender is used", and the earlier choice never returns by itself: a `centre_admin` chooses it again once it is usable. (c) S3 shows, read-only, the month's cap, segments used, cost in so'm and the OPS-02 forecast with the date the cap would be reached (OPS-02 BR-9; CFG-05 BR-25, BR-26; SHD-08), and "Request a cap change" with a reason of 20-500 characters, one open request at a time, decided in CFG-05, which sends the answer; S3 shows it.

- **BR-33 Meal form.** The post-donation meal of free donations (Law 402-II Art. 17; Regulation 2556 Art. 22; DPR-06 BR-10) is given as "Meal", "Cash" or "Meal or cash, recorded per visit" (CNF-57). The seed is "Cash", from station practice (research uzbekistan-context §2.5), unverified until CNF-57 is answered (owners legal and RBTC). DNR-04 records the form with each free donation, asking the desk when the form is "recorded per visit"; RPT-05's meal register reads it, as do DNR-06 and DPR-06 from V1. Amounts come only from CFG-03 BR-14, and Bedonor handles no money ([01 §13] R-BEN-01).

**Working time, platform parameters, sheet and audit**

- **BR-34 Working time.** For every centre timer ([02 R-5]; CFG-03 BR-22): (a) a site's reception days and hours are those of APT-01 BR-8 with BR-16, opening at the start of the first interval and closing at the end of the last; (b) a site whose ONB-02 weekly hours include Saturday follows the six-day pattern, otherwise the five-day one; (c) moderation working time is the moderation grid on days that are not CFG-03 days off for the grid's pattern (BR-26) and the centre's region, unless the holiday option is "Usual hours", a moved working day taking the hours of the weekday it is worked as (CFG-03 BR-20); (d) centre timers tied to no site and not to moderation use the primary site's (ONB-03 BR-6) weekly hours, holiday value and CFG-03 calendar, ignoring temporary closures and SCH-01 exceptions, and the CTR-01 hours before go-live.

- **BR-35 Centre-adjustable platform parameters.** An owner feature may declare a platform parameter centre-adjustable in one direction; ONB-05 lists it beside the platform value, and the stricter of the two applies at the centre. At MVP: `walk_in_intent.planning_horizon_days` (lower) and `staff_record.hourly_view_limit_count` (lower, DNR-09), besides BR-28; from V1 `milestone_award.posting_due_working_days` (lower, RPT-03). Floors are in the table below.

- **BR-36 Settings sheet.** "Print settings sheet" gives an A4 summary per site in the printing person's `staff_language` (LOC-01 BR-13): walk-in policy, caps, holiday value, intake hours and notes, need profile, centre values in force with their dates, moderation hours, a duty phone that is a centre line, changes scheduled in the next 30 days with their dates, and the print time; watermarked and without personal data [00 §5.3 DP-5].

- **BR-37 Audit and change notices.** Every save, version, cancellation, restore, confirmation, proposal, decision, withdrawal, step-up, sender choice, cap request and act on behalf is audited with actor, role, scope, channel, reason, effective time and the values before and after (PRV-03; [02 R-2]; [00 §4.7 SG-13]). A change to a walk-in policy, the cancellation notice, the need profile, a programme, the sender, the duty phone or a centre value tells every other `centre_admin` [personal, T], with a reminder to reprint the settings sheet. ONB-05 sends nothing to donors; cancellations handed over under BR-16 and BR-18 are SCH-04's.

**Configurable settings and parameters.** Seed defaults are product defaults unless a source is named; `centre_admin` changes centre settings under BR-2 and BR-3. Proposed names are offered for [02 §16.4], [02 §16.7] and a new [02 §16] subsection under [00 §5.5 RF-2] (Q-1); `centre_settings.*` are edited through CFG-03 once CFG-03 BR-28 lists them and, until then, change only by a seed release (Q-14).

| Setting or parameter | Scope | Default (seed) | Allowed values; who can change |
|---|---|---|---|
| Walk-in policy | Site | "Walk-in intent plus walk-in" | Three values (BR-9); `centre_admin` |
| `appointment.booking_window_days` (proposed) | Site | 30 | 1-120 days; `centre_admin` |
| `appointment.min_lead_hours` (proposed) | Site | 2 | 0-72 hours, below window × 24; `centre_admin` |
| `walk_in_intent.daily_cap_count` (proposed) | Site | None | Empty or 1-500; `centre_admin` |
| `site.walk_in_daily_cap_count` (proposed) | Site | None | Empty or 1-500; `centre_admin` |
| Public-holiday reception | Site | Closed | Closed, open; `centre_admin` |
| Opt-in donation types | Site | None enabled (SHD-03) | BR-18; `centre_admin` within CTR-05 |
| What to bring; intake documents; default instructions | Site | What to bring empty (the PUB-02 summary always shows); intake documents and default instructions from seed texts reviewed by the RBTC | BR-17, BR-30; `centre_admin` |
| Intake hours | Site | Same as reception hours | BR-30; `centre_admin` |
| `appointment.cancellation_notice_hours` | Centre | 24 [02 §16.4] | 0-72 hours; `centre_admin` |
| Moderation hours; holiday option | Centre | CTR-01 hours ([03 §2]); no moderation on holidays | BR-26; `centre_admin` |
| Duty phone | Centre | Empty | BR-27; `centre_admin` |
| `request.moderation_sla_urgent_minutes`; `request.moderation_sla_standard_working_hours` | Centre | Platform values [02 §16.1] | From 15 minutes and from 1 working hour, up to the platform values; `centre_admin` |
| Need profile | Centre | "Any group", "Any component" ([01 §10.6] M-01) | BR-29; `centre_admin` |
| Paid programme; immune plasma programme | Centre | Off; off | BR-19, BR-20; `centre_admin` within CTR-05, with step-up |
| Printout languages | Centre | uz-Latn, ru | BR-31; `centre_admin` |
| SMS sender | Centre | Platform sender | CFG-05 assignments; `centre_admin` |
| Meal form | Centre | Cash (CNF-57) | Meal, cash, meal or cash; `centre_admin` |
| Centre values (medical tightening) | Centre | None | BR-21, BR-22; `centre_admin` proposes, an eligible `centre_physician` approves |
| `walk_in_intent.planning_horizon_days` at the centre | Centre | Platform value [02 §16.4] | 1 day up to the platform value; `centre_admin` |
| `staff_record.hourly_view_limit_count` at the centre | Centre | Platform value (DNR-09) | 10 up to the platform value (floor proposed to DNR-09); `centre_admin` |
| `milestone_award.posting_due_working_days` at the centre (V1) | Centre | Platform value (RPT-03) | 1 working day up to the platform value; `centre_admin` |
| `centre_settings.schedule_ahead_max_days` (proposed) | Platform | 90 days | 30-365 days; `platform_admin`, audited |
| `centre_settings.tightening_approval_expiry_days` (proposed) | Platform | 14 days | 3-60 days; as above |
| `centre_settings.no_slots_reminder_days` (proposed) | Platform | 7 days | 1-30 days; as above |

Read, not owned: `walk_in_intent.planning_horizon_days`, `appointment.short_notice_hours`, `appointment.confirm_request_hours_before` [02 §16.4]; `request.escalation_on_call_minutes`, `request.escalation_regional_minutes`, `request.escalation_platform_minutes` [02 §16.1]; `centre.suspension_grace_days`, `centre.reopen_window_days`, `site.reopen_window_days` [02 §16.7]; `reference_data.draft_expiry_days` (CFG-03); `quiet_hours.end_time` (CFG-05).

## 7. Data

Visibility: **S** the centre's staff (M38 read); **E** editors under BR-2; **R** platform readers (`platform_admin`, `support_agent`, `super_admin`, the region's `regional_coordinator` from V1). "Public" marks what a reader feature publishes. No field holds medical data. Allowed values and defaults are in the section 6 table.

| Field | Type | Required | Validation | Notes (personal data; visibility) |
|---|---|---|---|---|
| Walk-in policy | Enum or "Centre default" | Yes | BR-8, BR-9 | Not personal; public as the APT-01 mode |
| Booking window; lead time | Whole days; whole calendar hours | Yes | Section 6 table; lead below window × 24 | Not personal; applied by APT-02 |
| Intent cap; walk-in cap | Whole number or empty | No | 0 refused: for intents with the hint "Use Walk-in only instead", for walk-ins because walk-ins are always accepted | Not personal; S, E, R |
| Holiday reception | Enum or "Centre default" | Yes | Closed, open | Not personal; public through APT-01 |
| Opt-in donation types | Set of SHD-03 codes per site | No | BR-18 | Not personal; public as offered types; AUT never listed |
| What to bring; intake documents | Text per locale | No | Up to 300 characters each; uz-Latn required for a field that is used; BR-17 | Public |
| Intake hours | "Same as reception hours" or a weekly grid | Yes | Zero to two intervals per weekday on a five-minute grid inside ONB-02 hours | Public |
| Default instructions | Text per locale | No | Up to 500 characters; uz-Latn required when used; BR-17 | Public on requests |
| Cancellation notice | Whole hours | Yes | Section 6 table | Not personal; copied onto each appointment and shown to the donor at booking |
| Moderation hours; holiday option | Weekly grid; enum | For moderating centres | BR-26 | S, E, R; requesters see only expected times |
| Duty phone; owner | E.164; "Centre line" or a linked ACC-08 assignment | No; owner required with a number | +998 mobile or landline [03 §5] | Personal when a staff member's number (section 10); S and MOD-07 escalation recipients |
| SLA targets | Minutes; working hours | Yes | BR-28 bounds | S, E, R |
| Need profile | Groups ("Any group" or one to seven of eight ABO/RhD groups) and components ("Any component" or SHD-03 requestable components) | Yes | BR-29 | Public in replacement information |
| Paid programme; immune plasma programme | Yes or no each, with the step-up record | Yes | BR-19, BR-20 | S, E, R; never public |
| Printout languages | Set | Yes | uz-Latn plus one or both of uz-Cyrl, ru; printed in that fixed order | S, E, R |
| SMS sender; cap request | CFG-05 sender reference; reason of 20-500 characters, state, answer | Sender yes | BR-32 | S, E, R |
| Meal form | Enum | Yes | Meal, cash, meal or cash recorded per visit | Not personal; DPR-06 shows it to the donor (V1) |
| Centre-adjustable parameters | Number per parameter, or "Platform value" | Yes | BR-35 floors | S, E, R |
| Centre value | Parameter, value and unit, kind (new, change, end), effective date, justification of 20-1,000 characters, optional file (PDF, JPEG or PNG, up to 10 MB), proposer, approver, note of 10-500 characters, `config_change` state | Per proposal | BR-21, BR-22 | Staff identities are personal; S, E, R; no donor or patient data |
| Version | Section, scope, values before and after, author, on-behalf reason, saved and effective times, label, restored-from reference | System | BR-3 | Staff identities; S, E, R |
| Confirmation | Account, time | System | BR-6 | Staff identity; S, E, R |

**Reference data and seeds.** The ONB-05 seed file (section 6 defaults; donor texts in uz-Latn and ru reviewed by the RBTC, uz-Cyrl derived by LOC-02); CTR-01 hours from [03 §2], with the [03 §2] hours of the facility's kind as fallback (BR-5); the CTR-05 policy with the `OD-04` default; SHD-03 donation types and requestable components; RUL-01's Uzbekistan profile with the tightenable markers of BR-21, seeded until CFG-01 ships at V1; the CFG-03 calendar and constants; CFG-05 senders and budget rows; OPS-02 usage figures; LOC-01 locales. `centre_settings.*` are seeded values until CFG-03 lists them (Q-14). ONB-05 is itself the MVP editor of centre settings.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators save one section | First commit wins; the second sees the reload message (BR-4) |
| E-2 | A second scheduled version, a past date, or a date beyond `centre_settings.schedule_ahead_max_days` | Replace prompt; past and distant dates refused (BR-3) |
| E-3 | A booking or intent commits in the same second as a policy save | Checked against the versions at its own commit; first committed wins [02 R-4] (BR-3) |
| E-4 | Site leaves "Slots" with 40 future bookings | All stay valid with reminders; no new slots for dates from the effective date (BR-10) |
| E-5 | Site moves to "Slots" with open intents | Intents stay; conversion offered (BR-10) |
| E-6 | "Slots" without capacity | Ticked warning; donors see no free times and may walk in; repeated Task once the site is active (BR-11) |
| E-7 | Window shortened or lead time raised after bookings exist | Existing bookings untouched (BR-12) |
| E-8 | Notice changed after a donor booked | The shorter of the stored value and the value in force at cancellation decides (BR-13) |
| E-9 | Intent cap lowered below a date's count; a pledge-coded intent at the cap | Nothing cancelled; uncoded donor intents refused; coded intent accepted and counted (BR-14) |
| E-10 | Walk-in cap reached as a relative arrives with a case code | Coded check-ins not counted; banner only; nobody refused (BR-15) |
| E-11 | Holiday "Open" with a SCH-01 closed exception, or on a weekday without hours | Closed in both cases (BR-16) |
| E-12 | CFG-03 adds a day off on which plans exist | CFG-03 BR-24 tasks the centre; BR-16 decides whether the site is closed; nothing cancelled automatically |
| E-13 | PL disabled at a site with plasma bookings | S5 offers disabling after the last booking or cancelling the bookings through SCH-04; no booking is left that the desk could not record (BR-18; SHD-03 E-4) |
| E-14 | CTR-05 withdraws paid-donor recruitment while the programme is on | "Blocked"; DNR-04 offers only "free" from that moment; a re-save is needed if restored (BR-8, BR-19) |
| E-15 | Immune programme with no site offering PL | Refused at save; later "Inactive" (BR-20) |
| E-16 | Centre value equal to or looser than the national value | Refused, showing the national value and article (BR-22) |
| E-17 | The proposer is the centre's only whole-centre `centre_physician` | Refused at submission: no eligible approver, with the ONB-04 pointer (BR-22; Q-5) |
| E-18 | Physician approves as the proposer withdraws | First committed wins; the other sees the current state [02 R-4] |
| E-19 | Approval after the proposed effective date | Effective at the approval commit (BR-22) |
| E-20 | National profile becomes as strict as a centre value, then looser again | "Superseded" with a Task to end it; if not ended, the centre value applies again once the national value is looser (BR-25) |
| E-21 | Booked before a tightening was approved, visiting after its date | Honoured; marked at check-in; the physician decides (BR-24) |
| E-22 | Donor's dates rest on self-reported donations | Warning, never a block (BR-23) |
| E-23 | Need profile narrowed while cases are open | Open cases keep their profile; new ones refuse mismatched credits, and the donation remains an ordinary free donation (BR-29) |
| E-24 | Moderation grid emptied; set round the clock | Empty refused; round the clock means no request is ever outside moderation hours (BR-26) |
| E-25 | Moderation hours changed while a standard clock runs | Recomputed from the commit; due time never earlier (BR-26) |
| E-26 | SLA target above the platform value; platform value later lowered below it | Refused; the stricter platform value applies (BR-28) |
| E-27 | Custom intake hours outside reception hours; ONB-02 later shortens hours | Refused at save; later the overlap applies with a Task (BR-30) |
| E-28 | A text with a phone number other than the centre's published ones, a link, a money amount or a patient's name; a text with "transport money" | Refused naming the problem; the second is held for TRS-01 and the previous text stays live (BR-17) |
| E-29 | CFG-05 suspends the centre's sender; SMS cap reached | CFG-05 moves the centre to the platform sender and tells the administrators; S3 explains; the choice is not restored by itself; at the cap CFG-05 BR-26 applies and the panel offers a cap request (BR-32) |
| E-30 | Meal form changed at midday | Donations recorded earlier keep their form; later ones follow the new form; a paper back-entry takes the form in force at its original time (BR-3, BR-33) |
| E-31 | Scheduled version when the centre is suspended, then closed | Applied during the suspension; cancelled at closure (BR-7) |
| E-32 | Site added after go-live; site closed with site values | New site on centre defaults; closed site read-only with history (BR-1, BR-7) |
| E-33 | Private plasma centre under `OD-04` | Reduced sections; sites fixed on "Walk-in only" (BR-8) |
| E-34 | Region not enabled for planning (CFG-06) | Policy stored with "Not enabled in your region"; APT-01 BR-20 shows "Planning through Bedonor is not yet available here" [02 R-7] (BR-8) |
| E-35 | `platform_admin` edits a live centre at MVP or tries to confirm settings | Refused (BR-2, BR-6) |
| E-36 | A hijacked administrator account switches the paid programme on or changes the sender | Step-up for programmes; every other administrator told; any other `centre_admin` restores the previous values (BR-3, BR-19, BR-37); account recovery through ACC-05 |
| E-37 | Primary site temporarily closed for renovation | Centre timers keep its weekly hours (BR-34 (d)) |
| E-38 | Karakalpakstan centre asks for Karakalpak printouts | Not before LOC-04 (V1); ru or uz-Cyrl meanwhile (BR-31) |
| E-39 | Ramadan evening reception and moderation | SCH-01 exceptions for reception; a scheduled moderation-hours version for the window [03 §10], [03 U12] |
| E-40 | CTR-05, RUL-01, ONB-02, SHD-03, SCH-01 or plan data unreachable during a save | Refused with "Could not check the rules; nothing has changed" (BR-4) |
| E-41 | The facility withdraws during onboarding, then a new application is approved | Record discarded with the onboarding data; the new approval seeds a fresh record; the old versions survive only in the audit (BR-1, BR-5) |
| E-42 | A never-active site draft is discarded | Its record goes with it (BR-1; ONB-03 BR-14) |
| E-43 | Centre or site re-opened within its re-open window | Editable again; versions in force at closure apply; versions cancelled and proposals withdrawn at closure stay ended; a re-opened site raises a review Task (BR-7) |
| E-44 | "Now" save while a scheduled version of the same section exists | Asked to apply the change to the scheduled version too; with "No" the scheduled snapshot replaces the section on its date, as S5 states (BR-3 (c)) |
| E-45 | Holiday reception set to "Closed" with intents on a coming holiday | S5 offers applying from the day after that holiday or cancelling the plans through SCH-04 after a second confirmation (BR-16) |
| E-46 | Switch to "Slots" scheduled for next Monday; a donor plans for Friday and for Tuesday | Intent for Friday; booking for Tuesday, or no free time if SCH-01 has none; earlier intents for later dates stay valid (BR-3, BR-10) |
| E-47 | Two donors take the last intent place at once | First committed wins; the other gets the cap message (BR-14) |
| E-48 | Notice lowered from 48 to 24 hours after a booking | The shorter, 24, applies to that booking (BR-13) |
| E-49 | Lead time not below the window (72 hours with a 1-day window) | Refused: no slot could ever be bookable (BR-12) |
| E-50 | Pledge date beyond the booking window of a "Slots" donation site | Refused with the earliest and latest bookable dates (BR-12) |
| E-51 | CTR-01 entry without weekly hours at approval | Moderation grid seeded with the [03 §2] hours of its kind and "Seeded — check" (BR-5) |
| E-52 | A second proposal for a parameter with an open change | Refused, naming the open change (BR-22) |
| E-53 | A proposed minimum at or above the effective maximum (for example systolic pressure) | Refused: the range would be empty (BR-22) |
| E-54 | The national profile becomes as strict as a pending proposal | Approval refused: "No longer stricter than the national value" (BR-22) |
| E-55 | The proposer leaves before the decision; the approver leaves after it | The proposal can still be decided or withdrawn by another `centre_admin`; a decided value is unaffected (BR-22) |
| E-56 | A need-profile component stops being collected at every site | "Not collected", left out of MOD-01's default, Task (BR-29) |
| E-57 | The staff member whose number is the duty phone leaves the centre | Number removed with a Task; MOD-07 items stop showing it (BR-27) |
| E-58 | An administrator edits from a device outside Uzbekistan | Grids, dates and effective times in Tashkent time, labelled (LOC-01 BR-15) |
| E-59 | A donor text typed only in ru or uz-Cyrl | Refused until uz-Latn is entered; ru missing only warns (section 11) |
| E-60 | Intent cap stored at a site that moves to "Slots" | Kept, not shown or applied; applies again if the site returns to intents (BR-14) |
| E-61 | A paid donation recorded as free while the programme was off | Switching on changes nothing; only DNR-04's correction route with a second approver changes it (BR-19) |
| E-62 | Centre suspended with a pending proposal and a scheduled version | No approval or edit; an administrator may cancel the version or withdraw the proposal; otherwise the version applies and the proposal expires (BR-7, BR-22) |
| E-63 | Settings sheet printed while a change is scheduled | The sheet shows the values in force and the scheduled change with its date (BR-36) |
| E-64 | A "Slots" site whose published slots are all booked | No Task: the site has capacity (BR-11) |
| E-65 | AUT at a station's hospital blood department site | Checked against the department's row (ONB-03 BR-4 (f)); never offered at the station's other sites (BR-8, BR-18) |
| E-66 | A private plasma centre is later licensed to recruit donors | New sections appear with seed values and "Seeded — check"; sites stay "Walk-in only" until changed (BR-8) |
| E-67 | CTR-05 stops a site collecting an enabled opt-in type with plans | "Blocked"; recording stops (SHD-03 BR-6); every `centre_admin` gets a Task listing the plans to handle through SCH-04 (BR-8) |
| E-68 | A physician sees the approval Task only in the staff bot | The bot carries a link; approval needs the portal and step-up; the expiry clock runs (BR-22) |
| E-69 | The only `centre_admin` account is hijacked | ACC-05 recovery; the audit shows every change; from V1 a `platform_admin` may restore through CTR-03 (BR-2, BR-37) |
| E-70 | A restored version holds a text later removed by TRS-01 or a sender no longer assigned | That part is not restored; the rest passes the normal checks (BR-3 (d)) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Edit, schedule, restore or confirm settings | Saved only when confirmed; "Not saved, retry" (DP-1) | Not possible; the versions in force keep applying | None: settings are never recorded on paper | Re-entered online; effective from the commit, never back-dated |
| Propose or approve a centre value | Step-up code by Telegram with SMS fallback (ACC-05) | Waits; the expiry clock runs | Not accepted on paper | Decided online |
| Desk applies policy, caps, intake rules and centre values | Last loaded values shown with their time | The printed settings sheet (BR-36); walk-ins are always accepted | Settings sheet kept at the desk and reprinted after each change notice (DP-5) | None: the desk never changes settings |
| Meal form and paid basis at recording | Read with the donation's event time | Recorded on the daily donor log and the meal register (RPT-05) | Daily donor log | Back-entry takes the versions in force at the original time (BR-3 (e); DP-6) |
| Scheduled versions and moderation hours | Applied by the platform regardless of the centre's connection | MOD-07 escalation continues on its timers (DP-10) | MOD-07's paper route | Seen by staff on reconnection |

## 9. Notifications and integrations

ONB-05 messages only staff. Every message is `personal`, transactional (T) and outside the contact budget [00 §5.1 MS-2], rendered in each staff member's `staff_language` (LOC-01 BR-3, BR-11), free of donor, patient and health data, and sent through NTF-01 by the staff bot (ONB-06) and, where the table says Task, as a Blood Center Portal Task; transactional messages fall back to SMS as CFG-05 BR-21 sets, on the centre's budget line (CFG-05 BR-25). There is no staff inbox at MVP (NTF-04 is V1). Cascades override every message (MS-6). The donor texts of BR-17 and BR-30 are `public`-class content that APT-01, APT-04, PUB-03, REQ-04 and REQ-05 insert into their own pages and templates; in SMS, NTF-03 uses their GSM-7 Latin form or a link (MS-4).

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling |
|---|---|---|---|---|---|---|
| Setting changed | A BR-37 change | Every other `centre_admin` | `personal` | T | Staff bot | At once; section, values before and after, author, reprint reminder |
| Changed on your behalf | BR-2 | Every `centre_admin` | `personal` | T | Staff bot | At once, with the reason |
| Scheduled change in force | 00:00 of the effective date | Every `centre_admin` | `personal` | T | Staff bot | Held until `quiet_hours.end_time`, the owner's choice that CFG-05 BR-23 allows; one summary per morning |
| Approval needed; reminder | `config_change: draft → pending_approval`; half of `centre_settings.tightening_approval_expiry_days` | Eligible approvers (BR-22 (c)), the medical lead first | `personal` | T | Portal Task; staff bot with a link | At once; one reminder |
| Centre value decided or ended | → `scheduled`, `active`, `rejected`, `withdrawn`, `cancelled`; an "End" change in force | Proposer, every `centre_admin`, the centre's `centre_physician`s | `personal` | T | Staff bot | At once |
| Centre value superseded | BR-25 | Every `centre_admin` | `personal` | T | Portal Task; staff bot | When the profile version takes effect |
| No bookable slots | BR-11 | Every `centre_admin` | `personal` | T | Portal Task; staff bot | At once, then every `centre_settings.no_slots_reminder_days` |
| Blocked by the capability policy; plans for a type no longer offered | BR-8 | Every `centre_admin` | `personal` | T | Portal Task; staff bot | At once; counts per date, never names |
| Intake hours cut by new reception hours; need-profile component not collected; site re-opened | BR-30, BR-29, BR-7 | Every `centre_admin` | `personal` | T | Portal Task | At once |
| Duty phone set to your number; duty phone removed | BR-27 | The linked staff member; every `centre_admin` on removal | `personal` | T | Staff bot; Task on removal | At once |
| Cap-change request | BR-32 | `platform_admin` (CFG-05 Task) | `personal` | T | Admin Portal | At once |

Sent by others, not by ONB-05: sender moved and cap request answered (CFG-05 BR-20 and its message table); SMS budget warnings (CFG-05 BR-26); cancellations handed over under BR-16 and BR-18 (SCH-04); calendar-change Tasks (CFG-03 BR-24).

**Calls:** CTR-05 (options), CTR-01 (seed hours), ONB-01 (CL-6), ONB-02 (hours, text checks), ONB-03 (sites, primary site), ONB-04 (assignments, medical lead), RUL-01 (profile values, tightenable markers, evaluation), SHD-03 (types, components), SCH-01 (capacity), SCH-04 (handovers), CFG-03 (calendar, parameters), CFG-05 and SHD-08 (senders, budget, cap requests), OPS-02 (usage, cost, forecast), MOD-07 (rota, read only), LOC-01, LOC-02, LOC-03, SAF-05, TRS-01, ACC-05 (step-up), NTF-01, NTF-03, PRV-03. **Read by:** APT-01, APT-02, APT-03, APT-04, APT-07, SCH-01, SCH-03, SCH-04, DNR-01, DNR-02, DNR-03, DNR-04, DNR-09, RPT-05, MOD-01, MOD-02, MOD-06, MOD-07, REQ-01, REQ-04, REQ-05, RSP-01, RSP-03, RSP-04, PUB-03, ONB-02, ONB-03, CFG-03, LCY-01, LCY-02, GAM-07; from V1 CFG-01, SAF-04, DPR-06, DNR-06, DEF-10, RPT-03, CTR-03, CTR-04.

## 10. Permissions and privacy

| Capability | Who | Source |
|---|---|---|
| Read settings, history and the settings sheet | Every active staff member of the centre; `platform_admin`, `support_agent`, `super_admin`; `regional_coordinator` (V1, own region) | [00 §4.6 M38] |
| Edit, schedule, cancel, restore, confirm, choose the sender, request a cap change | `centre_admin` | M38 |
| Edit on behalf during onboarding (never confirm, never centre values) | `platform_admin` | M38 note; BR-2 |
| Propose, change, end, withdraw or cancel a centre value | `centre_admin` | M38; BR-22 |
| Approve or reject a centre value | A `centre_physician` of the centre with a usable whole-centre assignment, other than the proposer | Proposed note to M38 (Q-2); [00 §4.7 SG-1, SG-3, SG-6] |
| See centre values across centres | `platform_admin` | M38; BR-25 |

- **Safeguards.** SG-4 (second factor at sign-in; step-up for both programmes and for approvals), SG-5, SG-6, SG-7 (BR-8), SG-9 (BR-2) and SG-13 (BR-37) apply.
- **Personal data, legal basis and operators** [00 §5.4 LC-8], under the `OD-14` default:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Settings, centre values and donor texts | Organisation data | Platform agreement accepted by the authorised signatory (PRA-03) | Centre for content; platform for publication | With the centre record; discarded with the onboarding data on withdrawal (ONB-01 BR-16 (b)); after `centre.archived` under PRV-04 (V1) |
| Staff identities in versions, proposals, decisions, confirmations and audit | Personal, ordinary | Staff undertaking and platform agreement, a contract ground of Personal Data Law ZRU-547 (2019) Art. 18 as the research reports it (unverified; owner: legal) | Platform | PRV-03; PRV-04 from V1 |
| Duty phone that is a staff member's number | Personal, ordinary | The same contract ground; the holder is told (BR-27) | Platform | Current version until cleared or the holder leaves; then history and audit for the PRV-03 period |

- **No health data.** Centre values concern rules, never a person; previews and Tasks give counts, never names; donor texts may not name patients or donors (BR-17). Health Law 265-I Art. 45 is therefore not engaged, and no consent is collected because nothing personal is published.
- **Audit** (PRV-03): the BR-37 events, including every act on behalf with its reason, every restore and every step-up.

## 11. Localization and regional notes

- Screens in uz-Latn (default), uz-Cyrl, ru and staff English (LOC-01 BR-1); Karakalpak with LOC-04 (V1). Working labels: "Settings" (Sozlamalar / Настройки), "Walk-in policy" (qabul tartibi / режим приёма), "Confirm settings" (Sozlamalarni tasdiqlash / Подтвердить настройки), "Centre rule" (markaz qoidasi / правило центра); final strings through LOC-03 and, from V1, CFG-04.
- Donor texts: uz-Latn required, ru recommended with a warning when missing (LOC-01 fallback otherwise), uz-Cyrl derived by LOC-02 and tagged "Converted automatically" until edited, en optional; stored with the official characters [03 §8].
- Grids, dates and effective times in Asia/Tashkent on the 24-hour clock, in five-minute steps, weeks from Monday, dates DD.MM.YYYY ([01 §1.4] R-DATE-01; [03 §9]), labelled "Tashkent time" on a device in another time zone (LOC-01 BR-15); seeded hours differ between the RBTC and the regional stations [03 §2].
- Holidays come from CFG-03 with regional entries and the five-day and six-day patterns; Ramadan evening reception is a SCH-01 exception and moderation hours can follow it through a scheduled version [03 §10], [03 U12].
- Duty phone shown as +998 90 123 45 67 and stored in E.164 [03 §5]; centre sender names are Latin and need gateway registration (CFG-05 BR-20, [03 U6]); costs in whole so'm (LOC-01 BR-16).
- Printouts lead with uz-Latn, then uz-Cyrl, then ru; the Nukus station of Qoraqalpog'iston Respublikasi gets Karakalpak printouts only with LOC-04 [03 §3], [03 §8].
- Replacement-donation texts follow [00 §5.6 WR-10]: they never promise that blood goes to the patient, and the need profile is never presented as "match the patient's group" [03 §11].

## 12. Analytics and success metrics

- **Events:** section saved (section, scope, fields, now or scheduled); version in force; scheduled version cancelled; version restored; settings confirmed (days since approval); policy changed (from, to, plans kept); plans handed to SCH-04 under BR-16 or BR-18 (count); intent refused at the cap; walk-in cap reached; no-slots Task; type enabled or disabled; centre value proposed, refused (reason), approved, rejected, withdrawn, cancelled, ended, superseded; programme switched; sender changed; cap requested; option blocked by the capability policy; settings sheet printed.
- **KPIs:** CL-6 confirmed rather than waived before go-live (at least 90%) and median approval-to-confirmation days; plans cancelled silently by settings changes (0) and plans handed to SCH-04 (tracked, with notices sent 100%); daily check of effective values against the profile (0 breaches); share of active public sites per walk-in policy over time (G4); intents refused by caps (under 5% of attempts); late-cancellation rate by notice value; moderation SLA attainment against centre targets (G5); median decision time for centre values (at most 2 working days); centre values per parameter across centres, reported to the [01 §17] owners; support tickets caused by settings per 1,000 plans (G6).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, E-32 | Centre default "Walk-in intent plus walk-in"; a site created after go-live; a closed site with site values | The two sites' settings open | The new site shows "Centre default" on every inheritable field and "Same as reception hours"; the closed site is read-only with its history |
| AC-2 | BR-1 | Site S has its own booking window of 60 | The centre default changes from 30 to 45 | S keeps 60, other sites show 45; after "Use centre default", S shows 45 |
| AC-3 | BR-2, E-35 | A centre in `centre.active`; another in `centre.onboarding` | A `platform_admin` saves a section in each | Refused for the live centre; saved in onboarding with a reason, marked on behalf, every `centre_admin` told |
| AC-4 | BR-2 | A `centre_moderator` | Opens Settings | Read-only; "Print settings sheet" available |
| AC-5 | BR-3, E-2 | `centre_settings.schedule_ahead_max_days` at 90; one scheduled version of a section | A past date, a date 91 days ahead, then another scheduled save | First two refused; the third asks to replace and leaves one scheduled version |
| AC-6 | BR-3, E-3 | S on intents; at 10:00 on 12.11.2026 a `centre_admin` saves "Slots" with "Now" | A donor intent for 13.11 commits at 09:59; another at 10:01 | The first stays valid; the second is refused because intents are no longer offered for that date |
| AC-7 | BR-4, E-1 | Two administrators open "Requests" | Both save | The second is refused with "Changed by NAME at HH:MM; reload" |
| AC-8 | BR-4, E-40 | The connection drops during a save; separately SCH-01 does not answer | Save | "Not saved, retry", never "Saved"; "Could not check the rules; nothing has changed" |
| AC-9 | BR-5 | A regional station approved in ONB-01 | Settings open | Section 6 seed values; moderation hours equal the CTR-01 hours; every section "Seeded — check" |
| AC-10 | BR-6 | No validation error; then an error in one section; at another centre CL-6 was waived and the centre is live | A `centre_admin` confirms; a `platform_admin` tries to confirm; the other centre's `centre_admin` confirms | CL-6 "Done" with account and time, chips cleared; with the error the button names the section; the `platform_admin` is refused; at the other centre the chips clear and CL-6 stays "Waived" |
| AC-11 | BR-7, E-31 | Two scheduled versions and a pending centre value; the centre is suspended, then closed | The first date passes during the suspension; the centre closes before the second | The first applies; the second is cancelled and the proposal withdrawn by `system`; settings read-only throughout |
| AC-12 | BR-7 | A centre in `centre.onboarding` with S on "Slots" | A guest searches venues | S is not listed and nothing is bookable (ONB-01 BR-15) |
| AC-13 | BR-8, E-14 | Paid programme on | CTR-05 withdraws paid recruitment, later restores it | "Blocked by the capability policy" and only "free" at DNR-04 at once; after restoring, still blocked until a `centre_admin` saves again |
| AC-14 | BR-8, E-33 | A private plasma centre under the `OD-04` default, without donation recording | Settings open; then CTR-05 lets it record donations | First only "Messaging and printouts", "Platform parameters" and holiday reception, sites fixed on "Walk-in only"; then "Programmes", "Meal" and "Medical rules" also show |
| AC-15 | BR-9 | Three sites, one per policy | A donor opens each venue page; a walk-in arrives at each desk | Actions as APT-01 BR-18; every walk-in accepted |
| AC-16 | BR-9 | A request whose donation site is "Walk-in only"; a "Slots" site | A donor pledges a date; a registrar creates a plan at each site | Expected arrival for the pledge; no staff plan at the first site, a booking at the second |
| AC-17 | BR-10, E-4 | S on "Slots" with 40 future bookings | Switched to "Walk-in intent plus walk-in" from Monday 16.11.2026 | S5 lists 40 valid plans per date; none cancelled; reminders continue; no slot offered for dates from 16.11 |
| AC-18 | BR-10, E-5 | Open intents at S | S switched to "Slots" | Intents unchanged; APT-07 offers conversion |
| AC-19 | BR-11, E-6 | No SCH-01 capacity at an active site S | "Slots" saved | Warning must be ticked; Task to every `centre_admin`, repeated after `centre_settings.no_slots_reminder_days` until capacity exists |
| AC-20 | BR-12 | Window 30 and lead 2 at a "Slots" site, at 10:00 on Monday 02.11.2026 | A donor searches; a `centre_registrar` books 07.12.2026 | No donor slot starts before 12:00 that day and none falls after 02.12.2026; the staff booking succeeds where capacity exists |
| AC-21 | BR-12, E-7 | A booking for 21.12.2026 | Window cut to 14 and lead raised to 24 | Booking unchanged |
| AC-22 | BR-13, E-8 | Two donors booked 10:00 slots on 10.11 under notice 24; the notice is then set to 48 | One cancels at 09:00 on 09.11, the other at 11:00 on 09.11 | The first (25 hours before) is not late; the second (23 hours before) is late |
| AC-23 | BR-13 | Notice 24 | The donor reschedules 10 hours before the slot | Not a late cancellation |
| AC-24 | BR-14, E-9 | Cap 50 and 50 open intents for 12.11 at S | Donor intent without a code; donor intent with a case code; staff-created intent | First refused with the message; the others accepted; count 52 |
| AC-25 | BR-14 | 60 open intents for 12.11 | Cap lowered to 40 | No intent cancelled; uncoded donor intents refused |
| AC-26 | BR-15, E-10 | Walk-in cap 30 reached | A walk-in without a code; a relative with a case code | Banner for the first only; the second is not counted; nobody refused |
| AC-27 | BR-16, E-11 | "Open on public holidays"; 21.03.2027 is a CFG-03 day off on a Sunday; S has Sunday hours, T has none | APT-01 computes hours | S open with Sunday hours, T closed; a SCH-01 closed exception closes S |
| AC-28 | BR-16, E-12 | CFG-03 adds a day off on 16.11 where S has 10 intents and the holiday value is "Closed" | The calendar version takes effect | No plan cancelled by ONB-05; the CFG-03 Task reaches the `centre_admin` |
| AC-29 | BR-17, E-28 | The centre's published phone is +998 71 200 00 00 | Notes containing "+998 90 123 45 67", "+998 71 200 00 00" and "transport money" are saved in turn | The first is refused naming the phone number; the second is saved; the third is held for TRS-01 and the previous note stays live |
| AC-30 | BR-17 | A saved site note | Venue page and final reminder render | The Regulation 2556 Art. 12 summary comes first, then the note |
| AC-31 | BR-18, E-13 | PL enabled at S with 6 plasma bookings, the last on 20.11 | A `centre_admin` disables PL from today | S5 offers "Disable from 21.11" or cancelling 6 plans through SCH-04 after a second confirmation; with the first, PL stays bookable and recordable for dates up to 20.11 and new PL plans for dates from 21.11 are refused at once |
| AC-32 | BR-18 | A collection point and a hospital blood department site | The opt-in list opens on each | AUT only at the department; WB never switchable |
| AC-33 | BR-19, E-36 | CTR-05 allows paid recruitment | A `centre_admin` switches the paid programme on | Step-up asked; on; DNR-04 offers "paid"; other administrators told; no public page or donor message mentions it |
| AC-34 | BR-19 | The programme on with past paid donations | Switched off | Past records unchanged; DNR-04 offers only "free" |
| AC-35 | BR-20, E-15 | No site offers PL | Immune programme switched on; PL enabled, retried; PL later disabled everywhere | Refused; then saved after step-up; then "Inactive: no site offers plasma" |
| AC-36 | BR-21 | The tightenable list | S4 opens | Interval durations, cap counts and volumes, age maximums, weight, height, Hb, Hct and vital-sign bounds listed; deferral durations, `cap.counting_window`, `interval.autologous_counts_as` and `eligibility.pulse.regular_rhythm_required` absent |
| AC-37 | BR-22, E-16 | A proposal equal to the profile value of `cap.whole_blood_per_year.male_count` | Submitted | Refused, showing the national value and its article |
| AC-38 | BR-22, E-17 | The proposer also holds a whole-centre `centre_physician` assignment; physician P1 is scoped to one collection point; physician P2 covers the whole centre | Each opens the approval | The proposer and P1 are refused; P2 approves with a step-up code |
| AC-39 | BR-22 | Expiry 14 days, no decision | Day 14 ends | `pending_approval → withdrawn` by `system`; proposer told |
| AC-40 | BR-22, E-18, E-19 | Proposed effective date 05.11 | A physician approves on 09.11 while the proposer withdraws | First committed action wins; an approval makes the value effective at its commit |
| AC-41 | BR-23 | A centre value for `cap.whole_blood_per_year.male_count` (CNF-16); a male donor whose centre-recorded whole-blood donations in the counting window equal it | He books whole blood at the centre and at another centre | Refused at the centre with "Centre rule" and the centre date; allowed elsewhere; his DPR-02 date unchanged |
| AC-42 | BR-23, E-22 | The same donor with self-reported donations only | Books at the centre | Warning and "verify at desk"; booking allowed |
| AC-43 | BR-24, E-21 | A booking committed on 20.11 for 10.12; a centre value approved on 25.11, effective 01.12 | The donor checks in on 10.12; another donor tries on 26.11 to book 10.12 | "Planned before the centre rule of 01.12.2026" shown and the physician decides, an override needing a justification and an audit entry; the second booking is evaluated with the centre value |
| AC-44 | BR-25, E-20 | A centre value stricter than the profile | A profile version equal to it takes effect, later one looser than it; a `platform_admin` opens the overview | "Superseded by the national value" with a Task; with the looser version the centre value applies again; the overview lists values and justifications without edit controls |
| AC-45 | BR-26, E-24 | A moderating centre | Saves an empty grid; then 00:00-23:59 every day | Empty refused; round the clock saved and no request is ever outside moderation hours |
| AC-46 | BR-26, E-25 | A standard request due at 15:00 | Moderation hours shortened at 11:00 | Due time recomputed, never before 15:00 |
| AC-47 | BR-27 | A duty phone saved as a centre line | A guest opens the centre page; a `platform_moderator` opens a MOD-07 escalation item | Absent from the page; shown in the item |
| AC-48 | BR-28, E-26 | Platform urgent target 60 | The centre sets 90, then 30; later the platform value drops to 20 | 90 refused; 30 saved and shown to requesters; then 20 applies |
| AC-49 | BR-29, E-23 | Profile changed from "Any group" to O and A; an open case under "Any group" | A request is approved; an invitee of group B donates for the open case | The request defaults to O and A; the B donation credits the open case |
| AC-50 | BR-30, E-27 | Custom intake hours Monday to Wednesday, 08:00-12:00 | An invitee plans Thursday with the case code; ONB-02 later moves Monday's opening to 10:00; a request is approved at the site | Warning, not block; Monday intake becomes 10:00-12:00 with a Task; the request's instructions are pre-filled and its default visiting window is the intake hours |
| AC-51 | BR-31, E-38 | Languages uz-Latn, ru, uz-Cyrl at a Nukus centre | A QR sheet and a notice are printed; Karakalpak is looked for | Both in uz-Latn, uz-Cyrl and ru, in that order; Karakalpak not offered |
| AC-52 | BR-32, E-29 | A centre sender chosen; one open cap request | CFG-05 suspends the sender; a second cap request is made; the sender is registered again | The next SMS uses the platform sender and S3 explains; the second request is refused until the first is answered; the centre sender is used again only after a `centre_admin` chooses it |
| AC-53 | BR-33, E-30 | Meal form "Cash" | Changed to "Meal or cash, recorded per visit" at 12:00; a 10:00 donation is back-entered from paper at 14:00 | Earlier donations keep "cash"; later ones ask the desk to record the form; the back-entered donation takes "cash" |
| AC-54 | BR-34, E-37 | Primary site temporarily closed; site U with Saturday hours; moderation holiday option "No moderation" | A centre-level time is computed; a five-day-pattern day off falls on a Saturday; a public holiday falls on Wednesday | Primary site's weekly hours used; U counts the Saturday as a working day; Wednesday adds no moderation working time |
| AC-55 | BR-35 | Platform `walk_in_intent.planning_horizon_days` at 30 | The centre sets 14, then 40, then 0 | 14 applies to APT-07 at its sites; 40 and 0 refused |
| AC-56 | BR-36, E-63 | A duty phone that is a staff member's number, centre values and a change scheduled in 10 days | A registrar prints the settings sheet | Policy, caps, intake rules, need profile, centre values with dates, moderation hours and the scheduled change with its date; watermark; no duty phone or other personal data |
| AC-57 | BR-37 | The sender is changed | Saved | Audit entry with before and after, actor, role and channel; every other administrator told with the reprint reminder; no donor message |
| AC-58 | BR-8, E-34 | Region not enabled for APT-07; S on intents | A `centre_admin` saves; a donor opens S | Saved with "Not enabled in your region"; the donor sees "Planning through Bedonor is not yet available here" |
| AC-59 | E-39 | A moderation-hours version scheduled for the Ramadan window | The window starts and ends | The Ramadan grid applies on its date; the next version restores the usual grid |
| AC-60 | Section 8 degraded rows | The desk computer is offline | Staff need the site's rules | The printed settings sheet is used; walk-ins are accepted; no setting can be changed until online |
| AC-61 | BR-1, BR-7, E-41, E-42 | A centre in `centre.onboarding` with saved settings and a discarded site draft | The facility withdraws; later a new application is approved | The draft's record went with it; the centre's record is discarded at withdrawal; the new approval shows seed values with "Seeded — check"; the old versions appear only in the audit |
| AC-62 | BR-7, E-43 | A centre closed with a scheduled version and a pending centre value | It is re-opened within `centre.reopen_window_days` | Settings editable; the versions in force at closure apply; the scheduled version stays cancelled and the proposal withdrawn |
| AC-63 | BR-3, E-44 | A site's "Visits" section has a version scheduled from 01.12 setting the window to 60 | On 20.11 a `centre_admin` sets the walk-in cap to 30 "Now" and answers "Also apply"; the test is repeated answering "No" | With "Also apply" the cap is 30 now and stays 30 from 01.12 with the window 60; with "No" S5 warned and the cap returns to its old value on 01.12 |
| AC-64 | BR-3, E-36, E-70 | A sender change and a note edit made by a hijacked account; an earlier note removed by TRS-01 | Another `centre_admin` restores the previous version from S6 | A new version with the earlier sender and note is saved after the normal checks; the removed note is not restored; history keeps every version |
| AC-65 | BR-16, E-45 | S "Open on public holidays", with 8 intents on 21.03.2027 | A `centre_admin` saves "Closed" from today | S5 shows 8 plans on 21.03 and offers "Apply from 22.03.2027" or cancelling them through SCH-04 after a second confirmation; no plan is cancelled without that confirmation |
| AC-66 | BR-3, BR-10, E-46 | On 09.11 S's switch to "Slots" from 16.11 is saved; SCH-01 has capacity from 16.11; an intent for 18.11 committed on 05.11 | A donor plans 12.11, then 18.11 | Intent offered for 12.11; booking offered for 18.11; the earlier intent for 18.11 stays valid |
| AC-67 | BR-14, E-47 | One intent place left on 12.11 | Two donors commit uncoded intents at the same moment | The first committed is accepted; the other gets the cap message |
| AC-68 | BR-13, E-48 | A booking for 10:00 on 10.11 made under notice 48; the notice is then lowered to 24 | The donor cancels at 09:00 on 09.11 | Not late: the shorter value, 24, applies |
| AC-69 | BR-12, E-49, E-50 | Window 1 day at site S; window 14 at "Slots" site T | Lead time 72 is saved at S; a donor pledges a date 20 days ahead at T | The lead time is refused; the pledge date is refused with the earliest and latest bookable dates |
| AC-70 | BR-5, E-51 | A regional station's CTR-01 entry has no weekly hours | ONB-01 approval | Moderation grid seeded with the regional stations' [03 §2] hours and "Seeded — check" |
| AC-71 | BR-22, E-52, E-53 | A pending change for `cap.whole_blood_per_year.male_count`; separately a proposed `eligibility.bp.systolic_min_mmhg` at or above the effective `eligibility.bp.systolic_max_mmhg` | Each is submitted | The first is refused naming the open change; the second as an empty range |
| AC-72 | BR-22, E-54 | A pending proposal of 4; a profile version setting 4 takes effect before the decision | The physician approves | Refused: "No longer stricter than the national value" |
| AC-73 | BR-22, E-55 | A pending proposal whose proposer's `centre_admin` assignment ends; an approved value whose approver later leaves | Another `centre_admin` withdraws the first, or a physician approves it; the second value's date passes | Either decision is accepted; the second value takes effect unchanged |
| AC-74 | BR-29, E-56 | Need profile with platelets; PLT enabled at one site only | PLT disabled there | The profile shows "Not collected"; MOD-01's default omits platelets; Task to every `centre_admin` |
| AC-75 | BR-27, E-57 | A duty phone linked to a `centre_moderator`'s assignment | The holder is told at saving; later the assignment is revoked | The number leaves the current version, every `centre_admin` gets a Task and MOD-07 items no longer show it |
| AC-76 | Section 11, E-58 | A `centre_admin` on a device set to UTC+3 | Schedules a version for 01.12 | Dates and grids shown in Tashkent time with the "Tashkent time" label; the version takes effect at 00:00 Tashkent time |
| AC-77 | BR-17, E-59 | A what-to-bring note typed only in ru | Saved; then saved with uz-Latn and no ru | First refused: uz-Latn required; then saved with a warning, uz-Cyrl derived and tagged "Converted automatically" |
| AC-78 | BR-14, E-60 | Intent cap 40 at S | S moves to "Slots", then back to intents | Cap hidden and unused while on slots; 40 applies again after the return |
| AC-79 | BR-19, E-61 | A paid plasma donation recorded as free while the programme was off | The programme is switched on | The record is unchanged; only DNR-04's correction route with a second approver changes it |
| AC-80 | BR-7, E-62 | A suspended centre with a pending proposal and a scheduled version | A physician opens the proposal; a `centre_admin` cancels the version; the expiry passes | No approval possible; the cancellation is accepted; `system` withdraws the proposal at expiry |
| AC-81 | BR-11, E-64 | An active "Slots" site whose published slots in the window are all booked | The daily check runs | No Task |
| AC-82 | BR-8, BR-18, E-65 | A regional station whose CTR-05 rows allow AUT only for `hospital_blood_department` | The opt-in lists open at its department site and its main building | AUT offered at the department only |
| AC-83 | BR-8, E-66 | A private plasma centre with reduced sections | CTR-05 adds donor recruitment | The site "Visits" and "Donor texts" tabs appear with seed values and "Seeded — check"; sites stay "Walk-in only" until changed |
| AC-84 | BR-8, E-67 | GRN enabled at S with 2 staff-arranged visits | CTR-05 stops S collecting GRN | GRN "Blocked"; recording refused; every `centre_admin` gets a Task listing the 2 visits to handle through SCH-04 |
| AC-85 | BR-22, E-68 | An approval Task delivered to a physician through the staff bot | The physician taps the link | The portal opens S4 behind sign-in; approval needs a step-up code; the bot offers no approve button |
| AC-86 | BR-2, BR-37, E-69 | A centre with one `centre_admin` whose account was hijacked and recovered through ACC-05 | The holder opens History | Every change shows actor, channel and values; the holder restores the previous values (BR-3 (d)); no `platform_admin` can edit the live centre at MVP |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Reduced settings for private plasma centres (BR-8) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy, read at every save |
| `OD-06` | Moderation hours and the after-hours path (BR-26, BR-27) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | MOD-07 rota and timers; roles `centre_moderator`, `regional_coordinator` (V1), `platform_moderator` |
| `OD-03` | The paid programme stays invisible to the public (BR-19) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Ledger display rules |
| `OD-05` | Deferral durations are not centre-tightenable (BR-21, Q-4) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | Q-4; a later RUL-01 tightenable marker |
| `OD-07` | Where auto-approval is configured (section 2) | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | The per-centre setting lives in MOD-07, not ONB-05 |
| `OD-13` | Stock by product (Q-7) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | ONB-01 stance |
| `OD-14` | Operator of settings and audit (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRA-03 terms |
| CNF-04 | Opt-in apheresis types (BR-18) | Offered only where a centre enables them (ONB-05) | RBTC | Site enablement |
| CNF-16 | Male whole-blood cap as the typical centre value (BR-21 to BR-25) | 5 (law); centres may tighten to 4 | RBTC | Centre value |
| CNF-57 | Meal form (BR-33) | 1,360,000 so'm from 01.09.2026; meal norm 40,800 so'm; per-centre setting | Legal + RBTC | Setting; seed "Cash" |
| [02 §17 OI-04] | Notice and the proposed appointment and intent parameters | [02 §16.4] | APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04 | Parameters |
| [02 §17 OI-01] | SLA targets (BR-28) | [02 §16.1] | MOD-01, MOD-07 | Parameters, stricter only |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Adopt `appointment.booking_window_days`, `appointment.min_lead_hours` and `walk_in_intent.daily_cap_count` in [02 §16.4], `site.walk_in_daily_cap_count` in [02 §16.7], `centre_settings.*` in a new [02 §16] subsection, and the glossary terms "Centre default", "Centre value (centre rule)" and "Intake hours" [00 §1.5]? | Yes, as section 6 defines them | Lead product manager |
| Q-2 | Add a note to [00 §4.6 M38] that a `centre_physician` with a whole-centre assignment, other than the proposer, approves centre values, extending SG-1 and SG-3; should the medical lead (ONB-04 BR-15, proposed) be the only approver once designated? | Yes to the note; any eligible physician may approve, the medical lead listed first. Until ACC-07 accepts the note, no centre value can be approved and the national profile applies unchanged | ACC-07 owner; lead product manager |
| Q-3 | RUL-01 to mark tightenable parameters with their direction and to evaluate with centre values per site (BR-21, BR-23) | As BR-21 | RUL-01 author with the RBTC |
| Q-4 | Centre tightening of deferral durations and questionnaire mappings | Not at MVP: other centres see a deferral's end date under `OD-05`, so a centre-specific duration would confuse them | RBTC with the RUL-03 and CFG-02 authors |
| Q-5 | A centre whose only whole-centre physician is the proposer cannot tighten | No exception at MVP: extend a physician's scope in ONB-04; review an RBTC approval route at V1 | RBTC |
| Q-6 | May a site switch off a `standard` type, for example a plasma-only collection point? | Not at MVP; the site note explains (BR-17) | SHD-03 author |
| Q-7 | SHD-03 names ONB-05 as the home of "records stock by product" (`OD-13`) | Follows the ONB-01 stance; STK-01 owns any finer choice; no ONB-05 setting | STK-01 author with the RBTC |
| Q-8 | Reader changes: APT-01 BR-8 and SCH-01 read the holiday value (BR-16); APT-01 shows "From DATE: POLICY" for a scheduled policy (BR-10); APT-02, APT-07, SHD-03 BR-6, RSP-03 and REQ-05 read versions as BR-3 (e) says; RSP-03 and REQ-05 apply the booking window to pledge and invitee dates at "Slots" sites (BR-12); APT-01, APT-02 and APT-07 show "At CENTRE from DATE" and RSP-01 applies centre values (BR-23); REQ-01 BR-14 takes intake hours as the default visiting window (BR-30); DNR-04 reads programme and meal versions at the event time (BR-3 (e)) | Adopt | APT-01, APT-02, APT-07, SCH-01, RSP-01, RSP-03, REQ-01, REQ-05 and DNR-04 authors |
| Q-9 | Show the duty phone in MOD-07 escalation items (BR-27) | Yes | MOD-07 author |
| Q-10 | Pool caps of the inventory row: SCH-01 or ONB-05? | SCH-01 keeps capacity pools; ONB-05 keeps only the intent and walk-in caps | SCH-01 author |
| Q-11 | Seed policy for hospital blood department sites | "Walk-in intent plus walk-in", like other sites, so that family invitees can plan | RBTC with each centre |
| Q-12 | ONB-04's non-goals name MOD-07 as the owner of moderation hours, while [02 R-5], the glossary and the inventory place them in ONB-05 | ONB-05 owns the moderation-hours setting; MOD-07 owns the rota, escalation and CL-9 and reads the hours; ONB-04's pointer to be corrected | Lead product manager with the ONB-04 and MOD-07 authors |
| Q-13 | SHD-03 BR-6 reads ONB-03 Q-4 as "the stricter of the centre's and the department's rows", ONB-03 BR-4 (f) as "the department's row at department sites"; the first would block AUT at a station's department whenever the station's row lacks it | ONB-03 BR-4 (f); SHD-03 to align | ONB-03 and SHD-03 authors with the CTR-05 author |
| Q-14 | CFG-03 BR-28 lists the parameter families `platform_admin` may edit at MVP and lacks `centre_settings.*` | Add `centre_settings.*` with the units, defaults and ranges of section 6; until then they change only by a seed release | CFG-03 author |
| Q-15 | CTR-05 capability "run an immune-plasma programme" (BR-20) | Add it; until then the paid-recruitment capability stands in | CTR-05 author with the RBTC |
| Q-16 | Reason for plans handed to SCH-04 under BR-16 and BR-18 | `centre_cancellation.reception_hours_changed` (ONB-02 Q-2) for closed holidays and a new `centre_cancellation.donation_type_withdrawn` for types; until CFG-07 adds them, `other_operational_reason` with a staff note | `platform_admin` through CFG-07; lead product manager |
