# APT-02 — Appointment booking

| Field | Value |
|---|---|
| Feature ID | APT-02 |
| Portal | Donor and Recipient Portal |
| Area | Appointments, Walk-in Intent and Preparation (APT) |
| Priority | MVP |
| Status | Draft |
| Depends on | APT-01, SCH-01, RUL-02, DPR-01 |
| Related | Depend on it: APT-03, APT-04; V1: SAF-04, APT-05, ELG-05, GRW-05, BOT-03, DEF-06; V2: GRW-10. Shares the `appointment` machine with APT-03, SCH-03 and SCH-04. Reads and calls: ONB-03, ONB-05, SHD-03, SHD-05, RUL-01, DPR-02, LCY-02, ELG-01, PRV-01, PRV-02, PRV-03, ACC-01, ACC-02, ACC-03, ACC-07, CTR-05, CFG-03, CFG-06, CFG-07, NTF-01, NTF-03, LOC-01, LOC-03, PUB-02, SAF-01, SAF-03, USR-04, BOT-01, BOT-04. Opened by or reacts to: APT-07, RSP-03, REQ-05, SHD-06, DNR-01, DNR-04, DNR-08, DEF-01, RPT-05, USR-02, USR-06, ACC-06, GMA-08; V1: SCH-02, SCH-05, SHD-07, DPR-09, DRV-04, CFG-01 |

## 1. Summary

APT-02 lets a registered donor reserve a time to donate at a site whose centre publishes slots. The donor arrives, usually from a venue page (APT-01), with the venue and donation type preselected, picks a donation type the site offers, then a date and an arrival window or start time among the free places that SCH-01 generates, and books with one tap. Before anything is held, APT-02 asks RUL-02 for the donor's own dates: a time before the hard next-eligible date or inside a centre deferral is refused with a reason the donor can act on, while a time that only self-declared data argues against is allowed and flagged "verify at desk" for the examining physician [00 §2.6 Appointment]. The booking enters the `appointment` machine that APT-02 owns [02 §6.1], is confirmed through Telegram with an SMS fallback, appears in the centre's planned arrivals (SCH-03) and starts the reminder journey (APT-04). APT-02 also keeps future bookings valid: when a centre records a donation or a deferral that makes a booked date impossible, the booking ends with a neutral notice [02 §6.3]. Walking in is the normal way to donate in Uzbekistan [00 §2.6 Walk-in], so booking exists only where a site's walk-in policy is "Slots" (ONB-05) and walk-ins stay accepted everywhere. The feature serves [00 P1] booking a first visit from the mini app, [00 P2] keeping a plasma rhythm and the family donors of [00 P3, P4] who book through a request's invitation, and gives the desk [00 P6, P7] bookings it can trust. Reference practice: NHS Give Blood's real-time availability, demand-aware slots and service-side cancellation notices (research nhs-give-blood §2.5, §2.7); the American Red Cross scheduler's per-procedure next-eligible dates, "Conflicting Appointment" detection, "Add to Calendar" and several future bookings (american-red-cross §2.4); the Japanese Red Cross's refusal to book before the next eligible date, HSA's priority for appointment holders, Türk Kızılay's SMS confirmation and DRK's three-click reservation (national-services §2.3, §2.5, §2.6, §2.8).

## 2. Goals and non-goals

- **Goals:**
  - G1: a donor with a complete profile books in a median of 60 seconds or less from the first booking step (proposed).
  - G2: at least 70% of booking flows that reach the time step at a site with free times end in a committed booking (proposed).
  - G3: no appointment is ever committed before the donor's hard next-eligible date for its type or inside a centre deferral that covers it, checked by a daily automated audit of new bookings against RUL-02 [02 §6.3 inv. 1].
  - G4: fewer than 2% of commit attempts lose a race for the last place.
  - G5: 99% of booking confirmations delivered on some channel within 2 minutes of the commit (NTF-01 outcomes).
  - G6: at least 90% of requested appointments decided by the centre before they lapse.
  - G7: booked appointments at pilot sites reach a show rate of at least 80% within six months of a site moving to "Slots" (shared with APT-04 and SCH-03; baseline to be measured; proposed).
- **Non-goals** (owner in brackets): finding venues, venue pages and the next free time shown there (APT-01); walk-in intents and the intent side of a conversion (APT-07); rescheduling, donor cancellation and withdrawing a requested appointment (APT-03); reminders, one-tap confirmation and waitlist offers (APT-04); centre cancellations and their notices (SCH-04); staff-created bookings, accepting or declining requested appointments, the day view, appointment-holder priority and no-show marking (SCH-03); capacity, pools, chairs, approval flags and slot generation (SCH-01); walk-in policy, booking window, lead time, cancellation notice and intake hours (ONB-05); computing next-eligible dates (RUL-02); deferral wording and the status screen (LCY-02); pledges and family invitations (RSP-03, REQ-05); check-in (DNR-01); close-out (RPT-05); sanctions (USR-04; the ladder, SAF-04, V1); the home questionnaire and QR pass (APT-05, V1); caps and "request an appointment" by blood group (SCH-02, V1); programme qualification (DEF-06, V1); mobile-session event pages (GRW-05, V1); booking inside the chat (BOT-03, V1); booking for a dependant (DPR-09, V1) or for an organisation's members (DRV-04, V1).

## 3. Users and roles

| Actor | In APT-02 | Rights |
|---|---|---|
| `donor` [00 P1, P2, P4] | Books, opens and follows own appointments | [00 §4.6 M06] own; profile completion under M07 own (DPR-01) |
| `guest` | Sees the free times APT-01 shows; signing in starts the booking | M06 none |
| `requester` [00 P3, P4] | No booking right as requester; family donors book themselves through the invitation link, as invitees and then donors (REQ-05) | M06 none |
| `centre_registrar` [00 P6] | Sees bookings in planned arrivals and at check-in; makes staff-created bookings and decides requested appointments in SCH-03 | M06 full, through SCH-03 |
| `centre_admin` [00 P8] | Reads bookings; may decide requested appointments (SCH-01 BR-18); sets the site settings APT-02 reads (ONB-05, SCH-01) | M06 read |
| `centre_physician` [00 P7], `centre_nurse` | See "verify at desk" and "Physician approval at the desk" at check-in (DNR-01) and decide on the day [02 R-11] | No M06 right |
| `support_agent` [00 P10] | Looks up a person's appointments in USR-06 with a recorded purpose, explains refusals, resends a confirmation once (NTF-01 BR-31) and cancels only at the donor's request (APT-03) | M06 full within its note; never books for a donor [00 §4.7 SG-9] |
| `platform_admin` [00 P9] | Enables booking per region and centre (CFG-06); changes APT-02's parameters through CFG-03 | No M06 right |
| `family_proxy`, `org_lead` (V1) | Book for a dependant (DPR-09) or for a member of their event with the member's agreement (DRV-04), recorded as acting on behalf | Through the `donor` column; `org_lead` M06 own [00 §4.6] |
| `system` | Decides the initial state, lapses requests, re-validates future bookings, recomputes the flag | [02 §1.3] |

## 4. User stories

1. As a first-time donor [00 P1], I want to book a Saturday morning at the station from the mini app in under a minute, so that I know I will not queue for nothing.
2. As a regular plasma donor [00 P2], I want to book my next plasma visits as far ahead as my centre allows, seeing the earliest date I may give, so that I plan around school holidays.
3. As a donor in a waiting period, I want earlier dates greyed with "You can book from DD.MM.YYYY", so that I never book a visit I cannot make.
4. As a relative [00 P3], I want the family invitation to offer the times kept for replacement donors, so that the people I bring are seen.
5. As a donor whose old donation is still being verified, I want to book anyway with a clear note, so that the physician decides on the day.
6. As a donor, I want the confirmation in my Telegram chat with the address, landmark, time, documents and the last moment I can cancel on time, so that I have everything without a connection.
7. As a donor booking a type that needs the centre's approval, I want to know by when the centre answers, and alternatives if it declines.
8. As a registrar [00 P6], I want each booking to arrive with type, time, flags and any request or case code, so that check-in is quick.
9. As a physician [00 P7], I want bookings made on self-declared data flagged, so that I check those donors with care.
10. Unhappy: as a donor who loses the last place, I want the next free times at once, not the start of the flow.
11. Unhappy: as a donor whose centre recorded a deferral after I booked, I want my booking cancelled with a neutral message and a way to see when I can plan again, so that I do not travel for nothing and nobody else learns why.
12. Unhappy: as a donor at a site with no free time, I want to see that I can still walk in and where else I can book.
13. Unhappy: as a donor with a deferral I have not been told about, I want only "Please contact your centre" with its contacts, so that I hear the reason from a person.

## 5. How it works

### 5.1 Entry points

- APT-01: "Book a time" on the page of a "Slots" venue and on the "Soonest nearby" card, with venue, type and, when chosen, the time preselected (APT-01 BR-14, BR-18).
- The donor home (DPR-02): "Book a time" and "Book another visit"; LCY-02's interval-end and eligible-again notices and the ELG-01 result, whose "Plan a visit" opens the flow pre-filled so that one tap books (LCY-02 BR-23; ELG-01 BR-23).
- Flows that embed APT-02's steps with a context: a pledge visit (RSP-03), a family invitation or replacement case code (REQ-05, SHD-06), the request context of APT-01 BR-25 and, from V1, an event (GRW-05, SHD-07) and plasma recall (ELG-05).
- APT-07: "Book a time instead" on an open intent whose site publishes slots (BR-19).
- Bot deep links, QR posters, centre links and printed centre codes, which open the mini app (BOT-01, BOT-04) and resolve a site (ONB-03 BR-9 (c)); the bot's own flow from V1 (BOT-03).
- By phone or at the desk, staff book through SCH-03, not through these screens.

### 5.2 Main flow

