# PUB-03 — Public centre and city pages

| Field | Value |
|---|---|
| Feature ID | PUB-03 |
| Portal | Platform (cross-cutting) |
| Area | Public Pages and Search (PUB) |
| Priority | MVP (mobile-session cards from V1; the PUB-09 region block from V2) |
| Status | Draft |
| Depends on | ONB-02, STK-02 |
| Related | PUB-05 (depends on this feature); APT-01, APT-02, APT-07, ONB-01, ONB-03, ONB-05, CTR-01, CTR-02, CTR-05, SHD-01, SHD-02, SHD-03, HOS-01, PUB-01, PUB-02, PUB-04, REQ-01, CNT-01, CNT-02, CFG-03, CFG-06, CFG-07, LOC-01, LOC-02, LOC-03, BOT-01, BOT-04, ACC-01, SAF-01, SAF-02, SAF-03, USR-06, PRV-03; V1: GRW-05, SCH-05, OUT-03, CNT-03, CNT-05, NTF-06, LOC-04, PUB-06, TRS-03; V2: PUB-09 |

## 1. Summary

PUB-03 gives every place to donate through Bedonor a permanent public address that search engines, messenger previews, printed QR sheets and the bot all point to, and it builds the pages above the single venue: a regions index, region and city pages [03 §3] and centre pages. It serves people looking for where to donate [00 P1, P2], relatives sent by a hospital to replace blood [00 P3] and station directors who want one official page instead of personal phone numbers passed around [00 P8]. Its pages replace the station contacts scattered over qonber.uz, directories and Telegram posts today [03 §12].

The work is split as APT-01 OQ-1 recommends:
- APT-01 owns the venue card (APT-01 S2), the venue page content and its actions (APT-01 S3).
- PUB-03 owns addresses and redirects, indexing, link previews, venue codes, short links, QR sheets, the staff preview, centre pages and area pages. It places APT-01's cards on its pages, so every page leads straight to a walk-in intent (APT-07) or a booking (APT-02).

PUB-03 maps the centre and site lifecycles [02 §9.1, §9.2] to pages and summarises STK-02 need levels per site, never merging them into one colour [02 §14.1.2 invariant 6].

Comparable services:
- DonorSearch city and centre pages with a four-level traffic light (DonorSearch research §2.7).
- NHS Give Blood venue pages (NHS research §2.6).
- The Canadian Blood Services supply widget and MDA's daily list of donation sites (national services research §2.2, §2.4).

## 2. Goals and non-goals

**Goals**
- G1 The regions index and the 14 region pages are live at launch. A centre's pages are live within `public_pages.publish_lag_minutes` of go-live in 99% of go-lives.
- G2 A monthly crawl of every address and code ever issued finds none broken: each opens a page, a final page or a one-step redirect.
- G3 Six months after a region launches, a PUB-03 page ranks in the top ten for "qon topshirish STATION CITY" and "сдать кровь STATION CITY" (proposed).
- G4 Six months after a region launches, at least 10% of its registrations carry the source `centre_qr` (ACC-01 BR-19) (proposed).
- G5 A monthly sample of pages, previews and sheets finds no health data, no merged need colour, no colour older than `need_level.stale_after_hours` and no personal data beyond contacts a centre published with consent.

**Non-goals**

| Out of scope | Owner |
|---|---|
| Venue card, venue page content and actions, finder, favourites, venue share card, report flow | APT-01 |
| Centre profile, sites and their public switch, settings | ONB-02, ONB-03, ONB-05 |
| Registry entries, their visibility and freshness | CTR-01 |
| Capability policy | CTR-05 |
| Need levels | STK-02 |
| Maps, geocoding, distance | SHD-02 |
| Home page; knowledge base | PUB-01; PUB-02 |
| Request board and request cards | PUB-04, REQ-04 |
| Banners | CNT-02 |
| Report tickets; impersonation reports | USR-06; SAF-02, TRS-03 (V1) |
| Event pages and their addresses, shortages, global search, reduced-data mode | GRW-05, OUT-03, PUB-05, PUB-06 (V1) |
| Statistics and honour lists; recruitment kits | PUB-09, DRV-06 (V2) |

Unlike DonorSearch, these pages never show donors who plan to come, top lists or anything about a donor or patient; aggregate counters appear only from V2, as PUB-09's region block (BR-28).

## 3. Users and roles

