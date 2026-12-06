# APT-01 — Venue finder and venue pages

| Field | Value |
|---|---|
| Feature ID | APT-01 |
| Portal | Donor and Recipient Portal |
| Area | Appointments, Walk-in Intent and Preparation (APT) |
| Priority | MVP |
| Status | Draft |
| Depends on | ONB-02, SHD-02, STK-02 |
| Related | APT-02, APT-04, APT-07, PUB-01, PUB-02, PUB-03, SHD-01, SHD-03, ONB-03, ONB-05, SCH-01, CTR-01, CTR-05, HOS-01, CFG-03, CFG-06, CFG-07, CNT-01, CNT-02, DPR-01, DPR-02, RSP-06, RUL-02, LCY-02, REQ-04, REQ-05, ELG-01, USR-02, USR-06, SAF-01, SAF-02, SAF-03, BOT-01, BOT-04; V1: SCH-05, GRW-05, APT-08, BOT-03, PUB-05, PUB-06, OUT-03, CNT-03, ELG-03, LOC-04, DEF-06 |

## 1. Summary

APT-01 lets anyone, signed in or not, find where and when to donate and how to go there. The **venue finder** searches by region, district, city, venue, hospital, address or venue code, or near the person, as a list and a map, with filters (open now or on a date, Saturday, evening, donation type, a group that is needed, no local registration needed, step-free access, walk in or book) and a "Soonest nearby" suggestion. Each **venue** [00 §2.6 Venue], a public site of a connected centre and, from V1, a mobile session, has a **venue page**: an open status that respects breaks, last arrival times, holidays, dated exceptions and closures, including those scheduled ahead; one primary action set by the walk-in policy (a walk-in intent through APT-07 or a booking through APT-02); donation types with visit lengths; per-group need levels (STK-02) with their freshness; intake hours for relatives donating for a patient; address, landmark, directions, contacts, notices and what to bring. Facilities not yet connected appear as "Other places" with their public hours and phones, so every region has an answer from day one. The feature serves [00 P1] and [00 P2] planning a visit, [00 P3] sent by a hospital to replace blood, and [00 P4]; it replaces today's mix of qonber.uz contacts, directory listings and Telegram posts [03 §12]. Comparable services: DonorSearch's centre directory ("без прописки", Saturday, evening and component filters, traffic light, "report an error"), NHS Give Blood venue pages, Türk Kızılay's province map, MDA's nearby donation sites with navigation, Canadian Blood Services' favourites and the Hong Kong Red Cross per-centre waiting times (here from V1 through APT-08).

## 2. Goals and non-goals

**Goals**
- G1 Every search ends with a usable venue or an explicit alternative ("Other places" with a phone, or the nearest venues further away) in all 14 regions [03 §3]; searches ending in "No venue matches these filters" stay below 5%.
- G2 Three months after a region launches, at least 15% of venue-page views by signed-in donors lead to a walk-in intent or a booking at that venue within 24 hours.
- G3 Fewer than 1 report of wrong hours, a wrong address or a closed venue per 1,000 intents and bookings made from the finder (shared with ONB-02 G3).
- G4 Zero device locations stored or logged, and zero blood groups, deferral reasons or deferral dates on finder and venue surfaces (monthly sample).

**Non-goals** (owner in brackets)
- Page addresses, redirects, indexing, link previews, venue codes, short links and QR sheets; centre pages and region and city pages (PUB-03, which places the S2 card and builds its single-site centre page from S3).
- Venue content: profile, hours, contacts, flags, notes, photos and notices (ONB-02); sites, the public switch, closures and successors (ONB-03); walk-in policy, donation types, holiday reception, booking window and intake rules (ONB-05); registry entries (CTR-01); capability policy (CTR-05); regional enablement (CFG-06).
- Maps, geocoding, distances and radius presets (SHD-02, `OD-11`); geography and place search (SHD-01).
- Need-level computation (STK-02); slots and dated exceptions (SCH-01).
- Intents, bookings, reminders and their confirmations (APT-07, APT-02, APT-04); donor locations and preferences (RSP-06); the donor's status, dates and status screen (DPR-02, RUL-02, LCY-02).
- Handling of reports (USR-06, ONB-02 BR-20, CTR-01 BR-18) and of impersonation reports (SAF-02).
- From V1: event pages (GRW-05), wait estimates and queue tickets (APT-08), bot conversations (BOT-03), global search (PUB-05), reduced-data mode (PUB-06).

## 3. Users and roles

| Actor (persona) | In APT-01 | Rights |
|---|---|---|
| `guest` [00 P1 before registering, P3] | Searches, lists, maps, venue pages, directions, call, share, print, reports; a sign-in prompt for favourites and plan actions | [00 §4.6 M01] read |
| `donor` [00 P1, P2, P4] | Also favourites (BR-24), the personal layer (BR-19, BR-27) and hand-offs to APT-07 and APT-02 | M01; favourites and reports as own-account rights [00 §4.1] rule 9; planning is M06 inside APT-07 and APT-02 |
| `requester` and invitees [00 P3, P4]; an invitee is not a role [00 §4.5] | Finder opened from a request page or a family invitation with the request's donation site pinned (BR-25) | As `guest` or `donor` |
| `family_proxy` (V1, DPR-09) | Own favourites; plans for a dependant inside APT-07 and APT-02 | As `donor` |
| Centre roles [00 P6, P7, P8] | Read venue pages to answer callers; keep the data current in ONB-02, ONB-03, ONB-05, SCH-01 and STK-02; answer forwarded reports (ONB-02 BR-20) | M01 here; their rows in the owning features |
| `support_agent` [00 P10] | Works report tickets in USR-06 and forwards them | M42 in USR-06 |
| `platform_moderator` [00 P10] | Works "Report a fake bot or channel" items (SAF-02, TRS-01) | M44 in TRS-01 |
| `platform_admin` [00 P9] | Registry entries (CTR-01), capability policy (CTR-05), CFG-06 enablement, SHD-01 aliases from unmatched searches, the `venue_finder.*` parameters through CFG-03 | M01 here; the owning features' rows |
| `system` | Computes open status, sorting, the suggestion and summaries at load | — |

APT-01 grants nothing beyond M01 and own-account rights.

## 4. User stories

1. As a first-time donor [00 P1] I want venues near me that are open on Saturday so that I can donate without missing lectures.
2. As a student from another region [00 P1] I want to know which stations accept donors without local registration so that I am not turned away.
3. As a regular donor [00 P2] I want my station as a favourite with its hours and notices at a glance so that I can plan around holidays and closures.
4. As a relative [00 P3] I want to type the hospital's name and see where relatives are received, and until what time, so that my brothers go to the right place tonight.
5. As a relative in another region [00 P3] I want to know whether a donation at my local station can count for the patient so that nobody travels for nothing.
6. As a donor in a waiting period I want to see from which date I can plan each donation type at a venue so that I do not come too early.
7. As a guest I want to see which groups a station needs and how fresh that information is so that I know whether my visit matters now.
8. Unhappy: as a donor I want to see that a station closes for renovation next week, or stops receiving donors at 15:00 although its door closes at 16:00, so that I do not arrive at a closed door.
9. Unhappy: as a donor whose favourite venue closed I want the closure and the nearest alternatives so that I do not travel for nothing.
10. Unhappy: as a donor on a slow, paid connection who refused location sharing I want a light list by district without repeated prompts.
11. Unhappy: as a donor with a deferral I do not want the venue page to show it to a relative looking at my phone.

## 5. How it works

### 5.1 Entry points