1. The flow opens with the context its entry carries: site, type, date, time, pledge visit, invitation or case code, event code.
2. Readiness: a guest signs in (ACC-01, ACC-02; BOT-04 inside Telegram) and returns to the same step with the choices kept; an incomplete profile opens DPR-01's inline completion (DPR-01 BR-5); a pending re-acceptance opens PRV-01's prompt (PRV-01 BR-18); restrictions are checked (BR-1, BR-2, BR-26). Booking asks for no step-up confirmation [00 §4.7 SG-4].
3. Where: "You will donate at: SITE, ADDRESS" with "Change", which lists the donor's favourites first (APT-01 BR-24), then the other eligible sites (ONB-03 BR-9 (d)).
4. What: the donor-bookable types the site offers (BR-4), each with its visit length (BR-6) and the donor's own line: bookable, "From DD.MM.YYYY", "See your donation status", or absent (BR-5, BR-10, BR-11).
5. When: a Monday-first day strip over the booking window with the soonest bookable time selected, and the free arrival windows or start times for the donor's pool (BR-7, BR-8). Choosing a time runs the date checks at once (BR-10 to BR-15). An entry that carries a free time skips to step 6.
6. Check and book: site, address and landmark; date and time in Tashkent time; type and visit length; documents to bring; "Cancel by DD.MM.YYYY HH:MM" from the centre's notice; the context line and the notes that apply ("verify at desk", "Physician approval at the desk", intake hours, another centre); "This booking is for you: bring your own identity document"; the SAF-01 scam warning. The button reads "Book", or "Send request" for an approval-required type.
7. Commit: every check reruns; SCH-01 takes the place and decides pool and chair; the appointment is created in its initial state with its snapshot and links, all or nothing (BR-16, BR-20, BR-21).
8. Confirmation: S2 with "Add to calendar", "Directions" and the appointment page; the confirmation message leaves at once; APT-04 schedules the reminders (BR-22).
9. Until the visit, APT-02 re-validates the booking whenever a hard input changes and recomputes the flag when a soft input changes (BR-12, BR-23).

### 5.3 Alternative flows

- **A1 Approval-required type.** The time step offers times from `appointment.request_response_hours` ahead; the commit creates `appointment.requested`, holding no place; the site's registrars and administrators get a Task; the donor hears the decision or the lapse (BR-17).
- **A2 Context.** A pledge visit, invitation or case code limits the types to those the context accepts, books in the replacement or pledge pool where SCH-01 BR-15 says so, warns outside intake hours and labels a site of another centre (BR-18).
- **A3 Conversion.** From an open intent, APT-02 books at the same site with its codes, and APT-07 converts the intent in the same commit (BR-19).
- **A4 Nothing free.** No bookable time in the window: "No free times in the next N days: you can walk in during reception hours", with hours, the centre's other sites that have free times and "Find another venue" (APT-01).
- **A5 Not yet.** A type whose date lies beyond the window reads "You can book TYPE from DD.MM.YYYY; bookings open N days ahead"; LCY-02's interval-end notice is the reminder.
- **A6 Refused for a deferral.** LCY-02 BR-8's refusal line replaces the times of that type (BR-11).
- **A7 Soft dates.** Booking allowed, flagged and explained (BR-10, BR-12).
- **A8 Restricted.** Suspended, pending deletion, restricted from `book`, under the upper age limit, or booking not enabled: the reason and the walk-in route, never the time step (BR-1, BR-2, BR-13, BR-26).
- **A9 Race lost.** "This time has just been taken" with the next free times (BR-9).
- **A10 Conflict.** An open plan of the donor conflicts: it is named, with "Change that visit" (APT-03), "Choose another date" or, for an intent at the same site and date, "Book a time for that visit" (A3) (BR-14).
- **A11 On behalf (V1).** A `family_proxy` books on a dependant's profile, and an `org_lead` for a member of its event after the member agrees; checks run on the person's own data (BR-28).

### 5.4 States and transitions

APT-02 owns the `appointment` machine with APT-03, SCH-03 and SCH-04 and adds no state or transition [02 §6.1], [00 §5.5 RF-3]. It creates appointments, decides the initial state and makes the system transitions described here; the table also names the feature that moves each other transition.

| State | Meaning in APT-02 | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `appointment.requested` | Created at commit for an approval-required type (SCH-01 BR-18); from V1 also SCH-02's request for needed groups and a type awaiting a DEF-06 check. Holds no place; counts as a plan (BR-14, BR-15) | → `booked`: accepted in SCH-03 after BR-17's re-check. → `cancelled_by_centre`: declined (`request_declined`), lapsed (`request_lapsed`), ended by BR-23 or a cascade. → `cancelled_by_donor`: withdrawn (APT-03) | `centre_registrar`, `centre_admin`, `system`, `donor` | Request-sent message and staff Task; decision or lapse messages [personal, T] |
| `appointment.booked` | Created at commit when the slot starts more than `appointment.confirm_request_hours_before` after the commit, or on acceptance | → `reminded`, `confirmed` (APT-04); → `checked_in` (DNR-01); → `cancelled_by_donor`, `rescheduled` (APT-03); → `cancelled_by_centre`, `rescheduled` (SCH-04; `system` under BR-23 and BR-25); → `no_show` (SCH-03, RPT-05) | `system`, `donor`, `centre_registrar`, `centre_admin` | Booking confirmation [personal, T]; APT-04 journey; flag computed; pledge visit attached |
| `appointment.reminded` | APT-04's confirmation request is unanswered | As `booked`, without → `reminded` | As above | APT-02 only re-validates (BR-23) |
| `appointment.confirmed` | Created at commit when the slot starts within `appointment.confirm_request_hours_before`, a fresh booking counting as confirmation [02 §6.1]; or confirmed in APT-04 | → `checked_in`, `cancelled_by_donor`, `cancelled_by_centre`, `rescheduled`, `no_show` | As above | Booking confirmation; APT-04's final reminder |
| `appointment.checked_in`, `appointment.completed` | The desk attached the visit (DNR-01); then its attendance reached an outcome | `checked_in → completed` | `centre_registrar`, `system` | None in APT-02 |
| `appointment.no_show` | Not checked in by close-out | → `checked_in` on the same day before close-out (SCH-03) | `centre_registrar`, `system` | None in APT-02; a reliability event from V1 (SAF-04) |
| `appointment.cancelled_by_donor` | Cancelled or withdrawn by the donor (APT-03), or by the deletion cascade (`account_closed`) | Terminal | `donor`, `support_agent`, `system` | Place released (SCH-01 BR-17) |
| `appointment.cancelled_by_centre` | A centre cancellation (SCH-04), a declined or lapsed request, BR-23's `not_eligible_on_date`, or a cascade | Terminal | `centre_registrar`, `centre_admin`, `system` | APT-02's messages for its own causes (section 9); SCH-04's otherwise |
| `appointment.rescheduled` | Replaced by a successor (APT-03, SCH-04), which is created under BR-16 | Terminal | `donor`, `centre_registrar` | The successor starts in `booked` or `confirmed` |

APT-02 owns the "verify at desk" flag (BR-12); `initiated_by` on `rescheduled` belongs to APT-03 and SCH-04 [00 §7.2]. States read: `donor_status` and its flags [02 §8.1], `deferral.active` with its class and `donor_informed` [02 §8.3], `identity_level` [02 §8.4], `account` and its flag `restricted` [02 §10.1], `centre` and `site` [02 §9.1, §9.2], `walk_in_intent.declared` and `.expected_today` [02 §6.2], `pledge` [02 §4.1] and the live `request` states [02 §3.1].

### 5.5 Screens and key UI elements

- **S1 Booking flow** (web and mini app; one step per screen on a phone):
  - "Where": the site card (name, address, landmark, distance when known, "Change"). Empty: "No site of CENTRE takes TYPE on that date" with APT-01's alternatives (ONB-03 BR-9 (d)).
  - "What": SHD-03 type cards in SHD-03 order with visit length, "Programme qualification is checked at the desk" for apheresis types, and the donor's line. Empty: "No donation type can be booked here at the moment" with the walk-in hours.
  - "When": the day strip with day labels "Full", "Closed", "Holiday", "Booking paused: call or walk in" and "From DD.MM.YYYY"; the soonest bookable time; times grouped morning, afternoon and evening, an evening session labelled "Evening session" or "Ramadan evening session"; arrival windows ("09:00–10:00") at simple sites and start times ("09:20") at chair sites; "Tashkent time" when the device's zone differs. Loading: placeholders. Error: "Free times could not be loaded" with the site's phones and walk-in hours.
  - "Check and book": as step 6 of 5.2; while committing, "Booking…" with the button disabled.
- **S2 Confirmation:** "Booked" or "Request sent" with the details, "Add to calendar", "Directions" (APT-01 BR-22), "Open my donor card" (DPR-03), "Change or cancel" (APT-03) and, for a donor without a verified donation, "How to prepare" (PUB-02). When no verified destination could be addressed: "We could not send you a message: your booking is saved here", with "Link Telegram" (ACC-02).
- **S3 Appointment page**, the deep-link target of every message: state label, details, notes and "Cancel by" time, with actions by state (change and cancel, APT-03; "Confirm" when reminded, APT-04). For `requested`: "The centre answers by DD.MM.YYYY HH:MM" and "Withdraw request" (APT-03). For a cancelled appointment: the CFG-07 public text of its reason, except a cancellation caused by a deferral, which reads only "This visit was cancelled. Open your donation status" (LCY-02), or "Please contact your centre" where BR-11 requires it; then "Book again".
- **S4 Refusal and recovery panel:** inline in S1 for each refusal of section 6, with one primary action (another date, another site, walk in, open status, contact the centre).