| Role (persona) | In PUB-03 |
|---|---|
| `guest` [00 P1, P3] | Reads every page; opens short links and codes; calls, gets directions, shares; reports wrong information or a fake bot. Planning and booking hand off to APT-07 and APT-02 after sign-in (ACC-01) |
| `donor`, `requester` [00 P1, P2, P3, P4] | As `guest`; APT-01 adds its personal layer on venue pages only (BR-6) |
| `centre_admin` [00 P8] | For the own centre: preview (BR-25), QR sheets and short links (BR-23), publication status (BR-18). The data itself is edited in ONB-02, ONB-03, ONB-05 and STK-02 |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator` [00 P6, P7] | The same rights as `centre_admin` here, for the own centre |
| `platform_admin` [00 P9] | Preview, sheets and status for any centre; registry-entry sheets; slug corrections (BR-3); publication Tasks (BR-18); parameters |
| `support_agent` [00 P10], `super_admin`, `regional_coordinator` (V1) | Read pages only; no preview or sheets (ONB-02 BR-14 (c)); support works report tickets (USR-06) |
| `platform_moderator` [00 P10] | No PUB-03 right; works impersonation reports (SAF-02) and held content (TRS-01) |
| `system` | Publishes pages, issues slugs and codes, serves redirects |

Section 10 names the matrix rows behind these rights; PUB-03 grants no other rights.

## 4. User stories

1. As a student [00 P1], I want "Samarqand qon topshirish" to land on one page with every place in the city, today's status and current needs, so that I can plan a visit from it.
2. As a relative [00 P3], I want the station's page to say when relatives are received and what to bring, so that my brothers make only one trip.
3. As a relative holding a slip with a station code [00 P3], I want to type the code into the bot, even on a Cyrillic keyboard, and get the station's address, so that I find it without calling.
4. As a regular donor [00 P2], I want to see which groups are especially needed in my region and how fresh that information is, so that I can decide when to come.
5. As a station director [00 P8], I want our page live at go-live and a QR sheet for our entrance and the hospitals we serve, so that people stop phoning us for the address.
6. As a registrar [00 P6], I want to see what a change will look like before it goes public, so that I answer callers the same way.
7. As a platform administrator [00 P9], I want to fix a wrong address without breaking printed sheets.
8. Unhappy: as someone holding an old poster for a closed or merged site, I want to see where to go instead.
9. Unhappy: as a donor, I want stale stock to read "no current information", never yesterday's colour.
10. Unhappy: as a guest who met a look-alike bot, I want to check the official handles and report the fake from any page.
11. Unhappy: as a visitor in a region with no connected station, I want the station's phone and the nearest places on Bedonor rather than an empty page.

## 5. How it works

### 5.1 Entry points
- Search engines and shared links (BR-5, BR-24).
- QR sheets, short links and venue codes scanned, typed or started in the bot (BR-21 to BR-23; BOT-01 BR-26).
- Links from PUB-01, APT-01, REQ-04, PUB-04, CNT-01 and CNT-02 buttons (CNT-02 BR-14).
- Blood Center Portal: "View public page", "Preview" and "Download QR sheet" in ONB-02 S1; "Public page pending" in the ONB-01 checklist.
- Admin Portal: the CTR-01 entry preview, the slug correction (BR-3) and publication Tasks (BR-18).
- From V1: NTF-06 posts, GRW-05 and PUB-05.

### 5.2 Main flow
1. A guest searches for a city and lands on its city page (S3) in the address's language (BR-4).
2. The system renders S3 from the latest published state (BR-18):
   - the banner slot (BR-16) and the need summary (BR-11);
   - APT-01 venue cards with open status, need summary and primary action, in "Open soonest" order (BR-8);
   - "Other places" and, where needed, "Nearest places on Bedonor" (BR-8);
   - the open-requests line (BR-14), "Show map" and "Open in the finder" (BR-17).

   Open status and "Loaded at" are computed at load in Asia/Tashkent server time (BR-18).
3. A card opens the venue page (APT-01 S3), or S5 at the centre address for a single-site centre (BR-9).
4. "I plan to come" opens APT-07 and "Book a time" opens APT-02 with the venue preselected. A guest signs in first (ACC-01) and returns to the same action; the account's source follows how the visit started (BR-22).
5. "Share" shares the page's address in the current locale, which previews as BR-24 sets out.
6. A `centre_admin` downloads the QR sheet of a venue (BR-23) and posts it at the entrance, a hospital or a mahalla office.
7. A passer-by scans it. The short link opens the page in a browser; "Open in Telegram" passes the code to the bot, which previews the venue and opens the page in the mini app (BR-22; BOT-01 BR-26, BOT-04). Typing the code in the bot does the same (BR-21).
8. When the centre later changes its hours, closes a site or is renamed, every affected page, listing and the indexed list follow within `public_pages.publish_lag_minutes`, and former addresses redirect (BR-3, BR-18).

### 5.3 Alternative flows
- **A1 Go-live.** On `centre: onboarding → active` (ONB-01 BR-14), the centre page, venue pages, slugs and codes publish together (BR-18). A visible registry entry's address and code become the centre's (BR-21).
- **A2 Region without a connected centre.** Registry entries under "Other places" and the nearest connected venues elsewhere (BR-8).
- **A3 Renamed, moved, closed, hidden or archived target.** A redirect (BR-3), a move between area pages (BR-7), a final page or "This page is no longer available" (BR-19).
- **A4 Staff.** Preview before publishing (BR-25); sheets and short links (BR-23).
- **A5 Signed-in visitor.** Locale from the account (BR-4); APT-01's personal layer on venue pages only (BR-6).
- **A6 Telegram.** Links the bot sends open in the mini app (BOT-04), where "Open in Telegram" is hidden; a page opened in Telegram's in-app browser works as on the web.
- **A7 Special facilities.** Profile-only facilities (BR-20); hospital-department registry entries (BR-27).
- **A8 Later releases.** From V1: dated session cards (BR-26), OUT-03, CNT-03 and CNT-05 banners (BR-16), LOC-04 locales. From V2: PUB-09's region block (BR-28).

### 5.4 States and transitions
PUB-03 owns no lifecycle and adds no state or transition [02 §1.6 R-1; 00 §5.5 RF-3]. It maps the states it reads to pages within `public_pages.publish_lag_minutes`:

| State read | Page at the address | Indexed | Area pages |
|---|---|---|---|
| `centre.listed`, `centre.pending_verification`, `centre.needs_changes` or `centre.onboarding`, entry visible in CTR-01 | S6, at the centre address that the centre keeps after go-live | Yes | "Other places" |
| The same states, entry not visible | "Page not found" if it never had a page; "This page is no longer available" if it had one (BR-19) | No | No |
| `centre.active` with donor recruitment | S4 with two or more public sites; S5 with one; header-only S4 with none (BR-10) | Yes, except header-only | Its sites under "Venues" |
| `centre.active` or `centre.suspended` where CTR-05 excludes donor recruitment (`OD-04`) | S7; its sites have no venue pages (BR-20) | No | No |
| `centre.suspended` | S4 or S5 with APT-01's banner "Not taking bookings through Bedonor at the moment"; levels show `need_level.unknown` [02 §9.1.1]; no reason shown | Yes | Its sites under "Other places" |
| `centre.closed`, then `centre.archived` | S8 "Closed", then a redirect to the seat region's page (BR-19) | No | No |
| `site.active` or `site.temporarily_closed`, public | Venue page (APT-01), or S5 for a single-site centre | Yes | A venue; temporarily closed ones labelled and listed last |
| `site.draft`, or a site never made public | "Page not found" | No | No |
| A site made non-public after it had a page | "This page is no longer available" with a link to the centre page (BR-19) | No | No |
| `site.closed`, then `site.archived` | APT-01's final page, then a redirect to the centre page, or to the region page when the centre is archived (BR-19) | No | No |
| `need_level.critical`, `.needed`, `.sufficient`, `.unknown` | BR-11 | — | — |
| V1: public `mobile_session` in `event.published` or `event.in_progress` | GRW-05 page | Yes | Dated card (BR-26) |
| V1: `event.finished`, `event.reported`, `event.cancelled` or `event.archived` | GRW-05's page in that state | No | No |
| V1: `shortage.active` | OUT-03 banner (BR-16) | — | — |

### 5.5 Screens and key UI elements

**S1 Regions index: "Where to donate blood in Uzbekistan"** (O'zbekistonda qon topshirish joylari / Где сдать кровь в Узбекистане)
- The 14 regions in [03 §3] order, each with "N places to donate" (everything its region page lists) and "M on Bedonor" (its "Venues"), or "Not yet on Bedonor" when M is zero.
- The national banner slot and "Open the finder".

**S2 Region page: "Where to donate blood: REGION"** (Qon topshirish joylari: REGION / Где сдать кровь: REGION)
- The banner slot and the need summary.
- "Venues" and "Other places", each grouped by district with city links, and "Nearest places on Bedonor" where needed (BR-8).
- The open-requests line, "Show map", "Open in the finder" and "A place is missing or wrong here".
- From V1: sessions and the regional channel (NTF-06). From V2: PUB-09's region block below the need summary (BR-28).

**S3 City page.** As S2 for one `shahar`, without grouping. An empty city reads "No place to donate in CITY is listed yet" and shows the nearest places.

**S4 Centre page**
- Header: name, facility type, the seat's region and city, "Official page on Bedonor", "N places to donate, M open now" and "Information updated DD.MM.YYYY" (BR-10).
- Site cards, the need summary, donation types and notices.
- "About the centre", "Donating for a patient?" (BR-12) and "Hospitals this centre serves" (BR-13).
- The open-requests line.
- Contacts with the official handles, "Report a fake bot or channel" and the scam warning (BR-15).
- The venue code with "Open in Telegram" (BR-21) and "Report wrong information".

**Other screens**

| Screen | Contents |
|---|---|
| S5 Single-site centre page | APT-01 S3 for the one site plus the S4 blocks it lacks (BR-9) |
| S6 Registry-entry page | APT-01's registry-entry content, "Not yet connected to Bedonor", "Information from public sources, checked DD.MM.YYYY", the official handles, the scam warning and "Nearest places on Bedonor"; a department entry also names its hospital and parent (BR-27) |
| S7 Profile-only page | As BR-20 sets out |
| S8 Final pages | "Closed" (BR-19), "This page is no longer available" or "Page not found", each with the nearest places, S1 and "Open the finder"; the chooser of a split district (BR-3) |
| S9 Preview | Banner "Preview — not public"; page, locale and width switchers; a source switch between "Unpublished changes" and a chosen published version; the list of missing fields, fallback locales and held text (ONB-02 BR-14); inert actions; "Preview could not be built; nothing has changed" on error (BR-25) |
| S10 QR sheet dialog | One row per venue code of the centre with the target's name, "Download QR sheet", and the short link with "Copy"; a disabled row says why (BR-23) |
| S11 Link preview | Title, fixed description and fixed image (BR-24) |

**On every page**
- The breadcrumb (BR-17), the banner slot (BR-16) and the official handles in the footer (BR-15).
- Text loads first. Map tiles load only when the map is opened; photos load after the text and never in lists.
- If the map fails, lists, distances and direction links still work.
- Empty blocks are hidden, and a block still loading never shows zeros.

**Channel matrix at MVP** [00 §5.2]

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: search result, shared link, short link, sheet | Complete | Handoff → mini app (code or deep link, BOT-01 BR-26) | Complete | None | Assisted (staff point to the sheet or give the address) |
| Identification | None to read; sign-in only for APT-01 actions (ACC-01, ACC-02) | None for a preview; the linked chat afterwards (BOT-01) | Launch data (BOT-04) | None | Not applicable |
| Read area and centre pages | Complete | Partial: the venue preview for a code (BOT-01 BR-26); Handoff → mini app for the page | Complete | None | Assisted (staff give hours and address by phone) |
| Open a venue code | Complete (short link) | Complete (typed, scanned or start code; a Cyrillic keyboard works, BOT-01 BR-28) | Complete | None; keywords from V2 (BOT-06) | Assisted |
| Plan or book from a page | Handoff → APT-07 or APT-02 | Handoff → mini app | Handoff → APT-07 or APT-02 | None | Assisted (staff-created intent or booking, SCH-03) |
| Call, directions, share | Complete | Handoff → mini app | Complete | None | Assisted |
| Report wrong information or a fake bot | Complete (APT-01 BR-26; SAF-02) | Partial: "Report a fake bot" in Help (BOT-01); other reports through the support chat (USR-06) | Complete | None | Assisted |
| Staff: preview, sheets, short links | Complete in the Blood Center Portal | None | None | None | Not applicable |
| Recovery: closed, moved or hidden target | Complete (final page, redirect or "no longer available", BR-19) | Complete (the final state in the preview, BOT-01 BR-27) | Complete | None | Assisted |

## 6. Business rules

**Pages and addresses**

- **BR-1 Page set.** Pages exist for:
  - the regions index;
  - each of the 14 regions [03 §3], whatever CFG-06 has enabled (SHD-01 BR-26);
  - each current `shahar` (SHD-01 BR-2); the Toshkent shahri region page doubles as its city page;
  - each centre whose state 5.4 maps to a page, at one centre address;
  - each public site (ONB-03 BR-5) of a centre in `centre.active` or `centre.suspended` with donor recruitment, with APT-01's venue page as its content;
  - each visible hospital-department registry entry (BR-27).

  No page exists for the production enterprise, mobile units [02 §9.2.3 invariant 6], draft sites, sites never made public, registry entries never made visible, `tuman` districts (OQ-5) or localities that are only SHD-01 aliases (SHD-01 BR-9).

- **BR-2 Addresses.**
  - Each page has one address per locale live on `public_web` (uz-Latn, uz-Cyrl and ru at MVP; LOC-01 BR-1) and one locale-free address. Each declares its language, the other locale addresses as alternates and the locale-free one as default (LOC-01 BR-10).
  - An address is the LOC-01 BR-10 locale segment (`/uz/`, `/uz-cyrl/`, `/ru/`; none for the locale-free address), a fixed Latin page-kind word and slugs, as in the table below (words proposed, OQ-7).
  - Region and district slugs come from SHD-01 BR-25. Centre, entry and site slugs are made from the uz-Latn name, never the short name, at first publication and at each rename (BR-3):
    - letters of the revised alphabet are first written in 1995 spelling through the LOC-01 BR-21 orthography table [03 U9];
    - o' and g', with any apostrophe form, become o and g; other apostrophes are dropped; other diacritics are removed;
    - each run of other characters becomes one hyphen, giving lowercase Latin letters, digits and single hyphens with no hyphen at either end;
    - a result shorter than three characters gets the SHD-01 slug of the target's district appended;
    - at most 80 characters, cut at the last hyphen within the limit.
  - Centre and entry slugs are unique nationally; site slugs are unique within their centre. A clash with a slug that any other target holds or held appends the SHD-01 slug of the target's district (the seat for a centre), then "-2", "-3" and so on, within the 80 characters.
  - An address never contains personal data, coordinates, a CTR-01 code (CTR-01 BR-3), an SHD-01 district code or any other internal identifier.

| Page | Path after the locale segment |
|---|---|
| Regions index (S1) | `joylar` |
| Region page (S2), Toshkent shahri included | `joylar/<region slug>` |
| City page (S3) | `joylar/<region slug>/<shahar slug>` |
| Centre address (S4 to S8), registry entries included | `markaz/<centre slug>` |
| Venue page (APT-01) | `markaz/<centre slug>/<site slug>` |
| Short link (BR-22) | `k/<venue code>`, locale-free only |

- **BR-3 Permanence and redirects.**
  - An issued address is never given to another target; a target's former slugs stay reserved to it (SHD-01 BR-25 for regions and districts).
  - A new slug is issued when the uz-Latn name changes so that BR-2 gives a different result (ONB-02 BR-4, CTR-01 BR-5), when SHD-01 renames a unit, or when a `platform_admin` corrects a slug. An apostrophe-only change and a switch of `loc.uz_latn.display_orthography` (LOC-01 BR-21; SHD-01 BR-30) are not renames.
  - A correction needs a reason of 10-500 characters, must pass BR-2 and the uniqueness check, and is audited (PRV-03). Of two corrections of one slug the first committed wins and the second is refused, showing the current slug [02 §1.6 R-4].
  - A rename whose result equals one of the target's own former slugs makes that slug current again.
  - Every former address redirects in one step to the target's current address in the same locale; chains are never served. A centre rename moves every venue address under it the same way.
  - A district or city retired into a single successor (a merge or a transfer, SHD-01 BR-11) redirects to the successor's page. A split shows an unindexed chooser listing the successors (S8). A reversal (SHD-01 BR-19) restores the earlier pages at their own addresses and withdraws the reversed change's redirects.
  - A requested address that differs from a canonical one only by letter case, a trailing slash or apostrophes redirects to it; any other unknown address shows "Page not found".

- **BR-4 Language.**
  - A visitor without an account gets the address's locale; locale-free addresses, short links and codes resolve by LOC-01 BR-6, where a share hint (BR-24) ranks after the visitor's own device choice. A signed-in person is redirected on every page to the account's effective locale (LOC-01 BR-7). Region, phone, network location and the centre never decide the language (LOC-01 BR-5).
  - An address in a locale not live on `public_web` (English before LOC-04, Karakalpak) redirects to the same page in the locale LOC-01 BR-6 resolves for the visitor, which is uz-Latn when nothing else applies; stored choices never redirect crawlers or preview fetchers (LOC-01 BR-10).
  - Missing content falls back along `loc.fallback_chain.<locale>` (LOC-01 BR-4) and is marked "Shown in LANGUAGE".

- **BR-5 Indexing.**
  - Indexed: S1; region and city pages that list anything under "Venues" or "Other places" (from V1, also a session); the other pages 5.4 marks "Yes".
  - Never indexed: final pages, "This page is no longer available", "Page not found", empty-area pages, choosers, S7, header-only S4, previews, short links and finder views (APT-01 BR-27).
  - Within `public_pages.publish_lag_minutes`, search engines receive the indexed addresses per locale with their last-change dates, and place details for each venue and registry entry: name, address, coordinates, weekly hours, one phone that is never a personal number (the site's phone, or for a centre its primary phone, both always centre lines under ONB-02 BR-8 (c); for a registry entry its first phone that names no person, CTR-01 BR-8) and, for a temporarily closed site, the closure with its reopen date. Place details never carry need levels, open status, notices or counts.

- **BR-6 Same for everyone.** Pages are identical for every viewer in a given locale. The one exception is APT-01's personal layer for signed-in viewers, which is never publicly cached, shared or printed (APT-01 BR-27). The viewer's location, account, network address or detected region never changes PUB-03 content; banners and the requests line follow the page's region (BR-14, BR-16).

**Area pages**

- **BR-7 Membership.** Sites and registry entries belong to the region and district of their own SHD-01 code, never to a station city or a capital [03 §3; SHD-01 BR-24]. A centre with sites in two regions appears in both (ONB-03 BR-3). After a split, a site flagged `needs_update` shows on every successor's page until it is updated (SHD-01 BR-15, BR-29). An address change moves the venue between area pages within `public_pages.publish_lag_minutes`; its own page address stays. From V1, sessions belong to their venue's district (BR-26).

- **BR-8 Listings.**
  - "Venues": the public sites of `centre.active` centres with donor recruitment, as APT-01 S2 cards with their primary action (APT-01 BR-18, BR-20), in APT-01 BR-13 "Open soonest" order with temporarily closed venues last.
  - "Other places", by name in LOC-01 BR-14 order: visible registry entries (BR-27 entries included) and the public sites of `centre.suspended` centres.
  - Region pages group both lists by district in SHD-01 BR-7 order, with links to city pages. Lists load `venue_finder.page_size` items at a time; counts and the need summary always cover the whole area.
  - A connected venue is a public site in `site.active` of a `centre.active` centre with donor recruitment. An area without one shows "Nearest places on Bedonor": the `venue_finder.min_results_count` connected venues nearest to the area's SHD-01 centroid by straight-line distance (SHD-02), each labelled with its region when outside the area. The block is hidden when no connected venue exists anywhere.
  - An area with nothing listed (no venue, other place or, from V1, session) is an empty-area page: "No place to donate in AREA is listed yet" with the nearest places, not indexed (BR-5).
  - Where neither APT-07 nor APT-02 is enabled for the region (CFG-06), the page reads "Planning through Bedonor is not yet available in REGION: you can donate during reception hours", and cards follow APT-01 BR-20.

**Centre pages**

- **BR-9 Single-site centres and the page's place.** With one public site, S5 sits at the centre address and the site's address redirects there. A second public site switches the centre address to S4 and gives each site its venue page; losing it switches back. Codes resolve throughout, and no venue page is published before its centre page (BR-18). S5 takes its place (breadcrumb, banners, requests line) from its site; S4, S6, S7 and S8 take it from the centre's seat (CTR-01 BR-10, BR-11).

- **BR-10 Centre page content (S4).**
  - Header: name, facility type, the seat's region and city, "Official page on Bedonor" (BR-15), "N places to donate, M open now" (N public sites; M open now under APT-01 BR-9, computed at load) and "Information updated DD.MM.YYYY", the centre's date under ONB-02 BR-18 (a). Site cards carry their own dates and stale warnings (APT-01 BR-23).
  - Blocks, each shown only when it has content:
    - site cards, in BR-8 order;
    - the need summary over the centre's included sites (BR-11);
    - the donation types its public sites offer, by SHD-03 display name in the SHD-03 BR-22 order WB, PL, PLT, RC1, RC2, GRN, MCA, never AUT;
    - the ONB-02 description and photos;
    - valid ONB-02 notices of the centre and its sites, newest first, site notices labelled with the site, up to `venue_finder.max_notices_shown`, then "Show all";
    - the blocks of BR-12 to BR-15 and the venue code (BR-21).
  - With no public site, S4 shows the header without counts, "This centre has no public place to donate at the moment" and the blocks of BR-12 to BR-15, and is not indexed.
  - Area pages show no notices.

- **BR-11 Need summaries.**
  - Only STK-02's per-site, per-group levels are shown, each with its site's last update. Never shown: a merged colour [02 §14.1.2 invariant 6], counts or days of supply [00 §4.6 M34 note], or a "rare" label (CNF-50).
  - Included sites: on area pages, the "Venues" in `site.active` whose centre has a public need indicator (CTR-05, `OD-04`); on S4, the centre's own such sites. Temporarily closed sites, "Other places", registry entries and profile-only facilities add nothing. If STK-02 does not answer, every level counts as `need_level.unknown`.
  - The summary has up to three lines:
    1. "Especially needed": each group at `need_level.critical` at an included site, in APT-01 BR-16 group order, with up to `public_pages.need_sites_per_group` of those sites in BR-8 order and each site's update time, then "and N more", which opens the finder in area mode filtered to that group (APT-01 BR-11).
    2. "Also needed": the same for `need_level.needed`, leaving out groups already in line 1.
    3. Only when lines 1 and 2 are empty: "Sufficient for all groups at the moment" if every included site has all eight groups at `need_level.sufficient`; "No group is marked as needed at the moment" if any level is known but the first case fails; otherwise, and when no site is included, "No current need information".
  - An unknown level never has a colour, and line 3 never has a colour or a level icon. Group labels follow LOC-01 BR-18 and level labels STK-02's display names, with icons and words. "What do these levels mean?" links to PUB-02.

- **BR-12 Donating for a patient.** Where CTR-05 lets the centre moderate requests, S4 and S5 show:
  - each public site's intake rules for replacement donors (ONB-05 BR-30): intake hours, the documents note and the default instructions, listed per site on S4;
  - "Any blood group is accepted" for the need profile "Any group", or the accepted groups and components of the centre's need profile (ONB-05 BR-29) [00 §2.2 Need profile];
  - the fixed sentence that donations join the general supply and that treatment follows clinical need whether or not donors come [03 §11];
  - links to PUB-02's replacement-donation article and to "Ask for donors" (REQ-01, which routes by the hospital, HOS-01).

  The block never promises that the blood goes to the patient [00 §5.6 WR-10] and never names a patient or a request. "Ask for donors" is hidden while the centre is `centre.suspended` or where REQ-01 is disabled for the region (CFG-06). A site whose intake hours are "Same as reception hours" shows "During reception hours", and a site without a documents note or instructions omits those lines.

- **BR-13 Hospitals served.** S4 and S5 list by name, in LOC-01 BR-14 order, the HOS-01 hospitals whose confirmed serving centre is this centre (ONB-01 CL-13). The first `public_pages.max_list_items` show, then "Show all". No contacts, departments or patients appear. The block is hidden while the centre is `centre.suspended` or when HOS-01 does not answer, and a hospital closed in HOS-01 drops out within `public_pages.publish_lag_minutes`.

- **BR-14 Open requests.** Region, city and centre pages show "Open requests in REGION: N" (LOC-01 BR-17 plurals), linking to the PUB-04 board filtered to that region; a centre page takes its region under BR-9. N is the number of requests the board lists for the region at load: `request.active`, `request.partially_covered` and `request.covered`, never flagged `request.hidden_from_public`. The line is hidden when N is zero, when the public request board is switched off for the region (CFG-06; [02 §1.6 R-7]) or when PUB-04 does not answer. It never shows request detail.

- **BR-15 Trust.**
  - Contacts come only from ONB-02 for connected centres or CTR-01 for registry entries. Phones follow [00 §5.6 WR-6] and are tap-to-call.
  - S4 to S7 show the official handles [00 §2.11 Official handle] with "Report a fake bot or channel", which opens SAF-02 with the CFG-07 `report_reason` code `impersonation`, as BOT-01's Help does, and the SAF-01 scam warning beside the contacts [00 §2.14 Scam warning]. Area and final pages carry the handles and the report link in the footer.
  - "Official page on Bedonor" appears only on pages of `centre.active` and `centre.suspended` centres.
  - Registry entries read "Not yet connected to Bedonor" and "Information from public sources, checked DD.MM.YYYY", the CTR-01 last-checked date (CTR-01 BR-9).
  - APT-01 BR-23's stale warning applies after `venue_finder.profile_stale_after_days`.
  - No person's name or photo appears, except a staff contact that ONB-02 published with consent (ONB-02 BR-9); registry entries never show a name (CTR-01 BR-8).

**Every page**

- **BR-16 Banners.** Each page has one CNT-02 slot, with order and capacity from CNT-02 BR-10. Region, city and centre pages, S6, "Closed" and "no longer available" pages and choosers show national items and items for the page's region (CNT-02 BR-9 (a); BR-9 here for centre pages). S1 and "Page not found" show national items only (CNT-02 BR-9 (f)). A centre's own status and notices win over a banner that contradicts them (CNT-02 E13). From V1, the slot also carries OUT-03 banners while `shortage.active` covers the page's sites, and CNT-03 and CNT-05 banners (CNT-02 BR-19). If CNT-02 does not answer, the slot stays empty and the page renders.

- **BR-17 Navigation and reports.**
  - Breadcrumb: area pages show Uzbekistan › region › city; S4, S6, S7 and S8 show the seat's region, its city when the seat district is a `shahar`, then the centre; S5 and venue pages show the site's region and city, then the centre, and venue pages end with the site.
  - "Open in the finder" opens APT-01 in area mode (APT-01 BR-4, BR-12) for the area page's area, or for a centre page's place: the city when it is a `shahar`, otherwise the region.
  - "Report wrong information" (S4 to S7, venue pages) and "A place is missing or wrong here" (S2, S3) open APT-01's report flow (APT-01 BR-26) with the page reference and the CFG-07 `venue_info_report` reasons, `missing_place` included on area pages. Reports on registry entries reach CTR-01's re-check (CTR-01 BR-18). Reports never change data.

**Publication and lifecycle**

- **BR-18 Publication.**
  - Confirmed changes in ONB-02, ONB-03, ONB-05, CTR-01, CTR-05, STK-02, HOS-01 and CFG-06, and centre, site and (V1) event state changes, reach every affected page, listing and the indexed list within `public_pages.publish_lag_minutes`.
  - Changes apply in commit order, and a page never returns to a state older than one already published [02 §1.6 R-4].
  - All locales of a page publish together; if one fails, every locale keeps the previous version.
  - A venue page publishes only after its centre page, and a card joins a listing only once its page is published.
  - At go-live (ONB-01 BR-14), the centre's pages, slugs and codes publish together.
  - If publication fails, ONB-01 and ONB-02 show "Public page pending" and retries run without undoing go-live or the source change. After `public_pages.publish_alert_minutes` a Task opens for `platform_admin`, one per page, and closes when publication succeeds.
  - Open status, notice expiry and every other time-dependent label are computed at load in Asia/Tashkent server time, never from the device clock (APT-01 BR-9). After `public_pages.open_page_refresh_minutes`, an open page shows "Loaded at HH:MM" and "Refresh".

- **BR-19 Ends.**
  - `centre.closed`: S8 shows "Closed" and the date; the public text of its CFG-07 `facility_status` reason only for codes that have one (CFG-07 BR-5), never internal-only ones [02 §1.6 R-3]; a link to the successor centre where CTR-01 records `merged_into` (CTR-01 BR-14); and the nearest places (BR-8).
  - `site.closed`: APT-01's final page at the site address.
  - Closed centres and sites leave listings and the indexed list within `public_pages.publish_lag_minutes`. Re-opening within `centre.reopen_window_days` or `site.reopen_window_days` [02 §16.7] restores the same addresses and codes.
  - Archiving [02 §9.1.1, §9.2.1]: a `centre.archived` centre address, and every venue address under it, redirect to the page of the centre's seat region; a `site.archived` site address redirects to its centre page, or to that region page when the centre is archived. Redirects to a lineage successor are proposed (OQ-4, OQ-8).
  - A registry entry whose CTR-01 visibility is switched off, and a site made non-public (ONB-03 BR-5) after it had a page, show "This page is no longer available" with the nearest places and, for a site, a link to its centre page. They keep their address and code, and the page returns when the visibility returns.
  - The reason for a suspension is never shown.

- **BR-20 Profile-only facilities.** Where CTR-05 excludes donor recruitment (private plasma centres by default, `OD-04`), the address of a `centre.active` or `centre.suspended` centre shows S7 only:
  - the name, facility type, region, the primary site's address (ONB-03 BR-6) and the primary phone (ONB-02 BR-8);
  - the official handles and the scam warning;
  - "This facility does not take donors through Bedonor".

  S7 has no cards, need block, notices, donation types, actions or sheet, and is not listed, counted or indexed. The centre's sites have no venue pages: addresses issued while recruitment was allowed redirect to S7, and their codes open S7. No code is issued while S7 applies. When CTR-05 allows recruitment, normal rules apply at the same addresses and missing codes are issued; when CTR-05 withdraws it, the pages become S7 within `public_pages.publish_lag_minutes`. Before connection such a facility has no page, because CTR-01 keeps its entry non-public (CTR-01 BR-22).

**Codes, sheets and previews**

- **BR-21 Venue codes.**
  - At first publication, every centre address with a page (registry entries and BR-27 entries included) and every public site gets a code, except while BR-20 applies.
  - A code is the prefix M, registered in BOT-01's code prefixes (OQ-2), plus six characters from 3, 4, 6, 7, 9, A, C, E, H, K, M, P, T and X, the alphabet REQ-04 BR-1 also uses. Every letter has a Cyrillic look-alike that BOT-01 BR-28 reads as Latin, and the digits 0, 1, 2, 5 and 8, which resemble letters, are left out, so a code typed on either keyboard works; reading a Cyrillic "З" typed for 3 is proposed to BOT-01 (OQ-2).
  - Codes are drawn at random; a draw equal to any code of any family ever issued is drawn again. Codes are never reused, never expire and survive renames, moves and slug corrections.
  - A code points to a centre, entry or site record, not to a page kind: a registry entry's code opens the centre page after go-live, and a single-site centre's site code opens S5.
  - A code opens its target's current page, final page or redirect target (BOT-01 BR-27), in the bot and through the short link alike.
  - S4, S5, S6 and venue pages show their code next to "Open in Telegram", which is hidden inside the mini app.

- **BR-22 Short link and source.**
  - Each code has a locale-free short link (`k/<code>`, BR-2) that opens the code's page in a browser in the LOC-01 BR-6 locale. "Open in Telegram" there passes the code to the bot as a start code (BOT-01 BR-25, BR-26).
  - The account's source is its first touch under ACC-01 BR-19 (within `registration.source_keep_hours`; BOT-01 BR-29 in the bot). Short links, scanned or typed codes, "Open in Telegram" and every page that carries a venue code (S4, S5, S6 and venue pages) are source-bearing and record `centre_qr` with that code. S1, region, city and final pages carry no source, so a visit that touches only them records `organic` unless another source applies.

- **BR-23 QR sheet.**
  - Who: the centre's own staff, that is every holder of a centre role at that centre (all hold [00 §4.6 M38] read or full rights), with an accepted undertaking [00 §4.7 SG-5], and `platform_admin` for any centre, as ONB-02 BR-14 (c) also states. Sheets of registry entries and BR-27 entries: `platform_admin` only.
  - When: only for a code with a live target, that is S4 or S5 of a `centre.active` centre, a public site of such a centre in `site.active` or `site.temporarily_closed`, or a visible registry entry. Otherwise S10 disables the row and says why.
  - Content, on one A4 portrait sheet per code:
    - the name and address in the sheet languages, the landmark, and the phone ONB-02 BR-8 (c) assigns to the sheet: the centre's primary phone on a centre sheet, the site's phone on a site sheet, both always centre lines; for a registry entry, its first phone that names no person (CTR-01 BR-8);
    - a QR code for the short link that stays scannable when the sheet is printed in black and white at 100% on A4;
    - the code in large type, "Send this code to" with the official bot handle, and the short link in text;
    - the official handles, the scam-warning line and the download date (DD.MM.YYYY).
  - Languages: uz-Latn plus every ONB-05 printout language (ONB-05 BR-31), at most three, ordered uz-Latn, uz-Cyrl, ru; uz-Latn and ru while ONB-05 has none recorded.
  - Never on a sheet: hours, need levels, notices, counts, a person's name or other personal data, which would go stale or outlive consent on a wall.
  - Sheets are generated on demand, not stored, and each download is audited.

- **BR-24 Link previews.**
  - Each address, venue pages included, gives a title (the name and city, or "Where to donate blood: AREA"), a fixed description per page kind and locale, and a fixed image with the name and the Bedonor mark.
  - Previews use the address's locale, else the share hint: "Share" on PUB-03 pages adds the sharer's effective locale as the LOC-01 BR-10 share hint, which sets the preview's language. Short links and printed QR codes carry no hint and preview in the LOC-01 BR-6 locale, which is uz-Latn for messengers that send no language.
  - Previews never show need levels, open status, counts, notices or personal data, which messengers would freeze. Final and "no longer available" pages preview their state.
  - The text of APT-01's venue share card stays with APT-01.

- **BR-25 Preview (S9).**
  - ONB-02 S5 (ONB-02 BR-14) previews S4 or S5 and the venue pages; the CTR-01 entry page previews S6 for `platform_admin`. S9 builds them from saved but unpublished content, or from a chosen published version, in every live locale and in phone and wide widths.
  - S9 is marked "Preview — not public", lists missing fields, fallback locales and held text, shows no code and keeps its actions inert.
  - Only the BR-23 holders for that centre see it, after sign-in. It is never indexed, publicly cached or given a public address, and a forwarded link shows "Page not found" to anyone else.
  - In `centre.onboarding` it renders S4 or S5 from the sites marked "Open at go-live" and serves ONB-01 item CL-4; afterwards it serves pending edits.

**Later releases and registry units**

- **BR-26 Mobile sessions (V1).** A public `mobile_session` in `event.published` or `event.in_progress` [02 §11.2.2 invariant 7], starting within `walk_in_intent.planning_horizon_days`, appears as a dated card on its centre's page and on the region and city pages of its venue, and opens GRW-05. Finished or cancelled sessions leave listings and the indexed list within `public_pages.publish_lag_minutes`. GRW-05 owns the event page, its address and its final states. Until SCH-05 is enabled for a centre, its sessions appear only as ONB-02 notices (BR-10; ONB-02 BR-17).

- **BR-27 Hospital-department entries.** A CTR-01 hospital-blood-department unit entry made visible while its parent is not connected (CTR-01 BR-2, BR-15) gets S6 at its own centre address (BR-2) and a code, names its HOS-01 hospital and its parent, and is listed under "Other places" in its own district.
  - When ONB-03 links the entry to a site of the parent (ONB-03 BR-4 (g)) and that site becomes a public venue, the entry address redirects to the venue page and the code opens it.
  - At the parent's go-live, an entry not linked to a public site leaves listings (CTR-01 BR-13); its address shows "This page is no longer available" with a link to the parent's centre page, which its code also opens.

- **BR-28 PUB-09 region block (V2).** From V2, region pages place PUB-09's region block (PUB-09 S3) directly below the need summary when PUB-09 supplies one. PUB-03 computes nothing; the block follows PUB-09's snapshot, suppression and preview rules. City, centre and venue pages never carry it.

**Parameters.** These parameters are new and proposed for [02 §16] under [00 §5.5 RF-2] (OQ-1). They are seeded at deployment and edited through CFG-03 with audit.

| Parameter | Default | Who can change |
|---|---|---|
| `public_pages.publish_lag_minutes` | 5 | `platform_admin` |
| `public_pages.publish_alert_minutes` | 30 | `platform_admin` |
| `public_pages.open_page_refresh_minutes` | 30 | `platform_admin` |
| `public_pages.need_sites_per_group` | 3 | `platform_admin` |
| `public_pages.max_list_items` | 10 | `platform_admin` |

Parameters this feature reads but does not own:

| Parameters | Owner |
|---|---|
| `venue_finder.page_size`, `.min_results_count`, `.max_notices_shown`, `.profile_stale_after_days` | APT-01 (proposed) |
| `walk_in_intent.planning_horizon_days` | [02 §16.4] |
| `centre.reopen_window_days`, `centre.archive_after_days`, `site.reopen_window_days`, `site.archive_after_days` | [02 §16.7] |
| `need_level.stale_after_hours` | [02 §16.12] |
| `loc.fallback_chain.<locale>`, `loc.uz_latn.display_orthography` | LOC-01 |
| `geo.change_reversal_window_days` | SHD-01 |
| `bot.invalid_code_limit_per_hour` | BOT-01 |
| `registration.source_keep_hours` | ACC-01 |

## 7. Data

**Owned**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Page address | Locale segment, page-kind word, slugs | Yes | BR-2 | Public; not personal |
| Centre, entry and site slug | Text | At first publication | Lowercase a-z, 0-9 and single hyphens; 3-80 characters; unique in its namespace (BR-2) | Public; permanent |
| Former address | Slug, target, valid from, cause (rename, correction, geography change) | System | Never given to another target (BR-3) | Internal; kept permanently |
| Slug correction | Old and new slug, reason (text, 10-500), actor, time | For corrections | BR-3 | Internal; audited |
| Venue code | Text, 7 characters | At first publication | "M" plus six of 3, 4, 6, 7, 9, A, C, E, H, K, M, P, T, X; unique across all code families | Public; printed; permanent |
| Code target | Centre, entry or site record; issued at | System | One target per code; a BR-27 entry's code follows BR-27 | Internal |
| Short link | `k/<code>` | System | BR-22 | Public |
| Publication status | Per page: published, pending or failed; last success; first failure; attempts | System | BR-18 | The centre's BR-23 holders; `platform_admin` |
| Publication Task | Page, opened at, closed at | System | At most one open Task per page | `platform_admin` |
| View and scan counts | Daily counts per page, page kind, locale and entry point (search, link, short link, bot code, internal) | System | No account, device or network identifier; no coordinates | Not personal; `platform_admin`; `platform_analyst` from V1 |
| QR sheet, preview, link-preview image | Generated content | — | BR-23 to BR-25 | Not stored by PUB-03; preview images are public content |

**Read** (public unless marked internal)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Names, type, description, photos | Text per locale; enum; images with alternative text | Names | uz-Latn and ru required; uz-Cyrl derived by LOC-02 unless typed | ONB-02 BR-4, CTR-01 BR-5 |
| District, address, landmark (mo'ljal), coordinates | SHD-01 code; text in both scripts and ru; WGS 84 | Yes; coordinates for sites | Inside Uzbekistan [03 §7] | ONB-02 BR-5, ONB-03, CTR-01 BR-10, BR-11 |
| Phones, Telegram handle, email, website | E.164 list with label, owner (centre line or personal) and order; text | One phone | [03 §5]; ONB-02 BR-8 | Personal numbers only with consent (ONB-02 BR-9); owner type internal |
| Hours, walk-in policy, intake rules, printout languages, donation types, notices | Intervals; enums; text; codes | Hours and types for sites | Never AUT; expired notices hidden | ONB-02, ONB-05, SCH-01, SHD-03, CFG-03 |
| Public venue switch, site kind, hospital link, primary site; entry visibility, last-checked date, lineage | Flags; references; dates | Yes | — | ONB-03 BR-4 to BR-6; CTR-01 BR-9, BR-14, BR-15; internal except the date and the successor's name |
| Capabilities and feature flags | Flags | Yes | — | CTR-05, CFG-06; internal |
| Centre, site and event states; closure reason | [02 §9.1], [02 §9.2], [02 §11.2]; CFG-07 code | Yes | Public text only for codes that have one | ONB-01, ONB-03, CTR-02, SHD-07 |
| Need level per site and group | State and update time | Where allowed | [02 §14.1] | STK-02 |
| Hospitals served, open-request count, banners | Names; integer; items | No | Confirmed routings only | HOS-01, PUB-04, CNT-02 |
| V2: region block | PUB-09 tiles | No | PUB-09 rules | PUB-09 |

**Reference and seeded data**
- SHD-01 geography with slugs, centroids and aliases.
- Visible CTR-01 entries for the RBTC and the 13 regional stations, with hours and contacts, so every region page lists a place on day one [03 §2; 03 U3, owner RBTC]; the production enterprise and the private plasma centres stay non-public (CTR-01 BR-23).
- SHD-03 donation types; the CFG-03 calendar; the CFG-07 `facility_status` public texts, the `venue_info_report` family and the `report_reason` code `impersonation`.
- BOT-01 code prefixes with M registered; the official handles (CFG-05); the LOC-01 BR-21 orthography table once filled.
- Fixed titles, descriptions and preview images per page kind and locale, imported as LOC-01 strings until CFG-04 (V1).
- The `public_pages.*` defaults.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Rename or slug correction | New slug; old addresses redirect in one step; codes and sheets keep working (BR-3, BR-21) |
| E2 | Two centres with one name | The later one gets its district's slug appended (BR-2) |
| E3 | Station not in the regional capital (Chirchiq, not Nurafshon); a centre with sites in two regions | Placed by each site's own district; the centre page lists all its sites (BR-7) [03 U4] |
| E4 | District merged, renamed, transferred or split | Redirect to the single successor, or an unindexed chooser after a split; flagged sites shown on every successor (BR-3, BR-7) |
| E5 | Locale not live; missing text | Redirect to the locale LOC-01 BR-6 resolves; fallback marked (BR-4) |
| E6 | Region not enabled in CFG-06, or without a connected centre | Pages exist with registry entries, nearest places and the planning line (BR-1, BR-8) |
| E7 | Area with nothing listed | Empty-area page with the nearest places; not indexed (BR-5, BR-8) |
| E8 | Stale stock, suspended centre, temporarily closed site | "No current information", never the last colour [02 §14.1.2 invariant 3]; such sites add nothing to summaries (BR-11) |
| E9 | STK-02 or PUB-04 does not answer | Levels count as unknown; the requests line is hidden (BR-11, BR-14) |
| E10 | Old link or sheet for a closed target | Final page with the nearest places (BR-19) |
| E11 | Target re-opened within the window | Same addresses and codes (BR-19) |
| E12 | Archived target | One-step redirect; codes follow (BR-19) |
| E13 | Publication fails | "Public page pending", retries, then a Task; go-live stands (BR-18) |
| E14 | Single-site centre gains or loses a public site | Switch under BR-9; no broken address |
| E15 | Visible registry entry hidden | "This page is no longer available"; out of listings and the index (BR-19) |
| E16 | Profile-only centre later allowed to recruit | S7 becomes S5 or S4 at the same address, with codes (BR-20) |
| E17 | Messenger shows a cached preview | Previews carry nothing time-sensitive (BR-24) |
| E18 | Page left open for hours; wrong device clock | "Loaded at HH:MM" and "Refresh"; Tashkent server time (BR-18; APT-01 BR-9) |
| E19 | Fake sheets, look-alike bots or channels | Official label and handles on pages; official bot handle, code and short link on sheets, so the printed code typed in the official bot shows the real venue; "Report a fake bot or channel" goes to SAF-02, then TRS-03 from V1 (BR-15, BR-23) |
| E20 | Codes typed in lowercase, with spaces or on a Cyrillic keyboard; guessed codes | Read under BOT-01 BR-28; a code opens only a public page, so guessing reveals nothing; SAF-03 throttles invalid attempts (BR-21) |
| E21 | Scrapers | Only public data exposed; SAF-03 throttles abusive rates, not ordinary visitors (BR-6) |
| E22 | Non-public hospital blood department site | No page or listing; the hospital may still be listed as served (BR-1, BR-13) |
| E23 | Centre publishes a staff mobile | Shown on the page as published (ONB-02 BR-9); never on sheets or in place details (BR-5, BR-23) |
| E24 | Request board switched off | Requests line hidden (BR-14) |
| E25 | Preview link forwarded | "Page not found" for anyone who is not a BR-23 holder for that centre (BR-25) |
| E26 | Site made non-public after it had a page | "This page is no longer available" with a link to the centre page; code kept, sheet disabled; restored when switched back (BR-19, BR-23) |
| E27 | The last public site of an active centre is made non-public | Header-only S4, not indexed (BR-10) |
| E28 | Centre with sites in two regions | S4's breadcrumb, banners, requests line and archive redirect use the seat's region; each site is on its own region's pages (BR-7, BR-9, BR-14, BR-16, BR-19) |
| E29 | Hospital-department entry visible before its parent connects; the parent goes live | Redirect to the department's venue page, or "no longer available" with a link to the parent (BR-27) |
| E30 | Listed facility temporarily closed (CTR-01 BR-16 switches its visibility off), then reopened | "No longer available", then the same address and code again (BR-19) |
| E31 | Centre closed as merged; site merged into another site; registry entry archived as a duplicate; facility returning after the re-open window (`rejoined_as`) | S8 links the successor centre; APT-01's final page for the site; archived addresses redirect to the region or centre page [02 §9.1.1, §9.2.1]; the returning facility's new entry gets a new slug while the old one stays reserved (BR-2, BR-3); successor redirects proposed (OQ-4, OQ-8) |
| E32 | Rename back to a former name | The former slug becomes current again (BR-3) |
| E33 | Name in the revised 2026 alphabet, with other diacritics, or folding to under three characters | Folded under BR-2 [03 U9]; the district slug appended when short |
| E34 | `loc.uz_latn.display_orthography` switched to 2026 | Displayed names change; slugs do not (BR-3; LOC-01 BR-21) |
| E35 | Two changes committed close together (a rename and a closure); publications arriving out of order | Applied in commit order; a page never returns to an older state (BR-18) |
| E36 | Two `platform_admin` correct one slug at once | First commit wins; the second is refused showing the current slug (BR-3) |
| E37 | One locale fails to publish; a venue page is ready before its centre page | Every locale keeps the previous version; the venue page and its card wait for the centre page (BR-18) |
| E38 | Address typed with capitals, a trailing slash, an apostrophe or an unknown slug | Redirect to the canonical address, or "Page not found" with S1 and the finder (BR-3) |
| E39 | Geography change reversed (SHD-01 BR-19) | Earlier pages restored at their own addresses; the change's redirects withdrawn (BR-3) |
| E40 | Area whose only places are suspended centres' sites or registry entries; no connected venue anywhere yet | "Other places" plus the nearest places; the nearest-places block hidden while none exists (BR-8) |
| E41 | One group critical at one site and needed at another; all-sufficient sites beside a stale one | The group appears once, under "Especially needed"; line 3 reads "No group is marked as needed at the moment" (BR-11) |
| E42 | Recruitment withdrawn from an active centre (CTR-05) | S7 at the same address; site addresses redirect to S7; codes open S7; sheets disabled (BR-20) |
| E43 | Centre suspended | Banner and phones; hospitals block, "Ask for donors" and sheets withheld; the reason never shown (BR-12, BR-13, BR-19, BR-23) |
| E44 | Staff contact's consent withdrawn while sheets hang on walls | Sheets only ever carry the centre's primary line, so they stay valid (BR-23) |
| E45 | ONB-05 printout languages not yet recorded | Sheet in uz-Latn and ru (BR-23) |
| E46 | CNT-02 or HOS-01 does not answer | Empty banner slot; hospitals block hidden; the page renders (BR-13, BR-16) |
| E47 | Short link opened in Telegram's in-app browser or in the mini app; visitor without Telegram or with the bot blocked | "Open in Telegram" in the browser, hidden in the mini app; the short link works in any browser (BR-21, BR-22) |
| E48 | Suspended or banned account, or an under-18 visitor | Public content unchanged; actions refused by their owners (APT-07, APT-02, ACC-01) (BR-6) |
| E49 | Many venues in one area (Toshkent shahri) | Batches of `venue_finder.page_size`; counts and summaries cover the whole area (BR-8) |
| E50 | Preview or sheet requested by staff with an outdated undertaking, an ended role or another centre's scope | Refused, with scope checked at the action [00 §4.7 SG-5, SG-6] (BR-23, BR-25) |
| E51 | Registration after a code or a centre or venue page, versus after region and city pages only | `centre_qr` with the code; `organic` (BR-22) |
| E52 | V1: SCH-05 enabled for a centre with live session notices | Notices run to their end (ONB-02 BR-17); new sessions appear as dated cards (BR-26) |

**Degraded connection and paper fallback (staff steps)** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Preview a change | Text first; "Preview could not be built; nothing has changed" on time-out | No preview; published pages stay as they are | ONB-02 "Print" of a notice | Preview again when online |
| Download a QR sheet | The download resumes and is offered only when complete | Earlier printed sheets keep working, because codes never change | The last printed sheet | None |
| A change reaches the pages | "Public page pending" and retries (BR-18) | Pages keep the last published version | Door sign; the phone on the sheet | Publication runs on recovery in commit order |

**Offline and low-literacy** [00 §5.2]
- **OL-1 No connection.** Sheets and APT-01's print view keep the address, landmark, phone and code on paper; the bot's venue preview stays readable in the chat.
- **OL-2 No smartphone.** Sheets at mahalla offices and hospitals show the phone and a code that a relative can type for an elder; staff give hours by phone; proxy profiles from V1 (DPR-09).
- **OL-3 Shared phone.** Pages say nothing about the viewer; the personal layer needs sign-in and the PIN lock (ACC-05).
- **OL-4 Low literacy.** Icons always come with words, and colour is never used alone; each card has one action, and calling is one tap; plain-language variants from V1 (PUB-06).
- **OL-5 Language and script.** Three locales at MVP and more with LOC-04 (V1); names in the page's script (LOC-02); codes work on Latin and Cyrillic keyboards (BR-21).
- **OL-6 Data cost.** Text first; map tiles only when opened; photos after the text and never in lists; no video; reduced-data mode from V1 (PUB-06).

## 9. Notifications and integrations

PUB-03 sends no budgeted message and no message about a person.

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Notes |
|---|---|---|---|---|---|---|---|
| Venue preview | A venue code is opened in the bot | That chat | `public` | T | Bot (rendered by BOT-01) | At once; invalid codes throttled per `bot.invalid_code_limit_per_hour` (BOT-01 BR-28) | Name, city, address, "Open"; footer [00 §5.1 MS-7] |
| Link preview | An address is shared | The chat the sharer picks | `public` | Not a platform send | Messengers | Fetched by the messenger; fixed content (BR-24) | — |
| Page links in the go-live notice | Go-live publication | Every `centre_admin` and active staff member | `personal` | T | Staff bot (ONB-06), SMS fallback, inbox | Once, at go-live | Sent by ONB-01 [02 §9.1.1]; "Public page pending" while retrying |
| Report acknowledgement | A signed-in person reports | Reporter | `personal` | T | Inbox, bot | Once per report; reports throttled by SAF-03 | Owned by USR-06 |

A publication delay raises a Task for `platform_admin` (BR-18), not a message.

**Integrations**

| Direction | Features |
|---|---|
| Calls | APT-01, ONB-02, ONB-03, ONB-05, CTR-01, CTR-05, STK-02, SHD-01 to SHD-03, HOS-01, PUB-02, PUB-04, REQ-01, CNT-02, CFG-03, CFG-06, CFG-07, LOC-01 to LOC-03, SAF-01 to SAF-03, ACC-01, BOT-01, BOT-04, USR-06, PRV-03 |
| Calls, from V1 or V2 | GRW-05, SCH-05, OUT-03, CNT-03, CNT-05, NTF-06, LOC-04, PUB-06; PUB-09 (V2) |
| Called by | PUB-01, APT-01, ONB-01, ONB-02, CTR-01, BOT-01, ACC-01, CNT-01, CNT-02, REQ-04; PUB-05 from V1 |

## 10. Permissions and privacy

**Rights**
- Reading pages: [00 §4.6 M01].
- Previews, sheets, short links and publication status: the centre's own staff under [00 §4.6 M38] read or full rights and `platform_admin` for any centre (BR-23), with the role's accepted undertaking and second factor [00 §4.7 SG-4, SG-5], scope checked at every action [00 §4.7 SG-6].
- Slug corrections: `platform_admin` under M38 full rights.
- Registry visibility and capabilities stay under M39; the capability policy and kill switches override page actions [00 §4.7 SG-7].

**Data and legal basis** [00 §5.4 LC-8]

| Data | Class | Legal basis | Operator and processors | Retention |
|---|---|---|---|---|
| Centre, site and registry content, notices, need levels, hospital names | Organisation data, not personal | Publication by the centre under the platform terms (PRA-03; ONB-02); public sources for registry entries (CTR-01 BR-9) | The centre for its ONB-02 content after go-live; the platform for registry entries and for publication. This is a proposed reading of `OD-14`, which does not name public pages. The map provider is a processor for map views (`OD-11`) | While published; pages end under BR-19 |
| A staff contact published by a centre | Personal, ordinary | The holder's consent recorded in ONB-02 (Personal Data Law ZRU-547 (2019) Art. 21) | Centre | Removed within `public_pages.publish_lag_minutes` of withdrawal; never on sheets or in place details |
| A person-identifying contact on a registry entry | Personal, ordinary | Published by the facility itself on an official source (CTR-01 BR-8); the provision awaits legal confirmation (CTR-01 section 10) | Platform | While the entry is visible; never on sheets |
| `centre_qr` source on an account | Personal, ordinary | Ordinary-data consent at registration (PRV-01; ZRU-547 Art. 21) | Platform | As ACC-01 sets |
| View and scan counts | Not personal | None needed: aggregates without identifiers | Platform | Until PRV-04 sets a period (V1) |
| Staff named in audit entries (corrections, downloads, preview opens) | Personal, ordinary | The staff undertaking and the platform agreement (PRA-03) | Platform | As PRV-03 sets |

**No health data.** Need levels describe stock, and the requests line is an anonymous count. Nothing about any donor or patient appears, so Health Law 265-I Art. 45 is not engaged.

**Audit (PRV-03)**, with actor, role, scope, channel and time:
- slug corrections, with the reason and the old and new address;
- code issuance and code target changes;
- publication failures and the opening and closing of Tasks;
- sheet downloads, with the code;
- previews opened by `platform_admin`, because a preview can show a centre's consented staff contact.

Public reads are not audited.

**Retention.** Addresses, former addresses and codes are kept permanently, because printed sheets and shared links outlive their targets; these records hold no personal data. Publication status keeps the latest state per page; failures remain in the audit trail.

## 11. Localization and regional notes

- **Addresses.** One address per live locale with the LOC-01 BR-10 segments and a locale-free default; Karakalpak and donor English arrive with LOC-04 (V1). Page-kind words and slugs are Latin and identical in every locale.
- **Titles.** "Qon topshirish joylari: Samarqand viloyati" / "Где сдать кровь: Самаркандская область". The pattern avoids Uzbek case suffixes and Russian declension by using SHD-01's nominative full names, which carry the kind word, so Samarqand shahri and Samarqand tumani never look alike (SHD-01 BR-6). Final strings go through LOC-03, and from V1 also CFG-04.
- **Slugs.** Made from the uz-Latn name in 1995 spelling (BR-2); the revised Latin alphabet [03 U9] changes the display, never a slug.
- **Scripts.** Centre texts appear in the page's script, with uz-Cyrl derived by LOC-02 when not typed; Russian names and addresses are typed, never transliterated (ONB-02 BR-4); region and district names are reviewed, never generated (SHD-01 BR-4); every apostrophe form is accepted in input (LOC-01 BR-19).
- **Regions.** Names and order follow [03 §3]; Toshkent shahri and Toshkent viloyati have separate pages; a station is never placed by its city or a capital.
- **Formats.** Phones per [00 §5.6 WR-6]; dates DD.MM.YYYY and 24-hour times in Asia/Tashkent, with "Tashkent time" on devices in another zone (LOC-01 BR-15); numbers per LOC-01 BR-16 [03 §9; 03 U11]; plurals per LOC-01 BR-17; blood groups per LOC-01 BR-18 (O(I) in uz-Latn, 0(I) in uz-Cyrl and ru).
- **Landmarks.** Each address shows its landmark (mo'ljal) [03 §7; 03 U8].
- **Holidays.** Holidays and Ramadan hours come from CFG-03 through APT-01 BR-8 [03 §10; 03 U12].
- **Codes.** Letters with Cyrillic look-alikes and digits that do not resemble letters, so a code can be printed, read aloud and typed on a Latin or Cyrillic keyboard (BR-21; OQ-2 for the Cyrillic "З").

## 12. Analytics and success metrics

**Events.** No event carries account, device or network identifiers or coordinates.

| Event | Properties |
|---|---|
| `public_page_viewed` | Page kind, locale, channel (web, mini app), entry point (search, link, short link, bot code, internal) |
| `venue_code_opened` | Channel (bot, short link); result (live, final, redirect, no longer available, invalid) |
| `public_page_action` | Card, plan, book, call, directions, share, finder, requests, report, fake-bot report, open in Telegram |
| `publication_completed` | Latency; cause (go-live, edit, state change) |
| `publication_failed`, `redirect_served`, `page_not_found`, `slug_corrected`, `qr_sheet_downloaded`, `preview_opened` | Page kind |

**KPIs**
- The goals in section 2.
- Median and 99th-percentile publication lag.
- Share of APT-07 intents and APT-02 bookings that start on these pages.
- Click-through from area pages to venues.
- Share of code openings that land on a final page or "no longer available" (sheets to replace).
- Share of centre pages whose included sites all show "No current need information" (STK-02 data quality).
- "Page not found" views per 1,000 views.

## 13. Acceptance criteria

| AC | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-5, E6, E7 | Only Toshkent shahri is enabled in CFG-06; Sirdaryo viloyati has only its station's visible registry entry; a `shahar` there lists nothing | Each region page and that city page are opened | All 14 region pages resolve; Sirdaryo viloyati shows the entry under "Other places" and "Nearest places on Bedonor"; the city page reads "No place to donate in CITY is listed yet", shows the nearest places and is not indexed; no `tuman` has a page |
| AC-2 | BR-2, BR-3, BR-21, E1, E2 | Centres named "Shahar qon quyish stansiyasi" in Andijon shahri and then in Namangan shahri; "Farg'ona viloyat qon quyish stansiyasi" holding code MK4T7XA | All publish; the third is renamed "Farg'ona viloyati qon quyish stansiyasi"; a `platform_admin` corrects its slug without a reason, then with one | Slugs `shahar-qon-quyish-stansiyasi`, `shahar-qon-quyish-stansiyasi-namangan-shahri` and `fargona-viloyat-qon-quyish-stansiyasi`, each under `/uz/`, `/uz-cyrl/` and `/ru/` with a locale-free default; the rename issues `fargona-viloyati-qon-quyish-stansiyasi`; every old address redirects in one step; the correction without a reason is refused and the one with a reason is audited; MK4T7XA still opens the page |
| AC-3 | BR-3, BR-7, E4, E39 | A `shahar` merged into another; a split district containing a site; the merge reversed within `geo.change_reversal_window_days` | The changes take effect | The merged city's address redirects in one step; the split district's address shows an unindexed chooser; the site appears on both successors' pages; after the reversal the merged city's page is back at its own address and its redirect is gone |
| AC-4 | BR-7, E3 | The Toshkent viloyati station is seated in Chirchiq; an RBTC collection point lies in a Toshkent viloyati district | Pages render | The station is listed under Toshkent viloyati and on Chirchiq's page, not Nurafshon's; the collection point is on Toshkent viloyati's pages and the RBTC centre page lists it |
| AC-5 | BR-4, E5 | A guest whose browser prefers ru; a donor signed in with uz-Cyrl; a description without ru text; a crawler sending no language | The guest and the donor open a locale-free short link; the donor opens a `/ru/` address; the guest and the crawler open an `/en/` address | The guest sees ru with the description marked "Shown in LANGUAGE"; the donor sees uz-Cyrl and is redirected from `/ru/` to `/uz-cyrl/`; the `/en/` address redirects the guest to `/ru/` and the crawler to `/uz/` |
| AC-6 | BR-5, BR-24, E17 | A live centre page, a closed one, a profile-only one, a header-only one and a preview | Search engines and a messenger fetch them | Only the live page is in the indexed list, with place details of name, address, coordinates, weekly hours and a centre line, and no need level or open status; no preview shows need levels, open status or counts; the closed page previews "Closed"; the preview address answers "Page not found" |
| AC-7 | BR-6, E21, E48 | A guest, a signed-in donor, a suspended account and a client over the SAF-03 limits | All open a city page; the donor shares it; the suspended account taps "I plan to come" | The content is identical except APT-01's personal layer; the shared page carries no personal layer; only the over-limit client is throttled; the suspended account's plan is refused by APT-07, not by the page |
| AC-8 | BR-8, E6, E49 | A region with an open venue, a temporarily closed venue, a suspended centre's site, a registry entry and more than `venue_finder.page_size` items; planning off in CFG-06 | The region page renders | Order: the open venue, the temporarily closed venue, then "Other places" by name, grouped by district; the first `venue_finder.page_size` items load first; counts and the summary cover the whole region; cards follow APT-01 BR-20 and the planning line shows |
| AC-9 | BR-9, E14 | A centre with one public site | A second public site opens, then closes | First S5 at the centre address with the site address redirecting there; then S4 and two venue pages; then S5 again; both codes resolve at every step |
| AC-10 | BR-10 | Sites offering whole blood and platelets, and plasma; one site open now; one centre notice and three site notices, one expired; `venue_finder.max_notices_shown` is 3 | S4 and the city page render | S4 shows the types in the order whole blood, plasma, platelets and never autologous, "2 places to donate, 1 open now" and the centre section's date; the three valid notices show newest first, site ones labelled, with "Show all"; the city page shows no notices |
| AC-11 | BR-11, E8, E41 | O(I) Rh− critical at sites A and B and needed at C; A(II) Rh+ needed at A; site D stale; site E temporarily closed; `public_pages.need_sites_per_group` is 1 | The city page renders | "Especially needed: O(I) Rh− at A, updated HH:MM, and 1 more"; "Also needed: A(II) Rh+ at A", without O(I) Rh−; D's card reads "No current need information"; E adds nothing; no merged colour, count or "rare" label appears |
| AC-12 | BR-11, BR-20, E9 | Sites A and B with all eight groups sufficient; a profile-only plasma centre in the same city | The page renders; one group at B turns unknown; every level at both turns unknown; STK-02 stops answering | "Sufficient for all groups at the moment"; then "No group is marked as needed at the moment"; then "No current need information" in both later cases; the plasma centre adds nothing; line 3 never has a colour |
| AC-13 | BR-12, E43 | A station that moderates requests, with the need profile "Any group" and intake hours "Same as reception hours"; a centre without that capability | Pages render; the station is then suspended | The station shows "During reception hours", its documents note, "Any blood group is accepted", the general-supply sentence and both links, with no promise about the patient; the other centre has no block; once suspended, "Ask for donors" and the hospitals block disappear, its S10 rows are disabled and the rest stays |
| AC-14 | BR-13, E22, E46 | 14 confirmed hospitals and one unconfirmed; a non-public department site; `public_pages.max_list_items` is 10 | S4 renders; then HOS-01 stops answering | Ten names in collation order and "Show all" revealing 14; the unconfirmed hospital and the department site are absent; no contacts; then the block is hidden and the page still renders |
| AC-15 | BR-14, E9, E24 | The region has three `request.active`, one `request.covered`, one `request.pending_moderation` and one `request.active` flagged `request.hidden_from_public` | The page renders; the board is then switched off; then PUB-04 fails | "Open requests in REGION: 4" links to the board filtered to the region; the line is hidden in both later cases |
| AC-16 | BR-15, E19, E23 | A connected centre with a consented staff mobile; a registry entry last checked 200 days ago with `venue_finder.profile_stale_after_days` at 180 | Both pages render; a guest taps "Report a fake bot or channel" | The centre page shows "Official page on Bedonor", the handles, the scam warning and the mobile; the entry shows "Not yet connected to Bedonor", "checked DD.MM.YYYY" and the stale warning, without the official label; the report opens SAF-02 with the code `impersonation` |
| AC-17 | BR-16, BR-9, E28, E46 | A UZ-AN item and a national item; a guest in UZ-SA; an Andijon site temporarily closed; a multi-site centre seated in Toshkent shahri with one site in Toshkent viloyati | The guest opens the Andijon centre page, S1, the Tashkent centre page and that site's venue page; CNT-02 then stops answering | The Andijon page shows both items and keeps the closure status; S1 shows only the national item; the Tashkent centre page shows UZ-TK items and the venue page UZ-TO items; without CNT-02 the slot is empty and pages render |
| AC-18 | BR-17 | A venue page of a multi-site centre in a `shahar`; a centre seated in a `tuman` | The breadcrumbs, the finder link and the report link are used | The venue page reads Uzbekistan › region › city › centre › site; the second centre reads Uzbekistan › region › centre; the finder opens in area mode; the report opens APT-01's flow and changes no data |
| AC-19 | BR-18, E13 | A centre in `centre.onboarding` with a visible registry entry | Go-live is confirmed; in a second case publication fails | Pages, slugs and codes go live together at the entry's address within `public_pages.publish_lag_minutes`; on failure "Public page pending" shows, retries run, one Task opens after `public_pages.publish_alert_minutes` and closes on success; the centre stays `centre.active` |
| AC-20 | BR-18, E18 | A page loaded at 08:55; the venue opens at 09:00; the device clock is wrong | The page is viewed at 09:30, then refreshed | "Loaded at 08:55" and "Refresh" show; after the refresh "Open now" follows Tashkent server time |
| AC-21 | BR-19, E10, E11, E12, E15 | A centre closed with `merged_into_other_centre` and a recorded successor; a visible registry entry | The centre page is opened, re-opened within `centre.reopen_window_days`, closed again and archived; the entry is hidden | S8 shows the date, the reason's public text, the successor link and the nearest places, and is not indexed; the re-open restores the address and code; after archiving, the address and code reach the seat region's page in one step; the hidden entry reads "This page is no longer available" |
| AC-22 | BR-20, E16, E42 | A private plasma centre without recruitment | Pages render; CTR-05 later allows recruitment; later still withdraws it | First only S7, not listed, not indexed, without code or sheet; then S5 at the same address with codes; then S7 again, the site address redirecting to S7 and its code opening S7 |
| AC-23 | BR-21, BR-22, E20 | Code MK4T7XA on a sheet | "мк4т7ха" is typed in the bot; a guest scans the QR code, taps "Open in Telegram" and registers | The bot previews the venue; the registration records `centre_qr` with MK4T7XA |
| AC-24 | BR-23 | The centre's registrar, its `centre_admin`, a `support_agent`, another centre's staff, a guest and `platform_admin`; a centre code and the code of another facility's registry entry | Each requests the centre's sheet; the `centre_admin` and `platform_admin` request the entry's sheet | The registrar, the `centre_admin` and `platform_admin` get an A4 sheet in uz-Latn plus the ONB-05 languages, without hours or need levels; the support agent, the other centre's staff and the guest are refused; only `platform_admin` gets the entry's sheet |
| AC-25 | BR-25, E25 | A centre in onboarding with a saved profile and one site marked "Open at go-live" | Its `centre_admin` opens the preview and switches to ru and the phone width; a guest opens the same link | The admin sees S5 marked "Preview — not public" with inert actions, no code and the fallback list; the guest gets "Page not found"; nothing is indexed |
| AC-26 | BR-26 (V1) | Next week: a public, a private and a cancelled session; a public session beyond `walk_in_intent.planning_horizon_days` | Pages render; the public session later finishes | Only the public session within the horizon shows, on its centre page and its venue's region and city pages, opening GRW-05; once finished it leaves the listings |
| AC-27 | BR-2, E33 | Names "Qo'qon shahar qon quyish bo'limi", "№1" seated in Chilonzor tumani, one containing a revised-alphabet letter that the LOC-01 BR-21 table maps to "sh", and a 95-character name | Slugs are issued | `qoqon-shahar-qon-quyish-bolimi`; `1-chilonzor-tumani`; the "sh" spelling; the long one at most 80 characters ending at a whole word; no address contains a CTR-01 code |
| AC-28 | BR-3, E32, E34, E36, E38 | A centre renamed and renamed back; a display-orthography switch to 2026; two `platform_admin` correcting one slug at once; addresses requested in capitals, with a trailing slash and with an apostrophe | Each happens | The rename back makes the first slug current again without a suffix; the switch issues no slug; the second correction is refused showing the current slug; each variant redirects to the canonical address, and an unknown slug shows "Page not found" |
| AC-29 | BR-18, E35, E37 | A rename and a closure committed a minute apart whose publications arrive in reverse order; a page whose ru publication fails; a new site ready before its centre page | Publication runs | The page ends closed under the new name; every locale keeps the previous version until all succeed; the venue page and its card appear only after the centre page |
| AC-30 | BR-19, BR-10, E26, E27, E30 | A centre with two public sites; a listed facility whose visibility CTR-01 switches off for a temporary closure and later back on | One site is made non-public, later the other; the facility's visibility returns | The first site's address reads "This page is no longer available" with a link to the centre, its S10 row is disabled and the centre address shows S5; after the second switch the centre page is header-only and unindexed; the facility's entry reads "This page is no longer available" while hidden, then comes back at the same address and code |
| AC-31 | BR-8, E40 | A region whose only places are a suspended centre's site and a registry entry; a country with no connected venue yet | The region page renders in each case | "Other places" lists both and "Nearest places on Bedonor" shows connected venues of other regions labelled with their regions; with no connected venue anywhere the block is hidden and the page is still indexed |
| AC-32 | BR-27, E29 | A visible department entry of a listed parent; a second visible department entry of the same parent | The parent goes live with the first department as a public site and the second unlinked | The first entry's address redirects in one step to the department's venue page and its code opens it; the second leaves listings and reads "This page is no longer available" with a link to the parent's centre page, which its code opens |
| AC-33 | BR-22, E51 | Three guests without a kept source: one reaches a city page from a search engine and taps "I plan to come" on a card; one reaches a centre page from a search engine; one scans the centre's sheet | Each registers in that visit within `registration.source_keep_hours` | The first account's source is `organic`; the second's and the third's are `centre_qr` with the centre's code |
| AC-34 | BR-23, E44, E45 | A centre whose third phone is a staff member's consented mobile; a site without a phone of its own; ONB-05 printout languages unset | The centre's and the site's sheets are downloaded; the staff member then withdraws consent | Both sheets show the centre's primary line, never the mobile, in uz-Latn and ru; nothing on the printed sheets becomes wrong after the withdrawal |
| AC-35 | BR-24 | A visitor reading the city page in ru; a messenger fetching a short link without a language | The visitor taps "Share"; the messengers build previews | The shared link carries the ru share hint and previews in ru; the short link previews in uz-Latn |
| AC-36 | BR-28 (V2) | PUB-09 supplies a region block | The region page and a city page render | The block sits directly below the need summary on the region page only, with PUB-09's figures unchanged |
| AC-37 | BR-25, E50 | A registrar whose undertaking has an unaccepted new version; a staff member of another centre; a `support_agent`; `platform_admin` | Each opens the centre's preview | The first three are refused with the reason; `platform_admin` sees S9 and the opening is audited |
| AC-38 | BR-26, E52 (V1) | A centre with a live mobile-session notice | SCH-05 is enabled for it and a new session is published | The notice runs to its end as a notice; the new session shows as a dated card; no notice turns into a card |
| AC-39 | BR-21, E47 | 1,000 issued codes; a page opened in the mini app; a visitor without Telegram | Codes are checked; the pages are opened; the visitor opens a short link | Every code starts with M and uses only 3, 4, 6, 7, 9, A, C, E, H, K, M, P, T and X, and none equals a code of another family; S4, S5, S6 and venue pages show the code with "Open in Telegram", hidden in the mini app; the short link opens the page in a browser |
| AC-40 | BR-19, BR-3, E31 | A site closed as `merged_into_other_site` and later archived; a registry entry archived as `duplicate_of` another; a facility returning after `centre.reopen_window_days` with a new entry linked `rejoined_as` | Pages render over time | The site shows APT-01's final page, then redirects to its centre page; the duplicate's address redirects to its region page; the new entry gets a slug with its district appended while the old slug stays reserved |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Private plasma centre pages | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Read from CTR-05 (BR-20) |
| `OD-11` | Maps and nearest places on area pages | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | Product | Coordinates and address text only (SHD-02) |
| `OD-14` | Operator of page content and staff contacts | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| CNF-50 | No "rare" label | Unknown; no "rare" labels by frequency until supplied | RBTC | BR-11 |
| [02 §17] OI-17 | Need-level freshness | [02 §16.12] values, here `need_level.stale_after_hours` | STK-02 with OUT-03, CNT-03, CNT-05, NTF-05 | Parameter |
| [02 §17] OI-23 | V1: never "sufficient" during a shortage | Floor applies | STK-02 with OUT-03 | Read from STK-02 |
| [03 U3], [03 U4] | Seeded registry entries; station cities | RBTC and 13 stations; seven station cities assumed | RBTC | CTR-01 data; placement by district (BR-7) |
| [03 U9] | Folding revised-alphabet letters into slugs | Folded through the LOC-01 BR-21 table once the act's letters are published; names stay in 1995 spelling until then | Owner of LOC-01 | Table-driven folding (BR-2) |

Product questions:

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| OQ-1 | Where do the `public_pages.*` parameters live? | A new subsection of [02 §16], edited through CFG-03, as with APT-01's `venue_finder.*` | Lead product manager (owner of 02) |
| OQ-2 | Are the prefix M and the 14-character alphabet accepted; should BOT-01 BR-28 also read a Cyrillic "З" as the digit 3; does "Venue code" join [00 §2.11] beside "Short code"; and should BOT-01 BR-26 route a venue code to its current page (centre, entry or venue page) rather than to the venue page only? | Yes to all four; BOT-01 registers the prefix, adds "З" to its look-alike table and adopts BR-21's routing; the glossary row is proposed under [00 §1.5] | Lead product manager with the BOT-01 author |
| OQ-3 | Should a profile-only facility have an unlisted page, or no page at all? | An unlisted, unindexed page, because `OD-04` gives it "a profile" | Product with the Ministry of Health and RBTC (`OD-04`) |
| OQ-4 | Should an archived centre with a lineage successor (`merged_into`, `duplicate_of`, `rejoined_as`) redirect to the successor's page instead of the region page (CTR-01 Q-6)? | Yes; [02 §9.1.1] must change first, and BR-19's redirect applies until then | Owner of 02-lifecycles with the CTR-01 author |
| OQ-5 | Should `tuman` districts get their own pages? | No at MVP: region pages group by district. Revisit with PUB-05 data at V1 | Product |
| OQ-6 | May HOS-01 routing appear publicly as "Hospitals this centre serves"? | Yes: names only, confirmed routings only, never a hospital that HOS-01 marks as not for public listing | Product with RBTC |
| OQ-7 | Are the page-kind words `joylar` and `markaz` and the short-link path `k` accepted? | Yes; they become permanent with the first printed sheet, so they are settled before launch | Lead product manager with the LOC-01 author (LOC-01 OQ-7) |
| OQ-8 | Should an archived site merged into another site redirect to its successor, and should APT-01's final page name the successor first? | Yes to both; [02 §9.2.1] must change for the redirect, and SCH-04 already offers the successor first for cancelled plans (ONB-03 BR-13) | Owner of 02-lifecycles with the APT-01 author |

Settled and no longer open: the CFG-07 family `venue_info_report` includes `missing_place` (CFG-07); CTR-01 keeps a last-checked date and lineage for every entry (CTR-01 BR-9, BR-14); a visible department entry follows BR-27, answering CTR-01 Q-8; the PUB-09 region block follows BR-28, answering PUB-09 OQ-10.

Cross-references other PRDs should update: CTR-01 BR-3, BR-8 and BR-14 cite PUB-03 BR-7, BR-12 and BR-15 for what are now BR-2, BR-15 and BR-19; CFG-07 cites PUB-03 BR-22 for `venue_info_report`, now BR-17. ONB-03 BR-5 says a switched-off site's page shows "Page not found"; under BR-19 a site that already had a page shows "This page is no longer available" instead, so that its printed code keeps working (G2), and only a site never made public gets "Page not found".