- **Web and mini app:** "Where to donate" in the portal navigation; the `find_centre` home widget (PUB-01 through CNT-02 home curation); "Find a venue" on the donor home (DPR-02) and in LCY-02 messages; "Change" on the venue step of APT-07 and APT-02 and their alternatives (ONB-03 BR-9 (d)); "Open in the finder" and the cards on PUB-03 pages; "Donate near you" on REQ-04 pages and REQ-05 invitations; venue links in the needs feed (RSP-02); "Call a centre" and the evening-filter link of ELG-01; CNT-02 banner buttons (CNT-02 BR-14).
- **Telegram:** the guest menu's "Look around first" and the linked menu's "Open Bedonor" open the mini app (BOT-01, BOT-04), where "Where to donate" sits in the navigation; a venue code typed, scanned or started in the bot is previewed and "Open" shows the venue page in the mini app (BOT-01 BR-26, PUB-03 BR-21); venue links in APT-04, APT-07 and LCY-02 messages.
- **Print and search engines:** PUB-03 QR sheets, short links, search results and shared links land on venue pages (PUB-03 BR-5, BR-22).
- **From V1:** "Find a centre" on CNT-03 alert pages (filtered to the alert's regions and donation types), "Donate before you go" (ELG-03), GRW-05 and PUB-05 results, BOT-03 answers.

### 5.2 Main flow

1. The finder opens with the origin of BR-2 on a chip with "Change", the CNT-02 banner slot for the origin's region (BR-15) and the results of BR-1, found under BR-4 and sorted under BR-13, as S2 cards with open status (BR-9), visit-mode chip (BR-18) and need summary (BR-16). "Soonest nearby" (BR-14) and, for a donor with an open plan, "Your next visit" (DPR-02) sit on top. Phones show the list with a "Map" switch; wide screens show list and map side by side.
2. The person types a place, venue, hospital or code (BR-6) or taps "Near me" (BR-3), and sets filters (BR-11). Results refresh; area, filters and sort stay in the page address (BR-12).
3. The person opens a venue page (S3). The system computes it at load in Asia/Tashkent server time (BR-30): status banner; action panel with the personal line (BR-18 to BR-20); hours and "Changes to the usual hours" (BR-8 to BR-10); need levels (BR-16); donation types with visit lengths (BR-17); "Donating for a patient?" (BR-31); address, landmark and directions (BR-22); contacts, notices and trust lines (BR-21, BR-23); what to bring, namely the CNT-01 block `what-to-bring` with the PUB-02 summary of the identity documents of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12, followed by the site's own note (ONB-05 BR-17); accessibility, transport and entrance notes; photos; the venue code (PUB-03 BR-21).
4. The person plans ("I plan to come", APT-07) or books ("Book a time", APT-02) with the venue and donation type preselected, or uses "Directions", "Call", the star (BR-24), "Share", "Print" or "Report wrong information" (BR-26). A guest signs in (ACC-01, ACC-02) and returns to the same venue and action, the account's source following PUB-03 BR-22. APT-07 and APT-02 re-check everything at commit [02 §1.6 R-4]; confirmations and reminders belong to them and to APT-04.

### 5.3 Alternative flows

- **A1 Landing on a venue page** from a search engine, poster code, short link or shared link: a guest sees the page without the personal layer; "Other venues nearby" opens the finder in point mode around the venue.
- **A2 Area search:** a typed region, district or city switches to area mode (BR-4); "Toshkent" asks whether Toshkent shahri, Toshkent viloyati or Toshkent tumani is meant (SHD-01 BR-6).
- **A3 Hospital:** a hospital name [00 P3] follows BR-7.
- **A4 Request context:** from REQ-04 or a REQ-05 invitation, BR-25 pins the request's donation site and labels which other places can count.
- **A5 Nothing nearby, or a region without a connected centre:** BR-4 widening, "Nearest venues further away" or "Nearest places on Bedonor", and "Other places" with phones and hours.
- **A6 Returning donor:** favourites (BR-24) as a filter and as a list in the profile menu; "Your next visit" from DPR-02.
- **A7 Staff answering a caller:** a registrar [00 P6] opens the same public page as the caller; the desk creates intents or bookings in SCH-03.
- **A8 From V1:** mobile sessions as dated venues (BR-28), the "Shortest wait" sort (APT-08), bot answers to a shared location or a typed place (BOT-03), reduced-data mode (PUB-06), Karakalpak and donor English (LOC-04).

### 5.4 States and transitions

APT-01 owns no lifecycle and adds no state or transition [02 §1.6 R-1; 00 §5.5 RF-3]. It reads these states and scheduled conditions:

| State or condition read | In the finder | Venue page and actions |
|---|---|---|
| `site.active` of a `centre.active` centre, public switch on, donor recruitment allowed (CTR-05) | "Venues" | Full page; actions per BR-18 and BR-20 |
| A temporary closure scheduled ahead for a `site.active` site (ONB-03 BR-11) | "Venues", with "Temporarily closed from DD.MM.YYYY" and "until DD.MM.YYYY" when dated; closure dates count as closed (BR-8) | Banner with the dates and the closure notice (ONB-02 BR-16); plan actions skip the closure dates |
| `site.temporarily_closed` | "Venues", listed last (BR-13), "Temporarily closed until DD.MM.YYYY" or "Temporarily closed"; never in the suggestion | Banner with the CFG-07 public text of the reason where the code has one, the closure notice and the nearest open venues; all groups `need_level.unknown` [02 §9.2.1]; APT-07 and APT-02 accept dates from the reopen date only |
| A permanent closure scheduled with an effective date (ONB-03 BR-13) | "Venues" with "Closes permanently on DD.MM.YYYY" until that date; from that date not listed, even while the site waits in `site.active` for its last close-out | Banner with the date and, for `merged_into_other_site`, the successor; from the effective date the final page (BR-29) |
| `site.closed` | Not listed | Final page S6 (BR-29) |
| `site.draft`; public switch off (ONB-03 BR-5) | Not listed | No page; a page published earlier shows "This page is no longer available" (PUB-03 BR-19); a non-public site still serves a request context (BR-25) |
| `site.archived` | Not listed | PUB-03 redirect (PUB-03 BR-19) |
| `centre.suspended` (its public sites) | "Other places", "Not taking bookings through Bedonor at the moment" | Banner, phones and notices; all groups `need_level.unknown`; no plan action; existing plans follow `centre.suspension_grace_days` [02 §9.1.1] |
| `centre.active` or `centre.suspended` that CTR-05 keeps profile-only (`OD-04`) | Not listed | No venue page; PUB-03 S7 (PUB-03 BR-20) |
| `centre.listed`, `centre.pending_verification`, `centre.needs_changes` or `centre.onboarding` with a visible entry (CTR-01 BR-15) | One entry under "Other places", "Not yet connected to Bedonor"; also a visible unit entry of such a parent (PUB-03 BR-27) | Name, type, address, landmark, hours, phones and the BR-23 lines; call, directions, share, print and report only |
| `centre.closed`, `centre.archived` | Not listed | PUB-03 S8 or redirect |
| `need_level.critical`, `.needed`, `.sufficient`, `.unknown` [02 §14.1] | Group filter, card summary | Need block (BR-16) |
| `donor_status.*` and its flags [02 §8.1] | Suggestion (BR-14) | Personal line (BR-19) |
| `request.active`, `request.partially_covered`, `request.covered`; through invitations also `request.pending_moderation` and the flag `request.hidden_from_public` [02 §3.1] | Request context (BR-25) | Plan action carries the context |
| V1: public `mobile_session` in `event.published` or `event.in_progress` [02 §11.2] | Dated venue (BR-28) | GRW-05 event page |
| V1: `shortage.active` [02 §14.2] | — | OUT-03 banner (BR-15); the group never shows `sufficient` ([02 §14.1.2] invariant 5; OI-23) |

### 5.5 Screens and key UI elements

- **S1 Finder:** search field ("Region, district, city, venue, hospital or code"); "Near me"; origin chip with "Change" and a radius chip; filters; sort; list and map switch; "Soonest nearby" and "Your next visit" cards; results grouped "Venues", "Nearest venues further away" or "Nearest places on Bedonor", then "Other places"; "A place is missing" (BR-26). Map pins differ by shape and label, never by colour alone, cluster when zoomed out, spread on tap and offer "Search this area" after panning. Loading shows placeholders, never zeros. Empty: "No venue matches these filters" with one-tap removal of the most restrictive filter and, with a chosen radius, "Search up to N km". Errors follow BR-30.
- **S2 Venue card** (also placed by PUB-03): name; centre name when different; facility type, and the hospital for a department site; distance (finder only); open status (BR-9); visit-mode chip (BR-18); up to four donation types in SHD-03 order, then "+N"; need summary (BR-16); chips with icons and words for Saturday, Sunday, evening, step-free access, no local registration needed and parking; the stale mark (BR-23); the star for signed-in people; the primary action. Entry cards: name, type, "Not yet connected to Bedonor", today's hours, a tap-to-call phone and the distance.
- **S3 Venue page:** the blocks of 5.2 step 3 in that order; "Information updated DD.MM.YYYY"; official handles, scam warning and "Report a fake bot or channel" (BR-23); "Report wrong information"; "Share"; "Print": one page with names and address in uz-Latn, uz-Cyrl and ru, landmark, weekly hours, phones, the venue code with its QR and the printing date, never the personal layer (BR-27).
- **S4 Favourites:** a filter in S1 and a list in the profile menu with open status and "Move to top".
- **S5 Report:** reason picker (BR-26), optional comment, "Send"; confirmation with the USR-06 ticket number.
- **S6 Final page of a closed site** (BR-29): "Closed since DD.MM.YYYY", the public reason text, the successor first when merged, the nearest connected venues and "Open the finder".

**Channel matrix at MVP** [00 §5.2]

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry points | Complete | Handoff → mini app ("Look around first", "Open Bedonor", venue codes; BOT-01) | Complete | Notify (venue address and links in APT-04 and APT-07 messages) | Assisted (staff give hours and directions by phone or at the door) |
| Identification | None to read; sign-in for favourites, the personal layer and actions (ACC-01, ACC-02) | Linked chat for the hand-off (BOT-01) | Launch data (BOT-04) | None | Not applicable |
| Search by place, venue, hospital or near me | Complete | Partial: typed venue codes only (BOT-01 BR-28); Handoff → mini app; Complete from V1 (BOT-03) | Complete; "Near me" only where the Telegram client shares location, else BR-2 | None | Assisted |
| Filters, list, map, suggestion | Complete | None; Partial from V1 (BOT-03) | Complete | None | None |
| Venue page | Complete | Partial: the venue preview of a code (BOT-01 BR-26); Handoff → mini app; text card from V1 (BOT-03) | Complete | Notify (address in APT-04 and APT-07 SMS) | Assisted |
| Directions, call, share, print | Complete | Handoff → mini app | Complete | None | Assisted |
| Favourites | Complete | None | Complete | None | None |
| Plan or book | Handoff → APT-07 or APT-02 | Handoff → mini app | Handoff → APT-07 or APT-02 | None; keywords from V2 (BOT-06) | Assisted (staff-created intent or booking, SCH-03) |
| Report wrong information or a fake bot | Complete | Partial: "Report a fake bot" in Help (BOT-01); other reports through the support chat (USR-06) | Complete | None | Assisted |
| Recovery: venue changed, closed or unavailable | Complete (current state and alternatives, [02 §1.6 R-4]; BR-29) | Complete (the final state in the code preview, BOT-01 BR-27) | Complete | None | Assisted |

## 6. Business rules

**Listing**

- **BR-1 What is listed.**
  - (a) "Venues": every site with the ONB-03 public switch on, in `site.active` or `site.temporarily_closed`, of a `centre.active` centre that CTR-05 lets recruit donors (ONB-03 BR-5 (b)), each site its own venue. A **connected venue** is such a site in `site.active` (PUB-03 BR-8).
  - (b) "Other places": the public sites in `site.active` or `site.temporarily_closed` of `centre.suspended` centres; one visible CTR-01 entry per facility whose centre is `centre.listed`, `centre.pending_verification`, `centre.needs_changes` or `centre.onboarding`, and the visible unit entries of such parents (CTR-01 BR-15, PUB-03 BR-27), never beside the centre's own sites.
  - (c) From V1, the sessions of BR-28.
  - Never listed: the production enterprise and mobile units [00 §2.7 Production enterprise; 02 §9.2.3 invariant 6]; facilities that CTR-05 keeps profile-only (private plasma centres by default, `OD-04`); private events [02 §11.2.2 invariant 7]; a site from the effective date of a scheduled permanent closure (BR-29).

**Origin, distance and search**

- **BR-2 Origin.** The first available of: a place, venue or hospital typed or chosen in this search (BR-6); the device location after "Near me" (BR-3); the map centre after "Search this area"; for a signed-in donor, the active RSP-06 temporary location, else the RSP-06 home location, else the DPR-01 district centroid (the region centroid while that district is retired, DPR-01 BR-15), with a chip offering the RSP-06 second location where one exists; for a guest, the area last chosen on this device (SHD-01 A4); else the list of the 14 regions with "Near me". APT-01 never derives a location from the network address. The chip names the origin ("Near you", "Chilonzor tumani", "Your temporary location", "Map area") with "Change". A device location outside Uzbekistan, or less precise than the largest SHD-02 radius preset, is not used: "You appear to be outside Uzbekistan" or "Your location is not precise enough" shows with the region list.
- **BR-3 Device location.** Asked only when the person taps "Near me", after the line "Bedonor uses your location only for this search and does not keep it", and not again in the same browser or mini-app session after a refusal (a second tap opens the region list). It serves the current search only: never stored, logged, written to the page address or share links, attached to a report, or sent to analytics, the geocoder or direction links.
- **BR-4 Point and area modes.**
  - Point mode (device location, map centre, a geocoded address, "Other venues nearby", or a signed-in donor's default origin) starts at the smallest SHD-02 radius preset and widens one preset at a time until `venue_finder.min_results_count` connected venues pass the filters or the largest preset is reached; then up to `venue_finder.min_results_count` connected venues nearest beyond it follow under "Nearest venues further away", each labelled with its region. "Other places" inside the radius in use are listed too. A preset the person picks is never widened; the empty state then offers the next one.
  - Area mode (a region, district or city) lists every venue and other place whose own SHD-01 district lies in the area, never by station city, capital or the centre's seat [03 §3; PUB-03 BR-7]. An area without a connected venue adds "Nearest places on Bedonor": the `venue_finder.min_results_count` connected venues nearest the area's SHD-01 centroid, each labelled with its region when outside the area (PUB-03 BR-8).
  - Region borders limit area mode only.
- **BR-5 Distance.** Straight-line distance from the origin (SHD-02), with one decimal below 10 km and whole kilometres from 10 km, "about" before it when the origin is a centroid; area mode shows the district instead. Entries without coordinates (CTR-01 BR-10 makes their pin optional) show "Distance unknown", sort last in their group and have no pin. Pins at one address cluster and spread on tap.
- **BR-6 Text search.** Text of 2-100 characters, read under LOC-01 BR-19, is matched in this order: (1) a valid venue code (PUB-03 BR-21; Cyrillic look-alikes read as BOT-01 BR-28 reads them) opens its target's page; (2) regions, districts and cities through SHD-01 BR-8 and their aliases (SHD-01 BR-9); (3) current and former venue and centre names; (4) HOS-01 hospital names; (5) venue addresses and landmarks, Tashkent kvartal and massiv names included [03 U8]. Steps 3 to 5 fold case, script (LOC-02), apostrophes and 1995 or 2026 spellings as SHD-01 BR-8 does. One unambiguous exact match opens directly; otherwise a choice list groups "Places", "Venues" and "Hospitals", up to five each with "Show more", each item with its region. Text that matches nothing goes to the SHD-02 geocoder, limited to Uzbekistan and without account or device identifiers; a result becomes a point-mode origin, none gives "No place found" with the region list. Text holding seven or more digits, an "@" or a web address is neither geocoded nor logged and reads "Search by place, venue or hospital name".
- **BR-7 Hospital match.** A HOS-01 hospital returns, under "Inside this hospital", its blood department site when BR-1 lists it, or its visible unit entry (PUB-03 BR-27); under "Serves this hospital", the venues of its confirmed serving centre, or that centre's entry when it is not connected; and, when HOS-01 routes the hospital's requests to a fallback centre because the serving centre is not connected, that centre's venues under "Takes requests for this hospital" (OQ-12). No department, contact or patient detail of the hospital is shown.

**Hours**

- **BR-8 Hours of a date.** A site's reception intervals on date D, in Asia/Tashkent [02 §1.6 R-5], are, in the order SCH-01 BR-19 also applies:
  1. none on a date inside a temporary closure in force or scheduled (ONB-03 BR-11), or on or after the effective date of a scheduled permanent closure (ONB-03 BR-13);
  2. else the SCH-01 dated exception of D, with its intervals, last arrival time and label (Ramadan evening sessions and holiday openings included, SCH-01 BR-22);
  3. else none on a CFG-03 day off for the site's week pattern (six-day when its weekly hours include Saturday, ONB-05 BR-34 (b)) and region, unless the site is "Open on public holidays" (ONB-05 BR-16), which gives that weekday's hours;
  4. else, on a CFG-03 moved working day, the hours of the weekday it is worked as;
  5. else the ONB-02 weekly hours version in force on D (ONB-02 BR-6 (c)).

  Observance days and periods never change hours (CFG-03 BR-20). Registry entries use their CTR-01 weekly hours with step 3, as closed on public holidays, and step 4 (CTR-01 BR-16). An interval of 00:00-23:59 is round the clock; an interval ending at 23:59 followed by one starting at 00:00 the next day is one continuous interval.
- **BR-9 Open status.** Computed from server time in Asia/Tashkent, never from the device clock. An interval's arrive-by time is the day's last arrival time for the day's last interval (ONB-02 BR-6 (b), or the exception's), else the interval's end. The first label that applies:
  1. "Temporarily closed until DD.MM.YYYY" or "Temporarily closed" while a closure is in force;
  2. "Open 24 hours" on a round-the-clock day;
  3. "Open now · arrive by HH:MM" inside an interval, earlier than `venue_finder.closing_soon_minutes` before its arrive-by time ("HH:MM tomorrow" across midnight);
  4. "Closing soon · arrive by HH:MM" within `venue_finder.closing_soon_minutes` before the arrive-by time;
  5. "Break · opens again at HH:MM" between two intervals of the day;
  6. "No more arrivals today" after the last arrive-by time of the day and until the interval ends;
  7. "Closed today: NAME" on a CFG-03 day off or a closed SCH-01 exception, with the holiday name or the exception's label, else "Closed now";
  8. "Hours not known" when no hours can be computed.

  Labels 6 and 7 add the next opening: "opens today at HH:MM", "opens tomorrow at HH:MM", "opens WEEKDAY at HH:MM" within six days, "opens on DD.MM at HH:MM" within `walk_in_intent.planning_horizon_days`, else "no reception in the coming weeks: please call".
- **BR-10 Hours block.** The venue page shows the weekly hours in force, Monday to Sunday, with today highlighted, breaks, last arrival times and "Tashkent time"; then "Changes to the usual hours" for the next `walk_in_intent.planning_horizon_days` days in date order: CFG-03 days off with their names ("expected" while a date is estimated, CFG-03 BR-21), moved working days, holiday openings (ONB-05 BR-16), SCH-01 exceptions with their label and the public text of their reason, scheduled temporary closures, a scheduled permanent closure, "New hours from DD.MM.YYYY" for a scheduled hours version (ONB-02 BR-6 (c)) and "From DD.MM.YYYY: POLICY" for a scheduled walk-in policy (ONB-05 BR-10). Registry entries show their weekly hours and CFG-03 days off only.

**Filters, sorting and suggestion**

- **BR-11 Filters.** Filters combine with AND and the values of a multi-select with OR; a tri-state flag at "not stated" never matches. "Other places" can satisfy only "Open now", "Open on a date" and "Open Saturday"; while another filter is on they are hidden behind "N other places hidden by filters".

| Filter | A venue matches when |
|---|---|
| Open now | BR-9 shows "Open now", "Open 24 hours" or "Closing soon" |
| Open on a date (today to `walk_in_intent.planning_horizon_days` ahead) | BR-8 gives at least one interval on that date |
| Open Saturday | The weekly hours in force include Saturday |
| Evening | A reception day within the next seven days has an arrive-by time at or after `venue_finder.evening_from_time`, exceptions and Ramadan evening sessions included |
| Donation type (multi) | It offers a selected type for listing on the date considered (today, or the "Open on a date" date) under SHD-03 BR-6; AUT is never offered |
| Group needed (multi) | A selected group is `need_level.critical` or `need_level.needed` there |
| No local registration needed; step-free access | The ONB-02 flag is "yes"; each filter is offered only while at least one venue in the results says "yes" (OQ-2) |
| How to come | "Walk in": `walk_in_only` or `intent_and_walk_in`; "Book a time": `slots`; the policy in force on the date considered (ONB-05 BR-9, BR-10) |
| Favourites (signed in) | It is one of the person's favourites (BR-24) |

  The card chips for Saturday, Sunday and evening read the weekly hours in force with the same evening rule, without exceptions (ONB-02 BR-11 (b)); parking is shown, never filtered.
- **BR-12 Page address.** Area (region, district or city slug, or a venue reference for "Other venues nearby"), filters, sort and view live in the page address so that views can be shared and opened by other features (ELG-01's evening link, CNT-02 buttons, CNT-03 from V1). The address never holds coordinates of any kind, an origin derived from the account (BR-2), favourites, request data or account data; a shared view without an area opens at the recipient's own origin. No filter is pre-filled from the account: the Group filter never reads the donor's blood group, which is health data shown only behind a second factor [00 §2.12 Health data].
- **BR-13 Sorting.** The default sort is "Nearest" in point mode and "Open soonest" in area mode: venues open now first, then by the earliest visit of BR-14 computed as for a guest. Within "Venues" a site under a closure in force comes last (PUB-03 BR-8). "Other places" follow "Venues", by distance in point mode and by name (LOC-01 BR-14) in area mode. Ties go to distance, then name. Sorting never uses personal data. "Shortest wait" (APT-08) joins at V1. Results load `venue_finder.page_size` at a time; counts always cover the whole result.
- **BR-14 Soonest nearby.** Shown in point mode when at least two connected venues lie in the radius in use; never shown to a signed-in donor whose headline is `age_limit_reached` or a deferral state (BR-19). For each connected venue in that radius that passes the filters, the earliest visit is computed for the donation type chosen in the filter, else the donor's first willing type (RSP-06), else whole blood, under the walk-in policy in force on each date and only on dates the type passes SHD-03 BR-6 there:
  - `walk_in_only`, `intent_and_walk_in`, and `slots` without a free time in its booking window: now when BR-9 shows "Open now" or "Open 24 hours", else the next reception start of BR-8, labelled "Walk in";
  - `slots`: the earliest start APT-02 would offer under ONB-05 BR-12 (`appointment.min_lead_hours`, `appointment.booking_window_days`), to a guest as to a donor without a request, case or event code, labelled "Book";
  - for a donor in `donor_status.waiting_period`, times before that type's date under BR-19 are skipped.

  The earliest start wins; ties go to the higher need level of a group chosen in the Group filter, then distance, then name. The card shows the venue, the start ("Now", "Today at 14:00", "Tomorrow at 09:20", "Thu 13.11 at 09:00"), the distance and the BR-18 action. Without a candidate the card is hidden.

**Venue page**

- **BR-15 Banners.** The CNT-02 slot shows national items and the items of one region (CNT-02 BR-9): in the finder, the origin's region, and national items only for a location abroad or the region list; on a venue page, the venue's region. Order and capacity follow CNT-02 BR-10; from V1 the slot also carries OUT-03 shortage banners on covered venues' pages and CNT-03 and CNT-05 banners. A venue's own status and notices prevail over a banner that contradicts them (CNT-02 E13).
- **BR-16 Need block and summary.** The venue page lists the eight groups in the order O−, O+, A−, A+, B−, B+, AB−, AB+ (SHD-03 BR-22), in LOC-01 BR-18 notation, each with the STK-02 display name of its level, an icon and the word (never colour alone) and its last-updated time; `need_level.unknown` reads "No current information" in a neutral style [02 §14.1.1]. Never shown: counts or days of supply [00 §4.6 M34 note], a merged colour [02 §14.1.2 invariant 6] or a "rare" label (CNF-50). "What do these levels mean?" links to PUB-02. Every level counts as unknown while the site is temporarily closed or its centre suspended [02 §9.1.1, §9.2.1], or when STK-02 does not answer. There is no block for registry entries or where CTR-05 withholds the public need indicator (`OD-04`). The card summary is the first that applies, in PUB-03 BR-11's wording: "Needed: GROUPS", critical groups first and marked "especially needed"; "Sufficient for all groups at the moment" when all eight are `sufficient`; "No group is marked as needed at the moment" when any level is known; "No current need information".
- **BR-17 Donation types.** Each type the site offers for listing today under SHD-03 BR-6 shows as the SHD-03 donation-type card (SHD-03 section 5.5), in SHD-03 BR-22 order and never AUT: name, description, visit length (the site's SCH-01 slot length, else `donation_type.<token>.slot_minutes` [01 §2.2]; plasma adds "First plasma visit: N min" from the site's first-donation length, else `donation_type.plasma.first_donation_slot_minutes`), the site's public note for the type (ONB-02 BR-11 (c)), "Programme qualification is checked at the desk" for apheresis types (from V1 APT-02 checks it through DEF-06) and "Arranged by the centre" for GRN and MCA, which have no plan action (SHD-03 BR-8). The ideal-group line is always the generic one ("Especially helpful for AB donors"), never SHD-03 BR-12's personal line, which would show the donor's group outside a second factor. With no type offered the block reads "No donation types are offered here at the moment" and the page has no plan action.
- **BR-18 Action panel.** One primary action follows the site's walk-in policy in force today (ONB-05 BR-9):

| Walk-in policy | Card chip | Primary action | Note |
|---|---|---|---|
| `walk_in_only` | "Walk in" | "Directions" | "No booking needed: come during reception hours" |
| `intent_and_walk_in` | "Walk in" | "I plan to come" (APT-07) | "Telling the centre helps it prepare; you can also just come" |
| `slots` | "Book a time" | "Book a time" (APT-02) with the next free time | "Walk-ins are accepted; people with a booking are served first" [02 §6.3 invariant 4] |

  - A `slots` site with no free time within `appointment.booking_window_days` (ONB-05 BR-11, BR-12) reads "No free times in the next N days: you can walk in during reception hours", with "Directions" as the primary action and "Book a time" as a secondary one.
  - While a different policy is scheduled, the panel adds "From DD.MM.YYYY: POLICY" (ONB-05 BR-10); APT-07 and APT-02 apply the policy in force on the chosen date.
  - The plan action opens with the venue and the chosen or first offered type preselected, offering only dates outside closures; types "Arranged by the centre" are never preselected (BR-17).
  - Registry entries, suspended centres' sites and venues with no offered type have no plan action; "Call" and "Directions" are always present.
- **BR-19 Personal line.** For a signed-in person with a donor profile the action panel shows one line that DPR-02 and RUL-02 compute from the person's own `donor_status` [02 §8.1], leaving out deferrals not yet told to the donor (`deferral.donor_informed` unset [02 §8.3]; LCY-02 BR-5):
  - `eligible`, `prospective`: "You can plan a visit from today" ("your first visit" for `prospective`);
  - `waiting_period`: "You can plan from DD.MM.YYYY", the earliest date among the types the venue offers;
  - under either, each offered type not plannable today reads "TYPE from DD.MM.YYYY", or "At CENTRE from DD.MM.YYYY" when the centre's stricter value gives a later date (ONB-05 BR-23), with "based on what you told us; the centre checks on the day" under the flag `soft_dates`; a type whose date rests on a deferral reads "See your donation status" instead (LCY-02 BR-6); a type the donor cannot give under an L1 restriction is not listed (SHD-03 BR-9);
  - `self_deferred`, `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred`: only "Open your donation status", linking to the status screen (LCY-02 S1, BR-7), with no date, reason or deferral word; plan actions stay, and APT-07 and APT-02 apply the dates, or the neutral "Please contact your centre", at commit;
  - `age_limit_reached`: the DPR-02 thank-you line with "Other ways to help" (PUB-01); plan actions hidden;
  - the flag `age_approval_needed` adds "Physician approval at the desk";
  - no donor profile, or status unavailable: no line; APT-07 and APT-02 ask for what they need.

  The line belongs to the personal layer (BR-27).
- **BR-20 Regional enablement.** A plan action shows only while APT-07 (intent) or APT-02 (booking) is enabled in CFG-06 for the venue's region, the region of the site's own district (ONB-03 BR-3 (e)), and for its centre [02 §1.6 R-7]; otherwise the panel reads "Planning through Bedonor is not yet available here: you can donate during reception hours" with the phones and "Directions". The finder, venue pages, favourites and reports work in every region whatever CFG-06 enables (SHD-01 BR-26).
- **BR-21 Notices and contacts.**
  - Notices: the live ONB-02 notices scoped to the centre or to this site (ONB-02 BR-15 (e)), the closure notice first (ONB-02 BR-16), then newest first, at most `venue_finder.max_notices_shown` besides the closure notice, with "Show all"; a notice missing in the reader's language follows the LOC-03 fallback marked "Shown in LANGUAGE". Until SCH-05 is enabled for the centre, mobile-session notices (ONB-02 BR-17) show their session date, hours, venue name, address and fixed lines on the designated site's page and are not finder results.
  - Contacts: only what ONB-02 publishes for the site (its phones, else the centre's primary phone, ONB-02 BR-8) or CTR-01 publishes for an entry (CTR-01 BR-8): phones with their labels as +998 90 123 45 67 and tap-to-call, landlines included [03 §5]; the Telegram handle, email and website. A staff member's own number or email appears only as ONB-02 BR-9 publishes it with consent.
- **BR-22 Directions.** "Directions" offers Yandex Maps, Google Maps and 2GIS [03 §7], the `OD-11` provider first; each link carries only the venue's coordinates and name, or its address text when it has no coordinates, never the person's location or identity.
- **BR-23 Freshness and trust.** A site whose "Information updated" date (ONB-02 BR-18 (a)), or an entry whose CTR-01 last-checked date (CTR-01 BR-9), is older than `venue_finder.profile_stale_after_days` adds "Hours may have changed: please call before you go" on its page and a mark on its card. Registry entries always read "Not yet connected to Bedonor", "Information from public sources, checked DD.MM.YYYY" and "Please call before you go" (PUB-03 BR-15). Every venue page and entry shows the official handles [00 §2.11 Official handle], the SAF-01 scam warning beside the contacts [00 §2.14 Scam warning] and "Report a fake bot or channel", which opens SAF-02 with the CFG-07 `report_reason` code `impersonation`.

**Favourites, context, reports and privacy**

- **BR-24 Favourites.** Favourites need sign-in and form one list per account, identical on web and in the mini app, of at most `venue_finder.max_favourites_count` venues or registry entries, in the order added, with "Move to top". RSP-06 reads the list as preferred centres (OQ-4), APT-07 and APT-02 offer it first, and LCY-02 BR-22 takes its first item. A repeated tap is idempotent, concurrent toggles resolve to the last committed one, and the limit is checked at commit ("Remove a favourite to add another"); lowering the limit keeps existing lists and blocks additions until a list is below it. A guest's star opens sign-in and saves the favourite afterwards. A favourite that closes stays, marked "Closed" with alternatives, until the donor removes it; one archived, made non-public or made profile-only leaves the list with a one-line notice; an entry whose centre goes live is replaced by the centre's primary site (ONB-03 BR-6), or by the linked site for a unit entry. Favourites are deleted with the account (ACC-06); when USR-02 merges two accounts the lists combine, keeping the most recently added up to the limit.
- **BR-25 Request context.** Opened from REQ-04 "Donate near you" or a REQ-05 family invitation for a request in `request.active`, `request.partially_covered` or `request.covered`, or through an invitation also in `request.pending_moderation` or while the request is flagged `hidden_from_public`, the finder:
  - pins the request's current donation site (ONB-03 BR-10, a takeover site included) on top as "Site for this request", public or not (a linked context, ONB-03 BR-5 (c)); the card of a non-public site shows name, address, landmark, hours, intake hours (BR-31), notices and "Directions" and opens the request page instead of a venue page;
  - labels the venues of other connected centres "Can count for this request if the hospital agrees" (`OD-01` default) and "Other places" "Cannot be credited through Bedonor" ([02 §9.1.2] invariant 1);
  - passes the request or invitation context to the plan action, which APT-07 and APT-02 validate at commit;
  - shows no patient information.

  For a request in any other state the finder opens without a pin and reads "This request is no longer looking for donors". Crediting itself is decided by RSP-04 and MOD-02.
- **BR-26 Reports.** "Report wrong information" on venue pages and entries, and "A place is missing" in the finder and on PUB-03 area pages (PUB-03 BR-17), open S5 with a CFG-07 `venue_info_report` code (`wrong_hours`, `wrong_address_or_pin`, `phone_not_answering`, `closed`, `other`; `missing_place` from the finder and area pages) and an optional comment of up to 500 characters; for `missing_place` the person names the place and picks its district, and the device location is never attached. Guests and signed-in people may report. Each report opens a USR-06 ticket with the venue or area reference, reason, comment, locale and channel, and the reporter's account when signed in, which is never forwarded to the centre (ONB-02 BR-20 (a)). Support forwards site reports to the centre (ONB-02 BR-20) and links entry reports to CTR-01's re-check (CTR-01 BR-18). A report never changes venue data. SAF-03 throttles reports per device and account; a second report of the same venue and reason from the same account or device on the same day (Asia/Tashkent) is acknowledged without a new ticket.
- **BR-27 Personal layer and searches.** The finder and venue pages are identical for every viewer in a locale except the personal layer: the personal line and per-type dates (BR-19), the suggestion's personal dates (BR-14), the star and "Your next visit". The personal layer is never publicly cached, shared, printed or indexed, and finder views are never indexed (PUB-03 BR-5). Unmatched search texts are kept without identifiers for `geo.unmatched_query_retention_days` under SHD-01 BR-8, never those holding seven or more digits, an "@" or a web address; `platform_admin` turns recurring ones into SHD-01 aliases (SHD-01 BR-9).
- **BR-28 Mobile sessions (V1).** Public `mobile_session` events in `event.published` or `event.in_progress` starting within `walk_in_intent.planning_horizon_days` are listed as dated venues in their venue's district with date, hours and distance, appear under "Upcoming mobile sessions" on the designated site's page (ONB-03 BR-15) and open the GRW-05 event page; finished or cancelled sessions leave at once. A signed-in donor with the flag `first_time` who is older than `eligibility.age.first_time_max_years` sees "First-time donors of your age donate at fixed sites" on them while `eligibility.age.first_time_over_max_fixed_site_only` holds [01 §4.1] (CNF-19); APT-02, APT-07 and the physician enforce it. Before V1 sessions appear only as notices (BR-21).

**Ends, load time and replacement donors**

- **BR-29 Final page.** From the effective date of a permanent closure (ONB-03 BR-13), even while the site still waits in `site.active` for its last close-out, and while it is `site.closed`, the venue address shows S6: "Closed since DD.MM.YYYY", the public text of its CFG-07 `facility_status` code where the code has one (such as `closed_permanently`, `merged_into_other_site`, `facility_closed` or `merged_into_other_centre`; never internal-only codes [02 §1.6 R-3]), the successor first for a merge (the successor site, or the successor centre that CTR-01 BR-14 records), then the nearest connected venues and "Open the finder". S6 shows no hours, need levels, notices or plan actions. `site.archived` redirects as PUB-03 BR-19 sets; a site made non-public shows PUB-03's "This page is no longer available".
- **BR-30 Load time and degraded dependencies.** Open status, labels, notice validity and the suggestion are computed at load in Asia/Tashkent server time (PUB-03 BR-18); after `public_pages.open_page_refresh_minutes` an open page shows "Loaded at HH:MM" with "Refresh". When a dependency does not answer the page still renders: STK-02, every level unknown (BR-16); CNT-02, an empty banner slot; SHD-02 maps, the list only with "Map unavailable" while direction links still work; SHD-02 geocoder, SHD-01 names only with "Try a region or district name"; SHD-02 distances, area mode for the origin's district or region with "Distances are unavailable"; SCH-01 or APT-02 availability, "Book a time" without a time; DPR-02, no personal line.
- **BR-31 Donating for a patient.** Where CTR-05 lets the centre moderate requests, the venue page shows "Donating for a patient?" in PUB-03 BR-12's wording: the site's intake hours for replacement donors (ONB-05 BR-30; "During reception hours" when they are the same), its documents note, the centre's accepted groups ("Any blood group is accepted" for "Any group", ONB-05 BR-29) and the fixed sentence that donations join the general supply and that treatment follows clinical need whether or not donors come [03 §11], with links to PUB-02's replacement-donation article and to "Ask for donors" (REQ-01). It never names a patient or a request and never promises that the blood goes to a patient [00 §5.6 WR-10]; "Ask for donors" is hidden while the centre is `centre.suspended` or REQ-01 is disabled for the region (CFG-06).

**Configurable parameters.** The `venue_finder.*` names are new, proposed for a subsection of [02 §16] under [00 §5.5 RF-2] (OQ-5), seeded at deployment with these defaults and registered in CFG-03, which refuses out-of-range values (CFG-03 BR-28). A change applies from the next page load.

| Parameter | Unit | Default | Range | Who can change |
|---|---|---|---|---|
| `venue_finder.min_results_count` | count | 3 | 1-10 | `platform_admin` through CFG-03, maker and checker |
| `venue_finder.page_size` | count | 20 | 10-50 | As above |
| `venue_finder.evening_from_time` | time of day, Asia/Tashkent | 18:00 | 16:00-21:00 on a five-minute grid | As above |
| `venue_finder.closing_soon_minutes` | minutes | 60 | 15-180 | As above |
| `venue_finder.max_notices_shown` | count | 3 | 1-10 | As above |
| `venue_finder.profile_stale_after_days` | days | 180 | 60-730, always above `centre_profile.review_due_days` (ONB-02) | As above |
| `venue_finder.max_favourites_count` | count | 10 | 1-50 | As above |

Read, not owned: `walk_in_intent.planning_horizon_days` [02 §16.4]; `need_level.stale_after_hours` [02 §16.12]; `centre.suspension_grace_days`, `site.closure_review_days` [02 §16.7]; `donation_type.<token>.slot_minutes` and `donation_type.plasma.first_donation_slot_minutes` [01 §2.2]; `eligibility.age.first_time_max_years` and `eligibility.age.first_time_over_max_fixed_site_only` [01 §4.1]; `appointment.booking_window_days` and `appointment.min_lead_hours` (ONB-05 BR-12); `centre_profile.review_due_days` (ONB-02); `public_pages.open_page_refresh_minutes` (PUB-03); `geo.unmatched_query_retention_days` (SHD-01), which replaces the former `venue_finder.unmatched_query_retention_days`; the SHD-02 radius presets (OQ-8).

## 7. Data

**Venue data shown** (public unless noted; the named feature owns it)

| Field | Type | Required | Validation / allowed values | Notes (personal? visible to whom?) |
|---|---|---|---|---|
| Venue reference and kind | Site, registry entry (centre or unit), mobile session (V1) | Yes | ONB-03, CTR-01 or SHD-07 identifier; PUB-03 address and venue code | Stable link target; internal codes never in addresses (PUB-03 BR-2) |
| Names, centre, facility type, hospital of a department site | Text per locale; CTR-01 type; HOS-01 hospital | Yes | uz-Latn and ru required, uz-Cyrl derived by LOC-02 unless typed, en optional (ONB-02 BR-4, CTR-01 BR-5) | Organisation data |
| Address and landmark (mo'ljal) | Text per locale | Address yes | Address 5-200 characters; landmark up to 120 (ONB-02 BR-5) or 200 for entries (CTR-01 BR-10) | [03 §7], [03 U8] |
| District, region, coordinates | SHD-01 code, ISO 3166-2, WGS 84 | District yes; coordinates for sites | Inside Uzbekistan | Optional for entries |
| Weekly hours versions, last arrival | Per weekday 0-2 intervals HH:MM–HH:MM on a five-minute grid; HH:MM; effective-from date | Sites and visible entries | ONB-02 BR-6; CTR-01 BR-16 | At most one scheduled version per site |
| Dated exceptions and calendar | Date, intervals, last arrival, label, reason public text; day off, moved working day, observance, pattern, scope, estimated flag | — | SCH-01; CFG-03 BR-20 to BR-23 | Reason public text only, never staff notes |
| Holiday reception | Closed or open on public holidays | Sites | ONB-05 BR-16 | |
| States and public switch | `site` and `centre` states; on or off | Yes | [02 §9.1, §9.2]; ONB-03 BR-5 | Switch internal |
| Closures | Temporary: start, reopen date or none, `facility_status` code, public text; permanent: effective date, code, successor | When scheduled | ONB-03 BR-11 to BR-13 | Only codes with public text are shown [02 §1.6 R-3] |
| Walk-in policy versions | `walk_in_only`, `intent_and_walk_in`, `slots`, with effective date | Sites | ONB-05 BR-9, BR-10 | |
| Donation types, notes, visit lengths | SHD-03 codes; text up to 120 characters per locale; minutes | At least one for a plan action | WB, PL, PLT, RC1, RC2, GRN, MCA, never AUT; 15-240 minutes (SCH-01 BR-5) | SHD-03 BR-6 offer check |
| Flags | No local registration needed, step-free access, parking: yes, no or not stated | Default "not stated" | ONB-02 BR-11 | Relevance of the first unverified (OQ-2) |
| Notes and photos | Accessibility, transport and entrance notes up to 500 characters each per locale; images with alternative text | No | ONB-02 BR-12 | |
| Contacts | E.164 phones with labels; Telegram handle; email; website | A phone for sites (own or the centre's) and entries | ONB-02 BR-8, BR-9; CTR-01 BR-8 | A personal number only with its holder's consent |
| Notices | Type, scope, title, text, start, end; session block | No | ONB-02 BR-15 to BR-17 | Expired never shown |
| Need levels | `need_level` per group with last update | Where CTR-05 allows | [02 §14.1]; STK-02 | Counts never shown |
| Intake rules and need profile | Intake hours, documents note; accepted groups | Centres that moderate requests | ONB-05 BR-29, BR-30 | |
| Information updated; last checked | Date | System | ONB-02 BR-18 (a); CTR-01 BR-9 | Publisher or checker internal |
| Next free time | Date and time | Computed | SCH-01 through APT-02 (ONB-05 BR-12) | General availability, never counts |
| Wait estimate (V1) | Minutes | Computed | SCH-06, APT-08 | |

**Data APT-01 owns**

| Field | Type | Required | Validation / allowed values | Notes (personal? visible to whom?) |
|---|---|---|---|---|
| Favourite | Account, venue reference, added at, position | Yes | At most `venue_finder.max_favourites_count`; one per venue per account | Personal, ordinary; seen by the holder; read by RSP-06, APT-07, APT-02 and LCY-02 |
| Finder state | Area or venue reference, filters, sort, view | No | Never coordinates, an account-derived origin or account data (BR-12) | Page address and session |
| Guest's last area | Region, district or city code | No | SHD-01 code | Kept on the device only (SHD-01 A4) |
| Location refused | Flag | No | Session only | Device session only |
| Unmatched search text | Text, locale, script, surface, date | System | Up to 100 characters; never with seven or more digits, "@" or a web address | SHD-01's log (BR-27); `platform_admin` |
| Report | Venue or area reference, `venue_info_report` code, comment, locale, channel, reporter account or none | Reason yes | Comment up to 500 characters | Kept as a USR-06 ticket; the reporter is never shown to the centre |

**Reference and seeded data at MVP.** SHD-01 geography with centroids and aliases, including the romanisations Ташкент, Tashkent, Fergana, Bukhara, Karshi, Termez and Urgench and the Tashkent kvartal and massiv names; SHD-03 donation types; the CFG-03 calendar for this year and the next; the CFG-07 families `facility_status`, `venue_info_report` and `report_reason`; the CTR-01 seed of the RBTC and the 13 regional stations with weekday and Saturday hours, phones and station cities [03 §2, §3] (CTR-01 BR-23), so every region has entries on day one; HOS-01 hospitals with serving centres; the CNT-01 block `what-to-bring` and PUB-02 articles on need levels and replacement donation; the `venue_finder.*` defaults; the SHD-02 radius presets 5, 10, 15 and 25 km, assumed until SHD-02 is written (OQ-8); STK-02 display names as in [02 §14.1.1] (OQ-9).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Location refused or unavailable (Telegram Desktop, older clients, blocked browser permission) | BR-2 fallback; no repeat prompt in the session (BR-3) |
| E2 | Location outside Uzbekistan or less precise than the largest preset | Region list with the BR-2 message; no distances from abroad |
| E3 | Border areas (Toshkent viloyati beside Tashkent city) | Point mode ignores region borders (BR-4) |
| E4 | Pilot region without a connected centre or not enabled in CFG-06 | Entries with phones and hours plus the nearest connected venues elsewhere; planning line of BR-20; never an empty page |
| E5 | No coordinates; a station outside its regional capital (Toshkent viloyati's in Chirchiq); several venues at one address | BR-5; area membership by the site's own district, never the capital [03 §3] |
| E6 | Ambiguous names; script and spelling variants (Самарқанд, Самарканд, Samarkand; o', oʻ, o`); 2026 alphabet; Russian keyboard | Choice list and cross-script matching (BR-6, SHD-01 BR-8); both spellings accepted [03 U9] |
| E7 | Public holiday, moved working day, Ramadan evening session, holiday opening | BR-8 order; names from CFG-03, "expected" while estimated [03 U12] |
| E8 | Wrong device clock or time zone | Server time in Asia/Tashkent (BR-9) |
| E9 | Venue changed after the list loaded | The page shows the current state; APT-07 or APT-02 refuse at commit with "this is no longer possible" and the current status [02 §1.6 R-4] |
| E10 | Temporary closure without a reopen date | "Temporarily closed", excluded from every date filter and the suggestion; reviewed under `site.closure_review_days` [02 §16.7] |
| E11 | Old link or favourite to a closed or archived venue | S6 or the PUB-03 redirect; favourite marked or removed (BR-24, BR-29) |
| E12 | Stale need data, temporary closure or suspension | "No current information", never the last colour (BR-16; [02 §14.1.2] invariant 3) |
| E13 | Centre suspended while the facility keeps working | "Other places" with phones; existing plans follow `centre.suspension_grace_days` [02 §16.7] |
| E14 | Map provider or geocoder down, or quota exhausted | BR-30: list works, "Map unavailable", SHD-01 names only, direction links work |
| E15 | Deferred, self-deferred or age-limit donor; under-18 visitor; foreign number | BR-19 neutral line; actions route through ACC-01, which blocks under-18 registration and handles non-+998 numbers; pre-member accounts are LCY-05 (V2) |
| E16 | Favourites changed on web and in the mini app at once | One list; last committed toggle wins; limit checked at commit (BR-24) |
| E17 | Report spam, scraping, geocoder abuse | SAF-03 throttles reports, searches and geocoding per device and account; reports never change data (BR-26) |
| E18 | Look-alike accounts or fake numbers on shared screenshots | Only ONB-02 and CTR-01 contacts; official handles, scam warning and "Report a fake bot or channel" (BR-23) |
| E19 | Hospital department site not public | Not listed and no "Inside this hospital" result unless its unit entry is visible (BR-1, BR-7); still pinned in a request context (BR-25) |
| E20 | Mobile session cancelled or finished (V1) | Removed from the finder at once; GRW-05 shows the final state |
| E21 | Arrival after the last arrival time but before closing; lunch break | "No more arrivals today" or "Break · opens again at HH:MM"; not matched by "Open now" (BR-9) |
| E22 | Round-the-clock or overnight reception | "Open 24 hours"; an overnight pair of intervals is continuous (BR-8, BR-9) |
| E23 | Temporary closure scheduled for next week | Listed with its dates; closure dates excluded from date filters and the suggestion; plan actions skip them (BR-8, 5.4) |
| E24 | Permanent closure effective yesterday while the site waits in `site.active` for its last close-out | Not listed; its address shows S6 (BR-29) |
| E25 | Site merged into another site | S6 names the successor first (BR-29) |
| E26 | Walk-in policy change scheduled | "From DD.MM.YYYY: POLICY"; "How to come" and the suggestion use the policy in force on the date considered (BR-11, BR-14, BR-18) |
| E27 | New hours version scheduled | "New hours from DD.MM.YYYY"; each date uses its own version (BR-8, BR-10) |
| E28 | `slots` site without bookable capacity, or every time in the window taken | Walk-in note with "Directions" first (BR-18); the suggestion uses the next reception start (BR-14) |
| E29 | `intent_and_walk_in` site at its daily intent cap (ONB-05 BR-14) | Nothing changes in APT-01, because walk-ins are always accepted; APT-07 refuses an intent for that date in its own words |
| E30 | Page left open for hours | "Loaded at HH:MM" and "Refresh" (BR-30) |
| E31 | STK-02, CNT-02, SCH-01 or DPR-02 not answering | BR-30 fallbacks; nothing shows zero or a stale colour |
| E32 | Public switch turned off after the site had a page | Not listed; "This page is no longer available"; favourites leave with a notice; a request context still pins it (BR-24, BR-25) |
| E33 | Registry entry goes live, is hidden for a temporary closure (CTR-01 BR-16) or is archived as a duplicate | Going live: the favourite becomes the centre's primary site; hidden: the entry leaves listings and favourites with a notice; archived: it leaves both; addresses and codes follow PUB-03 BR-19 and BR-21 (BR-24) |
| E34 | Request fulfilled, rejected or ended, or hidden from public, while a relative opens the finder | No pin and "This request is no longer looking for donors"; invitations keep the pin while the request is live but hidden (BR-25) |
| E35 | Request's donation site temporarily closed and replaced by a takeover site | The pin shows the current donation site with its closure line (ONB-03 BR-10 (e)); other connected venues can count with the hospital's consent (`OD-01`) |
| E36 | Deferral recorded but not yet told to the donor (class C before staff contact) | The personal line keeps the wording computed without it (BR-19; LCY-02 BR-5); planning attempts get APT-07's or APT-02's neutral "Please contact your centre" |
| E37 | Centre-tightened interval at one centre (ONB-05 BR-23) | "At CENTRE from DD.MM.YYYY" on that centre's venue pages only (BR-19) |
| E38 | Signed-in account without a donor profile; `account.suspended` | Without a profile there is no personal line and the plan action leads to APT-07's or APT-02's profile step; a suspended account sees the same public page and APT-07 or APT-02 refuse its plans under USR-04 (PUB-03 AC-7) |
| E39 | Duplicate accounts merged (USR-02) or account deleted (ACC-06) | Favourites combine up to the limit, most recent first, or are deleted (BR-24) |
| E40 | Donor's home district retired without a successor (DPR-01 BR-15) | The origin falls back to the region centroid (BR-2) |
| E41 | Phone number, email or link typed into the search | Neither geocoded nor logged; "Search by place, venue or hospital name" (BR-6, BR-27) |
| E42 | Venue code typed with Cyrillic look-alikes | Opens the venue (BR-6; BOT-01 BR-28) |
| E43 | Hospital whose serving centre is not connected | Its entry plus the fallback centre's venues; never an empty answer (BR-7) |
| E44 | Centre with sites in two regions; a site outside its centre's region (ONB-02 BR-5 (e)) | Each site lives in its own district's area and uses its own region's CFG-06 enablement and banners (BR-4, BR-15, BR-20) |
| E45 | Content missing in Russian or uz-Cyrl | Fallback chain marked "Shown in LANGUAGE"; derived uz-Cyrl as LOC-02 produces it (BR-21, section 11) |
| E46 | Next year's CFG-03 calendar not yet approved | Recurring and estimated entries apply (CFG-03 BR-23), labelled "expected" |
| E47 | `venue_finder.max_favourites_count` lowered below a donor's count | Existing favourites stay; additions are blocked until below the limit (BR-24) |
| E48 | Donation type disabled or withdrawn at a site while its page is open | Gone at the next load; APT-07 and APT-02 refuse at commit (SHD-03 BR-6) |
| E49 | A shared finder link opened by someone else | Opens with the sender's area and filters at the recipient's own origin; nothing of the sender (BR-12) |

**Offline and low-literacy** [00 §5.2]
- **OL-1 No connection.** The finder needs a connection and caches nothing personal. The APT-07 and APT-02 confirmations in the chat, a shared venue card, the print view and the PUB-03 QR sheet at the door keep the address, landmark, phones and venue code readable offline.
- **OL-2 No smartphone.** Relatives open or print the page for elders; staff give hours by phone; the desk takes walk-ins and creates intents or bookings (SCH-03); proxy profiles from V1 (DPR-09).
- **OL-3 Shared phone.** Only the personal layer is personal, and it never names a group, deferral, reason or end date (BR-12, BR-19); favourites reveal only places; the PIN lock protects the app (ACC-05).
- **OL-4 Low literacy.** Icons with words, never colour alone; one primary action per venue; short labels ("Open now · arrive by 16:00"); "Call" in one tap; plain-language variants from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); search works across scripts and both alphabets.
- **OL-6 Data cost.** Text first; no map tiles until a phone user opens the map; no photos in lists; page photos load after the text; results paged by `venue_finder.page_size`; reduced-data mode from V1 (PUB-06).

## 9. Notifications and integrations

APT-01 sends no budgeted message, reminder or alert, and no message to a guest. Cards, pages and the print view are `public` content that is rendered, not sent. Cascades override every message (MS-6).

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Notes |
|---|---|---|---|---|---|---|---|
| Venue code preview | A venue code typed, scanned or started in the bot | That chat | `public` | T | Bot | At once; invalid codes throttled by `bot.invalid_code_limit_per_hour` (BOT-01 BR-28) | BOT-01's template (BOT-01 BR-26, BR-27) with "Open"; official-handle footer [00 §5.1 MS-7] |
| Report acknowledgement | A report sent while signed in with a linked chat | The reporter | `personal` | T | Bot; inbox from V1 (NTF-04) | Once per ticket; none for a repeat report the same day (BR-26) | USR-06's template: ticket number; guests see the number on screen only, as no verified destination exists [00 §5.1 MS-5] |
| Venue share card | The person taps "Share" | A chat or app the person chooses | `public` | Not a platform send | Telegram share, system share, copied link | — | Venue name, centre, address, landmark and link in the sharer's locale (PUB-03 BR-24 hint); no hours, status, need levels or account data, which would freeze in the chat |
| Nearest venues (V1, BOT-03) | The person shares a location or types a place in the bot | That chat | `personal` | T | Bot | At once; SAF-03 throttling | BOT-03's template with BR-4 to BR-16 content; it implies the person's location, which is never logged |

**Calls:** SHD-01, SHD-02, SHD-03, ONB-02, ONB-03, ONB-05, STK-02, SCH-01, APT-02 (offer of free times), CFG-03, CFG-06, CFG-07, CTR-01, CTR-05, HOS-01, CNT-01, CNT-02, LOC-01 to LOC-03, PUB-02, PUB-03 (addresses and codes), DPR-01, DPR-02, RSP-06, RUL-02, LCY-02 (status screen), REQ-04 and REQ-05 (context), USR-06, SAF-01, SAF-02, SAF-03, ACC-01, ACC-02, BOT-04; from V1 SCH-05, GRW-05, APT-08, OUT-03, CNT-03, DEF-06, LOC-04. **Called by:** PUB-01, PUB-03, DPR-02, APT-07, APT-02 and APT-04 (venue choice and alternatives, ONB-03 BR-9 (d)), REQ-04, REQ-05, RSP-02, LCY-02, ELG-01, CNT-02, BOT-01, BOT-04; from V1 BOT-03, PUB-05, CNT-03, ELG-03.

## 10. Permissions and privacy

| Capability | Who | Source |
|---|---|---|
| Read the finder, venue pages, entries and the print view | Everyone | [00 §4.6 M01] |
| Favourites | The account holder, own list only | Own-account rights [00 §4.1] rule 9 |
| Personal line and per-type dates | The data subject, signed in | DPR-02; LCY-02 BR-7 |
| Report wrong information or a missing place | Anyone; signed-in reporters linked to the ticket | Own-account rights; USR-06 |
| Plan or book | Through APT-07 and APT-02 | M06 |
| Edit what the pages show | The owning features | M38 (ONB-02 to ONB-05), M34 (STK-02); CTR-01, CTR-05 and CFG-06 by `platform_admin` |
| Read and forward report tickets | `support_agent` | M42 (USR-06) |
| Decide impersonation reports | `platform_moderator` | M44 (SAF-02, TRS-01) |

CTR-05 caps and CFG-06 switches override every grant [00 §4.7 SG-7].

**Data and legal basis** [00 §5.4 LC-8] under the Personal Data Law ZRU-547 (2019), operators as `OD-14` assigns them:

| Data | Class | Legal basis | Operator and processors | Retention |
|---|---|---|---|---|
| Venue data and public contacts | Organisation data; a staff member's own number or email only where ONB-02 published it with consent | Publication by the centre under the platform terms (PRA-03; ONB-02 section 10); entries from official sources (CTR-01 BR-9) | Centre for content; platform for publication and entries | While published; history in the owning features |
| Device location | Personal, transient | Consent through the device permission after Bedonor's explanation (ZRU-547 Art. 21 [00 §2.12 Consent]), withdrawn by refusing or revoking it | Platform; the map provider as processor when the map shows the area | Not stored (BR-3) |
| Favourites; a guest's last area | Personal, ordinary | Ordinary-data consent at registration (PRV-01) for favourites; the guest's area never leaves the device | Platform | Until removed or deleted with the account (ACC-06); the device area until cleared |
| Personal line and per-type dates | Derived from the donor's own status; may imply medical status without stating it | The consent tier under which PRV-01 holds the record: ordinary-data consent for self-reported inputs, health-data consent for centre-recorded donations and deferrals (`OD-09`); shown only to the data subject | Platform for display; centres remain operators of medical records | Computed at load; not stored by APT-01 |
| Unmatched search text | Not linked to a person | None needed without identifiers; texts that could hold contact data are never kept (BR-27) | Platform | `geo.unmatched_query_retention_days` (SHD-01) |
| Report | Personal when signed in; the comment may hold personal data | The reporter's consent at sending (ZRU-547 Art. 21) | Platform (USR-06), which removes the reporter's data before forwarding (ONB-02 BR-20) | With the USR-06 ticket |

**Medical secrecy.** Blood groups, deferral reasons and dates, and results are never shown; the personal line states no medical fact, appears only to the data subject behind sign-in and the app PIN (ACC-05) and is never cached publicly, shared or printed (BR-27), which keeps medical secrecy under Health Law 265-I Art. 45. **Audit.** Public reads, favourites and searches write no PRV-03 entries, since no staff member reads another person's data; USR-06 audits support reads of a reporter's identity (PRV-03); venue, entry, capability, flag and `venue_finder.*` changes are audited by their owners [02 §1.6 R-2].

## 11. Localization and regional notes

- Names, addresses, landmarks, notices, notes and type notes in uz-Latn, uz-Cyrl and ru through LOC-03; uz-Cyrl derived by LOC-02 when only Latin was typed; Russian names typed, never transliterated (ONB-02 BR-4); missing content follows `loc.fallback_chain.<locale>` marked "Shown in LANGUAGE" (PUB-03 BR-4); donor English and Karakalpak from V1 (LOC-04), offered first in Qoraqalpog'iston Respublikasi; script is never inferred from region (LOC-01 BR-5).
- Search accepts every apostrophe form, both scripts, 1995 and 2026 spellings [03 U9], Russian-keyboard Cyrillic and romanisations as SHD-01 aliases; Tashkent kvartal and massiv names are searchable [03 U8].
- Phones as +998 90 123 45 67, stored in E.164 [00 §5.6 WR-6]; dates DD.MM.YYYY, 24-hour times, weeks from Monday, "Tashkent time" in the hours block; distances with a decimal comma in uz and ru ("3,2 km") and a point in en (LOC-01 BR-15, BR-16) [03 §9; 03 U11].
- Region names per [03 §3], Cyrillic spellings unverified [03 U4]; a station city is never derived from a capital.
- Holiday names from CFG-03 in each locale; Ramadan and hayit dates "expected" until announced [03 U12]; Ramadan evening sessions are labelled exceptions that count as evening hours [03 §13].
- Blood groups in LOC-01 BR-18 compact notation ("O(I)+", "0(I)−" in uz-Cyrl and ru); name sorting by LOC-01 BR-14.
- Map labels follow the provider (`OD-11`); Bedonor's cards, pins, chips and labels follow the interface language.
- Working labels, final through LOC-03: "Where to donate" (Qayerda qon topshirish mumkin / Где сдать кровь), "Near me" (Yaqinimda / Рядом со мной), "I plan to come" ("Kelaman" / «Я приду»), "Book a time" (Qabulga yozilish / Записаться), "No more arrivals today" (Bugungi qabul tugadi / Приём на сегодня окончен).

## 12. Analytics and success metrics

**Events** (never with coordinates, search text or account identifiers): `finder_opened` (entry point, channel, guest or donor, origin type); `search_submitted` (match type: code, place, venue, hospital, address, geocoded, none, refused); `filter_changed` (filter key); `view_toggled`; `radius_widened` (preset step); `suggestion_shown`; `suggestion_opened`; `venue_opened` (source, rank, kind); `venue_action` (plan, book, directions with provider, call, share, print, favourite on or off, report, fake-bot report); `request_context_opened` (pinned site public or not); `location_prompt` (granted, refused, unavailable, outside Uzbekistan, imprecise); `dependency_fallback` (which dependency); `zero_results` (filter keys, region); `stale_warning_shown` (kind).

**KPIs:** G1 to G4; median time from finder to venue page below 30 seconds; share of intents and bookings whose venue came from the finder; venue pages carrying the stale warning below 5% per region (shared with ONB-02 G2; CTR-03 from V1); share of venue views where every group shows "No current information" (STK-02 data quality); results visible within 3 seconds for 75% of searches on mobile networks; reports per 1,000 venue views by reason; location refusal rate after the explanation line.

## 13. Acceptance criteria

| AC | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, E19 | An active centre with two public sites, a draft site and a non-public department site; a suspended centre's public site; a listed station with a visible entry; a visible department unit entry of an unconnected parent; a profile-only plasma centre | A guest searches the region | Both public sites show under "Venues"; the suspended site and both entries under "Other places" with "Not taking bookings through Bedonor at the moment" or "Not yet connected to Bedonor"; the draft, the non-public department and the plasma centre do not show |
| AC-2 | BR-2, BR-3, E1, E2 | A signed-in donor with an active RSP-06 temporary location | The finder opens; "Near me" is refused and tapped again; in a new session a location abroad is granted | The chip names the temporary location; no prompt appears before the first tap or after the refusal, the second tap opening the region list; abroad shows "You appear to be outside Uzbekistan" and the region list; nothing is stored or logged |
| AC-3 | BR-2, E40 | A guest who chose Samarqand viloyati yesterday on this device; a donor whose DPR-01 district was retired without a successor | Each opens the finder | The guest's finder opens in area mode for Samarqand viloyati; the donor's origin is the region centroid with "about" distances |
| AC-4 | BR-4, E3, E4 | At point A the smallest preset holds one connected venue and the next preset four, two across a region border; at point B none lies within the largest preset; `venue_finder.min_results_count` is 3 | Point searches run at A and B; at A the smallest preset is then picked by hand | A returns the four venues of the second preset on both sides of the border; the picked preset shows one venue and "Search up to N km"; B lists three connected venues under "Nearest venues further away" with their regions and the local entries under "Other places" |
| AC-5 | BR-4, E5, E44 | The Toshkent viloyati station seated in Chirchiq; a centre with a site in another region | Area searches run for Toshkent viloyati and for both regions | The station appears by its own district, never by the capital; each site of the two-region centre appears only in its own district's area |
| AC-6 | BR-4 | An area without a connected venue | It is searched | "Other places" plus "Nearest places on Bedonor" with `venue_finder.min_results_count` venues nearest its centroid, labelled with their regions |
| AC-7 | BR-5, E5 | A centroid origin; an entry without coordinates; two venues at one address | Results render | Distances read "about 3,2 km" and "about 14 km"; the entry shows "Distance unknown", sorts last in its group and has no pin; the two pins cluster and spread on tap |
| AC-8 | BR-6, E6, E42 | Venues in Samarqand; a valid venue code | "Самарканд", "samarkand", "Samarqand", "Toshkent", "Farg`ona" and the code typed with Cyrillic look-alikes are entered | The first three give the same matches; "Toshkent" offers its three units; "Farg`ona" equals "Farg'ona"; the code opens its venue page |
| AC-9 | BR-6, BR-27, E41 | A text matching nothing; "+998 90 123 45 67"; "qonber@mail.uz" | Each is submitted | The first is geocoded within Uzbekistan without identifiers or gives "No place found", and is kept without identifiers for `geo.unmatched_query_retention_days`; the phone and the email are neither geocoded nor kept and read "Search by place, venue or hospital name" |
| AC-10 | BR-7, E43 | Hospital H with a public department site and a connected serving centre; hospital K whose serving centre is only listed and whose requests HOS-01 routes to a fallback centre | Both names are searched | H shows its site "Inside this hospital" and the serving centre's venues "Serves this hospital"; K shows the serving centre's entry and the fallback centre's venues "Takes requests for this hospital"; no department or patient detail appears |
| AC-11 | BR-8, BR-10, E7, E27, E46 | Monday-to-Saturday hours; 21.03 a CFG-03 day off for the six-day pattern in the site's region; the site closed on public holidays; a moved working day worked as Monday; a SCH-01 Ramadan evening exception; a new hours version effective in ten days; Qurbon hayit estimated | The page is viewed on 21.03 | "Closed today: Navro'z" with the next opening; the moved day carries Monday's hours; the exception, the holiday marked "expected" and "New hours from DD.MM.YYYY" appear under "Changes to the usual hours"; dates after the version use the new hours |
| AC-12 | BR-8 | The same site set to "Open on public holidays" | 21.03 is viewed | That weekday's hours apply and no "Closed today" label shows |
| AC-13 | BR-9, BR-11, E8, E21 | Intervals 09:00–12:00 and 13:00–16:00, last arrival 15:00, `venue_finder.closing_soon_minutes` 60, a device clock in another time zone | The card renders at 10:00, 11:30, 12:30, 14:20 and 15:30 Tashkent time | "Open now · arrive by 12:00"; "Closing soon · arrive by 12:00"; "Break · opens again at 13:00"; "Closing soon · arrive by 15:00"; "No more arrivals today" with the next opening; "Open now" matches at 10:00, 11:30 and 14:20 only |
| AC-14 | BR-8, BR-9, E22 | A site open 00:00–23:59 every day; a site open 20:00–23:59 and 00:00–06:00 | Both cards render at 23:00 | "Open 24 hours"; "Open now · arrive by 06:00 tomorrow" |
| AC-15 | BR-11, BR-12, E49 | Venues flagged "yes", "no" and "not stated" for no local registration; a donor with a recorded group; a view shared by another person | The flag filter is set; the donor opens "Group needed" and picks B−; the shared link is opened | Only "yes" remains; no group was pre-selected; only venues where B− is `critical` or `needed` remain; the link carries area and filters but no coordinates, origin or account data, and opens at the recipient's own origin |
| AC-16 | BR-11 | An area where no venue says "yes" for step-free access | The finder opens | The step-free filter is not offered |
| AC-17 | BR-11, BR-18, E26 | A site moving from `intent_and_walk_in` to `slots` in five days | "Book a time" is chosen under "How to come" with "Open on a date" six days ahead, then today | The site matches the later date and not today; its page shows "From DD.MM.YYYY: Book a time" |
| AC-18 | BR-13 | Area mode with a venue open now, one opening tomorrow, one temporarily closed and two entries | Results render | Open venue, tomorrow's venue, the temporarily closed venue, then the entries by name |
| AC-19 | BR-14, BR-19 | Point mode; a suspended centre's site at 1 km; walk-in venues open now at 2 km and 6 km; a `slots` venue at 1 km with its first free time tomorrow at 09:20; a donor whose whole-blood date is next Monday | The suggestion is computed for a guest and for the donor | The guest gets the 2 km venue, "Walk in", "Now"; the donor's suggestion starts next Monday or later; the suspended site is never a candidate |
| AC-20 | BR-14, BR-18, E28 | A `slots` venue open now with no free time in its booking window | The suggestion and the page render | The suggestion treats it as "Walk in" from now; the page reads "No free times in the next N days: you can walk in during reception hours" with "Directions" first and "Book a time" second |
| AC-21 | BR-14 | A donor whose headline is `donor_status.temporarily_deferred` | The finder opens in point mode | No "Soonest nearby" card shows |
| AC-22 | BR-15, E44 | A regional CNT-02 item for Samarqand viloyati and a national item | A donor with a Samarqand origin, a Navoiy venue page and the region list are viewed | The finder shows both items; the Navoiy page and the region list show only the national one |
| AC-23 | BR-16, E12, E31 | Site 1 with O− critical, A+ needed, the others sufficient; site 2 with stock older than `need_level.stale_after_hours`; site 3 with four groups sufficient and four unknown; STK-02 not answering for site 4; a facility without a public need indicator | Pages and cards render | Groups listed O−, O+, A−, A+, B−, B+, AB−, AB+; site 1 "Needed: O− (especially needed), A+"; sites 2 and 4 "No current need information" with neutral "No current information" lines; site 3 "No group is marked as needed at the moment"; no need block for the facility; no counts or "rare" label anywhere |
| AC-24 | BR-17, E48 | A site offering WB, PL and PLT without its own slot lengths, GRN enabled, a PL note, AUT recorded there | The page renders; then PLT is disabled in ONB-05 and the page reloads | Lengths from `donation_type.whole_blood.slot_minutes`, `donation_type.plasma.slot_minutes` with "First plasma visit" from `donation_type.plasma.first_donation_slot_minutes`, and `donation_type.platelets.slot_minutes`; PL shows its note; PLT carries the qualification note; GRN "Arranged by the centre" without a plan action; no AUT; generic ideal-group lines; after reload PLT is gone |
| AC-25 | BR-18, BR-20 | One site per walk-in policy; APT-07 enabled and APT-02 disabled in CFG-06 for the region | Pages render | `walk_in_only`: "Directions"; `intent_and_walk_in`: "I plan to come" opens APT-07 with venue and type preselected; `slots`: "Planning through Bedonor is not yet available here: you can donate during reception hours" with phones and "Directions"; favourites and reports still work |
| AC-26 | BR-19, E15, E36 | Donors in `eligible` with plasma still waiting, `waiting_period` with `soft_dates`, told `temporarily_deferred`, told `permanently_deferred`, `age_limit_reached`; an `eligible` donor with an untold class C deferral; a guest aged 17 | Each opens a venue page offering WB and PL; the guest taps "I plan to come" | "You can plan a visit from today" with "Plasma from DD.MM.YYYY"; dates with "based on what you told us; the centre checks on the day"; both deferred donors see only "Open your donation status", no date, reason or deferral word, with actions present; the thank-you line without actions; the untold donor sees "You can plan a visit from today"; the guest reaches ACC-01, which refuses under-18 registration |
| AC-27 | BR-19, E37 | A centre that lengthened the whole-blood interval (ONB-05 BR-23); a donor whose national date is 10.11.2026 and centre date 24.11.2026 | The donor opens that centre's venue page and another centre's | "At CENTRE from 24.11.2026" on the first; "from 10.11.2026" on the second |
| AC-28 | BR-19, E38 | A signed-in requester without a donor profile; a donor with the flag `age_approval_needed` | Each opens a venue page | No personal line for the requester, whose plan action leads to APT-07's profile step; the donor sees "Physician approval at the desk" |
| AC-29 | BR-21, BR-22, BR-23, E18, E45 | An expired notice, four live notices, one without ru text, and a closure notice; a site without its own phone; coordinates; "Information updated" older than `venue_finder.profile_stale_after_days` | A ru reader opens the page and taps "Directions" | The closure notice first, then three notices newest first with "Show all", the untranslated one shown in the next language of `loc.fallback_chain.ru` and marked "Shown in LANGUAGE"; the centre's primary phone with its label; three direction links, the `OD-11` provider first, carrying only coordinates and name; stale warning, official handles, scam warning and "Report a fake bot or channel" shown |
| AC-30 | BR-23 | An entry last checked longer ago than `venue_finder.profile_stale_after_days` | Its page renders | "Not yet connected to Bedonor", "Information from public sources, checked DD.MM.YYYY", "Please call before you go" and the stale warning; no plan action, need block or notices |
| AC-31 | BR-24, E11, E16, E33, E47 | A donor at `venue_finder.max_favourites_count`; a guest; favourites now `site.closed`, `site.archived` and non-public, and an entry whose centre went live | The donor stars a venue in the mini app; the guest taps a star; the donor opens favourites on the web; the limit is then lowered by two | The donor must remove one first; the guest signs in and the favourite saves; the web list equals the mini app's; "Closed" shows alternatives; the archived and non-public ones are gone with a notice; the entry is replaced by the primary site; after lowering, every favourite stays and adding is refused |
| AC-32 | BR-24, E39 | Two accounts with seven and six favourites and a limit of 10 | USR-02 merges them | The surviving list holds the ten most recently added |
| AC-33 | BR-25, E35 | An invitee in Namangan; an active request whose donation site in Tashkent is a non-public department, temporarily closed with a takeover site | "Donate near you" is opened | The takeover site is pinned as "Site for this request" with address, hours, intake hours and a link to the request page; nearby connected venues read "Can count for this request if the hospital agrees"; "Other places" read "Cannot be credited through Bedonor"; no patient data; "I plan to come" carries the context |
| AC-34 | BR-25, E34 | A request now `request.fulfilled`; another live but flagged `hidden_from_public` | The final page's "Donate near you" and an invitation link to the second are opened | The first opens the normal finder with "This request is no longer looking for donors"; the second pins its donation site |
| AC-35 | BR-26, E17 | A guest reporting wrong hours twice the same day; a donor with a linked chat reporting a missing place from the finder | Reports are sent | One USR-06 ticket for the guest, the second report acknowledged without a new ticket; one `missing_place` ticket with the chosen district and a bot acknowledgement for the donor; venue data unchanged; reports beyond the SAF-03 limit refused |
| AC-36 | BR-27 | A signed-in donor | They share, print and copy a venue page, and a public cache serves it | None carries the personal line, per-type dates, favourites or "Your next visit" |
| AC-37 | 5.4, BR-8, E9, E10, E13, E23 | A site with a temporary closure scheduled from next Monday until 30.11.2026; a site `temporarily_closed` without a reopen date; a suspended centre's site; a page loaded before a closure was committed | Date filters inside and after the closures are set; "I plan to come" is tapped on the stale page | The first shows "Temporarily closed from DD.MM.YYYY until 30.11.2026", excluded inside and included after; the second reads "Temporarily closed", is excluded from every date filter and the suggestion, with neutral levels; the suspended site reads "Not taking bookings through Bedonor at the moment"; APT-07 answers "this is no longer possible" with the current status |
| AC-38 | BR-29, E24, E25 | A site closed with `merged_into_other_site` effective yesterday, still in `site.active` while its close-out is pending | The finder and the site's address are opened | Absent from results and the suggestion; the address shows "Closed since DD.MM.YYYY", the merge text, the successor first and the nearest venues, without hours or actions |
| AC-39 | BR-30, E14, E30, E31 | The map provider down; the geocoder down; SHD-02 distances down; CNT-02 not answering; a page left open longer than `public_pages.open_page_refresh_minutes` | The finder and a venue page are used | The list with "Map unavailable" and working direction links; free text matches SHD-01 names only; area mode with "Distances are unavailable"; an empty banner slot; "Loaded at HH:MM" with "Refresh" |
| AC-40 | BR-31 | A centre that moderates requests with a site taking relatives 08:00–11:00 and "Any group"; a suspended centre | Pages render | "Donating for a patient?" shows the intake hours, the documents note, "Any blood group is accepted", the general-supply sentence and the links; for the suspended centre "Ask for donors" is hidden |
| AC-41 | BR-28, E20 (V1) | Public, private and cancelled mobile sessions next week; a first-time donor older than `eligibility.age.first_time_max_years` | Sessions are listed | Only the public one shows, with date, hours and the fixed-site note for that donor, opening the GRW-05 page; the cancelled one is gone at once |
| AC-42 | BR-21, BR-28 (MVP) | A live ONB-02 mobile-session notice for next Thursday at a university | The designated site's page renders and the finder is searched | The notice shows its date, hours, venue name, address and fixed lines; the session is not a finder result |
| AC-43 | BR-20, E4 | A region not enabled in CFG-06 | A guest searches it | Venues and entries list with hours and phones; the action panel reads "Planning through Bedonor is not yet available here"; favourites and reports work |
| AC-44 | E29 | An `intent_and_walk_in` site at its daily intent cap today | The page renders | Status and actions are unchanged; APT-07 answers for that date in its own words |
| AC-45 | BR-25, E32 | A public site switched to non-public after it had a page, which is a request's donation site | Its old link and the request's "Donate near you" are opened | The link shows "This page is no longer available" with the nearest places; the request context still pins the site |
| AC-46 | 5.1, BR-6 | A venue code started in the bot by a linked donor | "Open" is tapped in the preview | The venue page opens in the mini app with the personal layer |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-11` | Map tiles, geocoding, first direction link | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | Product | Coordinates and address text only; three direction links (BR-22); the list works without the map (BR-30) |
| `OD-04` | Listing and need levels of private plasma centres | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Read from the CTR-05 policy (BR-1, BR-16) |
| `OD-14` | Operators of favourites, searches and reports; the map provider as processor | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| `OD-01` | "Can count for this request" labels in a request context | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / Republican Blood Transfusion Center | Labels read the policy; crediting stays with RSP-04 and MOD-02 (BR-25) |
| `OD-09` | Legal basis of the personal line | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Reads PRV-01's consent state; the line states no medical fact (BR-19) |
| CNF-02 | Visit lengths | `donation_type.<token>.slot_minutes` and `donation_type.plasma.first_donation_slot_minutes` [01 §2.2] | RBTC | Parameters; SCH-01 site values override (BR-17) |
| CNF-19 | Fixed-site note for older first-time donors (V1) | `eligibility.age.first_time_over_max_fixed_site_only` holds | RBTC | Parameter (BR-28) |
| CNF-50 | "Rare" group labels | No "rare" labels by frequency until the distribution is supplied | RBTC | BR-16 shows none |
| [02 §17] OI-17 | Freshness of need levels | `need_level.stale_after_hours` [02 §16.12] | STK-02 with OUT-03, CNT-03, CNT-05, NTF-05 | Parameter |
| [02 §17] OI-23 (V1) | Floor of `needed` during a shortage | Floor applies | STK-02 with OUT-03 | Read from STK-02 |

Product questions (OQ-3 and OQ-7 of the previous draft are settled: ONB-02 BR-6 (b), BR-11 and BR-12 capture last arrival times, flags and notes, and CFG-07 accepted `venue_info_report`):

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| OQ-1 | Who owns the venue page, APT-01 or PUB-03? | Settled and adopted by PUB-03: APT-01 owns the venue card (S2), the venue page content and actions (S3) and the site's final page (S6); PUB-03 owns addresses, indexing, previews, codes, sheets, centre pages and area pages | Lead product manager |
| OQ-2 | Do stations refuse donors without local residence registration, so that the filter matters (unverified)? | Keep the tri-state flag, "not stated" by default, offered as a filter only where a venue says "yes" (BR-11); asked together with ONB-02 Q-6 | RBTC |
| OQ-4 | Are favourites RSP-06's preferred centres, and should "Favourite venue" join [00 §2.6]? | One ordered list per account read by RSP-06; glossary row proposed under [00 §1.5] | Lead product manager with the RSP-06 author |
| OQ-5 | Where do the `venue_finder.*` parameters live? | A subsection of [02 §16], registered in CFG-03 with the units and ranges of section 6 | Lead product manager (owner of 02) |
| OQ-6 | Should donors who favourited a venue be told of its closure or new hours? | No message at MVP, since plans are covered by SCH-04 and ONB-02 BR-22; revisit at V1 as an NTF-02 purpose inside the SHD-08 contact budget | Product |
| OQ-8 | SHD-02 is not yet written: which radius presets apply? | 5, 10, 15 and 25 km in ascending order; a device location less precise than the largest preset counts as unavailable (BR-2) | SHD-02 author |
| OQ-9 | STK-02 is not yet written: which public names do need levels carry? | The display names of [02 §14.1.1], with "especially needed" for critical in summaries (PUB-03 BR-11) and "No current information" for unknown | STK-02 author |
| OQ-10 | Should BOT-01's menus get a "Where to donate" button? | Yes, proposed to BOT-01 for both menus, opening the finder in the mini app; until then "Look around first", "Open Bedonor" and venue codes lead there | BOT-01 author |
| OQ-11 | Should "Soonest nearby" also appear in area mode? | No at MVP: area mode already sorts by "Open soonest" | Product |
| OQ-12 | For a hospital whose serving centre is not connected, is "Takes requests for this hospital" the right label for the fallback centre's venues? | Yes, until HOS-01 is written | HOS-01 author |