Channel matrix [00 §5.2], at MVP:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: venue page, home card, notice, request or invitation link | Complete | Handoff → mini app (deep links, BOT-01); Complete from V1 (BOT-03) | Complete | Notify (links in LCY-02 notices and APT-02 messages) | Assisted (the registrar books a caller or visitor, SCH-03) |
| Identification | Complete (one-time code, ACC-01; Telegram Login Widget, ACC-02) | Partial: the linked chat opens the mini app signed in | Complete (launch data, BOT-04) | None | Assisted (identity document, DNR-01) |
| Profile completion and consent | Complete (DPR-01, PRV-01) | Handoff → mini app | Complete | None | Assisted (a desk record, DNR-01, claimed later) |
| Choose site, type, date and time | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | None (BOT-06 offers no booking, V2) | Assisted (staff-created booking, SCH-03) |
| Book or send a request | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | None | Assisted (staff bookings need no approval, SCH-01 BR-18) |
| Confirmation and calendar | Complete (S2, calendar file) | Notify (with "Open" and "Directions") | Complete | Notify (GSM-7 text with a link) | Assisted (the registrar reads out time and documents; the confirmation still goes out) |
| Request decision | Complete (S3) | Notify | Complete (S3) | Notify | Assisted (decided in SCH-03) |
| Change or cancel | Handoff → APT-03 | Partial: reminder buttons (APT-04, BOT-02) | Handoff → APT-03 | Notify; answers from V2 (BOT-06) | Assisted (support by phone, APT-03; SCH-03 at the desk) |
| Recovery: time taken, plan refused or ended | Complete (current status and alternatives, [02 R-4]) | Complete ("this is no longer possible" with the current status, BOT-02) | Complete | Notify | Assisted |

## 6. Business rules

**Who and where**

- **BR-1 Who may book.** A booking is made by the holder of an `account.active` account at identity level 0 or above, including under `identity_level.under_review` (ACC-03 G-2; [02 §8.4]), with a complete donor profile (DPR-01 BR-4, BR-5) and the current version of the ordinary-data consent accepted (PRV-01 §7.4). It is refused in `account.suspended`, `account.banned` and `account.pending_deletion` [02 §10.1], while the flag `restricted` lists `book` (BR-26), under `donor_status.age_limit_reached` (BR-13) and while ACC-01 BR-15 refuses donor actions. A donor books only for themselves; booking on behalf exists only under BR-28. Every non-medical refusal says that walking in stays possible ([02 §15.1] CS-6).
- **BR-2 Where booking exists.** A time at site S on date D is bookable only when, at the commit: S is in `site.active`, or in `site.temporarily_closed` for dates from its reopen date, with no temporary closure covering D and no permanent closure effective on or before D (ONB-03 BR-9 (c); APT-01 section 5.4); its centre is in `centre.active` [02 §15.4]; S's walk-in policy in force on D is `slots` (ONB-05 BR-9, BR-10); APT-02 is enabled in CFG-06 for S's region and centre (APT-01 BR-20; [02 R-7]); CTR-05 lets the facility recruit donors, so that a private plasma centre offers no booking under the `OD-04` default; and S is public, or reached through a context that links it (ONB-03 BR-5 (c)). Otherwise S1 shows the site's walk-in route, with "Planning through Bedonor is not yet available here" when CFG-06 is the cause.
- **BR-3 Site resolution.** A booking started from a venue page, venue code or site link keeps that site; a centre-level entry resolves one under ONB-03 BR-9 (c); a pledge visit starts from the request's donation site (ONB-03 BR-9 (b), BR-10). "Change" offers every site eligible under BR-2 for the chosen type, favourites first. The rule used ("made at site", "primary", "nearest", "fallback" or changed by the donor) is stored on the appointment (ONB-03 section 7).

**Donation types**

- **BR-4 Types offered.** The type step lists the types that pass SHD-03 BR-6 at S for a donor booking on at least one date of the window and carry the donor-bookable flag (SHD-03 section 7.2): WB, and PL, PLT, RC1 and RC2 where the centre enabled them (CNF-04). GRN and MCA are booked by staff only and AUT never (SHD-03 BR-8, BR-10). A booking names a type, never a component (SHD-03 BR-7).
- **BR-5 Types the donor may not give.** A type whose L1 restriction the donor fails on the slot date is not listed (SHD-03 BR-9), for example RC2 while `eligibility.red_cells_double.male_only` or `eligibility.red_cells_double.min_age_years` excludes the donor [01 §4.1, §4.2] (CNF-23), read from the profile's sex and date of birth (DPR-01); the desk checks the document. Apheresis types carry "Programme qualification is checked at the desk" at MVP; from V1 a type without a valid DEF-06 qualification is hidden ([01 §4.3] R-CLR-01; [02 §6.3 inv. 2]).
- **BR-6 Visit length.** Each type shows the site's SCH-01 slot length as the visit length (SCH-01 BR-5; CNF-02). PL shows the first-donation length when SHD-05 holds no centre-recorded plasma donation of the donor, which is also what SCH-01 holds at chair sites (SCH-01 BR-12). The length shown is stored at the commit.

**Times**

- **BR-7 Window and lead time.** APT-02 offers only slots that start at least `appointment.min_lead_hours` after the commit and fall on or before today plus `appointment.booking_window_days`, both computed in Asia/Tashkent with the values in force for S at the commit (ONB-05 BR-3 (e), BR-12). The last day of the window is included, and a slot starting exactly `appointment.min_lead_hours` ahead is offered.
- **BR-8 Free times.** A slot is offered when SCH-01 makes it bookable for donor flows on D (SCH-01 BR-23) and it holds a place that is neither taken, withheld for walk-ins, in a walk-in band nor of a type whose online booking is paused (SCH-01 BR-16, BR-20 (e)), either in the pool the booking will use (SCH-01 BR-15) or in general places that pool may use. At a chair site a chair-time that cannot hold a first plasma donation is not offered to a donor who needs one (SCH-01 BR-12). Simple sites show arrival windows and chair sites start times (SCH-01 BR-8, BR-11); evening sessions carry their SCH-01 BR-22 label. Times are shown and stored in Asia/Tashkent [03 §9]. Numbers of places are never shown.
- **BR-9 First commit wins.** Choosing a time holds nothing. The first committed booking takes the last place [02 R-4]; the other donor sees "This time has just been taken" with the `appointment.alternatives_count` free times nearest to the one chosen, at the same site and type, and "Other days".

**Dates and eligibility**

- **BR-10 Dates at booking.** For each type APT-02 asks RUL-02 for the hard and soft next-eligible dates [02 §8.2], as RUL-01 evaluates them for S's centre on the slot date with its centre values (ONB-05 BR-23, BR-24), counting the donor's other open plans as provisional donations (BR-14). A slot before the hard date is refused: earlier days show "You can book TYPE from DD.MM.YYYY", or "At CENTRE from DD.MM.YYYY" when a centre value gives the later date. A slot on or after the hard date and before the soft date is allowed, with the flag of BR-12 and the note "Based on what you told us, you may not be able to donate on this date. The centre checks on the day." A waiting period is never worded as a deferral [00 §5.6 WR-11].
- **BR-11 Centre deferrals.** No day is marked in advance for a deferral: the type step shows "See your donation status" for a type whose date rests on a told deferral (APT-01 BR-19; LCY-02 BR-6) and nothing for an untold one. A slot inside a centre deferral in `deferral.active` that covers the type is refused when chosen, with LCY-02 BR-8's line: for a told, dated class A or B deferral, "You can plan from DATE" with "Why?", after which the day strip moves to the first bookable day after it; for a told undated one, "Your centre will tell you when you can donate again"; for a class C, permanent or untold one, only "Please contact your centre" with the issuing centre's contacts, so that the steps reveal nothing more ([02 §8.1.2] inv. 5; [01 §5.4]). Without an active health-data consent the line is PRV-01 BR-17 (c)'s "Please contact your centre before planning a donation". A deferral limited to other types does not touch this type (LCY-02 BR-6). When a sanction (BR-26) and a medical rule refuse together, only the medical wording shows (SAF-04 BR-19).
- **BR-12 "Verify at desk".** The flag is set on an appointment whose slot date lies before the soft date of its type, which RUL-02 derives from soft inputs such as a pending self-reported donation, one rejected for a reason other than a duplicate, or a self-deferral ([02 §8.2]; ELG-01 BR-15; [01 §1.5] R-OVR-03). It never blocks and never says why: DNR-01 and DNR-09 show staff the soft inputs their role allows (PRV-02). It is recomputed whenever a soft input is added, withdrawn, verified or rejected, shown on S3 and in planned arrivals, and sends no message.
- **BR-13 Age.** Under `donor_status.age_limit_reached` the donor cannot book and sees DPR-02's thank-you line with "Other ways to help". Days from the birthday on which the donor passes `eligibility.age.physician_approval_max_years` are refused with the same wording, never as a medical reason ([01 §4.1]; [02 §8.1.1]; CNF-18). Under the flag `age_approval_needed` booking is allowed with the note "Physician approval at the desk". From V1 a mobile-session time is refused for a donor with the flag `first_time` older than `eligibility.age.first_time_max_years` while `eligibility.age.first_time_over_max_fixed_site_only` holds (CNF-19), with "First-time donors of your age donate at fixed sites" (APT-01 BR-28); at MVP every bookable site is fixed.
- **BR-14 Plans checked together.** The donor's open appointments (`requested`, `booked`, `reminded`, `confirmed`), open walk-in intents and open pledge visits are validated together through RUL-02 [02 §6.3 inv. 1]: the new slot respects the intervals and caps counted from every earlier plan, and no later plan becomes invalid because of it. A donor holds at most one open appointment per time slot. A conflict refuses the slot, names the conflicting plan and offers "Change that visit" (APT-03), "Choose another date" or, for an open intent at the same site and date, "Book a time for that visit" (BR-19).
- **BR-15 Open bookings cap.** A donor holds at most `appointment.max_open_per_donor` open appointments across all sites, requested ones included. At the cap the commit is refused with "You already have N visits planned" and their list. Staff-created bookings (SCH-03) count toward the cap but are not refused by it.

**Initial state and requests**

