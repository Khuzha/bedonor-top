# SHD-02 — Maps, geocoding and distance search

| Field | Value |
|---|---|
| Feature ID | SHD-02 |
| Portal | Platform (cross-cutting) |
| Area | Shared Domain Objects and Reference Data |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-01 |
| Related | Built on it: RSP-01, APT-01, ONB-02, SCH-05 (V1), OPS-03 (V1). Also: ONB-03, CTR-01, HOS-01, PUB-03, REQ-04, RSP-05, RSP-06, DPR-01, STK-02, LCY-02, NTF-05, OUT-01, OUT-02, APT-04, APT-07, BOT-01, BOT-02, BOT-04, LOC-01, LOC-03, CFG-03, CFG-06, SAF-03, PRA-01, PRV-01, PRV-03, NTF-01, NTF-03, USR-06; V1: BOT-03, SCH-07, DRV-07, RPT-03, LCY-04, LOC-04, PUB-06, PRV-04, GRW-08; V2: BOT-06, GRW-10 |

## 1. Summary

SHD-02 is the single owner of where places are and how far apart things are. It draws maps of places, turns addresses, typed coordinates and pasted map links into pins, answers free-text place searches that SHD-01 names do not match, measures straight-line distances under one precision and display rule, holds the radius presets (`geo.radius_presets_km`) and the widening ladder that the venue finder, matching and request alerts share, answers nearest-place queries, proposes districts from a device location, and builds the "Directions" links that hand a person over to Yandex Maps, Google Maps or 2GIS. One map provider serves the platform at MVP under `OD-11` and a fallback follows at V1 (OPS-03); Bedonor keeps only coordinates and address text, never provider identifiers [03 §7], so a provider can be replaced without touching data, and a person's location is used for the search they start and never kept. It serves donors and guests looking for a venue [00 §2.6 Venue] near them [00 P1, P2], relatives finding a request's donation site at night [00 P3], desk staff giving directions [00 P6], directors placing their sites' pins [00 P8] and the platform administrator who runs the provider [00 P9]. NHS Give Blood finds the nearest centre by postcode or geolocation and embeds Google Maps on venue pages; eRaktKosh sorts the blood centres it lists by distance with call and navigate buttons and lets location be switched off; a 2025 proximity prototype lets hospital staff pick radius presets of 5 to 25 km measured with the haversine formula; Simply Blood searches within 5 km and broadcasts within 10 km (research: nhs-give-blood, matching-platforms). None of them deals with two scripts, landmark-based addresses or a provider chosen for regional coverage in a market where Google serves 65.3% of sites with maps, Yandex 33.9%, and Yandex and 2GIS map Tashkent in the most detail [03 §7].

## 2. Goals and non-goals

- **Goals:**
  - G1: every site in `site.active` has a pin inside the service area (BR-2); [02 §9.2.1] already makes the pin a condition of going live.
  - G2: map display and geocoding are available in at least 99% of minutes each month at MVP, and 99.5% once the V1 fallback exists (OPS-03 G3).
  - G3: in the launch regions, at least 70% of staff "Find on map" searches return a candidate that staff save within 250 m of where it landed (BR-21, BR-22).
  - G4: no device location is ever stored or logged (quarterly audit sample, PRV-03).
  - G5: every distance in every portal and bot follows BR-11 to BR-13, with no feature-specific rounding.
  - G6: at most one geocoding cap stop per month (BR-23).
- **Non-goals:** which places are listed, the origin, filters and sorting of the finder (APT-01); area, centre and closed-site pages (PUB-03); pin fields, publication, distance thresholds and relocation notices (ONB-02, ONB-03, CTR-01, HOS-01; SCH-05 and SHD-07 from V1); the matching filter chain (RSP-01) and alert stage timing (RSP-05); which locations a person keeps (RSP-06, DPR-01); the provider register, credentials, health checks and failover (OPS-03, V1); units, centroids and place-name search (SHD-01) and boundary polygons (SHD-01 Q4); road distance, travel time and route planning, which the map apps do after "Directions"; offline maps for mobile sessions (SCH-07, V1); map images on share cards (GRW-08, V1); transport codes (GRW-10, V2).

## 3. Users and roles

| Role | In SHD-02 | Permission |
|---|---|---|
| `guest`, `donor`, `requester` [00 P1, P2, P3] | See maps, use "Near me", directions, free-text place search and "Use my location"; signed-in people's stored origins come from RSP-06 and DPR-01 | [00 §4.6 M01]; M07 (own) |
| `centre_admin` [00 P8]; `centre_coordinator` from V1 | Place and move the pins of their sites; mobile-session venues from V1 | M38 full; M33 (V1) |
| `centre_registrar` [00 P6] and the other centre roles | Read maps, addresses, landmarks and directions to guide callers and walk-ins | M38 read |
| `platform_admin` [00 P9] | Pins of CTR-01 seats and, as HOS-01 assigns, hospitals; the `geo.*` settings as maker or checker, never both (CFG-03 BR-4); keeps the `OD-11` selection record; receives provider alerts | M39, M41, M50 full; M60 from V1 |
| `super_admin`, `centre_admin`, `centre_physician`, `compliance_officer` | Read the settings and the selection record; `compliance_officer` keeps the privacy notice and the processors list in step (PRA-01; PRV-04 from V1) | M50 read; M56 |
| `support_agent` [00 P10] | Reads venue addresses and pins on public pages to help callers, and provider status in OPS-03 from V1; passes "wrong pin" contacts to the owner (USR-06, APT-01 BR-26) | M01; M60 read (V1) |
| `system` | Computes distances, ladders, nearest lists, bands and proposals; runs geocoding, its cache and caps; raises alerts | — |

The product owner decides the provider (`OD-11`, owner Product) on the BR-30 record; legal signs its licensing and processing gates.

## 4. User stories

1. As a student who studies in Samarqand and goes home to Surxondaryo [00 P1], I want venues ordered by distance from where I stand, without Bedonor keeping my location, so that I can walk in between classes.
2. As a relative whose request was approved at night [00 P3], I want one tap to open the route in the map app I already use, with the landmark, so that I find the blood department's entrance and not only the hospital.
3. As a station director [00 P8], I want to paste a link from my map app or type the coordinates I read at the door, so that our pin is right even when the address search fails.
4. As a desk registrar [00 P6], I want the address and landmark in my language when the map does not load, so that I can still guide a caller.
5. As a platform administrator [00 P9], I want the provider chosen on recorded tests and an alert when it fails, so that outages are never silent and a later switch costs nothing.
6. As a regular donor on a slow regional connection [00 P2], I want the list first and the map only when I ask, so that the page loads on my data plan.
7. Unhappy paths: as a donor whose phone gives only a city-wide location, I want to be told it is not precise enough and to choose my district instead; as a director who pasted a short link, I want to know why it failed and what to do; as anyone, I want direction links that work while the map is down.

## 5. How it works

### 5.1 Entry points

