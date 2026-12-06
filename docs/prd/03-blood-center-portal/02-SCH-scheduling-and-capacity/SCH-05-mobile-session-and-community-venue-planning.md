# SCH-05 — Mobile session and community venue planning

| Field | Value |
|---|---|
| Feature ID | SCH-05 |
| Portal | Blood Center Portal |
| Area | Scheduling and Capacity (SCH) |
| Priority | V1 |
| Status | Draft |
| Depends on | ONB-03, SCH-01, SHD-02, SHD-07 |
| Related | SCH-07 and DRV-01 depend on this feature. Interacts with ONB-02, ONB-04, ONB-05, ONB-06, SCH-03, SCH-04, SCH-06, APT-01, APT-02, APT-03, APT-04, APT-07, GRW-05, RSP-03, REQ-01, REQ-05, PUB-03, STK-02, NTF-01, NTF-03, NTF-04, NTF-06, OUT-01, SHD-01, SHD-03, SHD-08, DNR-01, DNR-04, RPT-01, RPT-05, DRV-02, DRV-04, DRV-05, DRV-07, DRV-08, CNT-03, ACC-07, ACC-08, ACC-09, USR-05, CTR-01, CTR-03, CTR-04, CTR-05, CFG-03, CFG-06, CFG-07, LOC-02, LOC-03, LOC-04, SAF-04, SAF-05, TRS-01, PRV-01, PRV-02, PRV-03, PRV-04, PRA-03, GMA-03, ANA-01 |

## 1. Summary

SCH-05 is where a connected centre plans the collection it does away from its fixed sites. A `centre_coordinator` keeps the centre's list of **community venues** (proposed term, Q-1): the workplaces, universities and colleges, government bodies, military and law-enforcement units, mahallas, markets, parks and community spaces where its mobile teams collect, each with an address, landmark, map pin, facilities, the owner's agreement and a history of past sessions. On a venue it creates a mobile session [00 §2.6 Mobile session], an event of type `mobile_session` [02 §11.2] owned by SHD-07, with one or more session dates; each date has hours, a designated site that holds its records (ONB-03 BR-15), a mobile unit [00 §2.7 Mobile unit] or portable beds, donation types, a mobile team [00 §2.7 Mobile team], a visit mode and a one-day capacity (SCH-01 BR-29 (c)). Bedonor refuses double-booked vehicles and staff, checks each date's readiness before the day, publishes the session as a dated venue that donors walk into, declare an intent for or book (APT-01 BR-28, PUB-03 BR-26, GRW-05), lets NTF-06 post it to the regional channel, sends every later change through SCH-04 so that no plan is dropped silently, ties each attendance to the session for the host report (DRV-05) and the national mobile-collection share (ANA-01), and learns from each venue's history when to return and how many registrations a goal needs. It serves the station director [00 P8], whose network has 13 mobile units taking three donors at a time with 14 more due under Presidential Resolution PP-19 (20.01.2026), which asks for more mobile collection [03 §1], [03 §2]; the physician who goes out with the team [00 P7]; the registrar at the session desk [00 P6]; and donors such as the student who gives at a campus session [00 P1]. Today mobile-team schedules are announced on Telegram and, on Bedonor before V1, as ONB-02 notices (research uzbekistan-context §2.7; ONB-02 BR-17); Donor Week brings sessions to ministries, universities, military and police units, workplaces and mahallas every month (research uzbekistan-context §2.9; [03 §10]). Reference practice: NHS Give Blood returns to community venues two or three times a year with 50 mobile teams; WellSky assigns vehicles, equipment and staff to each drive; Türk Kızılay lets donors filter by fixed centre or mobile team; Magen David Adom collects 90% of its units through mobile units; Lifeblood chooses pop-up venues by population, donation rate and venue suitability; DonorUA runs regional tours (research center-operations §2.1, §2.10; national-services §2.4, §2.5, §4; drives-and-organizations §2.13).

## 2. Goals and non-goals