- **BR-16 Initial state.** The commit creates `appointment.requested` when SCH-01 BR-18 makes the type approval-required at S (per type only at MVP, the default proposed for SCH-01 Q-7 in Q-4) and, from V1, for SCH-02's request for needed groups and for a type awaiting a DEF-06 check; otherwise `appointment.confirmed` when the slot starts within `appointment.confirm_request_hours_before` of the commit; otherwise `appointment.booked` [02 §6.1]. A successor created by a reschedule follows the same rule (APT-03).
- **BR-17 Requested appointments.** An approval-required type offers only slots that start at least `appointment.request_response_hours` after the commit, so that a request always ends before its slot. The request holds no place (SCH-01 BR-18) and counts under BR-14 and BR-15. The `centre_registrar` and `centre_admin` holders covering S get a Task with the answer-by time. Acceptance in SCH-03 reruns BR-2 and BR-4 to BR-15 for the donor, but no consent prompt, since open commitments are never gated (PRV-01 BR-18), and takes the place under SCH-01 BR-16; if they fail, SCH-03 shows staff only "This donor cannot be booked at this time" and staff decline with alternatives. A request unanswered after `appointment.request_response_hours` moves to `appointment.cancelled_by_centre` with `request_lapsed` (`system`). Withdrawing a request belongs to APT-03 and is never a reliability event (SAF-04 BR-4).

**Context**

- **BR-18 Context codes.** An appointment serves at most one pledge visit and carries at most one event code (V1) [02 §6.3 inv. 3]; a family invitation or case code links it to the replacement case. The calling feature validates its own object (RSP-03, REQ-05, SHD-07), and APT-02 checks at the commit that the object is still open and:
  - (a) offers only the types the context accepts: the pledge's serving types, or every donor-bookable type for a replacement request or case unless its need profile limits them (SHD-03 BR-13; ONB-05 BR-29; [02 §5.2 inv. 2]);
  - (b) leaves the pool to SCH-01 BR-15, which never changes afterwards;
  - (c) warns, never blocks, on a date without intake hours for replacement donors at S (ONB-05 BR-30);
  - (d) labels a site of another connected centre "Can count for this request if the hospital agrees" (`OD-01` default; APT-01 BR-25);
  - (e) when the object has ended, shows "This request is no longer looking for donors" (for an event, "This event no longer takes bookings") with "Book without it", which books in general places, at a public site only (BR-2).
  The requester sees only the planned date of a linked pledge visit, never the site, time or flags [02 §6.1].
- **BR-19 Conversion of an intent.** At a site that publishes slots on the intent's date, "Book a time instead" on an intent in `walk_in_intent.declared` or `.expected_today` opens S1 with site, type and date preselected and the intent's codes and pledge link carried. The commit creates the appointment under BR-16, approval included (SCH-01 BR-18), and APT-07 moves the intent to `walk_in_intent.converted` in the same commit [02 §6.2]; if the commit fails, the intent stays as it was. The intent being converted is left out of BR-14's check.

**Commit and record**

- **BR-20 Commit.** The commit reruns BR-1 to BR-19 against the state at that moment [02 R-4], then takes the place in SCH-01, creates the appointment with its links and snapshot, writes the audit entry and requests the messages, all together or not at all; a failure shows "Not saved, try again" and holds nothing ([00 §5.3 DP-1]). A repeated commit of the same step (double tap, retry, second device) returns the first booking. If RUL-02, SCH-01 or the profile cannot be read, the commit is refused with "We could not check this booking; nothing was booked"; if SHD-05 cannot be read for BR-6, the booking proceeds as a first plasma donation (SCH-01 BR-12). SAF-03 limits booking commits per account and device.
- **BR-21 Snapshot.** The appointment stores at the commit: site and resolution rule, type, slot start, end and display form, visit length, pool, initial state, the notes of BR-10, BR-12, BR-13 and BR-18 (c), the context links, the `appointment.cancellation_notice_hours` in force at S's centre (ONB-05 BR-13; read by APT-03 and SAF-04 BR-2), the rule-profile and centre-value versions RUL-01 used, the channel and the acting account. Later setting changes never rewrite it; they act through BR-23 and BR-24.
- **BR-22 Confirmation.** The booking confirmation and the request-sent message (section 9) give the site name, address and landmark, date and time with "Tashkent time", the type's short name and visit length, the documents to bring (PUB-02's summary of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12 with the site note of ONB-05 BR-17), "Cancel by DD.MM.YYYY HH:MM", the reference, the notes of BR-13 and BR-18 (c), and a deep link to S3; never a blood group, a deferral or any other medical word. BR-10's note shows only on S2 and S3, behind sign-in. "Add to calendar" builds on request, without storing it, an iCalendar event in Asia/Tashkent with site, address, type and S3's link, and no name. APT-04 schedules its reminders from the state the commit created.

**Keeping bookings valid**

- **BR-23 Re-validation.** When a hard input of RUL-02 changes, APT-02 re-validates the donor's future appointments in date order against the hard inputs and the plans kept before each. Hard inputs are: a centre-recorded donation (DNR-04), under-collected ones included (`interval.undercollected_counts_as_donation`, CNF-12); a new or lengthened centre deferral (DEF-01, DNR-07); a self-reported donation verified (DNR-08, GMA-08); sex or date of birth confirmed at the desk or, from V1, from state data (DPR-01 BR-12, BR-13); the upper age limit; and, from V1, a rule-profile version taking effect (CFG-01 BR-15). An appointment now before its hard date or inside the deferral moves to `appointment.cancelled_by_centre` with `not_eligible_on_date` [02 §6.3 inv. 7], never a reliability event (SAF-04 BR-4); its `shared_system` reason keeps it apart from operational centre cancellations in RPT-01 (CFG-07), and the donor is told by cause (section 9) with the earliest new date where the cause allows it. The linked pledge visit follows RSP-03 [02 §4.1]. A deferral cancelled as an error restores nothing and the donor is invited to plan again [02 §8.3]. A centre value approved after the booking never cancels it (ONB-05 BR-24), and check-in shows "Planned before the centre rule of DD.MM.YYYY". Changes of soft inputs only recompute the flag (BR-12).
- **BR-24 Changes that never end a booking.** Capacity, pools and approval flags (SCH-01 BR-18, BR-24, BR-25), the walk-in policy (ONB-05 BR-10), window and lead time (ONB-05 BR-12), a disabled type (SHD-03 BR-6), the holiday calendar (SCH-01 BR-26) and CFG-06 switches [02 R-7] never end or move a booking by themselves; where a booking can no longer be honoured, the centre acts through SCH-04.
- **BR-25 Cascades.** Appointments follow [02 §15.2] and [02 §15.4] exactly: suspension, ban and, from V1, death → `cancelled_by_centre` (`account_cascade`); deletion executed → `cancelled_by_donor` (`account_closed`), never late; a merge moves them and ends conflicts with `duplicate_merged` (USR-02 BR-25); a centre suspension ends them after `centre.suspension_grace_days` and closures end them, both through SCH-04. A pending deletion keeps existing bookings and refuses new ones. A request ending ends only the pledge link [02 §15.3]. What a cascade ended stays ended ([02 §15.1] CS-4).

**Restrictions, abuse and acting on behalf**

- **BR-26 Sanctions.** Account restrictions are sanctions (SAF-04 BR-18): at MVP a suspension or ban applied through USR-04, and from V1 a cooling-off that blocks `book` (SAF-04 BR-15, BR-19). S4 then shows SAF-04's blocked-action screen: what is paused and until when, that walking in, existing bookings and cancelling or changing them stay possible, and "Appeal", which opens an appeal against a decision (SAF-04). Staff-created bookings for the person are not blocked (SAF-04 BR-18).
- **BR-27 Abuse and scams.** Booking is free and personal. S1 carries the SAF-01 scam warning and every bot message the official-handle footer [00 §5.1 MS-7]; a demand for money about a booking can be reported through SAF-02. SAF-03's limits and BR-15 curb slot hoarding, and from V1 SAF-04 counts no-shows and late cancellations. A booking cannot be transferred: at the desk the visit runs on the identity document (Regulation 2556 Art. 12; DPR-01 BR-12).
- **BR-28 On behalf (V1).** A `family_proxy` books on a dependant's profile with the dependant's data and dates (DPR-09); an `org_lead` books for a member of its event only after the member agrees in the app (DRV-04). Both are recorded as acting on behalf [00 §4.7 SG-9], BR-1 to BR-27 apply to the person booked for, and messages go to that person, or to the proxy for a dependant. `support_agent` never books for anyone.
- **BR-29 Audit.** Every transition APT-02 makes records actor, role and scope, channel, previous and new state, reason code, context links and time [02 R-2]; a re-validation entry names the triggering record but none of its medical content; acting on behalf records both accounts (PRV-03).

**Configurable parameters.** The two proposed parameters are offered for [02 §16.4] (Q-1); `platform_admin` changes them through CFG-03 once CFG-03 BR-28 registers them, audited, and until then they change only with a seed release. Rule values come from the seeded Uzbekistan profile of RUL-01 until the CFG-01 editor ships in V1; approval flags and pauses are SCH-01 site settings, and enablement starts with the pilot regions seeded in CFG-06.

| Parameter or setting | Default | Who can change |
|---|---|---|
| `appointment.booking_window_days` (ONB-05, proposed) | 30 days, per site | `centre_admin` (1-120), ONB-05 BR-12 |
| `appointment.min_lead_hours` (ONB-05, proposed) | 2 hours, per site | `centre_admin` (0-72, below the window in hours), ONB-05 BR-12 |
| `appointment.cancellation_notice_hours` [02 §16.4] | 24 hours, per centre | `centre_admin` (0-72), ONB-05 BR-13; stored at booking |
| `appointment.confirm_request_hours_before` [02 §16.4] | 48 hours | `platform_admin` through CFG-03, with APT-04 |
| `appointment.request_response_hours` [02 §16.4] | 24 hours | `platform_admin` through CFG-03 |
| `appointment.max_open_per_donor` (proposed) | 4 | `platform_admin` (1-12) |
| `appointment.alternatives_count` (proposed) | 3 | `platform_admin` (1-10) |
| "Donor bookings need centre approval" (site and type) | Off | `centre_admin`, SCH-01 BR-18 |
| Online booking paused (site, type, dates) | None | `centre_admin`, SCH-01 BR-20 (e) |
| APT-02 enablement per region and centre | Pilot regions only | `platform_admin`, CFG-06 |
| Rule values read through RUL-01: `interval.*`, `cap.*` [01 §3.3, §3.4]; `eligibility.age.*` [01 §4.1]; `eligibility.red_cells_double.*` [01 §4.1, §4.2]; `donation_type.<token>.slot_minutes` [01 §2.2] | As [01] | Rule profile (RUL-01; CFG-01 from V1); centre tightening under ONB-05 BR-21 |