- Donor and public surfaces: the venue finder and venue pages (APT-01); centre, city and closed-site pages (PUB-03); the request page's donation site (REQ-04 BR-6); "Use my location" in SHD-01 pickers (SHD-01 A5); "Directions" in owners' pages and messages (APT-04, APT-07, ONB-02 BR-22; LCY-04 and RPT-03 from V1).
- Staff surfaces: the pin picker in the site editor (ONB-02 S3), the CTR-01 seat and HOS-01 hospital forms and the SHD-01 unit page; SCH-05, DRV-07 and RPT-03 venue forms from V1.
- System callers: nearest and radius queries from APT-01, PUB-03, ONB-03 BR-9 and BR-10, LCY-02 BR-22, STK-02, NTF-05, OUT-02, RSP-01 and RSP-05; BOT-06 from V2.
- Admin Portal "Configuration › Reference data › Geography › Maps": the `geo.*` settings, provider status, today's geocoding use and the selection record.

### 5.2 Main flow

**A. Show places with distances** (for a consumer such as APT-01)

1. The consumer passes an origin with its precision class (BR-11) and the places it may show (BR-7).
2. SHD-02 computes each distance (BR-11), its displayed value and "about" flag (BR-12), preset membership (BR-13) and order (BR-17); places without coordinates get none.
3. The list renders first; the map loads only when on screen (BR-28), with the provider's base map and Bedonor's pins and popups in the reader's script (BR-27).
4. With too few results the consumer widens along the ladder (BR-14).
5. "Directions" opens the sheet of BR-26.

**B. Near me**

1. The person taps "Near me"; the explainer "Bedonor uses your location only for this search and does not keep it" shows, then the device asks.
2. SHD-02 checks accuracy and the service area (BR-2, BR-8): a pass gives an origin of class `exact`; otherwise "Your location is not precise enough" or "You appear to be outside Uzbekistan" shows with the region list.
3. The location serves this search only and is gone when the page or mini-app session ends.

**C. Place a pin** (staff)

1. The owner's form opens the picker on the current pin, else on the centroid of the object's district (SHD-01 BR-27).
2. "Find on map" geocodes the saved address with its district and region names (BR-19, BR-20) and lists candidates, the object's district first (BR-21).
3. Staff choose a candidate and drag the pin to the entrance donors use (BR-6), or use "Enter coordinates" (BR-24) or "Paste a map link" (BR-25).
4. SHD-02 checks the service area with the swap offer (BR-2), the country (BR-3) and the district (BR-5), and hands the owner the distance to the district centroid for the owner's own threshold (ONB-02 BR-5 (c)).
5. Saving the owner's form stores six-decimal coordinates and their source (BR-1, BR-22); the owner publishes and audits.

**D. Use my location** (SHD-01 A5). A device location obtained as in B gives the three current districts with the nearest centroids, with paths; the person picks one or "None of these" (BR-33).

**E. Queries for other features.** A caller gives an origin, the candidate objects, an optional radius, unit or count and its tie-break key; SHD-02 returns each object's distance, displayed value, flag, preset and band (BR-13 to BR-17). Callers own every decision taken on the result.

### 5.3 Alternative flows

- **A1 Guest.** Same maps, search and directions; stored origins need sign-in (APT-01 BR-2).
- **A2 Bot.** No map in chat: owners' messages carry the first direction link as a button or a Telegram location card (BR-26). A location shared in Telegram is dropped at MVP (BOT-01 BR-35) and counts as a device location where BOT-03 accepts one from V1.
- **A3 Mini app.** As the web; where the Telegram client gives no device location, "Near me" reads "Location not available here" with the region list.
- **A4 Provider unavailable.** Distances, ladders, nearest lists, bands, district proposals and direction links keep working (BR-31); maps read "Map unavailable"; staff type coordinates or paste links; consumers apply the fallbacks of section 5.4.
- **A5 Fallback provider (V1).** OPS-03 BR-21 switches the serving provider; nothing stored changes (BR-31).
- **A6 Low bandwidth.** List first, no tiles until a map is opened; from V1 PUB-06's reduced-data mode keeps maps closed.

### 5.4 States and transitions

SHD-02 owns no lifecycle machine [02 §2.1] and adds no state or transition [00 §5.5 RF-3]. It reads three rules: a site moves `site: draft → active` only with an address and a map pin, and the page of a `site.closed` site lists the nearest sites [02 §9.2.1]; mobile units are never venues [02 §9.2.3 invariant 6]; events flagged `event.private` are never listed [02 §11.2.2 invariant 7]. Changes to the `geo.*` settings follow the `config_change` record that CFG-03 proposes (`draft → pending_approval → active` or `scheduled`). Provider availability is a value per purpose, not a state:

| Purpose | Unavailable when | Keeps working | What consumers show |
|---|---|---|---|
| Map display | Provider error or refusal; no load within `geo.map_load_timeout_seconds` | Lists, distances, direction links | "Map unavailable" (APT-01 BR-30); "Map unavailable: enter coordinates" (ONB-02) |
| Geocoding and place search | Provider error or timeout; the audience's cap reached (BR-23) | SHD-01 names, typed coordinates, pasted links | "Try a region or district name" (APT-01 BR-30); a manual pin |
| Reverse lookup (counted under OPS-03's `geocoding` purpose) | As geocoding | Saving pins | "Not checked against the map" (BR-3, BR-5) |
| Distances, ladders, nearest lists, bands, proposals | Only when Bedonor itself is down | — | ONB-03 BR-9 (e) lowest-numbered site; APT-01 area mode |

### 5.5 Screens and key UI elements

- **Map panel** (finder, venue, area and request pages): base map with the provider's attribution and terms; place pins with icon and name; clusters (APT-01); a popup with name, address, landmark and the consumer's status line; zoom; "Near me" (Yaqinimda / Рядом со мной) and the device dot; "Loading map"; "Map unavailable" (Xarita mavjud emas / Карта недоступна) with the list kept; the legend "Straight-line distance" (To'g'ri chiziq bo'yicha masofa / Расстояние по прямой).
- **Location messages:** the explainer; "Your location is not precise enough"; "You appear to be outside Uzbekistan"; "Location not available here".
- **Directions sheet** ("Directions" (Yo'nalish / Маршрут)): the place name and landmark; three buttons, the primary first ("Open in Yandex Maps", "Open in Google Maps", "Open in 2GIS"); "Copy address".
- **District proposals:** up to three rows with paths and "None of these", nothing preselected.
- **Pin picker** (staff): a map with a draggable pin and, where the provider has one, a satellite layer; the hint "Place the pin at the entrance donors use"; "Find on map" with candidates showing the provider's text, a precision word ("building", "street", "place", "area") and the district; "Enter coordinates" with the example "41.311081, 69.240562"; "Paste a map link"; warnings that need "The pin is correct" ("The map places this pin in COUNTRY", "The map places this pin in DISTRICT; the address says DISTRICT", the owner's own); notices "Swap latitude and longitude?", "This link gives the centre of the map view, not a place: check the pin", "Not checked against the map", "No result: place the pin by hand"; errors "This location is outside Uzbekistan", "Place the pin or type the coordinates", "Write the coordinates as 41.311081, 69.240562"; the state "Map unavailable: enter coordinates".
- **Maps settings** (Admin Portal): the `geo.*` values with maker and checker; provider and availability per purpose; today's geocoding use by audience against the cap; the selection record, read-only once decided; from V1 a link to OPS-03 S5.

Channel matrix of donor and requester steps at MVP [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry and identification (none needed; stored origins after sign-in) | Complete | Handoff → mini app | Complete | None | Assisted |
| See places on a map | Complete | Handoff → mini app; a venue code shows its owner's preview in chat (BOT-01 BR-26) | Complete | None | Assisted (staff read the address and landmark) |
| "Near me" | Complete | None at MVP (BOT-01 BR-35); Complete from V1 where BOT-03 accepts a shared location | Partial: only where the Telegram client gives the location | None | None |
| Free-text place search | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | None; MARKAZ with a region from V2 (BOT-06) | Assisted |
| "Use my location" district proposals | Complete | Handoff → mini app (SHD-01 A2) | Partial: as "Near me" | None | None (staff choose, SHD-01 A3) |
| Directions | Complete | Complete (button or location card in owners' messages, BOT-02) | Complete | Notify (owners' message with a link) | Assisted (address, landmark, printout) |
| Recovery: map, geocoder or location unavailable | Complete (list, names, links) | Complete (links unaffected) | Complete | None | Assisted |

## 6. Business rules

**Coordinates and places**

- **BR-1 Coordinates.** Every stored place position is WGS 84 decimal degrees, latitude first, rounded to six decimals, with a source: `geocoded`, `moved`, `typed`, `pasted_link` (ONB-02 BR-5 (b)) or `seeded` for a reviewed seed file (CTR-01, HOS-01). Provider identifiers, place IDs and map addresses are never stored [03 §7]. Owners keep the pin on their object; SHD-02 stores no pin.
- **BR-2 Service area.** A location is inside when its latitude is from 37.1 to 45.6 and its longitude from 55.9 to 73.2, inclusive (the box of SHD-01 BR-27). A pin outside is refused with "This location is outside Uzbekistan", preceded by "Swap latitude and longitude?" when the swapped pair falls inside; a device location outside is not used.
- **BR-3 Country check.** The box also covers neighbouring land. When the provider's reverse lookup answers for a pin being saved and names another country, "The map places this pin in COUNTRY" needs "The pin is correct", so that the exclaves of So'x and Shohimardon and sites at a border stay savable when a provider errs; no answer shows "Not checked against the map" and never blocks.
- **BR-4 Units decide membership.** A place's region, district and mahalla are its SHD-01 codes (SHD-01 BR-10). Coordinates never move a place between units and never decide area pages, area lists, CFG-06 enablement, unit segments, access scopes or reports; SHD-02 computes no containment, having no boundaries (SHD-01 Q4).
- **BR-5 District check.** For a pin being saved SHD-02 hands the owner its distance to the centroid of the object's district, which the owner compares with its own threshold (ONB-02 BR-5 (c)). When the reverse lookup names a district that SHD-01 BR-8 resolves to exactly one current unit other than the object's, "The map places this pin in DISTRICT A; the address says DISTRICT B" needs "The pin is correct" or a change; an ambiguous or unmatched name raises nothing.
- **BR-6 Entrance.** A pin marks the entrance donors use; a hospital blood department's pin is its own building's entrance, never the HOS-01 hospital's campus pin. The picker shows "Place the pin at the entrance donors use" until the pin is saved.
- **BR-7 Places only.** Maps show only the places a consumer passes: sites, registry entries, hospitals and, from V1, mobile-session, event and ceremony venues. They never show a donor, requester, patient, pledge, staff member, mobile unit [02 §9.2.3 invariant 6] or stored person location. Visibility stays with the owner: the ONB-03 public switch, `event.private` [02 §11.2.2 invariant 7] and CTR-05's profile-only facilities.

**People's locations**

- **BR-8 Device location.** Asked only after the person taps "Near me" or "Use my location" and sees the explainer, and not again in the same session after a refusal (APT-01 BR-3). It serves the action the person started and is never stored, logged, written to a page address or link, attached to a report, or sent to analytics, the geocoder, a reverse lookup or a direction link. A reported accuracy coarser than the largest radius preset reads "Your location is not precise enough"; a missing accuracy counts as precise. A location shared in Telegram counts as a device location where a feature accepts one (BOT-03, V1); BOT-01 BR-35 drops it at MVP.
- **BR-9 Stored person locations.** When a feature keeps a person's coordinates (RSP-06), they are rounded to `geo.person_location_decimals` decimals before storage, never drawn on a map, never shown to anyone but the person, and reach others only as bands (BR-16).
- **BR-10 Never evidence.** No check-in, attendance, credit, verification, reliability, sanction or fraud decision reads a device or stored location; identification at the desk stays with DNR-01.

**Distance and presets**

- **BR-11 Distance and precision.** Distance is the great-circle distance on a sphere of radius 6,371 km (haversine formula), never road distance or travel time. Each end has a precision class: `exact` (a place pin, a device location passing BR-8, a geocoded building, street or place, a map-view centre); `locality` (a geocoded town, village, kvartal or massiv [03 U8]); `person_location` (BR-9); `district_centroid`; `region_centroid` (SHD-01 BR-27). A retired unit's centroid is replaced by its single current equivalent's, or after a split by its region's (SHD-01 BR-15, BR-29). A distance is approximate unless both ends are `exact`.
- **BR-12 Display.** The distance is rounded half up to one decimal; when that gives 10.0 or more it is rounded half up to a whole kilometre instead; below 0.05 km it reads "under 100 m". "About" precedes an approximate distance. The decimal separator and unit symbol follow the reader's locale (LOC-01 BR-16): "5,6 km" in uz-Latn, "5,6 км" in uz-Cyrl and ru, "5.6 km" in en. Lists carry the legend "Straight-line distance". A place without coordinates shows "Distance unknown" and never borrows a centroid. APT-01 BR-5 and every other consumer use this rule.
- **BR-13 Radius presets.** `geo.radius_presets_km` holds the presets in ascending order. A place is within preset R when its displayed distance (BR-12) is at most R: a place shown as "5.0 km" is inside 5 km, one shown as "25 km" inside 25 km.
- **BR-14 Widening ladder.** The ladder is each preset in ascending order, then the region step: every object whose SHD-01 region equals the origin's, at any distance. The region step needs an origin with a unit (a place, or a person's district or region); a device location, geocoded result or map view has none, and its consumer lists the nearest objects beyond the largest preset instead (APT-01 BR-4). Consumers decide when and how far to step (APT-01 BR-4 on result counts; RSP-05 after `request.alert_widening_after_minutes` [02 §16.1]); a ladder in progress keeps the presets it started with.
- **BR-15 Coarse locations of people.** A person who is the object of a radius query (matching, radius segments, call lists) and whose location is a `region_centroid` is reached only by the region step, never by a preset; one at `district_centroid` takes part with the approximate flag. A person searching from their own default origin follows the consumer's rule (APT-01 BR-2).
- **BR-16 Bands for others.** A distance involving a person's location is shown to anyone but that person only as a band: "within R km" for the smallest preset containing it, "in the same region" or "in another region" (RSP-01 explanations, OUT-02 lists); never as a number or coordinates.
- **BR-17 Nearest and order.** Lists sort on the unrounded distance; ties follow the caller's key (ONB-03: the lower site number), else the name in the reader's locale (LOC-01 BR-14), then the code. A nearest-N query returns the N nearest objects that have coordinates, optionally inside a radius or unit. When a caller passes several locations of one person (RSP-06 home, second, temporary), the shortest distance counts; which locations count is the caller's rule.

**Geocoding**

- **BR-18 Purposes.** Forward geocoding (an address to a position) and place search (a named place such as a market, university or metro station) serve staff placing pins and free text that neither SHD-01 nor Bedonor's own names matched (APT-01 BR-6). Reverse lookup serves only pins being saved (BR-3, BR-5). A person's device or stored location is never geocoded or reverse-looked-up.
- **BR-19 What is sent.** Public text: 2-100 characters read under LOC-01 BR-19; text holding seven or more digits, an "@" or a web address is neither sent nor kept and reads "Search by place, venue or hospital name". Staff "Find on map" sends the saved address with the district and region names, never the landmark, contacts or anyone's name. Every apostrophe form is sent as the plain apostrophe. No call carries an account, device or session identifier, and the provider is asked for results in Uzbekistan only.
- **BR-20 Languages.** Staff searches send the uz-Latn address first and, when no candidate reaches building, street or place precision, the ru address where one exists; candidates are merged.
- **BR-21 Candidates.** At most `geo.geocode_max_candidates`, each inside the service area, with the provider's text, the position, a precision word and, when SHD-01 BR-8 resolves its district to exactly one current unit, that unit. District- and region-level results are dropped, because SHD-01 names cover them; a candidate within 50 m of a better-ranked one merges into it; the caller's district comes first, then its region. A consumer needing one origin takes the first and names it (APT-01 BR-6).
- **BR-22 Saving.** A candidate becomes a pin only when staff save the owner's form with it; its source is `geocoded`, or `moved` when dragged afterwards.
- **BR-23 Cache and caps.** Results are reused for the same normalised text, locale and bias unit for `geo.geocode_cache_days`, never longer than the provider's terms allow; public results are cached only at place or locality precision, never a building or street, which may be someone's home. Calls per Tashkent day stop at `geo.geocode_daily_cap_count`; public calls stop earlier, at `geo.geocode_public_share_percent` of it, so staff keep the rest; each browser or mini-app session makes at most `geo.geocode_public_limit_per_hour` public calls, beside SAF-03's throttles. A stopped audience sees the geocoder as unavailable until 00:00. A public share of 0 turns public geocoding off.

**Typed coordinates and pasted links**

- **BR-24 Typed coordinates.** Accepted: two decimal-degree numbers, latitude first, separated by a semicolon, by spaces, or by a comma (a comma alone only when each number uses a decimal point), each with a decimal point or comma (LOC-01 BR-19) and optional N and E letters ("41.311081, 69.240562", "41.311081,69.240562", "41,311081 69,240562", "N41.311081 E69.240562"); or degrees, minutes and seconds ("41°18'40.2"N 69°16'47.1"E"). More than six decimals are rounded (BR-1). Anything else is refused with "Write the coordinates as 41.311081, 69.240562".
- **BR-25 Pasted links.** Only Yandex Maps, Google Maps and 2GIS links that carry coordinates in the link itself, read in each provider's order: Yandex `pt` or `whatshere` (a marked place) or `ll` (the view centre), and 2GIS `geo` (a marked place) or `m` (the view centre), longitude first; Google `!3d…!4d…` (a place) or `q` and `query` (a marked position), latitude first, or `@` (the view centre). When a link holds several forms, a marked place wins over a view centre; a view centre alone adds "This link gives the centre of the map view, not a place: check the pin". Bedonor never opens or follows a pasted link: a short link, or one without coordinates, is refused with "Place the pin or type the coordinates" (ONB-02 BR-5 (b)). The box of BR-2 catches a misread order.

**Directions**

- **BR-26 Direction links.** "Directions" offers Yandex Maps, Google Maps and 2GIS in that order, with the `OD-11` provider first when it is one of them (APT-01 BR-22). Each link sets only the destination, the place's coordinates and name, or its address text in the reader's script when it has no pin, and leaves the start to the app. No link carries the person's location or identity, a request, a pledge or a tracking parameter. "Copy address" copies the name, address, landmark and coordinates in the reader's script. Links work while the provider is down. In the bot a message owner uses the first link as one button or sends a Telegram location card with the coordinates, name and address; an SMS owner may send the venue's short link (PUB-03) instead to save segments.

**Map display**

- **BR-27 Labels.** Bedonor's pins, clusters, popups and controls follow the reader's locale and script (LOC-01, LOC-03). Base-map labels follow the provider in the nearest language it offers: Uzbek for uz-Latn; Uzbek Cyrillic for uz-Cyrl where offered, else Russian; Russian for ru; English for en (unverified per provider; recorded under BR-30). Base-map labels never replace Bedonor's names, and the provider's attribution and terms stay visible.
- **BR-28 On demand.** Tiles load only while a map is on screen: on phones after "Map" or "Show map", on wide screens after the text. Everything a map shows is also in the list or the address text. A map not loaded within `geo.map_load_timeout_seconds` reads "Map unavailable" and the page carries on without it.
- **BR-29 View.** A map opens on the consumer's origin area or on the place's pin at street level; a place without a pin opens on its district; no map centres on, or marks, a person's stored location.

**Provider**

- **BR-30 One provider (`OD-11`).** At MVP one provider serves map display, geocoding, place search and reverse lookup, set in deployment configuration with a selection record (section 7) that the product owner decides and legal signs for the gates; from V1 OPS-03 BR-21 adds the fallback and failover and takes the record as the primary's selection record. No consumer names a provider. A candidate failing a gate is excluded: use in a free public service and inside a Telegram mini app; keeping staff-saved coordinates and showing them on another provider's map; no person identifier required; attribution Bedonor can show. The rest are scored on geocoding accuracy on the test set per launch region, map detail in the launch regions, label languages, cost at forecast volume, processing terms (`OD-14`; Personal Data Law ZRU-547 (2019) Art. 27-1 as amended on 26.03.2026 [03 §1]) and support.
- **BR-31 Independence.** Bedonor computes distances, ladders, nearest lists, bands and district proposals and builds direction links itself, so they work while the provider is down. A provider change re-geocodes nothing and changes no stored coordinate or source; the geocoding cache is emptied, because its results belong to the old provider's terms.
- **BR-32 Unavailability.** A purpose becomes unavailable on a provider error, refusal or timeout, or a reached cap (BR-23); consumers apply the fallbacks of section 5.4. At MVP, `geo.provider_outage_alert_minutes` of continuous unavailability alerts the platform administrators; OPS-03's health alerts replace this from V1.

**District proposals**

- **BR-33 "Use my location"** (SHD-01 A5). From a device location passing BR-2 and BR-8: the three current districts with the nearest centroids, nearest first, each with its path, then "None of these"; nothing is preselected, stored or sent to the provider. Needing no provider, the button stays available while maps are down; SHD-01 A5 hides it only when Bedonor's own distance service is down (question 7).

**Configurable parameters.** Feature-local, proposed for [02 §16] with `config_change` as SHD-01 proposes its `geo.*` names (question 2); changed by two different `platform_admin` accounts with step-up (CFG-03 BR-4; [00 §4.7 SG-3, SG-4]), effective for new queries from approval.

| Parameter | Default | Range | Who can change |
|---|---|---|---|
| `geo.radius_presets_km` | 5, 10, 15, 25 | 2-6 strictly ascending values, 1-100 | `platform_admin`, maker and checker |
| `geo.person_location_decimals` | 2 (about 1 km) | 2-3 | Same; `compliance_officer` informed |
| `geo.geocode_max_candidates` | 5 | 1-10 | Same |
| `geo.geocode_cache_days` | 30 | 0-30, within the provider's terms | Same |
| `geo.geocode_daily_cap_count` | 10,000 | 100-1,000,000, from the contract | Same |
| `geo.geocode_public_share_percent` | 80 | 0-100 | Same |
| `geo.geocode_public_limit_per_hour` | 30 per session | 5-200 | Same |
| `geo.map_load_timeout_seconds` | 8 | 3-30 | Same |
| `geo.provider_outage_alert_minutes` | 15 (MVP only) | 5-120 | Same |

Read, not owned: SHD-01 centroids and BR-8 search; `centre_profile.pin_district_warning_km` and `centre_profile.relocation_notice_m` (ONB-02), measured with BR-11; `site.duplicate_distance_m` (ONB-03); `venue_finder.min_results_count` (APT-01); `request.alert_widening_after_minutes` [02 §16.1]; `integration.map_failback_minutes` (OPS-03, V1).

## 7. Data

**Position** (exchanged between features; SHD-02 stores none)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Latitude; longitude | Decimal degrees, six decimals | Yes | BR-1, BR-2 | A place's: public once its owner publishes; a person's: ordinary personal data (BR-8, BR-9) |
| Precision class | `exact`, `locality`, `person_location`, `district_centroid`, `region_centroid` | Yes | BR-11 | Drives "about" and BR-15 |
| Source | `geocoded`, `moved`, `typed`, `pasted_link`, `seeded` | For pins | BR-1, BR-22 | Internal; the owner audits it |
| Unit | SHD-01 code | Places and people; none for device, geocoded and map-view positions | SHD-01 BR-10 | Region step (BR-14) |

**Distance result** (per query, never stored)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Distance | Kilometres, unrounded | Yes | BR-11 | Sorting (BR-17) |
| Displayed value; approximate flag | Text per locale; yes or no | Yes | BR-12 | Shown to the person searching |
| Preset; band | A preset or "beyond"; band text | When asked | BR-13, BR-16 | Bands for third parties |

**Geocoding cache entry**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Normalised text; locale; bias unit | Text up to 200 characters; locale; SHD-01 code | Yes | BR-19 | No identifiers; public entries at place or locality precision only (BR-23) |
| Candidates | Provider text, position, precision word, matched unit | Up to `geo.geocode_max_candidates` | BR-21 | The provider's text is shown, never stored on an object |
| Provider; created; expires | Reference; date-times | Yes | BR-23, BR-31 | Emptied on a provider change |

**Usage counters** per purpose, audience (`public`, `staff`), outcome (`result`, `no_result`, `refused_input`, `capped`, `error`) and Tashkent day: counts and median duration only, without text, positions or accounts (OPS-03 BR-25 from V1).

**Selection record (`OD-11`)**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Candidates | Provider names | Yes | At least two, for example Yandex Maps, Google Maps, 2GIS and an OpenStreetMap-based service [03 §7] | — |
| Gates | Pass or fail per BR-30 gate, with the licence clause | Yes | Signed by legal | A failing candidate is excluded |
| Scores | Per criterion, with test-set results per launch region | Yes | Test set below | — |
| Terms | Label languages, attribution, caching limit, quotas, price, processor role, processing location, cross-border basis | Yes | Set `geo.geocode_cache_days` and `geo.geocode_daily_cap_count` | `compliance_officer` updates PRA-01, and PRV-04 from V1 |
| Decision | Provider, date, decider (product owner), reviewers | Yes | — | Permanent; OPS-03's selection record from V1 |

Test set: the addresses of the CTR-01 seed (the RBTC and the 13 regional stations [03 §2]), every hospital blood department and the HOS-01 hospitals of the CFG-06 launch regions, each with a pin verified on site or by a recorded call (CTR-01 BR-10). A result counts when it lands within 250 m at building, street or place precision.

**Reference and seeded data at MVP:** SHD-01 regions and districts with centroids and the BR-8 search; the CTR-01 seed and HOS-01 hospitals with verified pins where known (source `seeded`); the `geo.*` defaults; the provider's access and the selection record in deployment configuration until OPS-03 (V1); LOC-01 unit symbols and number formats; the working strings of section 5.5 through LOC-03. The `geo.*` settings are edited at MVP on SHD-01's geography workspace under CFG-03's maker and checker, so no SHD-02 rule waits for a later editor.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Two staff move the same pin at once | The owner's commit rule: the first save wins and the second sees "This item has changed; reload" [02 §1.6 R-4] |
| E2 | Latitude and longitude swapped, a minus sign, a position abroad | Swap offered when it helps, else refused (BR-2) |
| E3 | Pin in an exclave (So'x, Shohimardon), at a border or near the Tashkent city line | BR-3 confirmation at most; membership by unit (BR-4) |
| E4 | Short link, link without coordinates, link from another site, view-centre link | Refused and never opened, or the view-centre warning (BR-25) |
| E5 | Comma decimals, degrees-minutes-seconds, extra decimals, "41,31,69,24" | Read and rounded; the ambiguous one refused with the example (BR-24) |
| E6 | Street names found in many towns (Navoiy ko'chasi, Amir Temur ko'chasi) | The caller's district first and each candidate with its district (BR-21); BR-5 warning |
| E7 | Uzbek Latin address not found; 2026 spellings [03 U9]; kvartal or landmark-only address [03 U8] | Russian retry (BR-20); kvartal names at `locality`; "No result: place the pin by hand" |
| E8 | Public text holding a phone number, e-mail or web address | Neither sent nor kept (BR-19) |
| E9 | A script floods public geocoding | The session limit and public share stop it; staff keep geocoding; SAF-03 throttles (BR-23) |
| E10 | Cap reached, or the provider's quota exhausted at 15:00 | Unavailable for that audience until 00:00; one alert (BR-23, BR-32) |
| E11 | Provider down at MVP, with no fallback | Section 5.4: lists, distances, links and proposals work; "Map unavailable"; staff type coordinates |
| E12 | Tiles slow on 3G in a region | "Map unavailable" after the timeout; the list stays (BR-28) |
| E13 | Location refused, missing or city-wide (a desktop without GPS) | Region list; "Your location is not precise enough" (BR-8) |
| E14 | Device abroad, or a spoofed location | Abroad: not used (BR-2); spoofing changes only that person's own list (BR-10) |
| E15 | Telegram client without location for mini apps | "Location not available here" (A3) |
| E16 | Person whose district was split | Region centroid (BR-11); region step only when targeted (BR-15) |
| E17 | Person known only by region | BR-15 |
| E18 | Place without a pin (a registry entry, a hospital) | "Distance unknown", outside nearest lists, inside unit lists (BR-12, BR-17); ONB-03 BR-10 then falls back as it states |
| E19 | Two sites in one building | Equal distances and the caller's key (BR-17); APT-01 clusters the pins |
| E20 | 5.04 km, 5.05 km and 9.96 km | "5.0 km" inside 5 km; "5.1 km" outside; "10 km" (BR-12, BR-13) |
| E21 | Presets changed while a fan-out runs, or the largest preset lowered | Running ladders keep their presets (BR-14); BR-8's precision limit follows the new largest preset |
| E22 | Provider replaced, or its terms limit caching or display on another map | Nothing re-geocoded and the cache emptied (BR-31); gates and cache days (BR-30, BR-23) |
| E23 | Mountains and reservoirs where straight-line distance understates the trip (Bo'stonliq tumani) | The "Straight-line distance" legend; the map app plans the route (BR-12, BR-26) |
| E24 | Long distances (Nukus to Tashkent) | Whole kilometres (BR-12); region labels are the consumer's (APT-01 BR-4) |
| E25 | Site closed or archived, centre suspended | Pins stay with the record; the closed-site page lists the nearest sites [02 §9.2.1]; consumers pass only eligible places |
| E26 | Private event, non-public department site, military-unit session venue (V1) | Not on public maps; only in the owner's linked context (BR-7) |
| E27 | Shared or borrowed phone | Nothing stored, no search history, no person marker (BR-8, BR-29) |
| E28 | Account deleted, suspended, deceased or merged | SHD-02 holds no personal data; stored person locations follow their owner (RSP-06 with ACC-06, USR-04, USR-09, USR-02) |
| E29 | Deferred, under-18 (LCY-05, V2) or Telegram-only people | The same maps and links; no eligibility logic here |
| E30 | A donor reports a wrong pin | APT-01 BR-26 tells the owner; SHD-02 changes nothing itself |
| E31 | Device clock or time zone wrong | Caps, cache expiry and alerts run on platform time in Asia/Tashkent [02 §1.6 R-5] |
| E32 | Reverse lookup fails while saving | "Not checked against the map"; the save proceeds (BR-3, BR-5) |

**Degraded connection and paper fallback** ([00 §5.3], staff steps)

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Place or move a pin (ONB-02, ONB-03; CTR-01 and HOS-01 for platform staff) | Map slow: "Enter coordinates" and "Paste a map link" still work; "Not saved" until the save succeeds (DP-1) | No change; published pins stay | Coordinates read at the entrance from a phone map app, noted with the date | Typed later with source `typed` and every check; ONB-02's "Information updated" takes the save date |
| Give a caller or walk-in directions | Address and landmark from the page or printout | The PUB-03 QR sheet and the printed address and landmark | Printed address and landmark | None |
| Resolve a site for a plan or request (ONB-03 BR-9, BR-10) | Distances are Bedonor's own and keep working | Lowest-numbered eligible site, recorded as a fallback (ONB-03 BR-9 (e)) | None | The fallback stays changeable |

**Offline and low-literacy** ([00 §5.2]): OL-1, maps and links need a connection; the printed address, landmark and venue QR (PUB-03) and the address in confirmations stay readable, and a map app's own offline maps take over after "Directions". OL-2, desk staff and support read out the address and landmark (USR-06), and SMS owners send the address and a short link. OL-3, nothing about a location is stored or remembered on a shared phone and no person marker is drawn. OL-4, pins carry icons with words, directions open in an app the person already knows, the landmark (mo'ljal) is how locals give directions, and "Copy address" forwards it to a driver or a relative. OL-5, overlays in uz-Latn, uz-Cyrl or ru at MVP (Karakalpak and donor English from V1, LOC-04) and base-map labels as the provider offers (BR-27). OL-6, list first, tiles only on demand, no map in chats, and PUB-06's reduced-data mode from V1.

## 9. Notifications and integrations

SHD-02 sends nothing to donors, requesters or guests. The direction links and location cards it builds are `public` content inside other features' messages (APT-04, APT-07, ONB-02 BR-22), which keep their own class and budget. Staff alerts, with the official-handle footer on Telegram [00 §5.1 MS-7]:

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling |
|---|---|---|---|---|---|---|
| Map service unavailable | A purpose unavailable for `geo.provider_outage_alert_minutes` (MVP) | `platform_admin` | `personal` | T | Admin Portal Task; Telegram if linked (NTF-01) | Once per outage, an hourly digest while it lasts, then "Restored at HH:MM" |
| Public geocoding stopped | `geo.geocode_public_share_percent` reached | `platform_admin` | `personal` | T | Admin Portal Task | Once per Tashkent day |
| Geocoding cap reached | `geo.geocode_daily_cap_count` reached | `platform_admin` | `personal` | T | Admin Portal Task; Telegram if linked | Once per Tashkent day |
| Settings change awaiting approval | `config_change: draft → pending_approval` | Other platform administrators | `personal` | T | Admin Portal Task | As CFG-03 |

**Integration.** The map provider is a processor [00 §2.12 Processor] for map display, geocoding, place search and reverse lookup. It receives the map areas viewed, typed place text and the positions of pins being checked, never an identity or a device location (BR-8, BR-19); OPS-03's data-flow sheet should add the reverse-lookup positions (question 2). At MVP it is deployment configuration; from V1 an OPS-03 record [00 §2.16 Integration].

**Calls:** SHD-01 (units, centroids, BR-8 search, current equivalents), LOC-01, LOC-03, CFG-03 (maker and checker), SAF-03, NTF-01, NTF-03, PRV-03; OPS-03 from V1. **Called by:** APT-01, PUB-03, REQ-04, ONB-02, ONB-03, CTR-01, HOS-01, SHD-01 (A5 and the unit page), RSP-01, RSP-05, RSP-06, STK-02, LCY-02, NTF-05, OUT-01, OUT-02; from V1 SCH-05, SCH-07, DRV-07, RPT-03, LCY-04, BOT-03, PUB-06; from V2 BOT-06, GRW-10.

## 10. Permissions and privacy

- **Rights.** As section 3. Maps, distances and directions need no account ([00 §4.6 M01]); pins are written only through their owners' rows (M38, M39, M41; M33 from V1); `geo.*` settings under M50 with maker and checker [00 §4.7 SG-3, SG-4]; the provider is changed by a release at MVP and under M60 from V1.
- **Data classes.** Place positions, addresses and landmarks are organisation data, public once their owner publishes them. A device location is ordinary personal data used only for the action the person started and never kept (BR-8). A stored person location is ordinary personal data of its owner feature (RSP-06) under ordinary-data consent [00 §2.12 Ordinary-data consent] (PRV-01), coarsened (BR-9). Typed search text may hold personal data and is handled under BR-19 and BR-23. Nothing here is health data: Health Law 265-I Art. 45 is not engaged, and nothing is special data under Personal Data Law ZRU-547 (2019) Art. 25.
- **Legal basis** ([00 §5.4 LC-8]). Device location and public search text: the person's own request after the explainer, ZRU-547 Arts. 18, 21 (unverified research reading; owner legal); operator: the platform under the `OD-14` default. Venue positions: publication by the centre under the platform terms (PRA-03), as PUB-03 reads `OD-14`. The provider is a processor under `OD-14`; it receives the areas viewed together with the viewer's network address, plus the texts and positions of section 9. Since the amendment of 26.03.2026, ZRU-547 Art. 27-1 keeps only biometric, genetic and telecom-user data in-country [03 §1], so processing abroad is possible on the conditions legal confirms (unverified; owner legal). PRA-01's privacy notice names the provider and what it receives; the State Register filing lists it (PRV-04 from V1).
- **Retention.** Device locations: none. Geocoding cache: `geo.geocode_cache_days`, emptied on a provider change. Usage counters: operational statistics without personal data. Selection record and settings history: permanent.
- **Audit** (PRV-03, [02 §1.6 R-2], [00 §4.7 SG-13]). `geo.*` changes with maker, checker and values; selection-record and provider changes; alerts raised and cleared. Owners record each pin change with its source and any warning accepted with "The pin is correct". Public map views, searches and direction taps are not audited.

## 11. Localization and regional notes

- Locales: overlays and strings in uz-Latn (default), uz-Cyrl and ru on donor surfaces and en on staff surfaces (LOC-01); Karakalpak and donor English from V1 (LOC-04). The working labels of section 5.5 become final through LOC-03 review.
- Numbers: decimal comma in uz and ru, decimal point in en; "km" in uz-Latn and en, "км" in uz-Cyrl and ru; "about" as taxminan / около; "under 100 m" as "100 m dan kam" / "менее 100 м" (LOC-01 BR-16; [03 U11]).
- Geocoding accepts every apostrophe form and sends the plain one (BR-19), tries Russian second (BR-20), and is called only after SHD-01 aliases such as Fergana, Karshi or Ташкент have had their turn (APT-01 BR-6).
- Addresses rely on landmarks (mo'ljal) and on Tashkent's kvartal and massiv numbering [03 §7, U8]: the landmark is shown wherever a pin is and is never geocoded.
- Districts of Qoraqalpog'iston Respublikasi and the desert viloyats are large, so district-centroid distances carry "about" (BR-11).
- No distance or map derives a station from a regional capital: Toshkent viloyati's station is in Chirchiq, not Nurafshon [03 §3] (SHD-01 BR-24).
- Caps, cache expiry and alerts run in Asia/Tashkent [00 §5.6 WR-7].

## 12. Analytics and success metrics

Events, without account identifiers, coordinates or query text: map opened (surface, locale, load-time band, outcome); "Near me" (granted, refused, imprecise, outside); geocoding call (audience, outcome, precision chosen, rank chosen, Russian retry); pin saved (source, warnings shown and accepted, banded metres moved after a geocoded candidate); direction tap (provider, surface); district proposal (rank chosen or none); ladder step reached (consumer, step); provider unavailability (purpose, cause, minutes).

KPIs: G1 to G6; median map load under 3 seconds on mobile data; public no-result rate under 20%; the share of direction taps per provider, as evidence for the V1 fallback choice; pins saved against a BR-3 or BR-5 warning under 2%, reviewed monthly by a `platform_admin`.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-22 | A site address and a geocoded candidate | Staff pick the candidate, drag the pin 40 m and save | The owner receives six-decimal coordinates with source `moved`; no provider identifier or link is kept anywhere |
| AC-2 | BR-2, E2 | Typed "69.240562, 41.311081", "-41.3, 69.2" and "41.3, 29.2" | Each is entered for a pin | The first offers "Swap latitude and longitude?" and swapping gives 41.311081, 69.240562; the other two are refused with "This location is outside Uzbekistan" |
| AC-3 | BR-3, E3, E32 | A pin in So'x that the provider places in Uzbekistan; a pin across the border that it places in Kazakhstan; a failing reverse lookup | Each pin is saved | No warning; "The map places this pin in Kazakhstan" until "The pin is correct" is chosen; "Not checked against the map" and the save proceeds |
| AC-4 | BR-4 | A site coded Chilonzor tumani whose pin lies just inside the neighbouring district | Area lists, CFG-06 enablement and reports run | The site counts in Chilonzor tumani only |
| AC-5 | BR-5 | A site coded Chilonzor tumani; reverse lookups naming "Yunusobod" and a name SHD-01 BR-8 matches twice | Each pin is saved | The first needs "The pin is correct" or a change; the second raises nothing; ONB-02 receives the distance to the Chilonzor tumani centroid |
| AC-6 | BR-6 | A hospital blood department on a large campus with a HOS-01 campus pin | Its pin picker opens | The entrance hint shows and the campus pin is never taken as the department's pin |
| AC-7 | BR-7, E26 | A consumer passing two sites and, by mistake, a mobile unit, a stored person location and an `event.private` venue | The map renders | Only the two sites are drawn |
| AC-8 | BR-8, E13, E14 | "Near me" reporting accuracy 40 m, then 30 km, then refused, then a position in Almaty | Each happens on the web | An origin of class `exact`; "Your location is not precise enough"; the region list with no second prompt this session; "You appear to be outside Uzbekistan"; in no case is the position stored, logged, put in the page address or analytics, or sent to the provider |
| AC-9 | BR-9, BR-16 | RSP-06 keeps 41.311158, 69.279737 for a donor matched 3.2 km from a site | It is stored and a centre opens the match explanation | 41.31, 69.28 is stored; the centre sees "within 5 km", never a number, coordinates or a marker |
| AC-10 | BR-10, E14 | A donor's phone reports a spoofed location 300 km away | They check in, donate and are credited | No location is read; only the donor's own finder list changes |
| AC-11 | BR-11, BR-12, E23 | An exact origin at 41.300000, 69.240000, a district centroid at the same position and a site at 41.350000, 69.240000 | Distances render in uz-Latn, ru and en | "5,6 km", "5,6 км", "5.6 km" with the legend "Straight-line distance"; from the centroid "taxminan 5,6 km", "около 5,6 км", "about 5.6 km" |
| AC-12 | BR-12, BR-13, E20, E24 | Sites 0.0004°, 0.0454°, 0.0455° and 0.0896° of latitude north of an exact origin, and one 870.4 km away | They are listed with the 5 km preset | "under 100 m" and "5.0 km" inside; "5.1 km" and "10 km" outside; the last reads "870 km" |
| AC-13 | BR-12, BR-17, E18 | A registry entry without a pin | A nearest list and the finder run | It is absent from the nearest list; the finder shows "Distance unknown", no centroid distance and no pin |
| AC-14 | BR-13, BR-14 | Default presets; a donation-site origin; one object 12 km away and another in the same region 60 km away | A caller widens one step at a time | The first appears at the 15 km step; the second only at the region step |
| AC-15 | BR-14 | A device-location origin | The caller asks for the region step | It is unavailable and the nearest objects beyond the largest preset are offered instead |
| AC-16 | BR-14, E21 | A fan-out ladder started on 5, 10, 15 and 25 km | The presets change to 5, 10, 20 and 30 during it | The running ladder keeps the old presets; new ladders use the new ones; BR-8's precision limit becomes 30 km |
| AC-17 | BR-15, E16, E17 | Three donors located by region only, by a split district and by a district | A 10 km matching query runs, then the region step | The first two appear only at the region step; the third appears by preset with the approximate flag |
| AC-18 | BR-17, E19 | Sites 01 and 02 at one address | ONB-03 asks for the nearest; a finder lists both | Site 01 wins; the finder orders them by name in the reader's locale |
| AC-19 | BR-17 | A donor with a home location 14 km and a temporary location 3 km from a site | The caller passes both | 3 km counts |
| AC-20 | BR-18, BR-19, E8 | Public texts "Chorsu bozori", "+998 90 123 45 67" and "x@y.uz", none matching SHD-01 or venue names | Each is searched | The first goes to the provider restricted to Uzbekistan and without identifiers; the others are neither sent nor kept and read "Search by place, venue or hospital name" |
| AC-21 | BR-8, BR-18 | A device location used by "Near me" and "Use my location" | Every provider call of those flows is inspected | None carries the location |
| AC-22 | BR-19, BR-20, E7 | A site with a uz-Latn address, a landmark and a ru address; the Uzbek search returns only a town | "Find on map" runs | The uz-Latn address with district and region names goes first, without the landmark, then the ru address; merged candidates show with precision words |
| AC-23 | BR-21, E6 | "Navoiy ko'chasi 12" for a site coded in Samarqand shahri; results in four towns, one at region level and two 30 m apart | "Find on map" runs | At most five candidates, the Samarqand shahri one first with its district; the region-level result dropped; the two near ones merged |
| AC-24 | BR-23, BR-32, E9, E10, E31 | Cap 10,000 and public share 80%; a staff phone set to Moscow time | Public calls reach 8,000 at 14:00; one session makes one more public call in an hour than `geo.geocode_public_limit_per_hour` allows; staff search at 15:00 | Public geocoding is unavailable until 00:00 Tashkent time with "Try a region or district name"; that extra call is refused; staff are served; one alert that day |
| AC-25 | BR-23 | Public searches "Yunusobod 4-kvartal 15-uy" (building result) and "TATU" (place result) | Each is repeated the same day | The building search goes to the provider again, never cached; the place result is reused |
| AC-26 | BR-24, E5 | "41,311081 69,240562"; "41.311081,69.240562"; "41°18'40.2"N 69°16'47.1"E"; "41.3111584, 69.2797371"; "41,31,69,24" | Each is typed | 41.311081, 69.240562 twice; 41.311167, 69.279750; 41.311158, 69.279737; refused with the example |
| AC-27 | BR-25, E4 | A Yandex link with pt=69.279737,41.311158; a Yandex link with only ll=69.279737,41.311158; a Google link with @41.3112,69.2797,17z and !3d41.311158!4d69.279737; a 2GIS link with /geo/69.279737,41.311158; a 2GIS link with only m=69.279737,41.311158; a short Google link | Each is pasted | 41.311158, 69.279737 for the five links with coordinates, the Google one taken from !3d…!4d… without a warning, the Yandex ll and 2GIS m links adding the view-centre warning; the short link refused with "Place the pin or type the coordinates" and never opened |
| AC-28 | BR-26 | `OD-11` decided for Google Maps; a site with a pin; a registry entry without one; the provider down | A ru reader opens "Directions" for each | Google, Yandex, 2GIS in that order; links carry only the site's coordinates and name, or the entry's ru address; no origin or identifier; all work; "Copy address" copies name, address, landmark and coordinates |
| AC-29 | BR-27 | A uz-Cyrl reader and a provider without Uzbek Cyrillic labels | A map opens | Pins, popups and controls in uz-Cyrl; base-map labels in Russian; attribution visible |
| AC-30 | BR-28, E12 | A phone on a slow connection | The finder opens, then "Map" is tapped and nothing loads | No tiles before "Map"; "Map unavailable" after `geo.map_load_timeout_seconds`; the list stays usable |
| AC-31 | BR-29, E27 | A signed-in donor with a stored location on a shared phone | A map opens; later a family member opens the app | The map opens on the origin area with no marker of the stored location; no earlier device location or search shows |
| AC-32 | BR-30 | Three candidates, one whose licence forbids keeping coordinates | The selection record is completed | That candidate is excluded; the others carry gate results, scores per launch region and terms; the decision names the product owner and legal's sign-off |
| AC-33 | BR-31, E22 | 400 saved pins; the primary replaced at V1 | The switch takes effect | No pin or source changes; the cache is empty; the first direction link follows the new primary |
| AC-34 | BR-32, E11 | Default settings; the provider down for 20 minutes at MVP | The finder, venue pages and the pin picker are used | Section 5.4 behaviour; one alert to platform administrators after `geo.provider_outage_alert_minutes` and "Restored at HH:MM" at the end |
| AC-35 | BR-33, E15 | A device location near the Tashkent city line while the provider is down; then a Telegram client without location | "Use my location" is tapped in each | Three districts from both regions with paths, nearest first, nothing preselected or stored; then "Location not available here" |
| AC-36 | E1, E25, E28 | Two staff saving one pin; a site moving to `site.closed`; an account deleted after searches | The saves commit; the closed site's page renders; the deletion runs | The second save gets "This item has changed; reload"; the page lists the nearest sites in BR-17 order; SHD-02 holds nothing of the account |
| AC-37 | Paper fallback | A director offline at a new site notes coordinates on 03.11.2026 | They are typed on 05.11.2026 | Saved with source `typed` after every check; "Information updated" reads 05.11.2026 |
| AC-38 | Section 6 parameters | A maker proposes presets "5, 15, 10", then "5, 10, 15, 25, 50" | Each is submitted; the maker, then another `platform_admin`, tries to approve the second | The first is refused as not ascending; the maker cannot approve; the other's approval with step-up applies it to new queries with an audit entry |
| AC-39 | E29, E30 | A deferred donor; a donor reporting a wrong pin | They open the finder; the report is sent | The same maps and distances as anyone; the report reaches the owner under APT-01 BR-26 and no pin changes |

## 14. Open questions

| Row [00 §5.5 RF-5] | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-11` | The provider of maps, geocoding, place search and reverse lookup; the first direction link | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | Product | BR-30 selection record; provider-independent data (BR-31); OPS-03 BR-21 from V1 |
| `OD-14` | The provider as processor; the operator of searches | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 legal basis |
| [03 U8] | Landmark and kvartal addressing | The landmark shown and never geocoded; kvartal names at `locality` | Product owner | BR-11, BR-20, BR-21 |
| [03 U11] | Number formats of distances | CLDR values reviewed under LOC-01 OQ-4 | Product owner with native-speaker reviewers | LOC-01 BR-16 |

Questions for the product owner:

1. **Q1 Which provider?** Recommended: before public maps go live, run the BR-30 test set on Yandex Maps, Google Maps, 2GIS and one OpenStreetMap-based service; choose the highest score among the candidates passing every gate, the lower cost breaking a tie when two scores are within 5% of each other; meanwhile collect pins by typing and pasting, since they are provider-independent. Owner: product owner, with legal for the gates.
2. **Q2 Foundations.** Register the `geo.*` parameters of section 6 for [02 §16], the precision classes of BR-11 and the source `seeded` (with ONB-02), and add reverse-lookup positions to OPS-03's data-flow sheet? Recommended: adopt as written. Owner: lead product manager.
3. **Q3 Precision of stored person locations.** Two decimals (about 1 km) when RSP-06 keeps coordinates? Recommended: yes, or units only if RSP-06 needs no more. Owner: product owner with the RSP-06 author and legal.
4. **Q4 Road distance and travel time.** Recommended: none before V2; revisit with partner transport (GRW-10) through the provider's routing, never storing routes. Owner: product owner.
5. **Q5 Results on another provider's map.** May Bedonor keep staff-saved positions found with one provider's geocoder and show them on another's map? Recommended: yes for staff-saved pins, treated as Bedonor's own observation and checked per candidate as a BR-30 gate. Owner: legal.
6. **Q6 Base-map labels for uz-Cyrl readers** when the provider has no Uzbek Cyrillic. Recommended: Russian. Owner: product owner with the LOC-01 author.
7. **Q7 SHD-01 A5 wording.** Hide "Use my location" only when SHD-02 distances are unavailable, not when the provider is (BR-33)? Recommended: yes. Owner: SHD-01 author.