- **Goals** (proposed targets, reviewed by the lead product manager after the first three months in the pilot regions):
  - G1: at least 95% of the days on which a mobile unit collects, in regions where SCH-05 is enabled, are covered by a published session (checked against the centres' vehicle logs at the pilot review).
  - G2: zero double assignments of a mobile unit or a staff member (refused at commit, BR-17).
  - G3: no plan dropped silently: 100% of the plans a session change touches are kept with a notice or handed to SCH-04 (daily automated audit; [02 §11.2.2] invariant 6).
  - G4: at least 80% of public sessions published `mobile_session.short_notice_warning_days` or more before their first session date.
  - G5: median utilisation (donations ÷ places) of held session dates of at least 60%, and fewer than 2% of session dates "Not held" (BR-35).
  - G6: ANA-01 measures the mobile-collection share for every region and period in which SCH-05 was enabled (BR-33).
- **Non-goals** (owner in brackets): the event object, its codes, links, QR and common fields (SHD-07); event pages, the events calendar and donor registration (GRW-05); booking and walk-in intents (APT-02, APT-07) and their reminders (APT-04); site creation, the mobile-unit registry, unit service status and the designated-site rule (ONB-03); capacity rules and slot generation (SCH-01); the day view and planned arrivals (SCH-03); cancelling plans, alternatives and their notices (SCH-04); queue tickets (SCH-06, APT-08); offline recording (SCH-07); drive requests and their review (DRV-01); planning timelines, checklists and host incentive plans (DRV-02); the host roster and templated reminders (DRV-04); the host counter and post-event report (DRV-05); recruitment kits (DRV-06, V2); typing events (DRV-07); volunteer shifts (DRV-08); check-in and recording (DNR-01, DNR-04); close-out and statutory registers (RPT-05); invitations to donors (OUT-01, NTF-05) under the contact budget (SHD-08); regional channel posts (NTF-06); the venue finder and public pages (APT-01, PUB-03); need levels (STK-02); national campaign entries (CNT-03); maps and geocoding (SHD-02, `OD-11`).

## 3. Users and roles

| Actor | In SCH-05 | Rights |
|---|---|---|
| `centre_coordinator` | Keeps community venues; creates, plans, publishes, changes and cancels sessions; assigns units and teams; uses the session-day controls; is the assigned centre coordinator of the sessions it creates | [00 §4.6 M33] full |
| `centre_admin` [00 P8] | Everything a `centre_coordinator` does; approves incentives (BR-11); lifts venue restrictions (BR-4); reassigns sessions (BR-8 (e)) | M33 full |
| `centre_registrar` [00 P6], `centre_nurse`, `centre_physician` [00 P7] | Read the sessions whose dates are designated to a site in their scope; as mobile team members [00 §4.4] work the date under their own roles (DNR-01, DNR-04, RPT-05); the registrar sees the session's planned arrivals by name in SCH-03 | M33 read; M14, M31, M36 as they hold them |
| `centre_moderator`, `centre_lab`, `centre_inventory` | No SCH-05 screen; never team members through these roles | M33 none |
| `org_lead` of a verified host organisation | No SCH-05 screen; receives the host notices of section 9; roster (DRV-04), counter and report (DRV-05) | M12 own |
| `event_volunteer` | Shifts at a session (DRV-08) | Through DRV-08 |
| `regional_coordinator` | Aggregate counts of the sessions in its viloyat through CTR-04 | M33 none |
| `platform_admin` [00 P9] | Enables SCH-05 per region and centre (CFG-06); sets the parameters (CFG-03); cancels invalid sessions on a centre's behalf under CTR-03 (M33 note) | M51; M33 note |
| `platform_moderator` [00 P10] | Clears held texts and `event.on_hold` (TRS-01) | Through TRS-01 |
| Donors and guests [00 P1, P2] | No SCH-05 screen; meet sessions in APT-01, PUB-03, GRW-05, APT-02 and APT-07 | — |
| `system` | Event transitions, capacity generation, readiness checks, Tasks | [02 §1.3] |

## 4. User stories

1. As a centre coordinator, I want one calendar of every mobile unit and team member across sessions, so that I never send one vehicle or one physician to two places at once.
2. As a station director [00 P8], I want each venue's history, show rate and suggested next visit, so that our vehicles go where donors come from and return when most of them can give again.
3. As a centre coordinator, I want a three-day session at a university with a different team each day, so that students can come between lectures.
4. As a physician who goes out with the mobile team [00 P7], I want a session brief two days before with the address, landmark, pin, meeting time, unit and team, so that I arrive at the right gate.
5. As a student [00 P1], I want to see next Tuesday's session on my campus and say that I will come, so that I get a reminder and the team expects me.
6. As a donor [00 P2], I want sessions near my workplace in the venue finder with the documents to bring, so that I can donate without travelling to the station.
7. As a centre coordinator planning a donor day at a military unit, I want the session private and its location hidden from every public page, so that the unit's address is never published.
8. As a registrar at the session desk [00 P6], I want everyone I check in counted for the session, so that the host's report and our mobile-collection figures are right.
9. Unhappy: as a centre coordinator whose vehicle broke down, I want a Task naming each affected session date with the choice of another unit, an indoor session or a cancellation, so that donors are told in time.
10. Unhappy: as a centre coordinator facing a storm on the morning of a market session, I want to cancel today's date in one action, so that every planned donor and the host are told and nobody waits in the rain.
11. Unhappy: as a mobile team running out of time, I want to stop taking walk-ins while still serving the people who planned, so that nobody who registered is turned away.
12. Unhappy: as a centre administrator, I want dates without a physician or a registrar flagged before the day, so that we never set up a session that cannot record a donation.

## 5. How it works

### 5.1 Entry points

- "Mobile sessions" (Ko'chma seanslar / Выездные акции) in the Blood Center Portal menu, opening the planning calendar S1, with the tabs "Community venues" (S5) and "District coverage" (S9).
- "New mobile session" in S1, on a venue in S5, and in the SHD-07 "New event" chooser.
- Tasks: "Complete the session" after DRV-01 approves an on-site drive request; the ONB-03 BR-15 (d), BR-16 (d) and BR-17 Tasks (designated site closed, unit changed or out of service); readiness checks (BR-32); staff access changes (BR-31); "Not held" dates (BR-35).
- CNT-03 BR-38 centre notices before national campaign dates such as Donor Week, linking to S1.
- "Create a session from this notice" on a live or scheduled ONB-02 mobile-session notice once SCH-05 is enabled (BR-8 (d)).
- Staff bot (ONB-06): team notices, briefs and Tasks with deep links into the portal; sessions are not edited in the bot at V1 (Q-10).

### 5.2 Main flow

1. The `centre_coordinator` opens S5 and picks a community venue or adds one: kind, district, address and landmark, pin from the SHD-02 geocoder or typed, meeting point, facilities, host or partner and the owner's agreement (BR-3 to BR-6).
2. "New mobile session" creates an event of type `mobile_session` in `event.draft`; SHD-07 issues its code, link and QR, and the creator becomes the assigned centre coordinator (BR-8).
3. In S2 the centre coordinator sets the title and texts, host, partner, visibility, goal and any incentive (BR-9 to BR-12); an incentive goes to a `centre_admin` for approval (BR-11).
4. In S3 the centre coordinator adds session dates: hours, designated site, format, unit or beds, donation types, visit mode, capacity and team (BR-13 to BR-20). Every save checks unit and staff conflicts and the designated site (BR-14, BR-17).
5. S4 previews the public page in each locale and the places per date, shows the over-recruitment guidance (BR-12), the checks and the warnings.
6. "Publish" commits `event: draft → published`, the one-day capacities in SCH-01 and the listing together (BR-22, BR-23). Team members and a verified host's organisation leads are told; NTF-06 posts a public session; "Invite donors" opens OUT-01 pre-filled.
7. Donors walk in, declare intents or book from the event page (GRW-05, APT-07, APT-02); S1 and S6 show counts against places and the goal.
8. `mobile_session.readiness_check_days` before each date, `system` labels it "Ready" or "At risk" for the assigned centre coordinator and the `centre_admin`s and sends the team the session brief (BR-32).
9. At the start of the first date `system` runs `event: published → in_progress`. The team checks donors in from the session desk (SCH-03 filtered to the session, DNR-01), which records the session date on each attendance (BR-33); the day panel S6 offers "Stop taking walk-ins" and "End early" (BR-34). Without a connection SCH-07 applies.
10. Each date closes out under its designated site (RPT-05). At the end of the last date `event: in_progress → finished`; once `event.attribution_window_days` has passed and every close-out is signed, `event: finished → reported` and DRV-05 issues the report. The venue's history and suggested next visit update (BR-7, BR-36).

### 5.3 Alternative flows

- **A1 From a drive request.** DRV-01 approval creates the draft with host, venue, dates and goal proposal; SCH-05 links or creates the community venue, marked "Check details" until confirmed (BR-8 (b)).
- **A2 Several dates.** Up to `mobile_session.max_dates_count` dates at one venue, each with its own hours, site, unit, team and capacity (BR-13).
- **A3 Copy.** "Copy to new dates" makes a new draft with the venue, texts and per-date settings, never the team, code, incentive approval or plans (BR-8 (c)).
- **A4 Private session.** Link-only, never listed or posted; required at restricted venues such as military units (BR-4, BR-9 (c)).
- **A5 Indoor session.** Portable beds in the venue's own rooms, with or without a unit (BR-16).
- **A6 From a notice.** When SCH-05 is first enabled, a live ONB-02 session notice pre-fills a new session, and publication offers to end the notice (BR-8 (d)).
- **A7 Changes after publication.** Hours, venue details, types, places, visit mode, unit and team; each plan is kept or handed to SCH-04 (BR-25, BR-26).
- **A8 Cancelling.** One date (BR-27) or the whole session (BR-28), with re-opening inside `event.reopen_window_hours`.
- **A9 Trouble on the day.** "Stop taking walk-ins" and "End early" (BR-34).
- **A10 Cascades.** Unit out of service, designated site closed, staff access lost, centre suspended or closed (BR-29 to BR-31).
- **A11 Outside the centre's region.** A reason is required; listing and donor actions follow the venue's region (BR-21).
- **A12 Evening and Ramadan sessions.** Labelled as SCH-01 BR-22 does, with no ruling on fasting (BR-13 (e)).

### 5.4 States and transitions

SCH-05 uses the `event` machine [02 §11.2] for type `mobile_session` and adds no state or transition [00 §5.5 RF-3]; transitions into `cancelled` carry an SHD-07 `event_change` reason (CFG-07, Q-4). It reads `site` and `mobile_unit` [02 §9.2], `role_assignment` [02 §10.3], `appointment` and `walk_in_intent` [02 §6], `attendance` [02 §7.1] and `centre` [02 §9.1].

| State | Meaning in SCH-05 | Allowed transitions | Who or what triggers | SCH-05 side effects |
|---|---|---|---|---|
| `event.draft` | Being planned; not visible to donors; code, link and QR already issued (SHD-07) | → `published` (BR-22); → `cancelled`: discarded (BR-28 (b)) | `centre_coordinator`, `centre_admin` | Units and team members held from the first save (BR-17 (c)); purged by `system` after `event.draft_retention_days` without a state (SHD-07) |
| `event.published` | Listed if public; plans may carry the code | → `in_progress` at the start of the first date not cancelled; → `draft` while nothing carries the code (BR-24); → `cancelled` (BR-27 (c), BR-28) | `system`; `centre_coordinator`, `centre_admin`; `platform_admin` under CTR-03 | Capacities published (SCH-01); listing and feeds (BR-23); changes under BR-25 |
| `event.in_progress` | From the start of the first date to the end of the last | → `finished` at the end of the last date not cancelled, or early with `ended_early` (BR-27 (c), BR-34 (b)); → `cancelled` only before any check-in (BR-28 (a)) | `system`; `centre_coordinator`, `centre_admin` | Session desk and attribution (BR-33); later dates still changeable (BR-25) |
| `event.finished` | Collection over; the attribution window runs | → `reported` once `event.attribution_window_days` has passed after the last date and every date's close-out is signed | `system` | Venue history updated (BR-36) |
| `event.reported` | DRV-05 report issued | → `archived` after `event.archive_after_days` | `system` | Outcomes final; later reversals add a correction line [02 §11.2.1] |
| `event.cancelled` | Stopped before any check-in | → the previous state within `event.reopen_window_hours` while a date is ahead (BR-28 (c)) | `centre_coordinator`, `centre_admin`, `platform_admin` | Plans cancelled through SCH-04; capacities withdrawn; units and staff freed |
| `event.archived` | Rosters anonymised; report and aggregates kept (PRV-04) | None | `system` | Venue history keeps aggregates only |

Flags: `private` (BR-9 (c)); `on_hold` (BR-10 (b)); `attached_campaign` (a national campaign entry of CNT-03, set in S2).

Session dates and community venues have no machine of their own. They carry computed labels and attributes, proposed to the owner of `02-lifecycles` for adoption (Q-1):

| Object | Label or attribute | Meaning |
|---|---|---|
| Session date | Planned, Running, Held, Not held, Ended early, Cancelled | Before its start; between start and end; ended with at least one attendance; ended with none and not cancelled (BR-35 (c)); ended by "End early" (BR-34 (b)); cancelled before any attendance (BR-14 (e), BR-27) |
| Session date | Ready or At risk | Result of the latest readiness check (BR-32), shown from the first check onwards |
| Community venue | Owner's agreement: not recorded, agreed or declined | Whether the owner or administration of the place agreed to receive sessions (BR-3 (h)) |
| Community venue | Not suitable (with a reason); Retired | Removed from pickers, history kept (BR-6 (c)) |

### 5.5 Screens and key UI elements

- **S1 Planning calendar.** Week and month views starting on Monday, with one row per mobile unit and one for indoor dates without a unit, and a second view with one row per team member. Each block shows venue, hours, the event state and date label, places and registrations, and markers "At risk", "Unit unavailable", "No designated site", "Private". Filters: unit, designated site, district, assigned centre coordinator, state. Conflicts cannot be created (BR-17); warnings appear as markers. "New mobile session". Loading shows placeholder rows. Empty: "No mobile sessions yet. Add a community venue to start." Error: "The calendar could not be loaded; nothing has changed. Try again."
- **S2 Session editor.** SHD-07's common fields with the mobile-session sections: venue picker (S5); host; partner with "Name the partner publicly"; visibility; title, description and requirements; incentive with its approval status; goal with the guidance panel (BR-12); "Post to the regional channel"; assigned centre coordinator; national campaign attachment; the list of dates with their labels. Actions by state: "Publish", "Unpublish", "Copy to new dates", "Cancel session", "Re-open".
- **S3 Session date editor.** Date, start, end, optional last arrival time, team meeting time and departure site; designated site picker that explains why a site is not eligible; format; unit picker showing each unit's state, home site, capacity, types, devices and conflicts; beds and places at a time; donation types; visit mode; capacity in chair or simple mode with walk-in share, pools and intent limit; expected donations; "Female staff on the team"; team picker listing eligible staff by role with their conflicts and access warnings, the physician in charge and other crew counts. Date actions: "Move to another date", "Cancel this date".
- **S4 Preview, checks and publish.** The public page as GRW-05 will render it in each locale; places per date and type; the guidance; the checks of BR-22, each with a link to fix it; warnings with ticks. For changes after publication, the impact panel with counts per date and plan type, never names, and the second confirmation and step-up confirmation where plans would be cancelled (BR-25 (i)). Results: "Published"; "Saved: N plans kept, M donors told, K plans handed to SCH-04"; or "Not saved, try again".
- **S5 Community venues.** List with name, kind, district, owner's agreement, last held and next planned date, suggested next visit, dates held and average donations; filters by kind, district and flags; "Add venue". The venue editor holds the BR-3 fields, the restriction switch, the contact person with its consent tick, and a history tab (BR-7, BR-36). Empty: "No community venues yet."
- **S6 Session day panel.** For one date: live counts (planned by mode, confirmed, arrived, in screening, donated, unplanned walk-ins), places used, team, "Open the session desk" (SCH-03 filtered to the session), "Stop taking walk-ins" or "Take walk-ins again", "End early", the RPT-05 close-out status and, when offline, SCH-07's sync status. After the date, the outcomes of BR-36.
- **S7 Session brief.** One A4 per date for the team (BR-38 (a)), also opened from the staff bot after sign-in.
- **S8 Poster.** An A4 public poster with QR (BR-38 (b)).
- **S9 District coverage.** For each district of the centre's region and every other district where it has venues: agreed venues, last held and next planned date, dates held in the chosen period (3, 6 or 12 months) and donations collected at sessions; aggregates only.

## 6. Business rules

**Scope and enablement**

- **BR-1 Enablement, roles and centre states.**
  - (a) SCH-05 works for a centre while CFG-06 enables it for that centre and its region. On enablement ONB-02 stops offering mobile-session notices, and live and scheduled ones run to their end (ONB-02 BR-17 (f), ONB-02 Q-8). While the switch is off, sessions cannot be created, published, extended or given more dates or places; cancellations, reductions and the day-of controls of BR-34 stay available, and no event changes state because of the switch ([02 §1.6] R-7; [00 §4.7 SG-7]).
  - (b) `centre_coordinator` and `centre_admin` act on every venue and session of their centre [00 §4.6 M33]; `centre_registrar`, `centre_nurse` and `centre_physician` read the sessions whose dates are designated to a site in their scope. Scope, the current undertaking and the second factor are checked at every action [00 §4.7 SG-4, SG-5, SG-6].
  - (c) CTR-05 must let the centre's facility type host drives and recruit donors (proposed reading: a mobile session is a hosted drive, Q-4). Under the `OD-04` default a private plasma centre runs no session.
  - (d) Creating, publishing and changing sessions needs `centre.active`. In `centre.suspended` everything is read-only except cancelling a date or a session and the day-of controls (protective actions, proposed extension of ACC-07 BR-17 as ONB-03 BR-21 (b) proposes, Q-11); BR-30 (b) applies.
- **BR-2 What SCH-05 decides.** SCH-05 owns community venues and, for `mobile_session` events, the venue choice, session dates and hours, the designated site within ONB-03 BR-15, format, unit, places at a time, donation types, visit mode, the capacity inputs it passes to SCH-01, the intent limit, the team, readiness, the day-of controls and the outcome views. It adds these sections to SHD-07's event editor and reads, never edits, SHD-07's codes and common rules, SCH-01's capacity rules, ONB-03's sites and units, SCH-04's cancellation mechanics and GRW-05's event page. It records no medical decision: the examining physician decides suitability, donation type and volume (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 21; [01 §4.4] R-SCR-03; [00 §4.7 SG-1]).

**Community venues**

- **BR-3 Venue record.** A community venue belongs to one centre and holds:
  - (a) a kind (keys proposed, Q-1): `workplace`, `university_or_college`, `government_body`, `military_or_law_enforcement`, `mahalla`, `market_or_shopping_centre`, `park_or_public_space`, `community_or_cultural_venue`, `healthcare_facility` or `other`;
  - (b) a name as a `place_name` text (LOC-02): uz-Latn of 3-120 characters required, uz-Cyrl derived, ru and en typed and optional;
  - (c) an SHD-01 district current on the save date, with an optional mahalla;
  - (d) an address of 5-200 characters in uz-Latn (uz-Cyrl derived, ru optional), or "No street address", which makes the landmark and the pin required; a landmark (mo'ljal) of up to 120 characters [03 §7], [03 U8];
  - (e) a pin under ONB-02 BR-5 (b) and (c): WGS 84 with six decimals inside Uzbekistan, from the SHD-02 geocoder, a moved pin, typed values or a pasted Yandex, Google or 2GIS link that contains coordinates; a pin farther than `centre_profile.pin_district_warning_km` from the district centroid needs "The pin is correct"; only the coordinates and their source are kept, never provider identifiers (`OD-11`);
  - (f) a meeting point of up to 300 characters per locale, for example "Car park by the main gate";
  - (g) facilities, each yes, no or unknown: parking for the vehicle, power for the vehicle, an indoor room for donors, step-free access, toilets, a waiting area; and staff notes of up to 500 characters without personal or health data;
  - (h) the owner's agreement: not recorded (default), agreed (date and the staff member who recorded it) or declined (date and a note of up to 300 characters), meaning that the owner or administration of the place agreed to receive sessions. Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 15 obliges employers to provide premises for on-site sessions as the research reports it (unverified; owner: legal, Q-14); Bedonor records the agreement and never assumes it;
  - (i) an optional host or partner: an ACC-09 organisation, or a typed name of up to 120 characters.
- **BR-4 Restricted locations.**
  - (a) A venue of kind `military_or_law_enforcement` is restricted by default. A `centre_coordinator` or `centre_admin` may restrict any venue; only a `centre_admin` may lift a restriction.
  - (b) The address, landmark, meeting point and pin of a restricted venue are seen only by the centre's M33 roles and, on the brief (S7), by the date's team. The SHD-02 geocoder is not offered for it, so the pin is typed, pasted or left empty and the address never reaches a processor.
  - (c) Sessions at a restricted venue are private (BR-9 (c)); they are never posted (NTF-06), put into OUT-01 invitations or printed with their address. GRW-05, confirmations, reminders and SMS show a public label of 3-60 characters per locale written by the centre coordinator (default: the kind's name) and "The host tells participants where to go".
- **BR-5 Venue contact person.**
  - (a) Optional: a name of 2-100 characters, a phone in E.164 (+998; landlines allowed [03 §5]) and a role at the host of up to 60 characters. Saving any of them needs the tick "This person agreed to be our contact for session planning", with the date and the staff member who recorded it.
  - (b) The contact is seen only by the centre's `centre_coordinator` and `centre_admin` holders and, on the brief, by the date's team; it is never public and never shown to donors, hosts or other centres, and never exported [00 §4.7 SG-8].
  - (c) When the host is an ACC-09 organisation with an `org_lead`, S5 suggests linking the organisation instead of storing a contact.
  - (d) The contact is deleted when the person withdraws (recorded by staff), when the venue is retired, or at the end of the PRV-04 retention period (Q-12); the audit keeps only the fact that a contact existed.
- **BR-6 Duplicates, later edits and retirement.**
  - (a) A name equal, after LOC-02 folding of case, apostrophes and script, to another venue of the centre in the same district that is not retired is refused, naming it ("Use the existing venue").
  - (b) An edit applies at once to drafts. For dates ahead of published or in-progress sessions, a change of address, landmark, pin or meeting point is a venue change under BR-25 (d). Held dates keep a snapshot of the venue as it was.
  - (c) "Not suitable" (with a reason of 10-500 characters) and "Retired" remove a venue from pickers; neither is allowed while a session in `event.draft`, `event.published` or `event.in_progress` uses the venue, and both can be undone. A venue that was never used may be deleted; a used venue never is.
- **BR-7 Venue history and next visit.**
  - (a) For each held date at the venue, S5 shows: date, places, registrations (bookings and intents), arrivals, donations (attendances ending `completed` or `under_collected` [02 §7.1]), first-time donors, show rate (registrations that reached check-in ÷ registrations) and acceptance (donations ÷ arrivals, walk-ins included); deferrals only as BR-36 (c) allows; never names.
  - (b) "Suggested next visit from" is the last held date plus the longer of `interval.whole_blood_to_whole_blood.male_months` and `interval.whole_blood_to_whole_blood.female_months` [01 §3.3], counted as [01 §1.4] R-DATE-03 counts months, so that most donors of the last session can give again.
  - (c) A new date at the venue before that day shows "Many donors from the session on DD.MM.YYYY may still be in their waiting period"; it never blocks.

**Sessions**

- **BR-8 Creating a session.** A `centre_coordinator` or `centre_admin` creates an event of type `mobile_session` in `event.draft`:
  - (a) with "New mobile session" in S1, in S5 or in the SHD-07 chooser;
  - (b) from DRV-01: approving a drive request for an on-site session creates the draft with host, venue, dates, goal proposal and assigned centre coordinator ([02 §11.1.1]). SCH-05 links the centre's venue with the same folded name in the same district, or creates a venue marked "Check details", which must be confirmed in S5 before publication; a venue created this way records the owner's agreement as "agreed" with the drive request as its source, which the centre coordinator confirms or corrects with the other details. When such a draft has been unchanged for half of `event.draft_retention_days`, the assigned centre coordinator and every `centre_admin` get a Task, since its purge would leave the organisation without its donor day;
  - (c) with "Copy to new dates" from a session in any state: venue, host, partner, visibility, texts, goal and, per new date, the hours, designated site, format, unit, types, visit mode and capacity of a chosen source date; never the team, the code, the incentive approval, plans or history;
  - (d) once SCH-05 is enabled, from a live or scheduled ONB-02 mobile-session notice: "Create a session from this notice" pre-fills the venue name, address, landmark, district, pin, date, hours, types and host name. Publishing the new session asks "End the notice now?" (default yes), so that one session never shows twice (ONB-02 Q-8);
  - (e) the creator, or the assignee DRV-01 names, is the assigned centre coordinator and receives the session's Tasks; a `centre_admin` may reassign the session to another `centre_coordinator` or `centre_admin` of the centre.
- **BR-9 Host, partner and visibility.**
  - (a) The host is the centre itself (default) or an organisation that USR-05 verified with the right to host drives. A verified host's `org_lead` holders receive the counter and report (DRV-05) and, under the DRV-04 undertaking, the roster; they never see SCH-05 screens. If the host loses its verification, the assigned centre coordinator gets a Task to make the session centre-hosted or cancel it, and `platform_admin` may cancel it under CTR-03 (M33 note).
  - (b) The partner is optional: an ACC-09 organisation or a typed name, shown publicly while "Name the partner publicly" is on (default on).
  - (c) Visibility is public or private (`event.private`). Public sessions are listed and posted (BR-23); private ones are reached only by link, code or QR and are never listed, posted or indexed ([02 §11.2.2] invariant 7). A restricted venue forces private. Public to private is allowed until the first check-in; private to public is refused at a restricted venue.
- **BR-10 Texts and content checks.**
  - (a) Title of 3-80 characters per locale (default "Mobile session: VENUE"), description of up to 1,000 and requirements of up to 500 (for example "Open to employees of the host"); uz-Latn is required for the title, uz-Cyrl is derived, ru and en are typed.
  - (b) Every public text passes ONB-02 BR-13's checks: other phone numbers, card numbers, outside links and money amounts are refused; SAF-05's hold patterns set `event.on_hold` until a `platform_moderator` clears the text in TRS-01, and a session on hold cannot be published ([02 §11.2.1]); words to avoid [00 §2.17] warn.
  - (c) Texts never name a patient, recruit for a named patient (requests do that, REQ-01), state a need level (STK-02 shows the designated site's levels on the page) or promise that blood goes to a named person [00 §5.6 WR-10].
  - (d) Fixed lines, not editable, appear on the page, the poster and plan confirmations: the designated site's documents to bring (ONB-05); while `eligibility.age.first_time_over_max_fixed_site_only` holds, "First-time donors older than `eligibility.age.first_time_max_years` donate at fixed sites" [01 §4.1] (CNF-19), which APT-02 and APT-07 enforce (APT-01 BR-28); the visit-mode line ("Come between HH:MM and HH:MM", "Tell us you will come" or "Book a time"); and the official handles.
  - (e) "Female staff on the team" (per date, default off) adds a public line for donors who prefer it ([03 §13], [03 U15]; proposed).
- **BR-11 Incentive.**
  - (a) An optional text of up to 300 characters per locale says what every attendee receives. Under the incentive rule [00 §2.10 Incentive rule] it goes to every attendee, donors and volunteers alike, whatever their screening outcome. It is never money, a cash equivalent or a price (R-BEN-01 [01 §13]; SAF-01), never conditional on donating, and never the statutory meal or meal compensation (Presidential Resolution PP-348 (09.08.2022) item 4(г); `benefit.meal_allowance_percent_of_mrot` [01 §13]), which is a right and not a gift.
  - (b) It needs the approval of a `centre_admin`, recorded with name and time; a `centre_admin` who writes it approves it by saving. Every edit, and every copy (BR-8 (c)), needs a new approval; until then the text is not shown and publication is refused.
- **BR-12 Goal, expected donations and guidance.**
  - (a) The goal is 1-1,000 donations for the whole session (an SHD-07 field). Each date has expected donations of 0-500, defaulting to the goal divided evenly over the dates with the remainder on the earliest; S2 shows their sum against the goal.
  - (b) S2, S4 and the readiness Task show places (summed over dates), registrations (bookings and intents) and "Aim for about N registrations": the goal ÷ (show rate × acceptance), rounded up, both rates taken over the last `mobile_session.planning_history_sessions_count` held dates at the venue, else at the centre's sessions, else "No history yet" without a figure. Walk-ins come on top, so the aim errs on the safe side.
  - (c) Warnings that never block: the goal is above the places; a date's expected donations exceed its places.

**Session dates**

- **BR-13 Dates and hours.**
  - (a) A session has 1 to `mobile_session.max_dates_count` dates at its venue, at most one per calendar day.
  - (b) A date lies from today to 365 days ahead. Start and end are on the five-minute grid in Asia/Tashkent on that day; the end is after the start and no later than 23:59; the length is at least the longest slot length of the date's types at the designated site (SCH-01 BR-5); a start today must be later than now. An optional last arrival time lies inside the hours; without it SCH-01's latest start applies (SCH-01 BR-8).
  - (c) Team meeting time (before the start) and departure site (default: the designated site) are optional and appear only on the brief.
  - (d) A date beyond `capacity.generation_horizon_days` is kept; SCH-01 generates its capacity when the horizon reaches it, and APT-01 lists it from `walk_in_intent.planning_horizon_days` before it (APT-01 BR-28).
  - (e) Days off of the CFG-03 calendar are allowed and labelled with the holiday's name. Hours that qualify as an evening session under SCH-01 BR-20 (c) are labelled "Evening session", and inside the CFG-03 Ramadan observance period "Ramadan evening session", as SCH-01 BR-22 does; the fasting advice of [01 §7.4] PQ-12 (CNF-41) points to them, and copy never rules on whether donating breaks a fast ([03 §10], [03 §13], [03 U12], [03 U15]).
- **BR-14 Designated site.**
  - (a) Each date has one designated site: by default the home site of its unit, else the primary site (ONB-03 BR-15 (a)). The centre coordinator may choose any site of the centre that meets ONB-03 BR-15 (b) on that date: `site.active` with no closure covering the date, offering every type of the date for staff recording (SHD-03 BR-6), and public.
  - (b) The date's records belong to it: plans, attendances, close-out and documents (ONB-03 BR-8, BR-15 (b)).
  - (c) It may change until the date's first attendance; the plans move with it and keep their date, time and code, and donors are not told because their place does not change. After the first attendance it is fixed (ONB-03 BR-15 (c)).
  - (d) When a closure covers the date or the site closes, ONB-03 BR-15 (d) moves the designation and plans or clears it. A cleared date shows "No designated site"; the assigned centre coordinator and every `centre_admin` get a Task to re-designate it or cancel it; the readiness check marks it "At risk".
  - (e) A date that reaches its start without a designated site cannot record anything: `system` hands its plans to SCH-04 as centre cancellations with `other_operational_reason` and alternatives [personal, T] and labels the date "Cancelled". When this leaves no date running or ahead, BR-27 (c) applies with the assigned centre coordinator as recorded actor, because [02 §11.2.1] does not list `system` among the triggers of `→ cancelled` (Q-1).
- **BR-15 Donation types.**
  - (a) Each date offers one or more types, whole blood (WB) by default, each passing SHD-03 BR-6 at the designated site for staff recording and CTR-05 for the centre.
  - (b) Apheresis types (PL, PLT, RC1, RC2) need the date's unit to list the type and hold an apheresis device (ONB-03 BR-16 (a)). AUT is never offered (SHD-03 BR-10); GRN and MCA, which the centre arranges (SHD-03 BR-8, BR-11), are not offered at sessions (proposed, Q-13).
  - (c) Removing a type that has plans is a change under BR-25 (e).
- **BR-16 Format, unit and places at a time.**
  - (a) The format is "In the mobile unit" (`in_unit`), "Indoors with portable beds" (`indoor`) or both (`in_unit_and_indoor`) (keys proposed, Q-1).
  - (b) `in_unit` and both need a unit of the centre in `mobile_unit.in_service`, or in `mobile_unit.out_of_service` with an expected return date before the session date, which shows "Expected back on DD.MM.YYYY" (proposed reading of [02 §9.2.2], Q-8). A `mobile_unit.decommissioned` unit is never offered.
  - (c) Places at a time: for `in_unit`, the unit's capacity, which the centre coordinator may lower but never exceed ([02 §9.2.2]); for `indoor`, 1-12 beds; for both, the sum of the two.
  - (d) An `indoor` date may still have a unit assigned for transport and cold storage; the unit then counts for conflicts (BR-17) but adds no places.
  - (e) Donors and hosts never see the vehicle; hosts see places at a time and places per date only ([02 §9.2.3] invariant 6).
- **BR-17 Conflicts.**
  - (a) A unit serves one date at a time ([02 §9.2.3] invariant 6): two dates of one unit on the same day need at least `mobile_session.unit_turnaround_minutes` between the end of one and the start of the next. Overlapping or closer assignments are refused at save, naming the other session.
  - (b) A staff member is on one date at a time: overlapping assignments are refused, and a gap below `mobile_session.unit_turnaround_minutes` on the same day warns.
  - (c) Units and staff are held from the first save of a draft. The first committed assignment wins ([02 §1.6] R-4). Cancelling a date or session, discarding a draft or its purge frees them.
  - (d) Warnings that never block: the designated site is not the unit's home site; another session of the centre uses the venue that day ("Consider one session with longer hours"); the date is before the venue's suggested next visit (BR-7 (c)); the venue's district lies outside the centre's region (BR-21).
- **BR-18 Team.**
  - (a) A date's team lists staff holding a `role_assignment.active` assignment [02 §10.3] as `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_coordinator` or `centre_admin` whose scope covers the designated site. Each holds the mobile team member designation [00 §4.4] for the date, which ONB-04 shows read-only; at the session everyone records under their own role (M33 note).
  - (b) Crew without a Bedonor account, such as the driver or an orderly, are entered as counts by role, never by name.
  - (c) A team is complete when it holds at least one `centre_physician` and at least one `centre_registrar`. Without a `centre_nurse`, a single physician shows "The physician will both screen and collect". Completeness is checked at the readiness check, not at publication (Q-9).
  - (d) The first physician added is proposed to RPT-05 as the physician in charge of the date's close-out [00 §4.4]; the centre coordinator may choose another team physician, and RPT-05 records the designation.
  - (e) Staff never check in, screen or record their own donation at the session; another team member does it [00 §4.7 SG-2].
- **BR-19 Visit mode and capacity.**
  - (a) Each date has a visit mode taking the three values of the walk-in policy [00 §2.6 Walk-in policy], with ONB-05 BR-9's meaning applied to the date: "Walk-in only", "Walk-in intent plus walk-in" (default, proposed, Q-5) or "Slots". Unplanned walk-ins are always received ([02 §6]) unless BR-34 (a) stops them.
  - (b) Capacity is a one-day SCH-01 capacity held under the designated site (SCH-01 BR-29 (c)), in chair mode by default: one `donor_chair` per place at a time and one `apheresis_device` per device of the unit for the apheresis types offered, each with one line over the date's hours. Chair time per donor defaults to the designated site's slot length for the type (SCH-01 BR-5, BR-10; `donation_type.<token>.slot_minutes` [01 §2.2], CNF-02) and may be set from 10 to 240 minutes. Simple mode (SCH-01 BR-7) may be chosen instead.
  - (c) "Slots": donors book from the session's page (GRW-05, APT-02) under the designated site's booking window, lead time and approval flags (ONB-05 BR-12; SCH-01 BR-18). The walk-in share defaults to the designated site's share for the type (SCH-01 BR-13) and may be set from 0 to 100%; replacement and pledge pools default to 0; there is no event pool, because every place serves the session.
  - (d) Walk-in modes: every place is a walk-in band (SCH-01 BR-20) that informs SCH-03, SCH-06 and the host's expectations. With intents, donor intents for the date are accepted up to an optional intent limit of 1-500 (default: none); at the limit APT-07 shows "This session is fully planned: you can still come and wait". Staff-created intents are always accepted.
  - (e) Session places, plans and walk-ins belong to the session, not to the designated site's own reception: they are not offered among the site's slots, do not count in its pools (SCH-01 BR-13) or in its intent and walk-in caps (ONB-05 BR-14, BR-15), and SCH-03 shows them under the session (proposed reading for SCH-01, ONB-05 and SCH-03, Q-2).
- **BR-20 Plans at a session.** A plan at a session is an appointment (APT-02) or a walk-in intent (APT-07) at the designated site for the date, carrying the session's attribution code [00 §2.10 Attribution code]; one code per plan and at most one open intent per donor and date ([02 §6.3] invariants 1 and 3). Plans are made from the GRW-05 page, the code, the QR or a link; reminders follow APT-04. RSP-03 and REQ-05 decide whether pledge visits and family invitees may plan at a session; when they do, such plans count in the session's general places.
- **BR-21 Region and CFG-06.** A venue district outside the region of the centre's CTR-01 seat needs a reason of 10-500 characters on the session, without platform confirmation. APT-01 and PUB-03 list the session on the venue region's pages; donor planning follows that region's CFG-06 enablement, as APT-01 BR-20 does for sites, while walk-ins are still received; the venue region's `regional_coordinator` counts the session in CTR-04.

**Publication**

- **BR-22 Publication checks.** `event: draft → published` commits only if, at the commit:
  - (a) SHD-07's required fields are complete and `event.on_hold` is not set;
  - (b) the venue has a current district, an address or "No street address" with a landmark, a pin unless it is restricted, the owner's agreement "agreed", and no "Check details" marker;
  - (c) at least one date starts after now, and every date ahead has hours, a designated site meeting BR-14 (a), types meeting BR-15, a format with places, a unit where the format needs one and no conflict (BR-17), a visit mode and a capacity that SCH-01 accepts;
  - (d) any incentive is approved (BR-11);
  - (e) BR-1 (a), (c) and (d) hold.

  Warnings that need a tick: a public session whose first date is nearer than `mobile_session.short_notice_warning_days`; incomplete teams; the warnings of BR-12 (c) and BR-17 (d). The event transition, the SCH-01 capacities of every date and the effects of BR-23 commit together or not at all ("Not saved, try again", [00 §5.3 DP-1]).
- **BR-23 Effects of publication.**
  - (a) Public sessions are listed by APT-01 BR-28 and PUB-03 BR-26 for dates within `walk_in_intent.planning_horizon_days`, on the venue district's area pages and under "Upcoming mobile sessions" on the designated site's page, and get their GRW-05 page and calendar entry. The page shows the designated site's need levels, labelled with the site (STK-02). While "Post to the regional channel" is on (default for public sessions), NTF-06 posts the session to the venue region's channel and edits or deletes the post when the session changes, finishes or is cancelled.
  - (b) Private sessions are reached by link, code and QR only ([02 §11.2.2] invariant 7).
  - (c) Team members get the team notice; a verified host's `org_lead` holders get the code, link and poster; DRV-08 lists the session's shifts.
  - (d) For public sessions, "Invite donors" opens OUT-01's composer pre-filled with the kind "Information or invitation", the linked session, the venue's district and an ask window ending with the last date (OUT-01 BR-4, BR-7). Invitations are budgeted promotional messages under SHD-08 and are never sent by SCH-05 itself ([02 §11.2.1]). Private sessions are promoted only by the host (DRV-04).
- **BR-24 Unpublishing.** `event: published → draft` is allowed only while no appointment, intent or virtual-campaign pledge carries the code ([02 §11.2.1]); it withdraws the listing, posts and capacities. Otherwise it is refused: "Plans carry this session's code: change or cancel instead".

**Changes after publication**

- **BR-25 Changes.** A plan is kept while its date and time still exist at the session; otherwise SCH-04 cancels it with alternatives. Nothing is dropped silently ([02 §11.2.2] invariant 6; [02 §6.3] invariant 5).
  - (a) Adding a date, in `event.published` or `event.in_progress` and within BR-13, affects no plan.
  - (b) Hours: shortened or moved hours run SCH-01 BR-25: bookings outside the new hours go to SCH-04 with `centre_cancellation.reception_hours_changed` (proposed by ONB-02 Q-2) and alternatives; intents stay valid and their donors get SCH-01's "Hours changed for your planned day"; added time opens no dialog.
  - (c) A date never moves: "Move to another date" adds the new date and cancels the old one under BR-27 in one commit, with SCH-04 offering the new date first.
  - (d) Venue: a change of address, landmark, pin or meeting point (BR-6 (b)), or the choice of another community venue for the dates ahead, keeps the plans. It needs a reason of 10-500 characters and a step-up confirmation [00 §2.13 Step-up confirmation]. Every donor with a plan on a date ahead gets "The place of your session changed" with the new address, a map link (public label only for restricted venues) and "Keep my plan" or "Cancel my plan" [personal, T]; a cancellation from that message is proposed to SAF-04 as never late (Q-6). Held dates keep their venue snapshot; a restricted new venue forces private (BR-9 (c)).
  - (e) Types: removing a type sends its plans to SCH-04 with the `centre_cancellation` reason the centre coordinator picks, with alternatives.
  - (f) Places: lowering them runs SCH-01 BR-25 (b): "Keep them" (default) or "Hand the excess to SCH-04"; raising them affects nothing.
  - (g) Visit mode: as ONB-05 BR-10 does for sites, a change keeps every plan and converts none; when a date moves to "Slots", donors may convert their open intents (APT-07).
  - (h) Texts, goal, expected donations, partner and visibility (BR-9 (c)) change without touching plans; an edited incentive waits for approval (BR-11 (b)).
  - (i) Before the commit S4 shows counts per date and plan type, never names; where plans would be cancelled it asks for a second confirmation and a step-up confirmation. The change, its SCH-04 hand-off and its messages commit together or not at all. Centre cancellations inside `appointment.short_notice_hours` [02 §16.4] count in RPT-01's short-notice KPI.
  - (j) A verified host's `org_lead` holders get "Session changed" for (b) to (e) and for visibility changes; NTF-06 edits its post; DRV-08 applies its own rules to shifts (DRV-08 BR-20, BR-22).
- **BR-26 Unit and team changes.** Another unit may replace a date's unit under BR-16 and BR-17; if the places at a time change, BR-25 (f) applies; donors are not told. Team changes after the readiness check send the brief to the members added and a removal notice to those removed. Every change is audited.
- **BR-27 Cancelling a date.**
  - (a) A `centre_coordinator` or `centre_admin` cancels a date that has no attendance, before its start or on the day, with a `centre_cancellation` reason: `staff_unavailable`, `equipment`, `transport`, `venue_unavailable`, `weather_or_safety`, `utility_failure`, `low_registration` (proposed, Q-4) or `other_operational_reason` with a staff note (CFG-07 BR-8).
  - (b) One commit: SCH-04 cancels the date's appointments (`→ cancelled_by_centre`) and intents (`walk_in_intent: → cancelled`) with alternatives offered in this order (proposed to SCH-04): the session's other dates ahead, the designated site, other public sessions and sites near the venue (SHD-02); the date's capacity is withdrawn; its unit and team are freed; DRV-08 releases its shifts (`session_cancelled`); the host's `org_lead` holders are told; GRW-05 and NTF-06 show the date as cancelled.
  - (c) When the cancellation leaves no date running or ahead: if no date was held, the session is cancelled (`event: published → cancelled`, or `event: in_progress → cancelled` when it had started without any check-in) with the matching `event_change` reason; if a date was held, `event: in_progress → finished` with `ended_early`. While a date is still running, the session ends with it as section 5.4 sets out.
  - (d) A date with an attendance cannot be cancelled; "End early" applies while it runs (BR-34 (b)).
- **BR-28 Cancelling and re-opening a session.**
  - (a) A `centre_coordinator` or `centre_admin` cancels a session in `event.published`, or in `event.in_progress` before any check-in, with an `event_change` reason (codes proposed for SHD-07, Q-4: `team_unavailable`, `vehicle_unavailable`, `venue_unavailable`, `weather_or_safety`, `low_registration`, `host_withdrew`, `entered_in_error`), each mapped to the `centre_cancellation` code that its plans receive; BR-27 (b) applies to every date ahead. A `platform_admin` may cancel under CTR-03, recorded as acting on behalf with a reason [00 §4.7 SG-9], and every `centre_admin` of the centre is told.
  - (b) A draft is discarded through `event: draft → cancelled`, which frees its units and staff.
  - (c) Within `event.reopen_window_hours`, while a date is still ahead, any `centre_coordinator` or `centre_admin` of the centre restores the previous state: capacities, listing and posts return; units and staff are held again if still free, otherwise the date shows the conflict; cancelled plans are not restored ([02 §1.6] R-6), and their donors get "The session is back on" with a one-tap link to plan again [personal, T].

**Cascades**

- **BR-29 Unit changes elsewhere.** When an assigned unit goes `mobile_unit.out_of_service` with a return date after a date, is `mobile_unit.decommissioned`, or has its capacity, types or devices lowered (ONB-03 BR-16 (d), BR-17, BR-18; [02 §15.4]), each affected date shows "Unit unavailable" and the assigned centre coordinator and every `centre_admin` get one Task per date: assign another unit, switch to `indoor`, or cancel under BR-27. Nothing is cancelled automatically; places above a lowered capacity stay until the centre coordinator changes them.
- **BR-30 Site and centre changes.**
  - (a) Closures of a designated site follow BR-14 (d) and (e); ONB-03 BR-11 (f) refuses a same-day closure of a site that holds a session's records that day.
  - (b) `centre: active → suspended`: public sessions leave listings and posts at once and no new plan is accepted ([02 §15.4]); the assigned centre coordinators and the `centre_admin`s get a Task per date inside the suspension: cancel it (BR-1 (d)) or wait for reinstatement. Plans follow the cascade and are cancelled after `centre.suspension_grace_days` unless the centre is reinstated. Reinstatement lists the sessions with dates ahead again.
  - (c) `centre: → closed`: the cascade cancels plans and decommissions units ([02 §15.4]); every `platform_admin` gets a Task to cancel the centre's open sessions under CTR-03.
- **BR-31 Staff access.** When a team member's assignment leaves `role_assignment.active` for `suspended`, `expired` or `revoked`, or its scope no longer covers the designated site, `system` removes the person from dates ahead with the reason and gives the assigned centre coordinator a Task. A `blocked` assignment keeps the person on the team, marked "Cannot record until access is restored" [00 §4.7 SG-5].

**Readiness, the day and after**

- **BR-32 Readiness check.**
  - (a) At 00:00 `mobile_session.readiness_check_days` before each date (or at publication, when that is later), and after every change from then on, `system` labels the date "Ready" or "At risk" and lists the gaps: no designated site; designated site not eligible on the date; no unit where the format needs one, or the unit unavailable; no `centre_physician` or no `centre_registrar` on the team; a team member who cannot record; no capacity.
  - (b) The assigned centre coordinator and every `centre_admin` get the result with registrations, places and the BR-12 guidance; team members get the session brief (BR-38 (a)); messages generated at 00:00 wait until quiet hours end (SHD-08).
  - (c) Nothing changes automatically; an "At risk" date stays planned until staff act.
- **BR-33 Session desk and attribution.**
  - (a) On the date the session desk is SCH-03's day view filtered to the session: roles with M31 see the planned arrivals by name; a `centre_coordinator` without such a role sees counts only.
  - (b) Every check-in made from the session desk (DNR-01) records the session date on the attendance, which belongs to the designated site and to that session date; ANA-01's mobile-collection share, RPT-01 and DRV-05 read it. Check-ins are possible on the session date only, including after the end until the close-out is signed.
  - (c) Attendances carry the session's code unless their plan carries another event's code (one code per plan and donation, [02 §11.2.2] invariant 1); unplanned walk-ins receive it at check-in ([02 §11.2.1]). "Collected at the session" counts every attendance of the date, whatever its code.
- **BR-34 Day-of controls.**
  - (a) "Stop taking walk-ins" on a running date makes SCH-03 refuse new unplanned walk-ins at the session, offering the designated site's address and other sessions, while bookings and intents of the date are still served until the end; GRW-05 shows "No more walk-ins today". "Take walk-ins again" reverses it.
  - (b) "End early" sets the date's end to now with a `centre_cancellation` reason: checked-in donors finish; bookings and intents not yet arrived go to SCH-04 as centre cancellations with alternatives [personal, T], never `appointment.no_show` or `walk_in_intent.lapsed`; for the last date `event: in_progress → finished` with `ended_early`.
- **BR-35 Close-out and finishing.**
  - (a) Each date closes out under its designated site (RPT-05; [02 §9.2.3] invariant 5), after SCH-07's sync check when it ran offline; absent bookings become `appointment.no_show` and absent intents `walk_in_intent.lapsed` at that close-out ([02 §6.3] invariant 6).
  - (b) The `event` transitions follow section 5.4.
  - (c) A date that reaches its end with no attendance and no cancellation is "Not held": the assigned centre coordinator and every `centre_admin` get an urgent Task, "Back-enter what was recorded on paper, or cancel the date". Until one of the two happens its close-out cannot be signed; cancelling then hands its plans to SCH-04 as centre cancellations, so donors are never marked absent from a session that did not take place (proposed with RPT-05 and SAF-04, Q-7).
- **BR-36 Outcomes.**
  - (a) After the close-out, S6 and S5 show per date: places, registrations by plan type, confirmed plans, arrivals, donations, unplanned walk-ins, first-time donors, other attendance outcomes, show rate, acceptance, utilisation (donations ÷ places), and donations attributed to the session against those collected there.
  - (b) Corrections after the close-out (DNR-04) update the figures ([02 §1.6] R-10).
  - (c) Counts of `attendance.deferred_at_screening` [02 §7.1] are shown per date only and suppressed below the GMA-03 minimum cell size, as host reports are (DRV-05); hosts see only DRV-05's report ([02 §11.2.2] invariant 4).

**Cross-cutting**

- **BR-37 Commits, concurrency and audit.** The first committed action wins ([02 §1.6] R-4); of two edits to one session, date or venue, the second gets "Changed by NAME at HH:MM; reload". Every action commits whole with its hand-offs and messages, or not at all [00 §5.3 DP-1]. Every venue, session, date, team, unit, designation, incentive approval, contact consent, change, cancellation, day-of control, printout and action on behalf is audited with actor, role, scope, channel, reason, values before and after, and time ([02 §1.6] R-2; PRV-03; [00 §4.7 SG-13]).
- **BR-38 Printouts.**
  - (a) Session brief (S7): venue, address, landmark, pin link, meeting point, team meeting time and departure site, unit number and name with the ONB-03 equipment list as a checklist, team names and roles, other crew counts, venue facilities, the contact person (BR-5), and planned arrivals as counts by type and plan type; never donor names, which SCH-03 and SCH-07 hold. It is watermarked with the printing user and time ([00 §4.7 SG-8]; PRV-02) and kept under the centre's records rules [00 §5.3 DP-5].
  - (b) Poster (S8): A4 in uz-Latn and the ONB-05 printout languages, with the title, the venue name or public label, address and landmark (not for restricted venues), dates and hours, types, the visit-mode line and fixed lines (BR-10 (d)), the short code and QR (SHD-07) and the official handles; never prices, other phone numbers or need levels. A private session's poster carries "For the host's members".

**Configurable parameters.** The `mobile_session.*` parameters are proposed for [02 §16.9] under [02 §17 OI-13] (Q-1). They are seeded; a `platform_admin` changes them through CFG-03 within these ranges, audited. Session settings are set per session or date by a `centre_coordinator` or `centre_admin`.

| Parameter or setting | Default | Who can change (range) |
|---|---|---|
| `mobile_session.max_dates_count` (proposed) | 10 dates per session | `platform_admin` (1-31) |
| `mobile_session.unit_turnaround_minutes` (proposed) | 60 minutes | `platform_admin` (0-240) |
| `mobile_session.readiness_check_days` (proposed) | 2 days before each date | `platform_admin` (1-14) |
| `mobile_session.short_notice_warning_days` (proposed) | 7 days | `platform_admin` (0-60) |
| `mobile_session.planning_history_sessions_count` (proposed) | 5 held dates | `platform_admin` (1-20) |
| Visit mode (date) | Walk-in intent plus walk-in (Q-5) | `centre_coordinator`, `centre_admin` (three values) |
| Places at a time (`in_unit`); beds (`indoor`) | The unit's capacity; none | `centre_coordinator`, `centre_admin` (1 to the unit's capacity; 1-12) |
| Chair time per donor; donors per arrival window | The designated site's slot length per type (CNF-02); none | `centre_coordinator`, `centre_admin` (10-240 minutes; 1-60) |
| Walk-in share; replacement and pledge pools; intent limit | The designated site's share; 0; none | `centre_coordinator`, `centre_admin` (0-100%; 0-500; 1-500) |
| Goal; expected donations per date | None; goal ÷ dates | `centre_coordinator`, `centre_admin` (1-1,000; 0-500) |
| Read only: `event.draft_retention_days`, `event.attribution_window_days`, `event.reopen_window_hours`, `event.archive_after_days` [02 §16.9]; `appointment.short_notice_hours`, `walk_in_intent.planning_horizon_days` [02 §16.4]; `centre.suspension_grace_days` [02 §16.7]; `capacity.generation_horizon_days` (SCH-01); `centre_profile.pin_district_warning_km` (ONB-02); `eligibility.age.first_time_max_years`, `eligibility.age.first_time_over_max_fixed_site_only` [01 §4.1]; `interval.whole_blood_to_whole_blood.male_months`, `interval.whole_blood_to_whole_blood.female_months` [01 §3.3]; `donation_type.<token>.slot_minutes` [01 §2.2]; `benefit.meal_allowance_percent_of_mrot` [01 §13] | As their owners set them | Their owners |

## 7. Data

Visibility: **C** the centre's M33 roles as section 3 sets out; **CF** the centre's `centre_coordinator` and `centre_admin` holders only; **T** the date's team, through the brief; **H** a verified host's `org_lead` holders, through DRV-04 and DRV-05; **P** the public for public sessions, and link holders for private ones, through GRW-05, APT-01, PUB-03, NTF-06 and posters. Venues, sessions and units are organisation data; staff and contact persons named in records are personal data (section 10).

**Community venue**

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Centre | CTR-01 centre | System | Fixed for life | C |
| Kind | Enumeration of BR-3 (a) | Yes | Restricted by default for `military_or_law_enforcement` | C; P sees the kind's name only as a default public label |
| Name | `place_name` (LOC-02) | Yes | uz-Latn 3-120; unique per district after folding (BR-6 (a)) | C, T; P except restricted venues |
| Public label | Text per locale | Restricted venues | 3-60 characters (BR-4 (c)) | P |
| District; mahalla | SHD-01 references | District yes | Current on the save date | C; P district only |
| Address; "No street address"; landmark | uz-Latn text 5-200; yes or no; text up to 120 | Address or "No street address" | BR-3 (d) | C, T; P except restricted venues |
| Pin and its source | WGS 84, six decimals; geocoder, moved pin, typed or link | For publication, except restricted venues | ONB-02 BR-5 (b), (c) | C, T; P except restricted venues |
| Meeting point | Text per locale, up to 300 | No | ONB-02 BR-13 checks | C, T; P except restricted venues |
| Facilities | Six values of yes, no or unknown; notes up to 500 | No | No personal or health data in notes | C, T; P sees step-free access and waiting area only |
| Owner's agreement | Not recorded, agreed or declined; date; staff member; note up to 300 | Yes (default not recorded) | "Agreed" needed for publication (BR-22 (b)) | C; the staff member is personal data |
| Host or partner | ACC-09 organisation or typed name up to 120 | No | — | C; P when named publicly |
| Restricted | Yes or no | Yes | BR-4 | C |
| Contact person | Name 2-100; phone in E.164; role up to 60; consent tick with date and recorder | No; consent required with any field | BR-5 | Personal; CF and T only |
| Not suitable; Retired | Flag with reason 10-500; flag | No | BR-6 (c) | C |
| "Check details" | Flag | System | Set for venues created from DRV-01 (BR-8 (b)) | C |
| History | Aggregates per held date | System | BR-7, BR-36 | C; never names |

**Session** (the mobile-session fields; SHD-07 holds the common fields and the code)

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Event reference; code, link and QR | SHD-07 | System | Issued at draft creation | C; P (link holders for private sessions) |
| Source | New, drive request, copy or notice | System | BR-8 | C |
| Venue; venue snapshot per held date | Community venue reference; copy of its fields | Yes; system | BR-6 (b) | As the venue |
| Title; description; requirements | Text per locale | Title yes | BR-10 (a), (b) | P |
| Host; partner; "Name the partner publicly" | Centre or ACC-09 organisation; organisation or typed name; yes or no | Host yes | BR-9 (a), (b) | P sees names; H |
| Visibility; "Post to the regional channel" | Public or private; yes or no | Yes | BR-9 (c), BR-23 (a) | C |
| Incentive; approval | Text per locale up to 300; approver and time | No | BR-11 | P once approved |
| Goal | Whole number 1-1,000 | Yes | BR-12 (a) | P as GRW-05 shows it; H |
| Assigned centre coordinator | Staff reference | Yes | BR-8 (e) | C; personal |
| Out-of-region reason; venue-change reasons | Text 10-500 each | When BR-21 or BR-25 (d) applies | — | C |
| State, flags and reasons | `event` [02 §11.2]; `event_change` code | System | Section 5.4 | C; P sees published, in progress, finished or cancelled |

**Session date**

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Date; start; end; last arrival time | Date; times on the five-minute grid, Asia/Tashkent | Yes; last arrival no | BR-13 (a), (b) | P |
| Team meeting time; departure site | Time; site | No | BR-13 (c) | T |
| Designated site | ONB-03 site | Yes (BR-14 (d) may clear it) | BR-14 | C; P sees the site's name with its need levels |
| Donation types | SHD-03 types | Yes | BR-15 | P |
| Format; unit; beds; places at a time | Enumeration; ONB-03 unit; 1-12; derived | Yes; unit when the format needs it | BR-16 | C; H and P see places at a time only, never the unit |
| Visit mode | Three walk-in policy values | Yes | BR-19 (a) | P |
| Capacity | SCH-01 one-day capacity: mode, chairs and lines or rows, walk-in share, pools | Yes | BR-19 (b) to (d) | C; P sees free times in "Slots" |
| Intent limit | 1-500 or none | No | BR-19 (d) | C |
| Expected donations | 0-500 | Default | BR-12 (a) | C |
| Female staff on the team | Yes or no | No (default no) | BR-10 (e) | P |
| Team | Staff references with role; physician in charge; other crew counts by role | No; completeness at the readiness check | BR-18 | Personal (staff); C, T |
| Readiness | Ready or At risk with gaps | System | BR-32 | C |
| Date label; cancellation reason; walk-ins stopped (time, actor); ended early (time, reason) | Derived or recorded | System | BR-27, BR-34, BR-35 | C; P sees "Cancelled" and "No more walk-ins today" |
| Outcomes | Aggregates | System | BR-36 | C; H through DRV-05 only |

**Attendance** (owned by DNR-01 and DNR-04): the session date on which the check-in was made (BR-33 (b)). Part of the donor's record at the centre, operated by the centre (`OD-14`), and read by ANA-01, RPT-01 and DRV-05 as aggregates.

**Reference data:** SHD-01 districts, mahallas and centroids; SHD-02 geocoder and distances (`OD-11`); ONB-03 sites, units, their states, capacities, types and devices; SHD-03 types and BR-6; CTR-05 policy; the region of the centre's CTR-01 seat; the CFG-03 holiday calendar and Ramadan period; CFG-07 `centre_cancellation`, `event_change` and `facility_status` codes; ONB-05 documents to bring, booking window, lead time and printout languages; ACC-09 and USR-05 organisations; the GMA-03 minimum cell size.

**Seeded data at V1:** no venues: each centre enters its own, starting from its ONB-02 mobile-session notices (BR-8 (d)); venue kind names in four languages through LOC-03 and the CFG-04 workbench; the CFG-07 codes that Q-4 proposes, and until then `other_operational_reason` with a note; the parameters of section 6 with their defaults; the ONB-03 units each centre has registered ([03 U3]).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two centre coordinators assign one unit to overlapping dates at the same moment | The first commit wins; the second is refused naming the other session (BR-17 (a), (c)) |
| E-2 | One unit at two venues on one day with a gap below `mobile_session.unit_turnaround_minutes` | Refused; at the full gap or more, accepted (BR-17 (a)) |
| E-3 | A physician on two dates with overlapping hours, or the same day without a gap | Refused; warning (BR-17 (b)) |
| E-4 | The unit breaks down a week before a date | ONB-03 status change; one Task per date; "At risk"; nothing cancelled (BR-29) |
| E-5 | A unit out of service today, expected back before the session | Assignable with "Expected back on DD.MM.YYYY" (BR-16 (b), Q-8) |
| E-6 | Unit decommissioned or transferred with dates ahead | Task per date; never offered again (BR-16 (b), BR-29) |
| E-7 | The designated site is temporarily closed on the date | ONB-03 BR-15 (d) moves the designation and plans or clears it with a Task (BR-14 (d)) |
| E-8 | A date reaches its start without a designated site | `system` cancels its plans through SCH-04 with alternatives; "Cancelled" (BR-14 (e)) |
| E-9 | A non-public hospital blood department is chosen as designated site | Refused (BR-14 (a); ONB-03 BR-15 (b)) |
| E-10 | A date on a public holiday or in Ramadan | Allowed and labelled; no ruling on fasting (BR-13 (e)) |
| E-11 | Venue in another region | Reason required; listed on that region's pages (BR-21) |
| E-12 | The venue's region is not enabled for donors in CFG-06 | Published; donor planning blocked there; walk-ins received (BR-21) |
| E-13 | SCH-05 switched off with published sessions | Sessions continue unchanged; only reductions, cancellations and day-of controls (BR-1 (a)) |
| E-14 | A military unit's venue set to public | Refused (BR-4 (c), BR-9 (c)) |
| E-15 | Pin of a restricted venue | No geocoder; typed, pasted or empty; never public (BR-4 (b)) |
| E-16 | Market or park without a street address | Landmark and pin required (BR-3 (d)) |
| E-17 | Pin far from the district centroid | "The pin is correct" required (BR-3 (e)) |
| E-18 | The same venue entered twice, once in Cyrillic | Refused after folding, naming the existing venue (BR-6 (a)) |
| E-19 | Contact person saved without consent; later withdraws | Not saved; deleted on withdrawal (BR-5) |
| E-20 | The host organisation loses its verification | Task to make the session centre-hosted or cancel it; `platform_admin` may cancel (BR-9 (a)) |
| E-21 | A drive request names a venue the centre does not have | New venue marked "Check details"; publication waits (BR-8 (b)) |
| E-22 | A draft created from a drive request is left untouched | Task at half of `event.draft_retention_days` (BR-8 (b)) |
| E-23 | An incentive only "for those who donate", or naming a sum of money | Not approved; money refused by the content checks (BR-11, BR-10 (b)) |
| E-24 | A phone number or "transport money" wording in a text | Refused, or held with `event.on_hold` (BR-10 (b)) |
| E-25 | A public session published for tomorrow | Allowed after the short-notice warning (BR-22) |
| E-26 | Published without a complete team | Allowed with a warning; the readiness check flags it (BR-18 (c), BR-32) |
| E-27 | Goal above places | Warning (BR-12 (c)) |
| E-28 | Unpublishing with plans | Refused (BR-24) |
| E-29 | Hours shortened with bookings after the new end | Those bookings go to SCH-04 with alternatives; intents kept and told (BR-25 (b)) |
| E-30 | A date has to move | New date added and old one cancelled in one commit; the new date offered first (BR-25 (c)) |
| E-31 | The host moves the session to another gate or building after publication | Plans kept; donors told with "Cancel my plan"; reason and step-up required (BR-25 (d)) |
| E-32 | The apheresis device fails and PLT is removed | PLT plans cancelled by the centre with alternatives (BR-25 (e)) |
| E-33 | Places lowered below the bookings | "Keep them" by default, or hand the excess to SCH-04 (BR-25 (f)) |
| E-34 | Cancelling a date that already has attendances | Refused; "End early" while it runs (BR-27 (d)) |
| E-35 | Storm on the morning of a session | Same-day cancellation, counted as short notice; host, volunteers and channel updated (BR-27) |
| E-36 | The last remaining date is cancelled after another date was held | `event: in_progress → finished` with `ended_early` (BR-27 (c)) |
| E-37 | A session cancelled in error | Re-opened within `event.reopen_window_hours`; plans not restored; donors invited to plan again (BR-28 (c)) |
| E-38 | More donors than the team can serve | "Stop taking walk-ins"; planned donors still served (BR-34 (a)) |
| E-39 | A team member's assignment is revoked, suspended, expires or is blocked | Removed with a Task, or flagged while blocked (BR-31) |
| E-40 | A team member wants to donate at the session | Another team member checks in and records [00 §4.7 SG-2] (BR-18 (e)) |
| E-41 | No connection at the venue | SCH-07 offline recording; credits and messages after sync; close-out after the sync check (BR-35 (a)) |
| E-42 | A date ends with no attendance and no cancellation | "Not held" Task; close-out waits; a later cancellation creates centre cancellations, never absences (BR-35 (c)) |
| E-43 | A donor with an intent at the designated site that day declares one for the session | Refused by APT-07: one open intent per date ([02 §6.3] invariant 1) (BR-20) |
| E-44 | A first-time donor older than `eligibility.age.first_time_max_years` | Page notice; APT-02 and APT-07 refuse the plan; the physician decides for a walk-in (BR-10 (d)) |
| E-45 | A plan carrying a virtual campaign's code arrives at the session | Keeps that code; counted as collected at the session (BR-33 (c)) |
| E-46 | Centre suspended with sessions ahead | Delisted; Tasks; protective cancellations only (BR-30 (b)) |
| E-47 | Centre closed with sessions ahead | Cascade; `platform_admin` Task to cancel the sessions (BR-30 (c)) |
| E-48 | Venue in Qoraqalpog'iston Respublikasi | uz-Latn required; Karakalpak texts once LOC-04 is live (section 11) |
| E-49 | Two sessions of the centre at one venue on one day | Warning "Consider one session with longer hours"; allowed as two events (BR-17 (d)) |
| E-50 | A date beyond `capacity.generation_horizon_days` | Saved; capacity generated and listing started later (BR-13 (d)) |
| E-51 | More dates than `mobile_session.max_dates_count`, or hours past midnight | Refused (BR-13 (a), (b)) |
| E-52 | SHD-02 geocoder unavailable | Pin typed or pasted; publication possible (BR-3 (e)) |
| E-53 | Session created from a live ONB-02 notice | Publication offers to end the notice in the same commit (BR-8 (d)) |
| E-54 | Two centre coordinators edit one session | The second gets "Changed by NAME at HH:MM; reload" (BR-37) |
| E-55 | The designated site's need levels are unknown | The page shows "unknown" labelled with the site (STK-02); nothing blocks |
| E-56 | Retiring a venue that a draft uses | Refused (BR-6 (c)) |
| E-57 | Copying a session with an approved incentive | The copy needs a new approval before it can be published (BR-8 (c), BR-11 (b)) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Plan, publish or change a session | Shown as saved only when confirmed, else "Not saved, try again" (DP-1) | Waits; nothing changes; donors see the last published state | The centre's internal session plan | Entered when online; a late publication shows the short-notice warning (BR-22) |
| Readiness check and brief | Computed on the server | Runs on return; the brief printed the day before is the reference | Printed brief (S7), watermarked (DP-5) | None needed |
| Same-day cancellation or "End early" | The portal on a phone over mobile data | The centre coordinator phones the host's contact; a sign at the venue; the registrar phones planned donors from SCH-03's latest watermarked printout or SCH-07's device roster | Handwritten notice at the venue; the time noted in the Regulation 2556 daily donor log | Entered with the real time and "entered from paper" before the close-out (DP-6, DP-9); plans become centre cancellations, never `appointment.no_show` or `walk_in_intent.lapsed` (BR-34 (b)) |
| Check-in and recording at the session | Saved only when confirmed | SCH-07 offline recording with the downloaded roster; "deferral status unknown" acknowledged by the physician before collection (DP-2) | Daily donor log and questionnaire (Regulation 2556 records, DP-5) | SCH-07 sync and conflict rules (DP-7); each attendance keeps the session date; credits and donor messages only after sync (DP-8) |
| "Stop taking walk-ins" | Shown as done only when confirmed | The team tells new arrivals at the venue | Time noted on the brief | Entered afterwards for the record; plans unaffected |
| Team or unit change on the day | As for edits | Decided on the spot | Noted on the brief | Entered later with the real time; records name who recorded each step, whatever the team list says |
| Close-out | As RPT-05 | After the SCH-07 sync | RPT-05's registers | Back-entry before sign-off (DP-6); BR-35 (c) for dates without attendance |
| Venue edits and contact persons | As for edits | Wait | None | When online |

## 9. Notifications and integrations

All SCH-05 messages are transactional (T) through NTF-01 with NTF-03 templates [00 §5.1 MS-1, MS-2]. Staff messages go by staff bot (ONB-06) and portal Task; donor and host messages by bot with SMS fallback, in the GSM-7 Latin variant unless Cyrillic was chosen (MS-4), only to verified destinations (MS-5), without any health term. Messages created during quiet hours wait until they end (SHD-08), except those about a date that is today or tomorrow; cascades override everything (MS-6). Plan cancellations are SCH-04's messages; listings, event pages and channel posts are `public` content of GRW-05, APT-01, PUB-03 and NTF-06; invitations are OUT-01's budgeted messages (BR-23 (d)); volunteer messages are DRV-08's.

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Content |
|---|---|---|---|---|---|---|---|
| Added to a team | BR-18, BR-26 | Staff added | `personal` | T | Staff bot, Task | At commit; one per person and session, listing its dates | Session, venue (public label for restricted venues), dates, hours, designated site, role |
| Removed from a team | BR-26, BR-31 | Staff removed | `personal` | T | Staff bot | At commit | Session and date |
| Session brief | BR-32 (b), BR-26 | The date's team | `personal` | T | Staff bot link to S7 after sign-in; Task | At the readiness check, then after each later change | BR-38 (a); never donor names |
| Readiness result | BR-32 | Assigned centre coordinator, every `centre_admin` | `personal` | T | Task, staff bot | At the check and after each later change | Label, gaps, registrations, places, guidance |
| Incentive to approve; decision | BR-11 | Every `centre_admin`; the author | `personal` | T | Task, staff bot | At save; at the decision | The text |
| Unit, site, staff and host Tasks | BR-9 (a), BR-14 (d), BR-29, BR-30, BR-31 | Assigned centre coordinator, every `centre_admin`; every `platform_admin` for BR-30 (c) | `personal` | T | Task, staff bot | At the triggering commit; one per date | What changed and the options |
| Not held | BR-35 (c) | Assigned centre coordinator, every `centre_admin` | `personal` | T | Task marked urgent, staff bot | At the date's end | Date and the two choices |
| Idle draft from a drive request | BR-8 (b) | Assigned centre coordinator, every `centre_admin` | `personal` | T | Task | At half of `event.draft_retention_days` | Link to the draft |
| Session published | BR-23 (c) | A verified host's `org_lead` holders | `personal` | T | Bot, SMS fallback; inbox from NTF-04 | At commit | Code, link, poster, dates, places at a time |
| Session changed; date cancelled; session cancelled or re-opened | BR-25 (j), BR-27, BR-28 | A verified host's `org_lead` holders | `personal` | T | As above | At commit | What changed, counts only, never a donor's name [00 §5.1 MS-3] |
| The place of your session changed | BR-25 (d) | Donors with a plan on a date ahead | `personal` | T | Bot, SMS fallback, inbox | At commit; one per donor and change | New address or public label, map link (not for restricted venues), date, hours, "Keep my plan", "Cancel my plan" |
| Hours changed for your planned day | BR-25 (b) | Donors with an intent on the date | `personal` | T | SCH-01's template | At commit | New hours |
| The session is back on | BR-28 (c) | Donors whose plans the cancellation ended | `personal` | T | Bot, SMS fallback, inbox | At the re-opening | Dates and a link to plan again |
| Plan cancelled, with alternatives | BR-14 (e), BR-25, BR-27, BR-28, BR-34 (b), BR-35 (c) | Donors with plans | `personal` | T | SCH-04's templates | SCH-04's rules | Public text of the reason; alternatives |

**Calls:** SHD-07 (event, codes, editor), SHD-02 (geocoding, pins, distances, direction links), SHD-01 (districts), ONB-03 (sites, units, designated-site rule, closures), SCH-01 (one-day capacities, impact rules), SCH-03 (session desk), SCH-04 (cancellations and alternatives), APT-02 and APT-07 (plans), GRW-05 (event page), APT-01 and PUB-03 (listing), NTF-06 (posts), OUT-01 (invitations), DRV-04, DRV-05 and DRV-08 (host and volunteers), DNR-01 (session context at check-in), RPT-05 (close-out, physician in charge), SCH-07 (offline sessions), STK-02 (levels on the page), ONB-02 (content checks, notices), ONB-04 (designation display), ONB-05 (documents, booking window, printout languages), SHD-03 (types), CTR-05, CFG-03, CFG-06, CFG-07, ACC-08 (assignments), ACC-09 and USR-05 (hosts), SAF-05 and TRS-01 (holds), LOC-02 and LOC-03 (texts), NTF-01 and NTF-03 (messages), GMA-03 (cell size), PRV-03 (audit).

**Called by:** DRV-01 (creates drafts and checks unit and team availability), SCH-07 (session rosters and dates), GRW-05, APT-01, PUB-03 and STK-02 (published sessions), DNR-01 (session desk), RPT-01 (per-session figures), RPT-05 (session close-outs), ANA-01 (mobile-collection share), CTR-03 (oversight and actions on behalf), CTR-04 (regional aggregates), CNT-03 (centre notices linking to S1), ONB-03 (designations, unit Tasks), DRV-07 (venue picker for typing events at the same places, proposed). **Outside systems:** none; maps through SHD-02's provider (`OD-11`).

## 10. Permissions and privacy

- **Rights** as section 3 sets out, from [00 §4.6] M33 and its note, M12, M14, M31, M36 and M51. SCH-05 hands session plans to SCH-04 as an M33 action of `centre_coordinator` and `centre_admin`; it gives `centre_coordinator` no M31 right over the designated site's own plans, and a `centre_coordinator` without an M31 role sees session plans as counts, never names (proposed reading, Q-3). Safeguards: second factor and undertaking [00 §4.7 SG-4, SG-5], scope at every action (SG-6), capability policy and switches above every role (SG-7), minimum disclosure on briefs and posters (SG-8), actions on behalf recorded (SG-9), no self-dealing at the session (SG-2), audit of every access grant (SG-13).
- **Data, legal basis and operators** [00 §5.4 LC-8], under the `OD-14` default:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Community venues, sessions, dates, units, capacities and reasons | Organisation and operational data | Platform agreement accepted by the centre's authorised signatory (PRA-03) | Centre for content; platform for publication | While records name them; event rosters per `event.archive_after_days` (PRV-04) |
| Locations of restricted venues | Organisation data, security-sensitive | As above, under minimum disclosure [00 §4.7 SG-8] | Centre | As above; never public, never sent to the geocoder |
| Venue contact persons | Personal, ordinary | The person's consent, recorded by staff, under Personal Data Law ZRU-547 (2019) (article and form unverified; owner: legal) | Centre (proposed reading of the `OD-14` default, Q-12) | Until withdrawal, retirement or the PRV-04 period (BR-5 (d)) |
| Staff identities in teams, Tasks, briefs and history | Personal, ordinary | Staff undertaking and platform agreement, a contract ground of ZRU-547 Art. 18 as the research reports it (unverified; owner: legal) | Platform | PRV-03; PRV-04 |
| Donors' contacts used for SCH-05's messages | Personal, ordinary | The account's ordinary-data consent for the plan the donor made (PRV-01) | Platform; Telegram and SMS gateways as processors | NTF-01 delivery log |
| Session date on an attendance; outcome aggregates | Part of the donor record (health data, ZRU-547 Art. 25); aggregates | Health-data consent at the desk (PRV-01, `OD-09` default) and the centre's duties under Regulation 2556 | Centre | Regulation 2556 Art. 17 for the record; aggregates kept after archiving |

- **No health data in SCH-05's own screens and messages.** No donor name appears in SCH-05 screens, briefs or posters; deferral counts are suppressed below the GMA-03 minimum cell size (BR-36 (c)); hosts see only DRV-05's aggregates ([02 §11.2.2] invariant 4); messages say nothing medical. This keeps the medical secrecy of Health Law 265-I Art. 45 with the centre's recording roles.
- **Restricted locations** are never published, posted, put into invitations or sent to the map provider (BR-4).
- **Audit events** (BR-37, PRV-03): venue created, edited, restricted or lifted, agreement recorded, contact saved or deleted, flagged or deleted; session created (with source), edited, published, unpublished, copied, cancelled, re-opened, reassigned; incentive written and approved; date added, changed, moved, cancelled; designated site set or moved; unit and team assignments and removals; physician in charge proposed; readiness results; walk-ins stopped and resumed; "End early"; "Not held" decisions; brief and poster printed; every action on behalf with its reason.

## 11. Localization and regional notes

- Working labels (proposed; final through LOC-03 and the CFG-04 workbench): mobile session (ko'chma seans / выездная акция) [00 §2.6]; session date (seans kuni / день выездной акции); community venue (seans o'tkaziladigan joy / место проведения выездных акций); mobile team (ko'chma brigada / выездная бригада) and mobile unit (ko'chma qon yig'ish majmuasi / мобильный комплекс заготовки крови) [00 §2.7]; designated site (hisob yuritiladigan filial / площадка учёта); restricted location (yopiq hudud / закрытая территория); session brief (seans yo'riqnomasi / памятка выезда); "Stop taking walk-ins" ("Yozilmasdan qabulni to'xtatish" / "Остановить приём без записи"); "End early" ("Muddatidan oldin yakunlash" / "Завершить досрочно"); "Ready" and "At risk" ("Tayyor", "Xavf ostida" / "Готово", "Под угрозой").
- Venue kinds: workplace (ish joyi / место работы); university or college (oliy ta'lim muassasasi yoki kollej / вуз или колледж); government body (davlat organi / государственный орган); military or law-enforcement unit (harbiy qism yoki huquqni muhofaza qilish organi / воинская часть или правоохранительный орган); mahalla (mahalla / махалля); market or shopping centre (bozor yoki savdo markazi / рынок или торговый центр); park or public space (bog' yoki jamoat joyi / парк или общественное место); community or cultural venue (madaniyat yoki jamoat markazi / культурный или общественный центр); healthcare facility (tibbiyot muassasasi / медицинское учреждение); other (boshqa / другое).
- Venue names, addresses, landmarks, meeting points and public labels are `place_name` texts (LOC-02): uz-Latn required, uz-Cyrl derived unless typed, ru and en typed; Karakalpak texts for venues in Qoraqalpog'iston Respublikasi once LOC-04 is live. Duplicate checks fold script and apostrophes [03 §8].
- Addresses follow [03 §7]: district, street, house and a landmark (mo'ljal), with quarters (kvartal, massiv) in Tashkent [03 U8]. A venue's district is its own SHD-01 district, never a station city derived from a regional capital [03 §3].
- Times are Asia/Tashkent, dates DD.MM.YYYY, 24-hour clock, calendars start on Monday [03 §9]; holidays come from CFG-03 [03 §10]. Ramadan evening sessions and the "Female staff on the team" line answer local practice without any ruling on fasting [03 §13], [03 U12], [03 U15].
- Contact phones are stored in E.164 and shown as +998 90 123 45 67; landlines are valid contacts but never receive codes [03 §5]. SMS fallbacks use the GSM-7 Latin variant unless the donor chose Cyrillic and never carry a restricted venue's address [03 §5].
- Posters are printed in uz-Latn plus the designated site's ONB-05 printout languages; Russian is usually needed at universities and large workplaces in Tashkent (an ONB-05 setting, not a rule).

## 12. Analytics and success metrics

- **Events** (no personal data): `community_venue_created` (kind, region, restricted); `community_venue_agreement_recorded` (agreed or declined); `community_venue_flagged` (not suitable or retired); `mobile_session_created` (source); `mobile_session_published` (dates, days ahead, visibility, visit modes, places, goal, warnings ticked); `mobile_session_publish_refused` (failed checks); `mobile_session_unpublished`; `session_date_added`; `session_date_changed` (fields, plans kept, plans handed over, donors told); `session_date_cancelled` (reason, hours before start, plans); `mobile_session_cancelled` (reason); `mobile_session_reopened`; `unit_conflict_refused`; `staff_conflict_refused`; `readiness_evaluated` (label, gaps); `walk_ins_stopped`; `session_ended_early` (reason); `session_date_not_held`; `session_brief_printed`; `session_poster_printed`; `invite_donors_opened`.
- **KPIs:** G1 to G6; fleet use per region (unit-days with a held date ÷ unit-days in service); utilisation, show rate, acceptance and first-time donor share per held date, by venue kind and visit mode; registrations against the BR-12 aim; dates "At risk" at the readiness check and what became of them; short-notice centre cancellations of session plans per 1,000 plans (RPT-01); median days between publication and the first date; venues revisited within 30 days after their suggested next visit; districts with no held date in the last 12 months (S9); the mobile-collection share in ANA-01.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 (a), E-13 | Station S with SCH-05 enabled and published session P holding 12 intents | A `platform_admin` switches SCH-05 off for S; a centre coordinator tries "New mobile session", adds a date to P, then cancels one of P's dates | The new session and the added date are refused; the cancellation commits with SCH-04's notices; P stays `event.published` and listed |
| AC-2 | BR-1 (c) | A private plasma centre under the `OD-04` default | Its `centre_admin` opens "Mobile sessions" | "New mobile session" is not offered |
| AC-3 | BR-1 (d), BR-30 (b), E-46 | Centre C with a public session whose two dates fall next week | C is suspended; a centre coordinator edits the hours, then cancels date 1; C is reinstated | The session leaves APT-01 and NTF-06 at once and new plans are refused; one Task per date; the edit is refused; the cancellation commits with notices; on reinstatement date 2 is listed again |
| AC-4 | BR-3, BR-6 (a), E-16 to E-18, E-52 | Venue "Chorsu bozori" exists in its district; the geocoder is down | "Чорсу бозори" is added in that district; "Yangiobod bozori" is added with "No street address", no landmark and a typed pin beyond `centre_profile.pin_district_warning_km` | The first is refused naming "Chorsu bozori"; the second is refused until a landmark is entered and "The pin is correct" ticked, then saved with source "typed" |
| AC-5 | BR-4, BR-9 (c), BR-38 (b), E-14, E-15 | A new `military_or_law_enforcement` venue | It is saved; its session is set public, then private, published and its poster printed; a centre coordinator and then a `centre_admin` try to lift the restriction | Restricted by default and no geocoder offered; public refused; GRW-05 shows the public label and "The host tells participants where to go"; no NTF-06 post; no address on the poster; the centre coordinator's attempt refused, the centre administrator's accepted |
| AC-6 | BR-5, E-19 | A contact person entered without, then with, the consent tick | The person later withdraws | Refused, then saved; seen by centre coordinators, centre administrators and the date's team on the brief, never by a registrar outside the team or by a host; deleted on withdrawal, the audit keeping only that it existed |
| AC-7 | BR-6 (b), (c), E-56 | Venue V used by a published session with dates on 10.05 and 17.05, 10.05 held | V is retired; V's meeting point is changed | Retirement refused; the change runs BR-25 (d) for 17.05 only; 10.05's history keeps the old meeting point |
| AC-8 | BR-7 | Venue V last held on 10.03.2027; `interval.whole_blood_to_whole_blood.male_months` 2 and `interval.whole_blood_to_whole_blood.female_months` 3 | S5 is opened and a date on 01.05.2027 is added | "Suggested next visit from 10.06.2027"; the waiting-period warning shows; the date is saved |
| AC-9 | BR-8 (b), E-21, E-22 | DRV-01 approves two on-site drive requests, one at a venue the centre has, one at a new address; `event.draft_retention_days` 60 | Both drafts open; the second is published; the first stays untouched for 30 days | The first links the existing venue; the second's new venue is "Check details" and publication is refused until it is confirmed; on day 30 the idle Task reaches the assigned centre coordinator and every `centre_admin` |
| AC-10 | BR-8 (c), BR-11 (b), E-57 | A finished session with a team, an approved incentive and 40 plans | "Copy to new dates" | A new draft with a new code, the venue, texts and per-date settings, no team, no plans, and the incentive awaiting approval |
| AC-11 | BR-8 (d), E-53 | SCH-05 newly enabled for centre C, with a live ONB-02 session notice for 20.11 | "Create a session from this notice", "Publish", and yes to "End the notice now?" | Fields pre-filled; the notice ends in the same commit; APT-01 shows only the session |
| AC-12 | BR-9 (a), BR-28 (a), E-20 | A session hosted by organisation O, which loses its verification | The Task is left open; a `platform_admin` cancels the session under CTR-03 with a reason | Task to the assigned centre coordinator; the cancellation is recorded as on behalf with its reason, every `centre_admin` is told and the plans go through SCH-04 |
| AC-13 | BR-10 (a) to (c), E-24 | A description holding a mobile number; an incentive containing "transport puli" | Each is saved; publication is attempted | The number is refused with the pointer to the contact fields; the incentive is held, `event.on_hold` set and publication refused until a `platform_moderator` clears it |
| AC-14 | BR-10 (d), BR-20, E-44 | `eligibility.age.first_time_over_max_fixed_site_only` holds; a first-time donor older than `eligibility.age.first_time_max_years` | The donor opens a public session and tries to declare an intent | Page and poster carry the fixed-site line and the documents to bring; APT-07 refuses the intent |
| AC-15 | BR-11, E-23 | A centre coordinator writes "Tea and a souvenir for everyone who comes" | Publication is tried; a `centre_admin` approves; the centre coordinator edits the text | Publication refused until approval; the approved text shows; the edit hides it until a new approval |
| AC-16 | BR-12 | Goal 40 over two dates with 25 and 20 places; the venue's last five held dates give show rate 75% and acceptance 80% | S2 opens; the goal is then raised to 60; a venue and centre without history are checked | Expected donations 20 and 20, places 45, "Aim for about 67 registrations"; at 60, "The goal is above the places"; without history, "No history yet" |
| AC-17 | BR-13 (a), (b), (d), E-50, E-51 | `mobile_session.max_dates_count` 10; `capacity.generation_horizon_days` 120 | An 11th date; a date 22:00-00:30; a date 200 days ahead | The first two refused; the third saved, without slots until the horizon reaches it and listed from `walk_in_intent.planning_horizon_days` before it |
| AC-18 | BR-13 (e), E-10 | Dates on 21.03.2027 and 19:00-22:00 inside the CFG-03 Ramadan period | Saved | Labelled with the holiday's name and "Ramadan evening session"; no copy rules on fasting |
| AC-19 | BR-14 (a) to (c), BR-19 (a), E-9 | Unit M01 homed at site 02; non-public department 04 | A date with M01 is created; 04 is chosen; site 03 is chosen with 15 plans; a donor checks in; site 01 is chosen | Default 02 and visit mode preset to "Walk-in intent plus walk-in"; 04 refused; 03 accepted with the plans moved and no donor message; after the check-in the change is refused |
| AC-20 | BR-14 (d), (e), E-7, E-8 | A date on 05.12 designated to site 02, which receives a closure covering 05.12 with no eligible successor | The closure commits; nobody acts; 05.12 starts | Designation cleared with a Task, "At risk" at the readiness check; at the start `system` cancels the plans through SCH-04 with `other_operational_reason` and alternatives; the date reads "Cancelled" |
| AC-21 | BR-15 | Unit M01 lists WB only and has no apheresis device | PLT is added to a date with M01; the type list is opened | PLT refused; AUT, GRN and MCA never offered; WB preselected |
| AC-22 | BR-16, E-5, E-6 | M01 capacity 3; M02 out of service until 01.12; M03 decommissioned | Places at a time 4, then 2; M02 chosen for 05.12; M03 searched; an indoor date with 13 beds, then 6 beds with M01 assigned for transport | 4 refused, 2 accepted; M02 accepted with "Expected back on 01.12.2026"; M03 not offered; 13 refused; the indoor date has 6 places and M01 is held for conflicts |
| AC-23 | BR-17, BR-28 (b), E-1 to E-3, E-49 | `mobile_session.unit_turnaround_minutes` 60; M01 at venue A 09:00-13:00 on 10.12 | M01 assigned at venue B from 13:30, then from 14:00; two centre coordinators save M01 for overlapping dates at once; a physician on A is added elsewhere 12:00-16:00; a second session at A that day is created; the draft holding M01 at B is discarded | 13:30 refused naming A, 14:00 accepted; the first save wins; the physician refused; the second session at A shows "Consider one session with longer hours" and is allowed; the discard frees M01 for 14:00-17:00 |
| AC-24 | BR-18 (a) to (d), BR-26, BR-31, E-39 | A registrar scoped only to site 01; dates designated to site 02; a physician later revoked; a registrar later `blocked` | The first registrar is added; a team is built and changed after the readiness check; the revocation and the block happen | First refused; added members get the brief and removed ones a notice; the revoked physician is removed with a Task and the date marked "At risk"; the blocked registrar stays flagged "Cannot record until access is restored" |
| AC-25 | BR-18 (e), BR-2, E-40 | A team physician who wants to donate at the session | The physician tries to check in and record their own donation | Refused [00 §4.7 SG-2]; another team member checks in and records; the physician alone records the medical decision of every other donor |
| AC-26 | BR-19 (b), (c), (e) | A "Slots" date 09:00-13:00 with 3 places at a time in chair mode, WB chair time 20 minutes, the site's WB slot length 60 minutes, walk-in share 25% | Published | SCH-01 generates chair-times from 09:00 to 12:00, 10 per chair and 30 places, and withholds 7 for walk-ins; the places appear only on the session's page and under the session in SCH-03, never among site 02's own slots or pools |
| AC-27 | BR-19 (d), (e), BR-20, E-43 | An intent-mode date with intent limit 40 already reached; a donor holding an intent at site 02 that day | A 41st donor intent; a staff-created intent; the second donor's session intent | The first refused with "This session is fully planned: you can still come and wait"; the staff intent accepted; the third refused by APT-07; site 02's daily intent cap unchanged |
| AC-28 | BR-33 (c), E-45 | A donor whose intent carries a virtual campaign's code; an unplanned walk-in | Both are checked in from the session desk | The first keeps the virtual campaign's code, the walk-in gets the session's code, and both count as collected at the session |
| AC-29 | BR-21, E-11, E-12 | The RBTC plans a venue in Toshkent viloyati, where CFG-06 donor planning is off | It publishes without, then with, a reason | Refused, then published; listed on Toshkent viloyati pages without planning actions; walk-ins are checked in normally |
| AC-30 | BR-22, E-25 to E-27 | A draft with an `in_unit` date lacking a unit, a venue without a pin and an unapproved incentive; first date tomorrow; no registrar on the team | "Publish" | Refused listing the three gaps; once fixed, the short-notice, team and goal warnings need ticks; the commit publishes event, capacities and listing together, or shows "Not saved, try again" with nothing changed |
| AC-31 | BR-23, BR-9 (b), BR-16 (e), E-55 | A public session hosted by verified organisation O with a partner named publicly; a private session | Both are published | The public one appears in APT-01, PUB-03 and under site 02's "Upcoming mobile sessions" with site 02's need levels labelled ("unknown" where STK-02 has none); NTF-06 posts it; O's leads get code, link, poster and places at a time, never the unit; "Invite donors" opens OUT-01 pre-filled. The private one appears nowhere and offers no "Invite donors" |
| AC-32 | BR-24, E-28 | A published session with one intent | "Unpublish"; the donor cancels the intent; "Unpublish" again | Refused; then `event: published → draft` with listing and post withdrawn |
| AC-33 | BR-25 (b), (i), E-29 | A date 09:00-15:00, 30 hours ahead, with 5 bookings after 13:00 and 8 intents | The hours become 09:00-13:00 | Counts shown without names; second confirmation and step-up; the 5 bookings go to SCH-04 with alternatives and count as short notice in RPT-01; the 8 intents stay and get "Hours changed for your planned day" |
| AC-34 | BR-25 (c), E-30 | A date on 12.12 with 20 plans | "Move to another date" 14.12 | 14.12 added and 12.12 cancelled in one commit; SCH-04 offers 14.12 first |
| AC-35 | BR-25 (d), (j), E-31 | 30 plans on dates ahead; the host offers another building | Another venue is chosen without, then with, a reason and the step-up | Refused, then committed; 30 donors get "The place of your session changed"; the host's leads are told; NTF-06 edits its post; held dates keep their venue |
| AC-36 | BR-25 (e) to (g), E-32, E-33 | A date with 4 PLT bookings and 20 WB bookings in 20 WB places | PLT removed with `equipment`; WB places lowered to 15; the mode changed to "Walk-in only" | The PLT bookings are cancelled with alternatives; "Keep them" keeps 5 bookings over capacity; the mode change keeps every plan |
| AC-37 | BR-26, BR-29, E-4, E-6 | M01 on two dates ahead goes out of service until after both | The status change commits; M02 then replaces M01 on one date | One Task per date and "Unit unavailable", nothing cancelled; the swap sends no donor message |
| AC-38 | BR-27, E-34 to E-36 | A three-date session, date 1 held; a storm on the morning of date 2 | Date 2 is cancelled with `weather_or_safety`; cancelling date 1 is tried; date 3 is later cancelled | Date 2's plans cancelled with date 3 offered first, shifts released, host told, GRW-05 and NTF-06 updated; date 1 refused; after date 3, `event: in_progress → finished` with `ended_early` |
| AC-39 | BR-28, E-37 | `event.reopen_window_hours` 72; two published sessions with 25 plans each | Both are cancelled with `vehicle_unavailable`; one is re-opened after 10 hours, the other after 80 | Plans cancelled with `transport`; the first returns to `event.published` with capacities and listing, plans not restored and 25 donors told "The session is back on"; the second re-opening is refused |
| AC-40 | BR-30 (c), E-47 | Centre C closes with two sessions ahead | The cascade runs | Plans cancelled and units decommissioned by the cascade; every `platform_admin` gets the Task and cancels the sessions on behalf |
| AC-41 | BR-32 | `mobile_session.readiness_check_days` 2; a date on 12.12 with an `in_unit` format and no unit, and a complete team | 00:00 on 10.12 passes | "At risk: no unit" reaches the assigned centre coordinator and the `centre_admin`s when quiet hours end, with counts and guidance; the team gets the brief; nothing changes |
| AC-42 | BR-33 (a), (b), E-41 | A running date; a centre coordinator without a registrar role; a team registrar; no connection at the venue | Both open the session desk; the registrar checks donors in offline; the device syncs | The centre coordinator sees counts only, the registrar names; after sync each attendance carries the session date and site 02, and ANA-01 counts it as mobile collection |
| AC-43 | BR-34, E-38 | A running date with 6 intents not yet arrived | "Stop taking walk-ins"; a walk-in and an intent holder arrive; later "End early" with `staff_unavailable` | The walk-in is refused at the desk with site 02's address; the intent holder is served; after "Take walk-ins again" the next walk-in is checked in; "End early" cancels the 6 by the centre with alternatives, never as lapsed |
| AC-44 | BR-35 (c), E-42 | A date that ended with 12 plans, no attendance and no cancellation | The end passes; the centre coordinator cancels the date | "Not held" Task; the close-out cannot be signed; the 12 plans become centre cancellations, never no-shows or lapsed intents |
| AC-45 | BR-35 (a), (b) | A two-date session; `event.attribution_window_days` 14 | Both dates close out; the last date ended 14 days ago | `in_progress → finished` at the end of the last date; `finished → reported` once the window has passed, and DRV-05 issues the report |
| AC-46 | BR-36 | A held date with 3 deferrals at screening; GMA-03 minimum cell size 5 | A centre coordinator opens S6; a DNR-04 correction later changes one outcome | Outcomes shown; deferrals as "fewer than 5"; the corrected figures replace the old ones; the host sees only DRV-05's report |
| AC-47 | BR-37, E-54 | Two centre coordinators edit one date | Both save | The second gets "Changed by NAME at HH:MM; reload"; each change is audited with actor, role, scope and values |
| AC-48 | BR-38 (a), BR-13 (c) | A date with a team and a contact person | The brief is printed | Venue, pin link, meeting point, team meeting time and departure site, unit with equipment checklist, team, contact and counts appear; no donor name; watermark with the printing user and time |
| AC-49 | Paper fallback | A storm cancellation decided at 08:10 without a connection | It is back-entered at 11:00, before the close-out | Saved "entered from paper" with 08:10; the plans become centre cancellations with alternatives; nobody is marked absent |
| AC-50 | E-48 | A venue in Qoraqalpog'iston Respublikasi before LOC-04 is live | It is saved | uz-Latn required, uz-Cyrl derived, no Karakalpak text asked |
| AC-51 | BR-30 (a) | A running date designated to site 02 with attendances | A `centre_admin` schedules a temporary closure of site 02 starting today | Refused with ONB-03 BR-11 (f)'s message; a closure from tomorrow is accepted and runs BR-14 (d) for later dates |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | No sessions at private plasma centres (BR-1 (c)) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy |
| `OD-05` | What the team sees of deferrals at other centres at the session desk (DNR-01, SCH-07) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | DNR-01 and SCH-07 rules; SCH-05 holds no deferral data |
| `OD-09` | Health-data consent behind the session context on attendances (section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 |
| `OD-11` | Pins, geocoding and distances (BR-3 (e), BR-27 (b)) | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | Product | Coordinates and their source only [03 §7] |
| `OD-13` | Where session attendances are recorded (BR-14 (b)) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Centre attribute read by DNR-04 |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRA-03 terms |
| CNF-02 | Default chair time per donor (BR-19 (b)) | `donation_type.<token>.slot_minutes` [01 §2.2] | RBTC | Rule-profile parameter; editable per date |
| CNF-19 | Fixed-site rule for older first-time donors (BR-10 (d)) | `eligibility.age.first_time_over_max_fixed_site_only` [01 §4.1] | RBTC | Rule-profile parameter |
| CNF-41 | Fasting advice pointing to evening sessions (BR-13 (e)) | [01 §7.4] PQ-12 | RBTC with a religious adviser | Questionnaire text |
| [02 §17 OI-13] | Event timers read by SCH-05 | [02 §16.9] | SHD-07, DRV-01 with PRV-04 | Parameters |
| [03 U3] | Units each centre registers | Only what the RBTC confirms | RBTC | ONB-03 registry |
| [03 U8], [03 U12], [03 U15] | Landmark addressing; Ramadan dates; demand for evening sessions and female staff | Landmark field; CFG-03 dates; optional labels | RBTC | Fields and labels only |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Foundation additions: glossary terms "Community venue", "Session date", "Designated site", "Places at a time", "Restricted location", "Session brief" and "Readiness check"; the venue-kind and format keys; the `mobile_session.*` parameters in [02 §16.9]; session-date labels and venue attributes without a machine; the session date on an attendance in [02 §7.1]; `system` as a trigger of `event: → cancelled` when every remaining date was cancelled for want of a designated site (BR-14 (e)) | Adopt as written; until then SCH-05 seeds them as section 6 states and records the assigned centre coordinator as actor | Lead product manager; owner of `02-lifecycles` |
| Q-2 | Are session places, plans and walk-ins kept apart from the designated site's slots, pools and intent and walk-in caps (BR-19 (e))? | Yes; SCH-03 shows each session separately | SCH-01, ONB-05 and SCH-03 authors |
| Q-3 | May a `centre_coordinator`, with no M31 right, hand session plans to SCH-04 and see session plan counts (BR-33 (a))? | Yes as an M33 action; names stay with M31 roles | ACC-07 owner |
| Q-4 | CFG-07 and CTR-05: `event_change` codes for mobile sessions (BR-28 (a)); `low_registration` in `centre_cancellation`; does CTR-05's "host drives" capability cover mobile sessions? | Add the codes as listed, each with a public text; until then `other_operational_reason` with a note; "host drives" covers sessions | SHD-07 author with the CFG-07 owner; CTR-05 owner |
| Q-5 | Default visit mode of a session date | "Walk-in intent plus walk-in": walk-in only gives no registrations and no reminders, slots suit only centres that already book | RBTC with product |
| Q-6 | Is a donor cancellation made from "The place of your session changed" exempt from late-cancellation counting? | Yes, as a centre-caused change, for the date of that message | SAF-04 author with APT-03 |
| Q-7 | Close-out model: does each session date close out on its own under its designated site, alongside the site's daily close-out ([02 §9.2.3] invariant 5 says one close-out per site and day), and may a "Not held" date block its close-out until resolved (BR-35)? | Each session date has its own end-of-session close-out listed with the site's registers; "Not held" blocks until back-entry or cancellation | RPT-05 author; owner of `02-lifecycles` |
| Q-8 | May an out-of-service unit be assigned to dates after its expected return date (BR-16 (b))? | Yes, with a warning and the BR-29 Task if the return slips | ONB-03 author; owner of `02-lifecycles` |
| Q-9 | Should publication require a complete team (BR-18 (c))? | No: teams are rostered in the last week; the readiness check flags gaps | RBTC with product |
| Q-10 | Should the staff bot (ONB-06) offer "Cancel today's date", "Stop taking walk-ins" and "End early"? | Not at V1; proposed to ONB-06 for a later release | Product with the ONB-06 author |
| Q-11 | Add BR-1 (d)'s protective actions to ACC-07 BR-17's set for suspended centres | Yes, as ONB-03 BR-21 (b) proposes for closures | ACC-07 owner |
| Q-12 | Legal basis, operator and retention of venue contact persons | Consent recorded by staff; the centre operates them; deleted on withdrawal or retirement, with a maximum after last use set by PRV-04 | `compliance_officer` with legal and the PRV-04 author |
| Q-13 | GRN and MCA at sessions; apheresis at indoor dates without a unit device | Never GRN or MCA; apheresis only with a unit that holds a device | RBTC |
| Q-14 | Does Law 402-II Art. 15 oblige employers to provide premises, and do sessions at military or law-enforcement units need an approval the centre must record? | Record only the owner's agreement; any agency approval stays outside Bedonor | Legal with the RBTC |