## 7. Data

Appointment record (one per booking; staff-created bookings of SCH-03 use the same record):

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom) |
|---|---|---|---|---|
| Reference | Text, 8 characters | Yes (system) | Upper-case Latin letters and digits without O, 0, I and 1; unique; holds no personal data | Shown to the donor, the site's staff and support; read out on the phone |
| Donor | Account and donor-profile reference | Yes | `account.active` at the commit (BR-1) | Personal; self, the site's staff, support |
| Dependant profile (V1) | Reference | No | DPR-09 | Personal; the proxy and the site's staff |
| Acting account and capacity | Reference; `self`, `family_proxy` (V1), `org_lead` (V1), `staff` (SCH-03) | Yes | BR-28 | Staff and audit |
| Site; centre | References | Yes | BR-2 | Not personal |
| Site resolution | `made_at_site`, `primary`, `nearest`, `fallback`; changed by the donor yes or no | Yes | ONB-03 BR-9 | Self, the site's staff |
| Donation type | SHD-03 code | Yes | WB, PL, PLT, RC1, RC2 (BR-4) | Personal; self, the site's staff |
| Slot | Date; start time; end time; display `arrival_window` or `start_time` | Yes | Asia/Tashkent; BR-7, BR-8 | Personal; self, the site's staff; the requester sees the date only |
| Visit length | Whole minutes, 15-240 | Yes | SCH-01 BR-5 | Self, the site's staff |
| First plasma visit | Yes or no | For PL | Derived from SHD-05 at the commit | Health-derived; the site's staff only |
| Pool | `replacement`, `pledge`, `event` (V1), `general` | Yes | SCH-01 BR-15 | The site's staff; counts only elsewhere |
| Chair | SCH-01 chair reference | At chair sites | SCH-01 BR-12 | Registrars only (SCH-03) |
| State and history | `appointment.*` with time, actor, role, channel, CFG-07 reason code | Yes | [02 §6.1] | Self and the site's staff; reason texts per CFG-07 BR-8 |
| Verify at desk | Yes or no, with the time last computed | Yes | BR-12; no reason stored | Self (note) and the site's staff |
| Age note | `none` or `physician_approval` | Yes | BR-13 | Self and the site's staff |
| Notice at booking | Whole hours, 0-72 | Yes | ONB-05 BR-13 | Self, the site's staff, SAF-04 |
| Context links | Pledge visit; request (derived); replacement case; family invitation code; event code (V1) | No | BR-18: at most one pledge visit and one event code | The requester sees only the pledge visit's planned date |
| Other-centre and intake notes | Yes or no each | Derived | BR-18 (c), (d) | Self, the site's staff |
| Converted from intent | Reference | No | BR-19 | Self, the site's staff |
| Predecessor; successor | References | No | APT-03, SCH-04 | Self, the site's staff |
| Answer by | Date and time | For `requested` | Commit plus `appointment.request_response_hours` | Self, the site's staff |
| Rule versions | RUL-01 profile version; centre values used | Yes | BR-21 | Staff and audit |
| Channel | `web`, `mini_app`, `bot` (V1), `desk` | Yes | — | Audit, analytics |
| Created at; committed at | Timestamps | Yes | Asia/Tashkent | — |

Reference data read: SHD-03 donation types, flags, short names and descriptions; ONB-03 sites, states and public flags; ONB-05 walk-in policy, window, lead time, notice, intake hours and centre values; SCH-01 slots, pools and approval flags; RUL-01 profile; CFG-03 holiday calendar and Ramadan period; CFG-06 flags; CFG-07 families `donor_cancellation`, `centre_cancellation` and `shared_system`; PUB-02's documents summary; LOC-03 texts.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Two donors commit the last place | The first commit wins; the second sees BR-9's message and alternatives [02 R-4] |
| E2 | Double tap, network retry or a second device for the same step | One booking; the repeat returns it (BR-20) |
| E3 | A second time on the same day, or one too close to another plan | Refused by BR-14, naming the plan; the provisional interval covers every type pair [01 §3.2] |
| E4 | The slot starts, or enters the lead time, while the donor reviews | Refused at the commit with the next free times (BR-7, BR-9) |
| E5 | Window, lead time or policy changes during the flow | The values in force at the commit apply (ONB-05 BR-3 (e)); a policy leaving "Slots" from a date offers no slot from it, and existing bookings stay (ONB-05 BR-10) |
| E6 | CFG-06 switch turned off, centre suspended, site closed, type disabled or online booking paused during the flow | Commit refused with "this is no longer possible", the current status and the walk-in route; existing bookings untouched ([02 R-7]; SHD-03 BR-6; SCH-01 BR-20 (e)); after a suspension's grace, SCH-04 ends them [02 §15.4] |
| E7 | Capacity cut, approval switched on or a holiday added after booking | Booking kept and counted; the centre decides through SCH-04 (BR-24) |
| E8 | RUL-02, SCH-01 or the profile cannot be read | Fail closed: "We could not check this booking; nothing was booked", with the site's phones and walk-in hours (BR-20) |
| E9 | SHD-05 cannot be read for a PL booking | Booked as a first plasma donation with the longer hold (BR-6; SCH-01 BR-12) |
| E10 | Confirmation undelivered: no linked chat, SMS failure, a foreign number | The booking stands; S2 says so and offers "Link Telegram"; S3 always shows it; NTF-01 retries and falls back (NTF-01 BR-18, BR-25); support may resend once (NTF-01 BR-31) |
| E11 | Telegram-only user who never used the web | Books in the mini app from a bot deep link (BOT-04); the confirmation arrives in the chat |
| E12 | Device set to another time zone, or donor abroad | Times shown and computed in Asia/Tashkent with "Tashkent time" [03 §9] |
| E13 | Booking just before midnight | Window and lead time computed at the commit; at 00:00 the window moves one day (BR-7) |
| E14 | A guest picks a time on APT-01's "Soonest nearby" card, signs in, and the time falls in their waiting period | APT-02 recomputes at sign-in; the time is refused with "From DD.MM.YYYY" and the next bookable time is proposed (BR-10) |
| E15 | Pending self-reported donation | Booking allowed with the flag (BR-12); verified later inside the interval, the booking ends as "Visit no longer possible" (BR-23); rejected as a duplicate, the flag clears |
| E16 | Self-deferral before or after booking | Never blocks; the flag is set for dates before its end; no message (BR-12; ELG-01 BR-15) |
| E17 | Centre deferral recorded after booking | `not_eligible_on_date`; classes A and B: the `health` notice after the deferral's own notice; class C or untold: only "Please contact your centre", once a physician recorded or confirmed it; no health-data consent: the neutral `personal` notice (section 9) |
| E18 | Deferral recorded by another connected centre | Same refusal and cancellation; the donor sees the issuing centre's contacts; the booking centre learns only what `OD-05` allows, at check-in |
| E19 | Deferral cancelled as an error | Nothing is restored; the donor is invited to plan again [02 §8.3] |
| E20 | Donor gives blood as a walk-in before the booked date | The donation ends a later booking now inside the interval, with a notice naming the donation date (BR-23); samples only, a deferral at screening or leaving without donating start no interval ([01 §3.1] R-INT-05) |
| E21 | Sex confirmed at the desk differs from the declared one | Dates recomputed; a WB booking now before the hard date ends (BR-23) with no medical words |
| E22 | Date of birth corrected below `eligibility.age.min_years` (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9) | ACC-01 BR-15 refuses donor actions; open bookings end with `not_eligible_on_date` |
| E23 | Date of birth corrected so the upper age limit falls before a booking | The booking ends with the thank-you wording, never medical (BR-13, BR-23) |
| E24 | Donor under the flag `age_approval_needed` | Booking allowed with "Physician approval at the desk" (BR-13) |
| E25 | First-time donor over `eligibility.age.first_time_max_years` at a mobile session (V1) | Refused with "First-time donors of your age donate at fixed sites" (BR-13) |
| E26 | A woman, or a man under `eligibility.red_cells_double.min_age_years`, at a site offering RC2 | RC2 not listed (BR-5) |
| E27 | Apheresis donor without qualification at MVP | Booking allowed with "Programme qualification is checked at the desk"; a centre wanting to vet first may set approval (SCH-01 BR-18) |
| E28 | Private plasma centre, a facility without donor recruitment, a non-public hospital department site | No booking, except at a non-public site reached through a linked context (BR-2) |
| E29 | Pledge or invitation context ends between opening and commit | BR-18 (e): "no longer looking for donors" with "Book without it" |
| E30 | Family invitation while the request is in `request.pending_moderation` | Allowed; if the request is rejected the booking stays an ordinary visit [02 §15.3] |
| E31 | Replacement donor books at another connected centre | Allowed with BR-18 (d)'s label; crediting decided at check-in (RSP-04, MOD-02; `OD-01`) |
| E32 | Replacement context on a day without intake hours | Warning only (ONB-05 BR-30) |
| E33 | Requested appointment whose slot is taken before acceptance | Staff decline with alternatives in SCH-03; the donor gets "Request declined" (section 9) |
| E34 | Requested appointment unanswered | Lapses after `appointment.request_response_hours`, always before the slot (BR-17) |
| E35 | Donor deferred while a request is pending | The request ends with `not_eligible_on_date`; acceptance shows staff only "This donor cannot be booked at this time" (BR-17, BR-23) |
| E36 | Open intent at the same site and date | "Book a time for that visit" converts it; a failed commit keeps the intent (BR-19) |
| E37 | Open bookings cap reached | Refused with the list of planned visits (BR-15) |
| E38 | Scripted or repeated booking attempts; book-and-cancel loops | SAF-03 limits: "Too many attempts. Try again at HH:MM"; from V1 SAF-04 counts late cancellations; on-time cancellations never count |
| E39 | Someone else arrives on the booking | The desk serves them on their own document as a walk-in; the booking is not attached (DNR-01; DPR-01 BR-12) and ends under SCH-03's rules |
| E40 | Two accounts of one person book | SAF-03 flags the pair; at the merge USR-02 BR-25 keeps the earlier booking and ends the other with `duplicate_merged` |
| E41 | Suspension, ban, deletion request or death after booking | BR-25's cascades; a pending deletion keeps bookings until execution |
| E42 | A look-alike bot or a stranger asks money to "secure" a booking | S1 and confirmations state that booking is free; the official handle identifies real messages; SAF-02 report (BR-27) |
| E43 | Language or script switched mid-flow | Booking unaffected; messages use the language at sending (LOC-01) |
| E44 | Ramadan evening session | Labelled; bookable as any slot; copy never rules on fasting ([03 §13]; [03 U15]) |
| E45 | Centre-level link with no eligible site that day | "No site of CENTRE takes TYPE on that date" with alternatives (ONB-03 BR-9 (d)) |
| E46 | Incomplete profile; home region not open; re-consent pending | DPR-01's inline completion resumes the booking; a closed region opens the waitlist and the booking does not resume (DPR-01 BR-3); PRV-01's prompt, and "Not now" books nothing |
| E47 | Mini-app session expires mid-flow | Re-launch from the chat resumes with the choices kept; the commit re-checks the time |
| E48 | A stale bot button for a booking that changed | "This is no longer possible" with the current status (BOT-02) |

**Offline and low-literacy.**

- **OL-1 No connection.** Booking needs a connection, because free places change by the minute and nothing is held before the commit (BR-9). Once booked, the bot message and the SMS keep site, address, landmark, time and documents readable offline, and the donor card QR works at the desk without a connection (DPR-03).
- **OL-2 No smartphone.** The centre's published phones (APT-01) lead to a staff-created booking (SCH-03) that sends the same SMS confirmation to any phone; walking in is always possible; proxy profiles arrive in V1 (DPR-09).
- **OL-3 Shared phone.** Messages are `personal` at most, except the deferral-caused notice, which is a neutral line with a link [00 §5.1]; SMS carries no medical word; S3 and the status sit behind sign-in, and the PIN lock protects the app (ACC-05).
- **OL-4 Low literacy.** One decision per screen, the soonest time preselected, times grouped by part of the day, icons with words, the visit length in minutes and one primary button; the desk books for anyone who asks; plain-language variants from V1 (PUB-06) and voice from V2 (NTF-07).
- **OL-5 Language and script.** Uzbek Latin, Uzbek Cyrillic and Russian at MVP; donor English and Karakalpak from V1 (LOC-04); SMS in GSM-7 Latin unless the donor chose Cyrillic [03 §5].
- **OL-6 Data cost and slow networks.** Text only: no embedded map (a "Directions" link instead), no images, free times loaded one week at a time; the calendar file is built only on request; a low-bandwidth mode follows in V1 (PUB-06).

## 9. Notifications and integrations

Every message is raised after its transition commits and goes through NTF-01 (NTF-01 BR-2); templates and their GSM-7 variants belong to NTF-03 and CFG-05, with the type short name of SHD-03 BR-28. All are transactional and outside the contact budget [00 §5.1 MS-2].

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Booking confirmation | Commit into `appointment.booked` or `.confirmed`; `appointment: requested → booked` (adds "The centre accepted your request") | Donor; the proxy for a dependant (V1) | `personal` | T | Bot in the linked chat, SMS fallback (NTF-01 BR-18); inbox from V1 (NTF-04) | BR-22 content; "Open" and "Directions" buttons; SMS: site, date, time, type, "cancel by" and the link |
| Request sent | Commit into `appointment.requested` | Donor | `personal` | T | Bot, SMS fallback | Site, time, answer-by time |
| Request declined | `appointment: requested → cancelled_by_centre` (`request_declined`) | Donor | `personal` | T | Bot, SMS fallback | CFG-07 public text, up to `appointment.alternatives_count` alternatives, walk-in hours |
| Request lapsed | `appointment: requested → cancelled_by_centre` (`request_lapsed`) | Donor | `personal` | T | Bot, SMS fallback | Apology, alternatives, walk-in hours |
| Visit no longer possible | BR-23 cancellation caused by a donation, a verified self-report, an identity correction, the age limit or, from V1, a rule change | Donor | `personal` | T | Bot, SMS fallback | Names a donation cause ("your donation on DATE"), gives the earliest new date and "Choose another date"; the age cause uses DPR-02's thank-you wording |
| Visit cancelled after a centre decision | BR-23 cancellation caused by a centre deferral, donor holding a health-data consent | Donor | `health` | T | Bot and SMS: "You have a new message about your planned visit" with a deep link; content in S3 and LCY-02 behind sign-in and second factor | Classes A and B: sent after the deferral's own notice (NTF-01 BR-6), content LCY-02 BR-8's line; class C or untold: content only "Please contact your centre", sent once a physician recorded or confirmed the deferral ([02 §8.3]; [00 §5.1]) |
| Visit cancelled: contact your centre | The same cancellation, donor without an active health-data consent | Donor | `personal` | T | Bot, SMS fallback | Only "Your visit on DATE at SITE is cancelled. Please contact your centre before planning a donation" (PRV-01 BR-17 (c)); no deep link to health content (Q-6) |
| New appointment request | Commit into `appointment.requested` | `centre_registrar` and `centre_admin` covering the site | `personal` | T | Portal notice (NTF-01 BR-23); staff bot where linked (ONB-06) | Task in SCH-03 with name, type, time and answer-by; no medical data |

Not sent by APT-02: reminders and confirmation requests (APT-04), donor cancellations and reschedules (APT-03), centre cancellations (SCH-04), sanction and cascade notices (USR-04, ACC-06, USR-02), deferral notices (DEF-01, LCY-02), pledge and request updates to requesters (RSP-03, REQ-03).

**Calls:** SCH-01 (free times, place, pool, chair), ONB-03 (site states, resolution, public flag), ONB-05 (policy, window, lead time, notice, intake hours, centre values), SHD-03 (offer check, flags, names, serving types), RUL-01 and RUL-02 (hard and soft dates, L1 restrictions), DPR-01 and DPR-02 (completeness, sex, date of birth, status and flags), SHD-05 (first plasma donation), LCY-02 (refusal lines, status link), PRV-01 (consent checks, safety minimum), ACC-01, ACC-02, ACC-03, ACC-07 (sign-in, level, restriction refusals), CTR-05, CFG-06, CFG-07, NTF-01, NTF-03, LOC-01, LOC-03, PUB-02, SAF-01, SAF-03, APT-04 (journey hand-off), APT-07 (conversion), PRV-03 (audit); from V1 DEF-06, SCH-02, SHD-07, SAF-04.
**Called by or triggered by:** APT-01, DPR-02, LCY-02, ELG-01, APT-07, RSP-03 and REQ-05 (steps with a context), APT-03 (checks and successor creation), SCH-03 (acceptance re-check), DNR-01 and RPT-05 (read appointments and flags), USR-06 (support view), DNR-04, DEF-01, DNR-07, DNR-08, GMA-08 and DPR-01 (re-validation triggers), USR-02, USR-04 and ACC-06 (cascades); from V1 BOT-03, ELG-05, GRW-05, APT-05, SAF-04, DPR-09, DRV-04, CFG-01; from V2 GRW-10 (transport codes issued only against an open booking).

## 10. Permissions and privacy

**Who sees what.**

| Viewer | Sees | Basis |
|---|---|---|
| The donor | Every field on S3 except the chair and the reason behind the flag | [00 §4.6 M06] own |
| Staff whose role and site scope cover the site (`centre_registrar`, `centre_nurse`, `centre_physician`, `centre_admin`) | In planned arrivals (SCH-03) and at check-in (DNR-01): names in both scripts, donor number, type, time, state, flags, notes, context codes and reference; the chair for registrars | [02 §6.1]; PRV-02; [00 §4.7 SG-6] |
| Other centres | Nothing about the booking | PRV-02 |
| Requester | The planned date of a linked pledge visit only | [02 §6.1]; [02 R-12] |
| Host (V1) | Counts; the roster for an `org_lead` under DRV-04's terms | [02 §6.1] |
| `support_agent` | One person's appointments in USR-06 after recording a purpose, each opening audited; never the reasons behind flags | M06 note; [00 §4.7 SG-8] |
| `platform_admin`; `platform_analyst` (V1) | Aggregates only | [00 §4.7 SG-11] |
| Public | Nothing | — |

**Data and legal basis** [00 §5.4 LC-8], operators as the `OD-14` default assigns them:

| Data | Class | Legal basis | Operator |
|---|---|---|---|
| Appointment, snapshot, links and messages | Personal, ordinary | Ordinary-data consent, purpose `service` (PRV-01 §7.2; Personal Data Law ZRU-547 (2019) Art. 21) | Platform; Telegram and SMS gateways as processors |
| Next-eligible dates used at booking, from donation facts | Personal, ordinary under PRV-01 BR-7's proposed reading (legal confirms under `OD-09`) | Purposes `service` and `matching` | Platform |
| Existence and end date of a centre deferral used to refuse or cancel | Health data, special (ZRU-547 Art. 25), under medical secrecy (Health Law 265-I Art. 45) | With a health-data consent, `health_status`; without one, the safety minimum of PRV-01 BR-17 (c), a proposed reading marked (unverified) and owned by legal with the `OD-05` owners | The issuing centre, the platform as its processor |
| First plasma visit and the chair hold | Health-derived (SCH-01 section 10) | Donation facts under the ordinary-data consent; shown only to the site's staff | Platform for the booking; the centre for its records |
| "Verify at desk" flag | Personal; states no condition | `service` | Platform |

- **Consent.** Booking needs the ordinary-data consent in its current version (PRV-01 §7.4) and never the health-data consent; `health`-class content reaches only donors who hold it (PRV-01 BR-17 (b)).
- **Retention.** Appointments stay with the account while it exists. On deletion the cascade ends open ones (BR-25) and the account's appointments are erased or anonymised with it (ACC-06); the centre keeps its own attendance records under Regulation 2556 Art. 17. From V1, PRV-04 sets the period after which past appointments are reduced to counts (Q-10). The calendar file is never stored; delivery records follow NTF-01 BR-33.
- **Audit** (PRV-03; [00 §4.7 SG-13]): every transition of BR-29; refusals caused by a sanction (ACC-07 logs `account_restricted`); acting on behalf; support openings in USR-06. Analytics events carry no medical refusal reason at the level of a person (section 12).

## 11. Localization and regional notes

- **Languages.** Uzbek Latin (default), Uzbek Cyrillic and Russian on every screen and message at MVP; donor English and Karakalpak from V1 (LOC-04). Texts come through LOC-03, and CFG-07's public reason texts appear in the reader's language and script (CFG-07 AC-7).
- **Script.** Site names, addresses and landmarks (mo'ljal), which locals use for directions, show in the reader's script, derived by LOC-02 where the centre gave one form ([03 §7]; [03 U8]); Telegram's language "uz" maps to uz-Latn [03 §8].
- **Dates and times.** DD.MM.YYYY, weekday names per locale, the 24-hour clock, Monday-first weeks and LOC-01's long forms ([03 §9]; [03 U11]). Every time is Asia/Tashkent and says "Tashkent time" when the device's zone differs.
- **SMS.** GSM-7 Latin with plain apostrophes, Cyrillic only by the donor's choice, type short names within SHD-03 BR-28, and no health terms ([00 §5.1 MS-4]; [03 §5]).
- **Names and phones.** Messages greet the donor by given name [03 §8]; centre phones show as +998 90 123 45 67, landlines included [03 §5].
- **Calendar.** Public holidays and moved working days come from CFG-03 [03 §10] and show as "Holiday"; Ramadan evening sessions are labelled while CFG-03's dates remain estimates [03 U12], and copy never rules on whether donating breaks a fast ([03 §13]; [03 U15]).
- **Regions.** Region names in Uzbek Latin [03 §3]; APT-02 opens region by region with CFG-06, Tashkent and one or two regions first [00 §2.15 Regional rollout].
- **Women and families.** Women's longer intervals [01 §3.2] give later "From" dates, stated neutrally; a preference for female staff is Q-8 [03 U15]. Family donors for a patient book through the invitation (REQ-05), each for themselves [03 §11].

## 12. Analytics and success metrics

Events carry a pseudonymous account key and no medical detail; refusal and re-validation causes that point to a deferral or to age are counted only in aggregate, never against an account [00 §4.7 SG-11].

| Event | Properties |
|---|---|
| `booking_flow_opened` | Entry point, context kind, channel |
| `booking_step_viewed` | Step |
| `booking_times_shown` | Site, type, days to the first free time, free days in the window |
| `booking_refused` | Reason group: `hard_date`, `deferral`, `age`, `restriction`, `not_enabled`, `conflict`, `cap`, `time_passed`, `technical` |
| `booking_race_lost` | Site, type |
| `booking_committed` | Initial state, lead-time band, pool, flag, age note, context kind, other centre, channel, flow duration |
| `booking_request_decided` | Accepted, declined or lapsed; minutes to decision |
| `booking_revalidated` | Cause group (donation, deferral, identity, age, rule change); days before the slot |
| `booking_confirmation_outcome` | Channel, fallback used, minutes to delivery |
| `booking_calendar_added` | Channel |

KPIs: G1 to G7; the refusal mix per site, where many `hard_date` refusals signal that the home and venue pages show dates poorly; the share of flagged bookings and their attendance outcomes (DNR-04), reviewed with the RBTC to tune the soft rules; bookings per site per week against SCH-01's places; the median decision time of requested appointments; the share of bookings ended by re-validation.

## 13. Acceptance criteria

1. **AC-1 (BR-1, E41, E46)** Given a donor in `account.suspended`, when they open "Book a time", then S4 shows the suspension notice with the walk-in route and no time step; given `account.pending_deletion`, then a new booking is refused while existing ones stay; given an incomplete profile, then DPR-01's inline completion opens and the flow resumes with the same site, type and time.
2. **AC-2 (BR-1, E46)** Given a pending re-acceptance of the ordinary-data consent, when the donor taps "Book", then PRV-01's prompt appears, and "Not now" leaves nothing booked.
3. **AC-3 (BR-2, E28)** Given site A on `intent_and_walk_in`, site B on `slots` in a region where CFG-06 disables APT-02, a private plasma centre C and a non-public hospital department site D, when a donor opens booking without context, then A and C offer no booking, B shows "Planning through Bedonor is not yet available here" and D is not offered; with a request context linking D, D is offered.
4. **AC-4 (BR-3, E45)** Given a printed centre code whose primary site is closed on the chosen date, then the eligible site nearest the donor is proposed, "Change" lists favourites first and the appointment stores the rule `nearest`; with no eligible site, ONB-03 BR-9 (d)'s message shows.
5. **AC-5 (BR-4)** Given a site offering WB, PL, GRN and MCA, when the type step loads, then WB and PL are listed and GRN, MCA and AUT never are.
6. **AC-6 (BR-5, E26, E27)** Given a woman, or a man under `eligibility.red_cells_double.min_age_years`, at a site offering RC2, then RC2 is not listed; PL and PLT show "Programme qualification is checked at the desk".
7. **AC-7 (BR-6, E9)** Given a donor without a centre-recorded plasma donation at a chair site, then PL shows the first-donation length and only chair-times that can hold it are offered; the same holds when SHD-05 cannot be read.
8. **AC-8 (BR-7, E13)** Given `appointment.min_lead_hours` of 2 and `appointment.booking_window_days` of 30 at the site, when a donor books at 10:00 on 12.11.2026, then slots from 12:00 that day to 12.12.2026 inclusive are offered and 11:55 is not.
9. **AC-9 (BR-8, E12)** Given a slot with 4 places, 1 withheld for walk-ins and 3 booked, then it shows as full; given WB online booking paused on 25.11.2026, then no WB time shows that day; a simple site shows "09:00–10:00", a chair site "09:20", and a device on another time zone sees "Tashkent time".
10. **AC-10 (BR-9, E1)** Given one free place, when two donors commit at the same moment, then exactly one appointment exists and the other sees "This time has just been taken" with up to `appointment.alternatives_count` nearest free times.
11. **AC-11 (BR-10, E14)** Given a hard WB date of 15.01.2027, when the donor picks 10.01.2027, then it is refused with "You can book WB from 15.01.2027"; given a pending self-report making the soft date 01.02.2027, when the donor picks 20.01.2027, then the booking is created with the flag and the "Based on what you told us" note; given a centre value making 01.02.2027 the date on centre-recorded data, then earlier days read "At CENTRE from 01.02.2027".
12. **AC-12 (BR-11, E17, E18)** Given a told class A deferral until 30.11.2026 covering WB, then the WB type reads "See your donation status", no day is marked in advance, choosing 25.11.2026 shows "You can plan from 30.11.2026" with "Why?" and the day strip moves to 30.11.2026; given an untold class C deferral, then the type shows no line and any day inside it shows only "Please contact your centre" with the issuing centre's contacts; given no health-data consent, then the line is "Please contact your centre before planning a donation"; given a deferral issued by another connected centre, then the same lines show with that centre's contacts.
13. **AC-13 (BR-11, BR-26)** Given a cooling-off on `book` (V1) and a told deferral covering the chosen day, then only the medical line shows.
14. **AC-14 (BR-12, E15, E16)** Given a self-deferral until 05.12.2026, when the donor books 01.12.2026, then the booking is created and flagged, no message is sent and planned arrivals show "verify at desk" without a reason; when the self-deferral is withdrawn, the flag clears; when a pending self-report is rejected as a duplicate, the flag it caused clears.
15. **AC-15 (BR-13, E22, E23, E24, E25)** Given `donor_status.age_limit_reached`, then booking is refused with DPR-02's thank-you line; given an upper age limit reached on 10.12.2026, then days from it are refused with the same wording; given `age_approval_needed`, then the booking carries "Physician approval at the desk"; from V1 a first-time donor over `eligibility.age.first_time_max_years` cannot book a mobile-session time; given a date of birth corrected below `eligibility.age.min_years`, then open bookings end with `not_eligible_on_date` and new ones are refused (ACC-01 BR-15).
16. **AC-16 (BR-14, E3, E36)** Given a booked WB visit on 10.12.2026, when the donor tries WB on 20.11.2026, then it is refused naming the 10.12 visit with "Change that visit"; given an open intent at the same site on 20.11, then "Book a time for that visit" is offered instead of a second plan; given an appointment at 09:00, a second at 09:00 elsewhere is refused.
17. **AC-17 (BR-15, E37)** Given `appointment.max_open_per_donor` open appointments, when the donor commits another, then it is refused with the list; a staff-created booking still succeeds and counts.
18. **AC-18 (BR-16)** Given PLT requiring approval, then the commit creates `appointment.requested`; given a WB slot within `appointment.confirm_request_hours_before`, then `appointment.confirmed`; otherwise `appointment.booked`.
19. **AC-19 (BR-17, E33, E34, E35)** Given an approval-required type, then no slot earlier than `appointment.request_response_hours` from now is offered; after the commit the covering registrars and administrators have a Task; unanswered, the request becomes `cancelled_by_centre` with `request_lapsed` and the donor gets "Request lapsed" with alternatives; given a deferral recorded meanwhile, acceptance shows staff only "This donor cannot be booked at this time".
20. **AC-20 (BR-18, E29, E31, E32)** Given a family invitation for a replacement request whose case has no need profile, then every donor-bookable type is offered and SCH-01 counts the booking in the replacement pool; a site of another centre carries the "if the hospital agrees" label; a day without intake hours shows a warning and books; a request closed before the commit gives "This request is no longer looking for donors" with "Book without it", which books in general places.
21. **AC-21 (BR-18)** Given a booking serving a pledge visit, when the requester opens the request, then they see only the planned date, never the site, time or flags.
22. **AC-22 (BR-19)** Given an intent for 20.11.2026 at a site publishing slots that day, when the donor books 10:00 from it, then the appointment carries the intent's codes and the intent is `walk_in_intent.converted` in the same commit; if the commit fails, the intent stays `declared`.
23. **AC-23 (BR-20, E2, E8)** Given a double tap on "Book", then one appointment exists; given RUL-02 not answering, then "We could not check this booking; nothing was booked" shows and no place is held.
24. **AC-24 (BR-21)** Given a booking stored with the centre's notice, when the centre later changes the notice, then the stored value and its "Cancel by" time stay, and APT-03 and SAF-04 apply the shorter of the two (ONB-05 BR-13).
25. **AC-25 (BR-22, E10)** Given a booking, then the bot confirmation holds site, address, landmark, date, time, type, visit length, documents, "Cancel by", reference and link, the SMS is GSM-7 Latin unless the donor chose Cyrillic, and neither holds a blood group, a medical word or BR-10's note, which shows only on S2 and S3; given no linked chat and a failed SMS, then the booking stands and S2 says the message could not be sent.
26. **AC-26 (BR-22)** Given "Add to calendar", then an iCalendar event in Asia/Tashkent with site, address, type and link and no name is produced, and nothing is stored.
27. **AC-27 (BR-23, E20, E21)** Given a WB booking on 10.12.2026 and a WB donation recorded on 20.11.2026 at another centre, then the booking ends `cancelled_by_centre` with `not_eligible_on_date`, the donor gets "Visit no longer possible" naming the donation date and the earliest new date, and no reliability event is recorded.
28. **AC-28 (BR-23, E17, E19)** Given a booking inside a newly recorded class B deferral and a health-data consent, then the booking ends and bot and SMS carry only the neutral line with a link, after the deferral's notice; given class C, then the content is only "Please contact your centre", sent once a physician recorded or confirmed the deferral; given no health-data consent, then the `personal` notice of section 9; a later cancellation of the deferral as an error restores nothing.
29. **AC-29 (BR-23)** Given a centre value approved after a booking that it would forbid, then the booking stays and check-in shows "Planned before the centre rule of DD.MM.YYYY".
30. **AC-30 (BR-24, E7)** Given a booking, when the site's capacity is cut, its policy leaves "Slots", its type is disabled or a holiday is added on its date, then the booking keeps its state.
31. **AC-31 (BR-25, E40, E41)** Given a booking, when the account is suspended, then it becomes `cancelled_by_centre` with `account_cascade`; when deletion executes, `cancelled_by_donor` with `account_closed` and never late; when two merged accounts hold the same slot, the earlier booking is kept and the other ends with `duplicate_merged`.
32. **AC-32 (BR-26)** Given a cooling-off on `book` (V1), then S4 shows SAF-04's blocked-action screen with the walk-in route and the route to an appeal against a decision, existing bookings stay changeable and a registrar can still book the donor in SCH-03.
33. **AC-33 (BR-27, E38, E42)** Given commits beyond SAF-03's limit, then further attempts are refused until the time shown; S1 shows the scam warning and every bot confirmation the official-handle footer.
34. **AC-34 (BR-28)** From V1, given an `org_lead` booking for a member who agreed, then the appointment records the `org_lead` as acting on behalf and the member receives the confirmation; a `support_agent` has no booking action.
35. **AC-35 (BR-29)** Given any transition APT-02 makes, then an audit entry with actor, role, scope, channel, states, reason and time exists, and a re-validation entry names its trigger without medical content.
36. **AC-36 (section 10)** Given a booking at centre A, then staff of centre B see nothing of it, and support sees it only after recording a purpose, the opening audited.
37. **AC-37 (5.5, E11, E47, E48)** Given a Telegram-only donor tapping a bot deep link, then the mini app opens signed in on the booking step; a stale button answers "This is no longer possible" with the current status; an expired session resumes with the choices kept.
38. **AC-38 (E39)** Given donor X's booking and person Y arriving with Y's own document, then the desk does not attach the booking to Y's visit.
39. **AC-39 (E30)** Given a booking made through an invitation while the request was in `request.pending_moderation`, when the request is rejected, then the booking stays an ordinary visit.
40. **AC-40 (section 11, E43)** Given a donor reading uz-Cyrl, then every step, message and CFG-07 reason text is in uz-Cyrl, with DD.MM.YYYY dates and 24-hour Tashkent times; switching to ru mid-flow changes the texts and keeps the choices, and later messages go out in ru.
41. **AC-41 (E44)** Given an evening session inside CFG-03's Ramadan period, then its times show as "Ramadan evening session" and can be booked, and no copy states whether donating breaks a fast.
42. **AC-42 (BR-20, E4, E5, E6)** Given a donor on the review step, when the slot's start passes the lead time, the site's booking window shrinks below the slot's date, CFG-06 switches booking off for the region or the type's online booking is paused, then the commit is refused with "this is no longer possible", the current status and the walk-in route, nothing is held, and every existing booking keeps its state.

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-01` | Label on a site of another centre under a replacement context (BR-18 (d)) | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / Republican Blood Transfusion Center | Label text in LOC-03; crediting in RSP-04 and MOD-02 |
| `OD-04` | No booking at private plasma centres (BR-2) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy, read at every commit |
| `OD-05` | What another centre's deferral shows at refusal and at check-in (BR-11, E18) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | LCY-02 and PRV-02 wordings |
| `OD-09` | Who receives `health`-class notices; reading donation facts and the safety minimum (BR-10, BR-23, section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 purposes; two templates in section 9 |
| `OD-11` | "Directions" links in S2 and the confirmation | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | Product | APT-01 BR-22 links |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRA-03 terms |
| CNF-02 | Visit lengths (BR-6) | WB 60, plasma 75 (first 90), platelets 120, red cells 60/90, granulocytes 120, multicomponent 120 minutes | RBTC | SCH-01 site values |
| CNF-04 | Opt-in apheresis types (BR-4) | Offered only where a centre enables them (ONB-05) | RBTC | ONB-05 enablement through SHD-03 BR-6 |
| CNF-07 to CNF-16 | Interval and cap values behind hard dates (BR-10, BR-23) | The defaults [01 §17] states for each | RBTC; MoH with RBTC for CNF-07 and CNF-14 | `interval.*` and `cap.*` profile parameters |
| CNF-18, CNF-19 | Upper age, physician approval, first-time donors at fixed sites (BR-13) | The `eligibility.age.*` defaults of [01 §4.1] | MoH with RBTC; RBTC | Profile parameters |
| CNF-23 | RC2 restrictions (BR-5) | The `eligibility.red_cells_double.*` defaults of [01 §4.1, §4.2] | RBTC | Profile parameters |
| [02 §17 OI-04] | Appointment timers read and proposed (section 6) | [02 §16.4] and ONB-05's proposals | APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04 | Parameters |
| [03 U12] | Ramadan labels (E44) | CFG-03's estimated dates until announced | CFG-03 maker with the official source | Calendar entries |
| [03 U15] | Fasting copy and female-staff preference (E44, Q-8) | Copy never rules on fasting; no preference at MVP | RBTC | NTF-03 templates; site notes (ONB-05 BR-17) |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Adopt `appointment.max_open_per_donor` and `appointment.alternatives_count` into [02 §16.4]? | Yes, with section 6's defaults and ranges | Owner of 02-lifecycles |
| Q-2 | Amend [02 §6.2] ("the appointment starts in `booked`") to "or in `requested` where the type needs centre approval (SCH-01 BR-18)"? | Yes | Owner of 02-lifecycles with the SCH-01 author |
| Q-3 | Confirm in RUL-02 that an unverified sex ([01 §3.1] R-INT-08) moves only the soft date, so that booking is warned and flagged, never refused, until the desk checks the document ([01 §1.5] R-OVR-03)? | Yes | RUL-02 author with the RBTC |
| Q-4 | SCH-01 Q-7: approval per pool as well as per type? | Per type only at MVP (BR-16); revisit with SCH-02 at V1 | Lead product manager |
| Q-5 | For approval-required types, offer slots only from `appointment.request_response_hours` ahead (BR-17), or let near requests lapse at the slot start? | As BR-17, so that nobody travels on an unanswered request | Product with pilot centres |
| Q-6 | May a donor without a health-data consent receive the neutral `personal` notice "Your visit is cancelled. Please contact your centre before planning a donation"? | Yes: it states no health status and prevents a wasted journey | Legal (`OD-09`) |
| Q-7 | Accept the booking reference as a lookup key at the desk and in support (DNR-01, SCH-03, USR-06)? | Yes | DNR-01 and SCH-03 authors |
| Q-8 | Let donors ask for female staff when booking ([03 §13]; [03 U15])? | Not at MVP; centres describe their arrangements in the site note (ONB-05 BR-17); revisit with RBTC research | RBTC with product |
| Q-9 | Book with a friend or a family group in one flow (research national-services §2.1)? | Not at MVP; each person books for themselves; group blocks come with event pools (SHD-07, GRW-05) at V1 | Product |
| Q-10 | How long are past appointments kept before PRV-04 exists? | With the account; PRV-04 sets when past appointments are reduced to counts | `compliance_officer` |
| Q-11 | Steer donors without a verified donation to whole blood before apheresis types (research nhs-give-blood §2.15)? | No block at MVP: the qualification note, the centre's approval flag (SCH-01 BR-18), and DEF-06 at V1 | RBTC |
| Q-12 | Should DPR-02's age-limit thank-you message also name the visits it ended, so that the donor gets one message instead of two? | Yes, proposed to DPR-02; until then APT-02 sends "Visit no longer possible" | DPR-02 author |
