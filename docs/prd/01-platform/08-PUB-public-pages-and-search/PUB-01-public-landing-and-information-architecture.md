# PUB-01 — Public landing and information architecture

| Field | Value |
|---|---|
| Feature ID | PUB-01 |
| Portal | Platform (cross-cutting) |
| Area | Public Pages and Search (PUB) |
| Priority | MVP |
| Status | Draft |
| Depends on | LOC-01, SHD-01 |
| Related | CNT-02 (depends on this feature). Owners of the widgets and pages it frames: STK-02, PUB-04, REQ-04, APT-01, ELG-01, PUB-02, CNT-01, GAM-03, GAM-05, GAM-07, GMA-03, PRA-01, SAF-01, SAF-02, PUB-03, PUB-10. Also: ACC-01, ACC-02, BOT-01, BOT-04, DPR-01, DPR-02, RSP-06, REQ-01, REQ-03, ONB-01, SHD-02, CFG-03, CFG-05, CFG-06, CTR-05, USR-06, SAF-03, PRV-01, PRV-03, LOC-03; V1: PUB-05, PUB-06, LOC-04, USR-05, CNT-03, GRW-05, NTF-06, OPS-05; V2: PUB-09 |

## 1. Summary

PUB-01 is Bedonor's front door on the public web and in the Telegram mini app. It owns the landing page (the "home page" that CNT-02 curates and STK-02 and PUB-09 feed; not the donor home of DPR-02), the region that page shows, the header and footer every public page and donor-portal screen shares, four information pages ("How Bedonor works", "Other ways to help", "For blood centres", "About Bedonor"), the generic "Page not found" and outage pages, and the site-wide rules for addresses, indexing and link previews. The landing page answers the two questions people arrive with, "Can I donate, and where?" and "How do I get donors for a patient?", and shows what connected centres need now and which requests are open in the visitor's region, how Bedonor works for donors and families, the replacement-donation explainer [00 §2.2 Replacement donation], the official Telegram handles [00 §2.11 Official handle] and the trust and legal information. It serves first-time donors arriving from a link or poster [00 P1], relatives sent by a hospital to bring donors [00 P3, P4], regular donors [00 P2] and station directors looking for how to connect [00 P8].

DonorSearch's home shows centre needs and recipient cards for the user's city and explains replacement donation on its "Find a donor" page (research report donorsearch §2.7 to §2.9); NHS Give Blood leads with eligibility and sign-up and publishes an accessibility statement (nhs-give-blood §2.1, §2.17); qonber.uz has sections and contacts but stale stock dates [03 §12]. Bedonor differs in three ways: the region comes from the visitor's own choice or account, never from the network address; replacement donation is a first-class path, never presented as directed donation [00 §2.2 Directed donation]; and the official handles sit on every page because look-alike bots are expected [03 §6]. PUB-01 owns the frame; owners supply widget content and CNT-02 orders widgets per region.

## 2. Goals and non-goals

**Goals**
- G1 Every public page carries the shared footer with the official handles and the "Safety and scams" link (monthly crawl: 100%).
- G2 Zero personal data in indexed pages, the indexed list, search snippets or link previews (monthly crawl plus a sample of 200 outputs).
- G3 Three months after a region opens, at least 50% of landing-page views there show a region the visitor chose or the account supplied (proposed).
- G4 At least 25% of guest landing-page views lead to a primary action (proposed).
- G5 Main text and both primary actions visible within 2.5 seconds at the 75th percentile on mobile networks; no public page ever shows a merged regional need colour or a stale level as current (monthly sample).

**Non-goals**

| Out of scope | Owner |
|---|---|
| Region, city, centre and venue pages, venue codes and short links; the venue finder | PUB-03; APT-01 |
| Knowledge base, including the replacement-donation article | PUB-02, CNT-01 |
| Request board; request cards | PUB-04; REQ-04 |
| Widget order and visibility per region, banners, the featured card | CNT-02 |
| Content of other widgets: need levels, top lists, badge feed, self-check | STK-02; GAM-05 with GMA-03; GAM-03; ELG-01 |
| Legal texts and their page; the "Safety and scams" page; the official-handle list | PRA-01; SAF-01; CFG-05 or CNT-02 (owner open: CFG-05 OQ-7, CNT-02 OQ-5) |
| Language resolution and switcher; geography; location and distance | LOC-01; SHD-01; SHD-02 |
| Sign-in and registration; donor home; requester dashboard; bot; mini-app shell | ACC-01, ACC-02; DPR-02; REQ-03; BOT-01; BOT-04 |
| Global search, accessibility conformance and reduced-data mode, status page (V1); statistics (V2) | PUB-05, PUB-06, OPS-05; PUB-09 |
| Navigation inside the Blood Center Portal and the Admin Portal | Those portals' features |

## 3. Users and roles

| Role | Personas | In PUB-01 |
|---|---|---|
| `guest` | [00 P1, P3] | Reads every page ([00 §4.6 M01]); chooses a view region kept on the device; follows actions into the owning features |
| `donor`, `requester` | [00 P1, P2, P3, P4] | As `guest`; the view region defaults to the account's region; sees the personal layer (BR-16) |
| Centre, regional and platform roles | [00 P6, P7, P8, P9, P10] | Read like anyone (M01); reach "For blood centres" and staff sign-in from the footer |
| `platform_admin` | [00 P9] | Edits the CNT-01 blocks PUB-01 places and curates CNT-02 layouts ([00 §4.6 M55]); changes PUB-01 settings and footer placements through CFG-03 ([00 §4.6 M50]); all audited |
| `system` | — | Resolves the view region, renders, compiles the indexed list, serves previews and fallbacks |

PUB-01 grants no right beyond these rows.

## 4. User stories

1. As a student who scanned a poster in Samarqand [00 P1], I want one screen to show whether my region's centres need donors and where to go, so that I can decide before registering.
2. As a relative told at night to bring donors [00 P3], I want one obvious "Request blood for a patient" button and plain words that treatment never waits for donors and that nobody may ask me for money.
3. As a regular donor [00 P2], I want the landing page to open on my region, or on my temporary location, without asking again.
4. As a student home for the holidays [00 P1], I want to look at another region's needs without changing my profile.
5. As a station director [00 P8], I want a "For blood centres" page that explains how to connect, so that enquiries reach the right place.
6. Unhappy: as a guest written to by a look-alike bot, I want every page to list the real handles and let me report the fake.
7. Unhappy: as a visitor whose region has no connected centre yet, I want to see what still works instead of an empty page.
8. Unhappy: as an older relative on a slow phone, I want text and the two main actions first, with no map or large image to wait for.
9. Unhappy: as a person who refuses location access, I want to pick my region from a list in one tap.
10. As a platform administrator [00 P9], I want search engines to receive only public pages without personal data, so that nobody finds a donor or patient through a search.

## 5. How it works

### 5.1 Entry points

- The domain, search results and shared links: the locale-free root `/` and the locale roots `/uz/`, `/uz-cyrl/`, `/ru/` (LOC-01 BR-10).
- The Bedonor mark in the header of every public page and donor-portal screen; "Home" in the phone menu; the mini app's home button (BOT-04).
- Links from other features: "Other ways to help" (APT-01, ELG-01 and LCY-02 paths), "For blood centres" (ONB-01), CNT-02 banner buttons (CNT-02 BR-14), final pages of REQ-04 and PUB-03.
- Printed or posted links carrying an ACC-01 promotion code: the code is kept for ACC-01 BR-19 and changes no content.
- From V1: PUB-05 search results; the PUB-06 reduced-data mode.

### 5.2 Main flow

1. A guest opens `/`. LOC-01 BR-6 resolves the language, for example uz-Latn, and the landing page (S2) renders in it (BR-4).
2. PUB-01 resolves the view region (BR-5): without an account and with nothing on the device it is the national view, and the region line reads "Region: All Uzbekistan · Choose your region".
3. S2 renders text first (BR-27): header, CNT-02 banner slot, the widgets of the national default layout (CNT-02 BR-20), footer.
4. The guest taps "Choose your region" and picks Samarqand viloyati in the chooser (S3). The device keeps the choice (BR-7) and the widgets re-render for UZ-SA; the address does not change.
5. The guest reads the groups especially needed at Samarqand's connected sites (BR-12) and the open requests there (BR-13), then taps "Become a donor" (ACC-01, purpose `donate`) or "Request blood for a patient" (REQ-01, purpose `request`).
6. On the next visit from that device, S2 opens on Samarqand viloyati.

### 5.3 Alternative flows

- **A1 Signed in.** The view region comes from the account (BR-5); the header shows "My page" and the account menu; the actions adapt (BR-11); "Change" shows another region until the browser session ends (BR-8).
- **A2 Near me.** After the tap and the device's permission, SHD-02 proposes districts by nearest centroid (SHD-01 A5); PUB-01 asks "Show needs in REGION?" and stores nothing until "Yes" (BR-7).
- **A3 Region without a connected centre, or not open for donors.** BR-15 and BR-11.
- **A4 Mini app.** The same pages inside Telegram, signed in from launch data (BOT-04), without "Continue in Telegram"; "Near me" only where the mini app can ask for location (unverified; owner BOT-04).
- **A5 Crawlers and link previews.** No device choice and no account: the national view in the address's locale; previews per BR-24.
- **A6 Information pages.** S4 to S7 render CNT-01 blocks with PUB-01's fixed actions (BR-20, BR-21).
- **A7 Failures.** A failing widget is left out (BR-25); an unknown address shows S9; a platform outage shows S10.

### 5.4 States and transitions

PUB-01 owns no machine and adds no state or transition ([00 §5.5 RF-3]). The view region is a display setting whose values are "national" or one SHD-01 region code. PUB-01 reads:

| States and flags | Used for |
|---|---|
| `centre.active`, `centre.suspended` [02 §9.1]; `site.active` [02 §9.2] | Whether the view region has a connected venue (BR-15) |
| `need_level.critical`, `need_level.needed`, `need_level.sufficient`, `need_level.unknown` [02 §14.1] | The needs widget, through STK-02 BR-19 (BR-12) |
| `request.active`, `request.partially_covered`, `request.covered`, flag `request.hidden_from_public` [02 §3.1] | The open-requests count and cards, through PUB-04 (BR-13) |
| `account.active`, `account.suspended`, `account.banned`, `account.pending_deletion` [02 §10.1] | View-region resolution and action variants (BR-5, BR-11, BR-16) |

### 5.5 Screens and key UI elements

**Public site map at MVP** (address after the locale segment; BR-2, BR-3)

| Area | Address | Owner | Indexed |
|---|---|---|---|
| Landing page (S2) | Locale root | PUB-01 | Yes, national view |
| How Bedonor works (S4); Other ways to help (S5); For blood centres (S6); About Bedonor (S7) | `qanday-ishlaydi`; `yordam-yollari`; `markazlar-uchun`; `haqida` | PUB-01 | Yes |
| Regions, cities, centres, venues; short links | `joylar`, `markaz`; `k` | PUB-03, APT-01 | PUB-03 BR-5 |
| Finder, knowledge base, board, request cards, self-check, "Safety and scams", legal documents, announcements, document check | Owners' words registered under BR-3 | APT-01, PUB-02, PUB-04, REQ-04, ELG-01, SAF-01, PRA-01, CNT-02, PUB-10 | As each owner sets, within BR-23 |
| Sign-in, donor portal, requester dashboard, top lists, badge feeds, public profiles | Owners' | ACC-01, DPR-02, REQ-03, GAM-05, GAM-03, DPR-08 | Never (BR-23) |

- **S1 Header** (every public page and donor-portal screen, web and mini app): the Bedonor mark linking to S2; "Where to donate" (APT-01), "Blood requests" (PUB-04), "How Bedonor works" (S4), "Donor guide" (PUB-02); the LOC-01 switcher; "Sign in" (ACC-01, with ACC-02's Telegram option), or "My page" (DPR-02) and a menu with "My requests" (REQ-03, when the person has a request), "Settings" and "Sign out". On phones the navigation sits behind a "Menu" button with a word, never an icon alone. A search field joins from V1 (PUB-05).
- **S2 Landing page:** the region line ("Region: Samarqand viloyati (your region) · Change", "(your temporary location)" or "All Uzbekistan · Choose your region"); the CNT-02 banner slot; the widgets of BR-10 in CNT-02's layout; the footer. Placeholders while loading never show zeros; a failing widget is absent, never an empty frame.
- **S3 Region chooser** (sheet on phones, dialog on wide screens): "Near me"; for signed-in people "My region (REGION)", the BR-5 account region, plus "My home region (REGION)" while a temporary location is active; the 14 regions in [03 §3] order with SHD-01 names in the page's script and SHD-01's note telling Toshkent shahri from Toshkent viloyati; "All Uzbekistan". The current choice is marked; keyboard and screen-reader operable. "Near me" errors: "Location is off. Choose your region", "You appear to be outside Uzbekistan".
- **S4 How Bedonor works:** "For donors" and "For families" sections with anchors, four or five numbered steps each with their actions; the replacement-donation explainer; the medical disclaimer (BR-20).
- **S5 Other ways to help; S6 For blood centres; S7 About Bedonor:** BR-21.
- **S8 Footer** (every public page): the groups of BR-19, the switcher and the operator line.
- **S9 Page not found:** "This page does not exist" with links to S2, "Where to donate" and "Blood requests"; national banners only (CNT-02 BR-9 (f)); never indexed.
- **S10 Outage page:** "Bedonor is temporarily unavailable", the official handles, the support chat route and "Blood centres keep receiving donors during their reception hours"; no forms; served when pages cannot be built (until OPS-05, V1).

**Channel matrix at MVP** ([00 §5.2])

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry | Complete (address, search, link, poster) | Handoff → mini app (BOT-04) | Complete | None | Assisted (staff give the address; PUB-03 sheets) |
| Identification | None to read; sign-in only for the personal layer (ACC-01, ACC-02) | Linked chat (BOT-01) | Launch data (BOT-04) | None | Not applicable |
| See needs and open requests for a region | Complete | Handoff → mini app; "needs near me" from V1 (BOT-03) | Complete | None | Assisted (staff tell callers what the centre needs) |
| Choose the view region | Complete (list, "Near me") | Handoff → mini app | Complete (list; "Near me" where available) | None | Not applicable |
| Start an action: donate, request, self-check | Handoff → ACC-01, APT-01, REQ-01, ELG-01 | Complete for registration (BOT-01); Handoff → mini app for the rest; requests in chat from V1 (BOT-05) | Handoff → the same features | None | Assisted (staff-created intent, SCH-03; desk request, MOD-06) |
| Read how it works and the replacement explainer | Complete | Handoff → mini app | Complete | None | Assisted (SAF-01's printed safety card) |
| Check official handles; report a fake | Complete (footer; SAF-02) | Complete (Help, "Report a fake bot", BOT-01) | Complete | None | Assisted (USR-06) |
| Recovery: failing widget, region not open, outage | Complete (BR-15, BR-25, S10) | Partial: the bot keeps its menu; support chat (USR-06) | Complete | None | Assisted (centres keep receiving donors) |

## 6. Business rules

**Information architecture**

- **BR-1 Page set and shared frame.** PUB-01 owns S2 to S10, the header S1 and the footer S8. Every public page renders S1 and S8; donor-portal screens on the web and in the mini app render S1. Other pages stay with the owners in the site map; PUB-01 shows their content only in a widget or behind a link.
- **BR-2 Addresses.** Bedonor has one public web domain, the one in `loc.contact_allowlist` (LOC-01); other domains the operator holds redirect to it. Each PUB-01 page has one address per locale live on `public_web` and one locale-free address, declared as alternates with the locale-free one as default (LOC-01 BR-10). The landing page is the locale root; information pages add one fixed Latin word, identical in every locale (site map; words proposed, OQ-1). The landing page has no per-region address: links about a region go to its PUB-03 region page. No address carries a region, coordinates, personal data or an internal identifier. An address that differs from a canonical one only by letter case, a trailing slash or apostrophes redirects to it in one step; any other unknown address renders S9 unless an owner's pattern claims it (PUB-03 BR-3).
- **BR-3 Path registry.** PUB-01 keeps the registry of first path words after the locale segment: lowercase ASCII Latin of 1 to 30 characters, identical in every locale, each owned by one feature and never reused or reassigned. It is seeded with PUB-01's four words and PUB-03's `joylar`, `markaz` and `k`; every other owner registers its words before release (OQ-2). The registry changes only with a release.
- **BR-4 Language.** PUB-01 pages follow LOC-01 BR-6, BR-7 and BR-10 as PUB-03 BR-4 does: the address's locale for a guest; the LOC-01 BR-6 locale on the locale-free root; a redirect to the account's effective locale for a signed-in person; a redirect from locales not live on `public_web`; whole-block fallback along `loc.fallback_chain.<locale>` marked "Shown in LANGUAGE". The view region never sets the language and the language never sets the view region (LOC-01 BR-5).

**View region**

- **BR-5 Resolution.** S2 shows one region or the national view, taken from the first step that applies:
  1. a signed-in holder of an account in `account.active`: the region chosen on the chip in this browser session (BR-8); else the region of the active RSP-06 temporary location; else the region of the DPR-01 home location; else steps 2 and 3;
  2. the region of the area last chosen on this device, which PUB-01 shares with APT-01's guest area (SHD-01 A4; APT-01 BR-2);
  3. the national view.

  Sessions of accounts in `account.suspended`, `account.banned` or `account.pending_deletion` resolve by steps 2 and 3 and get BR-11's restricted actions, because these accounts may start no new request, pledge, booking or intent [02 §10.1].
- **BR-6 Signals never used.** The network address, PINFL digits, phone or operator code, Telegram language, interface or browser language, time zone and pages visited never set or suggest the view region (SHD-01 BR-23; LOC-01 BR-5). Network-address detection is excluded at MVP (OQ-3).
- **BR-7 Choosing.** S3 lists the current SHD-01 regions in [03 §3] order. A guest's region choice becomes the device's last area unless the stored area already lies inside that region, so a district chosen in the finder is kept; "All Uzbekistan" clears it. "Near me" uses the device location once for SHD-02's proposal and asks "Show needs in REGION?", naming both regions when the proposed districts lie in two. Only "Yes" or a list choice stores anything, only the region, and only on the device; coordinates are never stored, logged or sent with an identifier. A location outside Uzbekistan or too imprecise gets APT-01 BR-2's message and the list. Choices made while signed in follow BR-8 instead. Signing in never writes the account's region to the device; signing out shows the device's own choice again.
- **BR-8 Signed-in switching.** A signed-in person's chip choice lasts until "My region" is chosen or the browser session ends (in the mini app, until it closes); it never changes DPR-01 or RSP-06 data. When the chosen region differs from the home region and from any active temporary location, the region line adds "Staying in REGION? Set a temporary location" (RSP-06).
- **BR-9 Retired and unknown regions.** A stored or account region retired by SHD-01 resolves to its single current equivalent (SHD-01 BR-29). A split into several regions, a district flagged `needs_update` whose current equivalents lie in two regions, or an unknown stored code gives the national view with the chooser. Names change with SHD-01 at 00:00 Asia/Tashkent on the effective date.

**Landing-page content**

- **BR-10 Layout and widget frame.** S2 renders CNT-02's layout for the view region, else the national default (CNT-02 BR-20, BR-21). PUB-01 confirms CNT-02's MVP catalogue keys and owns the content of `primary_actions`, `how_it_works` and `replacement_explainer`; other widgets render their owner's content for the view region and locale:

  | Key | Region view | National view |
  |---|---|---|
  | `primary_actions` | BR-11 | BR-11 |
  | `needs_by_group` | BR-12 | BR-12 |
  | `open_requests` | BR-13 | BR-13 |
  | `find_centre` | APT-01 search; the finder opens in area mode for the region | APT-01 search; the finder opens at its own origin |
  | `featured` | CNT-02 BR-22, regional first | National items only |
  | `how_it_works`, `replacement_explainer` | BR-14 | BR-14 |
  | `self_check`, `knowledge_highlights` | ELG-01 entry; PUB-02 and CNT-01 items | Same |
  | `top_donors`, `badge_feed` | GAM-05 for the region where GMA-03 enables that scope, else hidden; guests see a link, not rows (GMA-03 BR-15); GAM-03 under DPR-08 visibility | National scope |
  | `official_handles`, `trust_and_legal` | BR-19's handles and trust links in widget form | Same |

  Widgets receive only the view region and the locale. An empty widget, a widget switched off for the region (CFG-06, CTR-05) or one whose owner does not answer is left out (BR-25). From V1: `events` (GRW-05) and CNT-03's national-campaigns widget (CNT-03 BR-41); from V2: `public_counters` (PUB-09).
- **BR-11 Primary actions.** Two cards, always first:
  - **"Donate blood"** (Qon topshirish / Сдать кровь). Guest: "Become a donor" (ACC-01, purpose `donate`) with "Where to donate" (APT-01 for the view region) and "Check if you can donate" (ELG-01). Signed-in donor with a complete DPR-01 profile: "Plan a visit" (APT-01, which hands over to APT-07 or APT-02). Signed in without a donor profile: "Become a donor" (DPR-01 setup). Where the view region does not register donors yet (CFG-06; DPR-01 BR-3), guests and people without a profile read "Bedonor does not register donors in REGION yet" with "Tell me when it opens" (DPR-01 waitlist, through ACC-01 for guests) and "Where to donate in REGION" (PUB-03).
  - **"I need blood for a patient"** (Bemorga qon kerak / Нужна кровь для пациента): "Request blood for a patient" (REQ-01, purpose `request`); the line "Finding donors through Bedonor is free" with SAF-01's short scam warning; "How it works for families" (S4); "My requests" (REQ-03) for a person who has a request. Regional enablement is REQ-01's at its hospital step, so the card never hides for the view region. While guest submissions are switched off (CFG-06), a guest's tap opens ACC-01 sign-in first; while REQ-01 is switched off nationally, the card reads "Posting requests through Bedonor is paused. Ask the blood centre that serves the hospital" with "Find a blood centre" (PUB-03 regions index).
  - Sessions under BR-5's restricted states see only "Where to donate", "Check if you can donate" and "How it works for families", because walking in is never barred ([02 §15.1] CS-6).
  - Below the cards, "Continue in Telegram" opens the official bot with ACC-01's continuation code (BOT-01 BR-26); it is absent in the mini app.
- **BR-12 Needs widget.** For a region: PUB-03 BR-11's summary over the region's included sites from STK-02 BR-19 lists, with "See all places in REGION" (PUB-03). For the national view: only "Especially needed", each group at `need_level.critical` at any published site with up to `public_pages.need_sites_per_group` sites labelled by region and "and N more", which opens S3; with no critical group, "No group is marked as especially needed at the moment. Choose your region to see all needs"; with nothing published or STK-02 unavailable, "No current need information". Never a merged colour for a region or the country ([02 §14.1.2] invariant 6), never a colour for `need_level.unknown`, always the level time; evidence older than `need_level.stale_after_hours` [02 §16.12] arrives as unknown. Private plasma centres add nothing unless CTR-05 grants a public need indicator (`OD-04` default).
- **BR-13 Open-requests widget.** PUB-04's count "Open requests in REGION: N" ("in Uzbekistan" nationally) over requests in `request.active`, `request.partially_covered` or `request.covered` without `request.hidden_from_public` [02 §3.1], then up to `public_site.landing_request_cards_max` of PUB-04's anonymised compact cards in PUB-04's order, labelled by region in the national view, and "See all" (the board filtered to the region). Hidden when N is zero, when the public request board is switched off for the region or nationally (CFG-06), or when PUB-04 does not answer. Nothing beyond PUB-04's anonymised card appears ([00 §4.6] note M01; PRV-05).
- **BR-14 How it works and the replacement explainer.** `how_it_works` shows the first sentence of each S4 step for donors and families, with "How Bedonor works". `replacement_explainer` shows a two-line summary that expands CNT-01's `replacement-explainer` block, the same block REQ-04 BR-8 uses: the hospital asks families to replace blood used; the blood joins general supply; the patient is treated according to clinical need whether or not donors come [03 §11]; every group helps ([01 §10.6] M-01); Bedonor never promises that a donation goes to the patient. Then GAM-07's teaser on the family entitlement [00 §2.9 Family entitlement] (GAM-07 BR-9), "Request blood for a patient" (REQ-01) and "Read more" (PUB-02's replacement-donation article).
- **BR-15 Regions without a connected venue.** When the view region has no public site in `site.active` of a `centre.active` centre with donor recruitment [00 §2.7 Connected centre], the needs widget reads "No blood centre in REGION is connected to Bedonor yet" with "Places to donate in REGION" (the PUB-03 region page, which lists other places with phones) and PUB-03 BR-8's "Nearest places on Bedonor" (`venue_finder.min_results_count`). Open requests still show; actions follow BR-11.
- **BR-16 Personal layer.** The only per-person elements on public pages are S1's account area and BR-11's action variants for the signed-in viewer. They are never publicly cached, shared, printed or previewed and never carry health data [00 §2.12 Health data]: no blood group, eligibility, waiting period, deferral, tier or recognition appears in S1 or S2 (the donor's status lives on DPR-02). Staff see public pages as any visitor does.
- **BR-17 Switches.** Kill switches, regional flags (CFG-06) and the capability policy (CTR-05) hide the widgets, links and actions they cover without an error ([00 §4.7 SG-7]; [02 §1.6] R-7); no PUB-01 page links to a switched-off target. While the public request board is off nationally, S1 hides "Blood requests".

**Shared frame and information pages**

- **BR-18 Header.** S1 as in 5.5, with labels from the LOC-01 catalogue; the account area is its only per-person part (BR-16).
- **BR-19 Footer.** S8 renders on every public page even when every other dependency fails, in four groups:
  - Bedonor: "How Bedonor works", "Other ways to help", "About Bedonor", "For blood centres", "All places to donate" (PUB-03 regions index), and up to `public_site.footer_pages_max` published CNT-01 `page` items that a `platform_admin` places (CNT-01 BR-1); a closed item drops out;
  - Trust and safety: the official handles from the official-handle list, each with SAF-01 BR-20's verified mark and a link to Telegram; "Report a fake account" (SAF-02 with `report_reason` `impersonation`); "Safety and scams" (SAF-01 BR-8); "Check a document" (PUB-10);
  - Legal: "Terms of use", "Privacy notice", "Community rules" and "Legal documents" (PRA-01 BR-18);
  - Help: "Contact support" (USR-06 routes) and "Donor guide" (PUB-02).

  From V1 it adds "Check an organisation" (USR-05), "Accessibility" (PUB-06), "System status" (OPS-05) and the regional channels (NTF-06); from V2 "Bedonor in numbers" (PUB-09). Handles and support contacts render only from the official-handle list and `loc.contact_allowlist`; no personal number ever appears.
- **BR-20 Information-page content.** S4 to S7 render CNT-01 blocks placed by PUB-01 with PUB-01's fixed actions; values appear only as tokens and contacts only as tokens or links (CNT-01 BR-4, BR-5). Blocks and CNT-01 categories: `how-it-works-donors`, `how-it-works-families`, `other-ways-to-help` and `for-blood-centres` (`using-bedonor`); `about-bedonor` (`using-bedonor` plus legal review); `replacement-explainer` (`replacement-donation`, medical review). The donor steps name the minimum age through `eligibility.age.min_years` [01 §4.1] (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9), the identity document and "The centre physician decides on the day" (CNT-01 `disclaimer-medical`). The family steps say that posting is free, that the centre checks the request with the hospital before anything is public (MOD-01), that the card and family link bring donors (REQ-04, REQ-05) and that the centre counts each donation for the patient's case (MOD-03), plus BR-14's statements. S2 and S4 to S7 go live only when their blocks are published in uz-Latn, uz-Cyrl and ru (CNT-01 BR-8).
- **BR-21 S5, S6 and S7.**
  - S5 serves people who cannot donate now or at all, including the `age_limit` paths of ELG-01 and APT-01: share open requests (PUB-04, REQ-04), invite others to register, follow the official channels, help a family post a request (REQ-01); from V1 volunteering (DRV-08) and drives (DRV-01). It never names a reason for not donating and never asks for money (SAF-01 BR-2).
  - S6 states what a connected centre gets (public pages, request moderation, need levels, the staff bot) within its facility type's capabilities (CTR-05; `OD-04` default for private plasma centres) and what connecting needs (ONB-01's checklist, licence, INN and SHIF [03 §4], PRA-03's agreements), with "Connect your centre" (ONB-01; ACC-01 purpose `other`), "Staff sign-in" and a support route. Hospitals are told to contact the blood centre that serves them until HOS-02 (V1).
  - S7 names the operator as `OD-14` and legal set it, its contacts, the only official domain and handles, and links to the RBTC's site through CNT-01's trusted domains. It claims no endorsement by the Ministry of Health without written approval (OQ-6).

**Indexing and previews**

- **BR-22 Indexed list.** PUB-01 publishes one indexed list per live locale, combining its own pages with each owner's indexable addresses (PUB-03 BR-5, REQ-04 BR-20, PUB-02, PUB-04, SAF-01, PRA-01, CNT-02 BR-13) and their last-change dates, updated within `public_pages.publish_lag_minutes`. Every page outside the list tells search engines not to index it; the Blood Center Portal and the Admin Portal are never indexed. Indexable pages present their main text without scripts, so crawlers and old phones read it.
- **BR-23 Never indexed.** Whatever an owner sets: signed-in screens and personal layers; any page whose subject is a person (public profiles, top lists, badge feeds, team pages; GMA-03 BR-15, [02 §12.6.2] invariant 7); named request cards and ended requests (REQ-04 BR-20, [02 §3.4] invariant 9); finder views, search results, previews, short links, codes and token links; announcement item pages; document-check results; S9, S10 and final pages. An address carrying a query, code or token is never listed.
- **BR-24 Previews and descriptions.** S2 and S4 to S7 give search engines and messengers a title, a fixed description per page and locale and a fixed image with the Bedonor mark; S2's is the national one. They never carry need levels, counts, requests, a region line or personal data, so frozen previews never go stale. "Share" on S4 to S7 adds the LOC-01 share hint. Search engines receive the organisation's name, logo, official handles and support contacts, never a person's data.

**Resilience, time and load**

- **BR-25 Degraded dependencies.** Each widget renders or fails alone: STK-02 unavailable gives "No current need information"; PUB-04 unavailable hides `open_requests`; an unreadable CNT-02 layout gives the seeded national default order (CNT-02 section 7) and an empty banner slot; a CNT-01 block missing in the locale falls back whole (BR-4) and one missing in every locale hides its widget or section. `primary_actions`, `official_handles`, `trust_and_legal`, S1 and S8 depend on no other feature answering. When pages cannot be built at all, S10 is served (until OPS-05, V1).
- **BR-26 Time.** Level times, "today" and every time-dependent label are computed at load in Asia/Tashkent server time ([01 §1.4] R-DATE-01; [02 §1.6] R-5), with "Tashkent time" on devices in another zone (LOC-01 BR-15). After `public_pages.open_page_refresh_minutes`, an open S2 shows "Loaded at HH:MM" and "Refresh" (PUB-03 BR-18).
- **BR-27 Load order and data cost.** Text and both action cards load first, with only S1, the region line and banners above them; S2 has no map, no autoplay video and no image above the cards, and images elsewhere load after text. Before images, the first load of S2 transfers at most `public_site.landing_first_load_budget_kb` ([00 §5.2] OL-6).
- **BR-28 Wording.** Copy is non-emotive ([00 §5.6] WR-10): no "save a life", guilt or countdowns; no promise that blood goes to a named patient; "critical need level", never "urgent need" ([00 §5.6] WR-11); "regular" only for the legal status. Every action is a verb phrase with an icon and a word.

**Parameters** (new, proposed for [02 §16] under [00 §5.5 RF-2], OQ-4; seeded at deployment, changed through CFG-03 with audit)

| Parameter | Default | Who can change |
|---|---|---|
| `public_site.landing_request_cards_max` | 3 | `platform_admin` |
| `public_site.footer_pages_max` | 4 | `platform_admin` |
| `public_site.landing_first_load_budget_kb` | 300 | `platform_admin` with the product owner |

Read, not owned: `public_pages.publish_lag_minutes`, `public_pages.open_page_refresh_minutes`, `public_pages.need_sites_per_group` (PUB-03, proposed); `venue_finder.min_results_count` (APT-01, proposed); `need_level.stale_after_hours` [02 §16.12]; `loc.contact_allowlist`, `loc.fallback_chain.<locale>` (LOC-01); `eligibility.age.min_years` [01 §4.1] as a CNT-01 token.

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| View region | `national` or ISO 3166-2 region code | Derived per view | BR-5; a current SHD-01 region | Not stored on the platform |
| Device area | SHD-01 region, district or city code | No | Current unit; shared with APT-01 | On the device only, without an identifier; cleared by "All Uzbekistan" or clearing site data |
| Session region switch | Region code | No | BR-8 | Browser session only |
| "Near me" proposal | Up to three districts with their regions | Transient | SHD-02 | Location discarded after the proposal; never logged |
| Path registry entry | Word, owner feature, release date | Yes | BR-3 | Not personal; permanent |
| Indexed-list entry | Address per locale, owner, last-change date | Yes | BR-22, BR-23 | Not personal |
| Preview | Title and description per page and locale; image | Yes | Fixed; BR-24 | Public |
| Footer placement | Up to `public_site.footer_pages_max` CNT-01 `page` keys, ordered | No | Published items only | Set by `platform_admin`; audited |
| View events | Section 12 fields | — | No account or device identifier, coordinates or typed text | Aggregates only |

**Reference data:** SHD-01 regions (names in four locales, order, slugs, centroids); the official-handle list; CNT-01 blocks and items; PRA-01 texts; SAF-01's page and short warning; LOC-01 strings; CFG-06 switches; CTR-05 policy; ACC-01 promotion codes. **Seeded at MVP:** the BR-20 blocks in uz-Latn, uz-Cyrl and ru; the path registry; preview texts and images; S9 and S10 texts; CNT-02's national default layout; S1 and S8 labels, kept through LOC-01's file route until CFG-04 (V1).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | First visit, no account, nothing stored | National view with "Choose your region" (BR-5) |
| E2 | Location refused or unavailable | "Location is off. Choose your region" and the list; nothing stored (BR-7) |
| E3 | Location abroad or too imprecise | APT-01 BR-2's message and the list (BR-7) |
| E4 | Location near a regional border | The question names both regions; only a tap stores (BR-7) |
| E5 | Finder district stored, then the same region chosen on S2 | District kept (BR-7) |
| E6 | Stored district split across regions; merged | National view with the chooser; a single successor resolves (BR-9) |
| E7 | Toshkent shahri and Toshkent viloyati confused | Full names with kind words and SHD-01's note; Toshkent viloyati's station is in Chirchiq, never derived from a capital [03 §3] |
| E8 | Donor with home UZ-SA and an active temporary location UZ-TK | UZ-TK; S3 also offers "My home region (Samarqand viloyati)" (BR-5) |
| E9 | Donor views UZ-SU during holidays | Until the session ends; RSP-06 suggestion; profile unchanged (BR-8) |
| E10 | Shared family device | Guest choice persists; account region never written; signing out returns the device choice (BR-7, BR-16) |
| E11 | Private window or cleared storage | National view again (BR-5) |
| E12 | Crawler or messenger preview | National view, address's locale, fixed preview (BR-24) |
| E13 | Region with no connected venue, or whose only connected centre becomes `centre.suspended` or `centre.closed` | BR-15 state; PUB-03 lists suspended centres under "Other places" |
| E14 | Region not open for donor registration ([02 §9.1.2] invariant 2) | BR-11 waitlist variant |
| E15 | All levels stale or unknown | "No current need information", no colour (BR-12) |
| E16 | Private plasma centre in the region | Adds nothing unless CTR-05 allows (`OD-04`) |
| E17 | Board switched off in the region; nationally | Widget hidden; nationally also the header item (BR-13, BR-17) |
| E18 | Guest submissions off; REQ-01 off nationally | Sign-in first; paused text with "Find a blood centre" (BR-11) |
| E19 | A widget owner, CNT-02 or CNT-01 fails | BR-25 fallbacks; the page renders |
| E20 | Platform unavailable | S10 (BR-25) |
| E21 | Device clock wrong or in another time zone | Server time; "Tashkent time" label (BR-26) |
| E22 | Page left open for hours; CNT-02 publishes a new layout meanwhile | "Loaded at HH:MM" and "Refresh"; the new layout applies at the next load (BR-26) |
| E23 | Suspended, banned or pending-deletion account browses | Steps 2 and 3 of BR-5; restricted action set (BR-11); the account area leads to the restricted screens |
| E24 | Under-18 visitor taps "Become a donor" | ACC-01 refuses donor registration and shows the date; S5 and the requester path stay open |
| E25 | Signed-in donor in a waiting period or deferral | Same cards; no status on S2 (BR-16); APT-01 and LCY-02 explain dates after "Plan a visit" |
| E26 | Look-alike site copies S2 | S7 names the only domain; footer handles; CNT-02 impersonation warnings; SAF-02 reports accept web domains (CNT-02 BR-5) |
| E27 | Link with a promotion code, valid or not | ACC-01 BR-19 keeps or records it; content unchanged |
| E28 | Two tabs choose different regions | The last choice applies at the next load; open tabs keep their view |
| E29 | Unlinked chat opens the mini app | Guest rendering; BOT-04 sign-in; no "Continue in Telegram" (A4) |
| E30 | Unknown address under a PUB-01 word; a case or slash variant | S9; a one-step redirect for variants (BR-2) |
| E31 | Region renamed by SHD-01 | New name from 00:00 on its date; stored codes stay valid (BR-9) |
| E32 | Scraping public pages | Only public, anonymised content exists; SAF-03 throttles (BR-16, BR-23) |
| E33 | Visitor in Nukus with a Russian or Karakalpak browser | LOC-01 resolution; region and language never set each other (BR-4, BR-6) |
| E34 | Ramadan, holidays, Donor Week | CNT-02 banners and owners' hours; S2 states no hours itself; fasting content never rules on the fast [03 §13] |

**Offline and low-literacy**
- **OL-1 No connection.** S2 needs a connection; a loaded page stays readable with "Loaded at HH:MM"; the donor's QR card and printed codes work without PUB-01 (DPR-03, PUB-03).
- **OL-2 No smartphone.** The desk and the centre's phone (PUB-03 contacts); PUB-03 sheets and SAF-01's safety card carry the official handle.
- **OL-3 Shared phone.** S2 shows no personal or health data; the device keeps only a region; signing out removes the personal layer.
- **OL-4 Low literacy.** Two cards with one main button each; icons with words; need levels as words; short sentences; plain language from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); region names in the page's script.
- **OL-6 Data cost and slow networks.** Text first; no map or video; the BR-27 budget; maps only in the finder; the reduced-data mode from V1 (PUB-06).

No PUB-01 step is performed by centre staff, so no paper fallback applies.

## 9. Notifications and integrations

PUB-01 sends no message of any class, transactional or budgeted, and creates no Task. What it renders is classed under [00 §5.1]:

| Element | Class | Notes |
|---|---|---|
| S1 to S10, widgets as rendered, previews, the indexed list | `public` | The same for every viewer in a locale and view region |
| BR-16 personal layer | `personal` | Only on the holder's own signed-in screen; never publicly cached or previewed |

Banners are CNT-02's `public` feed items; opening the bot or a channel is the person's own action.

**Calls:** LOC-01, LOC-03, SHD-01, SHD-02, CNT-01, CNT-02, STK-02, PUB-03, PUB-04, REQ-04, APT-01, ELG-01, GAM-03, GAM-05, GAM-07, GMA-03, PRA-01, SAF-01, SAF-02, SAF-03, PUB-10, CFG-03, CFG-05, CFG-06, CTR-05, ACC-01, ACC-02, BOT-01, BOT-04, DPR-01, DPR-02, RSP-06, REQ-01, REQ-03, ONB-01, USR-06. **Called by:** CNT-02 (layouts on S2), every public page and donor-portal screen (S1, S8), APT-01, ELG-01 and LCY-02 (S5), ONB-01 (S6), SAF-01 and BOT-01 (handles in the footer), CNT-02 BR-9 (c) and PUB-09 (view region); from V1 CNT-03, USR-05, PUB-05, PUB-06, OPS-05.

## 10. Permissions and privacy

**Rights.** Reading: [00 §4.6 M01] for every role, guests included. Block content: CNT-01 under M55; layouts: CNT-02 under M55; PUB-01 settings and footer placements: `platform_admin` through CFG-03 under M50. The capability policy and kill switches override every action shown ([00 §4.7 SG-7]).

**Data and legal basis** ([00 §5.4 LC-8])

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| View region, device area, session switch | Not personal on the platform: kept on the device without an identifier | None needed; described in the privacy notice (PRA-01) | — | Until the person clears it or the session ends |
| Device location for "Near me" | Personal, transient | Consent through the device permission after Bedonor's explanation (Personal Data Law ZRU-547 (2019) Art. 21; [00 §2.12 Consent]) | Platform; the map provider only as SHD-02 and `OD-11` decide | Not stored or logged |
| Account regions read for the view region; personal layer | Personal, ordinary | Ordinary-data consent at registration ([00 §2.12 Ordinary-data consent]; PRV-01) | Platform (`OD-14` default) | Read at render, never copied |
| View and click counts | Not personal: aggregates without identifiers | Anonymised statistics (ZRU-547 Art. 18 per the research, (unverified)) | Platform | Until PRV-04 sets a period (V1) |
| Path registry, indexed list, previews | Not personal | — | Platform | Permanent |

**No health data.** Need levels describe stock and request counts are anonymous; nothing about a donor or patient appears, so Health Law 265-I Art. 45 is not engaged. Because no identifier is stored or read for analytics, no consent banner is shown (legal to confirm, OQ-7).

**Audit (PRV-03).** Footer placements and PUB-01 settings, with actor, role, before and after values and reason; CNT-01 and CNT-02 audit their own changes. Public reads are not audited.

## 11. Localization and regional notes

- uz-Latn (default), uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04). Page words are Latin and identical in every locale (BR-2).
- Region names, order and the Toshkent note follow SHD-01 and [03 §3]; Cyrillic spellings await confirmation [03 U4].
- The region line uses a placeholder that needs no case suffix ("Hudud: {region}" / "Регион: {region}"; LOC-01 BR-27).
- Times in Asia/Tashkent, DD.MM.YYYY and 24-hour [03 §9]; blood groups per LOC-01 BR-18 (O(I) in uz-Latn, 0(I) in uz-Cyrl and ru); both Latin spellings accepted [03 U9].
- Telegram is the first channel [03 §6], so "Continue in Telegram" stays on S2; the Login Widget is assumed usual [03 U7].
- Tone is official and non-emotive [03 §13]. Families know replacement donation from hospitals [03 §11], [03 U13], so S2 explains how Bedonor fits it; the myth that donating "takes something away" is answered in PUB-02 through `knowledge_highlights`.
- Working labels (final strings through LOC-01 and LOC-03): "Donate blood" (Qon topshirish / Сдать кровь); "I need blood for a patient" (Bemorga qon kerak / Нужна кровь для пациента); "Become a donor" (Donor bo'lish / Стать донором); "Request blood for a patient" (Bemor uchun qon so'rash / Запросить кровь для пациента); "Where to donate" (Qayerda topshirish mumkin / Где сдать кровь); "Blood requests" (Qon so'rovlari / Запросы на кровь); "Choose your region" (Hududingizni tanlang / Выберите регион); "All Uzbekistan" (Butun O'zbekiston / Весь Узбекистан); "Near me" (Yonimda / Рядом со мной); "How Bedonor works" (Bedonor qanday ishlaydi / Как работает Bedonor); "Other ways to help" (Yordam berishning boshqa yo'llari / Другие способы помочь); "For blood centres" (Qon markazlari uchun / Для центров крови); "About Bedonor" (Bedonor haqida / О Bedonor); "Continue in Telegram" (Telegramda davom etish / Продолжить в Telegram).

## 12. Analytics and success metrics

Events, never with an account or device identifier, coordinates or typed text: `landing_viewed` (locale; channel web or mini app; signed in or not; region source: session, temporary location, home, device, national; region code); `view_region_changed` (method: list, near me, my region; from source; to region or national); `near_me_result` (granted, refused, abroad, imprecise, confirmed, declined); `landing_action` (widget key, action); `info_page_viewed` (page, locale); `footer_link` (link key); `fake_report_started` (footer or widget); `widget_fallback` (widget key); `outage_page_served`.

KPIs: G1 to G5; view-region share by source and region; click-through per action and region across CNT-02 layout versions; registrations with purpose `donate` and REQ-01 starts entered from S2 (ANA-02 from V1); widget fallbacks below 1% of views; outage minutes per month. Regional breakdowns follow cell-size suppression (`disclosure.min_cell_size_count`, proposed in PUB-09 and GMA-03).

## 13. Acceptance criteria

| AC | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-18, BR-19 | A PUB-03 venue page, a REQ-04 card and a DPR-02 screen | Each renders | S1 shows the four navigation items and the switcher on all three; both public pages show S8 with the official handles and "Safety and scams" |
| AC-2 | BR-2, BR-4 | A guest whose browser prefers ru | `/` and then `/RU/Qanday-Ishlaydi/` are opened | `/` renders S2 in Russian at its own address; the variant redirects once to `/ru/qanday-ishlaydi`; each page declares its alternates with `/` as default |
| AC-3 | BR-2, E30 | `/uz/haqida/xyz`; a second domain the operator holds | Each is opened | S9 renders, not indexed; the second domain redirects to the official one |
| AC-4 | BR-3 | A release in which another feature registers `markaz` | Registration is attempted | Refused: PUB-03 holds the word |
| AC-5 | BR-4, BR-6, E33 | A guest in Nukus whose browser sends "kaa"; a signed-in uz-Cyrl account | S2 opens; the guest then chooses UZ-QR; the account opens `/ru/` | The guest gets uz-Latn with the national view, and choosing UZ-QR leaves the language unchanged; the account is redirected to `/uz-cyrl/` |
| AC-6 | BR-5, E1, E11 | A guest with nothing stored; a guest who chose UZ-SA and then cleared site data | S2 opens | National view with "Choose your region" both times |
| AC-7 | BR-5, BR-8, E8, E9 | A donor with home UZ-SA and an active temporary location UZ-TK | S2 opens; the temporary location ends; the donor then picks UZ-SU | UZ-TK; then UZ-SA; then UZ-SU with "Staying in Surxondaryo viloyati? Set a temporary location", back to UZ-SA after the session ends; DPR-01 and RSP-06 unchanged |
| AC-8 | BR-5, BR-11, E23 | A suspended account on a device that stored UZ-NG | S2 opens | UZ-NG; the cards show only "Where to donate", "Check if you can donate" and "How it works for families" |
| AC-9 | BR-6 | A signed-in account without any region, browsing from a network located in Tashkent with a +998 93 number | S2 opens | National view; nothing is suggested |
| AC-10 | BR-7, E5 | A guest whose finder stored Chilonzor tumani | The guest picks Toshkent shahri on S2, then "All Uzbekistan", then opens the finder | Chilonzor tumani stays stored after the first pick; "All Uzbekistan" clears it; the finder opens with the region list |
| AC-11 | BR-7, E2, E3, E4 | "Near me" refused; a location abroad; a location whose proposals lie in UZ-SI and UZ-JI | Each is tried | "Location is off" with the list; "You appear to be outside Uzbekistan" with the list; a question naming both regions; "Choose another" stores nothing; no coordinates appear in any log |
| AC-12 | BR-7, BR-16, E10 | A shared device storing UZ-NG; a donor with home UZ-AN | The donor signs in, then out | UZ-AN while signed in; UZ-NG after signing out; the device never holds UZ-AN |
| AC-13 | BR-9, E6, E31 | A stored district split between two regions; a region renamed effective 01.01.2027 | S2 opens before and after 00:00 on 01.01.2027 | National view with the chooser for the first; the old name before 00:00 and the new one after for the second |
| AC-14 | BR-10, BR-17, E17 | UZ-FA without its own layout; `self_check` switched off there; the board switched off in UZ-XO | S2 opens for UZ-FA and UZ-XO | National default order for UZ-FA without `self_check` and without any link to ELG-01; no `open_requests` for UZ-XO; every widget except `primary_actions` is identical for two different signed-in viewers of the same region |
| AC-15 | BR-11, E14 | A guest in an open region; a donor with a complete profile; an account without a donor profile; a guest viewing a region not open for registration | Each taps the donor card | ACC-01 with purpose `donate`; APT-01 ("Plan a visit"); DPR-01 setup; "Bedonor does not register donors in REGION yet" with "Tell me when it opens" |
| AC-16 | BR-11, E18 | Guest submissions switched off; later REQ-01 off nationally; a requester with a live request | The family card is used | Sign-in opens before REQ-01; then the paused text with "Find a blood centre"; the requester sees "My requests" |
| AC-17 | BR-11, E29 | The web and the mini app | S2 renders | "Continue in Telegram" carries ACC-01's continuation code on the web and is absent in the mini app |
| AC-18 | BR-12, E15, E16 | UZ-SA: A(II)− critical at two sites, B(III)+ needed at one, a third site stale beyond `need_level.stale_after_hours`, a private plasma centre without a CTR-05 indicator | The needs widget renders | "Especially needed: A(II) Rh−" with both sites and their times, "Also needed: B(III) Rh+"; the stale site and the plasma centre add nothing; no area colour |
| AC-19 | BR-12 | National view; O(I)− critical at five sites in three regions; `public_pages.need_sites_per_group` = 3 | The widget renders; then no group is critical; then STK-02 is down | Three sites with region labels and "and 2 more", which opens S3; then "No group is marked as especially needed at the moment…"; then "No current need information" |
| AC-20 | BR-13 | UZ-NG: three live unhidden requests, one `request.hidden_from_public`, one `request.expired`; `public_site.landing_request_cards_max` = 3 | The widget renders | "Open requests in Namangan viloyati: 3" with three anonymised cards and "See all"; once the board's kill switch applies nationally, the widget and S1's "Blood requests" disappear |
| AC-21 | BR-14, BR-20 | A published `replacement-explainer` version | S2's explainer expands and a REQ-04 replacement card is viewed | Both show the same block version with every BR-14 statement, GAM-07's teaser and no directed-donation promise |
| AC-22 | BR-15, E13 | UZ-QR with no connected venue and one live request | S2 opens for UZ-QR | "No blood centre in Qoraqalpog'iston Respublikasi is connected to Bedonor yet", the region-page link and nearest places labelled with their regions; the request count still shows |
| AC-23 | BR-16, E25 | A donor with a confirmed group and an active deferral | S2 renders; the public cache and a preview are inspected | No group, status, deferral, waiting period or tier in S1 or S2; the personal layer is absent from the cache and the preview |
| AC-24 | BR-19, BR-25 | Every dependency except the official-handle list and LOC-01 failing; then CFG-05 renames a handle | S2 and a PUB-03 page render | S8 renders with handles, verified marks and all links; the new handle appears at the next render; no phone number other than allowlisted support contacts appears |
| AC-25 | BR-20 | `how-it-works-families` unpublished in uz-Cyrl | Go-live is checked | S2 and S4 cannot go live; once published, S4's donor steps show the minimum age resolved from `eligibility.age.min_years` and "The centre physician decides on the day" |
| AC-26 | BR-21 | ELG-01's `age_limit` result; S6; S7 | Each is opened | S5 names no reason and asks for nothing; "Connect your centre" opens ONB-01 with ACC-01 purpose `other`; S7 shows the operator, domain and handles and no Ministry endorsement |
| AC-27 | BR-22, BR-23 | Live, named, ended and hidden request cards; a top list; a finder view; S9; S10; an announcement item; a token link | The uz-Latn indexed list is built | It holds S2, S4 to S7, the owners' indexable pages and the live unnamed card, and none of the other items; each of those tells search engines not to index it; the staff portals are never indexed |
| AC-28 | BR-24, E12 | A guest viewing UZ-SA shares S2 and a ru-hinted S4 link | The messenger fetches previews | S2's preview is national with no levels, counts or region; S4's preview is in Russian |
| AC-29 | BR-25, E19, E20 | STK-02, PUB-04 and CNT-02 down; then the platform down | S2 is requested | Both cards, handles and trust links, the seeded default order, an empty banner slot, "No current need information" and no `open_requests`; then S10 |
| AC-30 | BR-26, E21, E22 | A device in UTC+3 at 23:30 Tashkent time; S2 left open past `public_pages.open_page_refresh_minutes` | Labels render; time passes | Server date and "Tashkent time"; then "Loaded at HH:MM" and "Refresh" |
| AC-31 | BR-27 | A first visit on a 3G profile | S2 loads | Both cards precede any image, there is no map or video, the transfer before images is within `public_site.landing_first_load_budget_kb`, and the main text reads with scripts off |
| AC-32 | BR-28, E26, E32 | The published S2, S4 to S7 copy; a look-alike site and a scraper | Copy is reviewed; the look-alike is reported; the scraper runs | No "save a life", countdown or "urgent need"; every action has an icon and a word; SAF-02 accepts the domain as `impersonation`; the scraper finds only anonymised public content and is throttled by SAF-03 |
| AC-33 | BR-7, E7, E28 | S3 in uz-Latn; two tabs on one device | The chooser renders; tab A picks UZ-TO, tab B picks UZ-TK, then both reload | Toshkent shahri and Toshkent viloyati show full names with SHD-01's note; before reloading each tab keeps its own view; after reloading both show UZ-TK |
| AC-34 | BR-11, E24, E27 | A 17-year-old guest; links to S2 with a valid and with an invalid promotion code | The guest taps "Become a donor"; each link is opened | ACC-01 refuses donor registration and shows the date, while S2 still offers the family card and S5; both links render the same S2 as a link without a code, and ACC-01 keeps or records the code under its BR-19 |
| AC-35 | BR-10, BR-28, E34 | Ramadan, and a CNT-02 holiday-hours item for UZ-SA | S2 renders for UZ-SA | The item shows in the banner slot; S2 itself states no opening hours and no S2 copy rules on fasting |

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5 RF-5])

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Private plasma centres in the needs widget and on S6 | "Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it" | Ministry / RBTC | The CTR-05 entry the widget and S6 obey |
| `OD-11` | "Near me" through SHD-02 | "Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1" | Product | "Near me" hides when SHD-02 cannot serve it |
| `OD-14` | Operator of account data read for the view region; S7's operator statement | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table; the `about-bedonor` block |
| `OD-02` | The teaser in the replacement explainer says donations for a patient count | "They are free donations and count; flagged for review" | Ministry / RBTC | GAM-07's CNT-01 block versions |
| [03 U4], [03 U7], [03 U9] | Cyrillic region names; Telegram Login Widget as usual sign-in; Uzbek Latin spelling | Reviewed SHD-01 names; ACC-02's option shown; both spellings accepted | SHD-01, ACC-02, LOC-01 owners (unverified) | Reference data and LOC-01 settings |

**Open questions**

1. **OQ-1 Page words.** Accept `qanday-ishlaydi`, `yordam-yollari`, `markazlar-uchun` and `haqida`? Recommended: yes, settled before the first printed material because addresses are permanent. Owner: lead product manager with the LOC-01 author.
2. **OQ-2 Path registry and terms.** PUB-01 keeps the first-word registry and every owner (APT-01, PUB-02, PUB-04, REQ-04, ELG-01, SAF-01, PRA-01, CNT-02, PUB-10) registers its words before release; "view region" and "path registry" join [00 §2.16] under [00 §1.5]. Recommended: yes. Owner: lead product manager.
3. **OQ-3 Network-address hint.** Recommended: none at MVP, because the regional accuracy of mobile-network locations is unverified, APT-01 BR-2 excludes it and it adds processing; revisit if G3 is missed after three months, and then only as a question needing confirmation (SHD-01 BR-23). Owner: product with legal.
4. **OQ-4 Parameters.** Adopt `public_site.*` into [02 §16] beside PUB-03's `public_pages.*`. Recommended: yes. Owner: owner of 02-lifecycles.
5. **OQ-5 Signed-in root.** Recommended: S2 for everyone with "My page" in S1; DPR-02 stays the mini app's start screen (BOT-04). Owner: product with the DPR-02 author.
6. **OQ-6 About page.** The operator's legal name and any wording on the Ministry of Health or the RBTC. Recommended: name only the operator and "works with connected blood centres" until the Ministry of Health approves other wording in writing. Owners: legal; Ministry of Health.
7. **OQ-7 No consent banner.** Confirm under ZRU-547 that device-only storage without identifiers and identifier-free counts need no consent. Recommended: no banner; the privacy notice describes both. Owner: legal.
8. **OQ-8 Warning surfaces.** Add S2's family card and S4's families section to SAF-01 BR-5's table as surfaces of the short warning. Recommended: yes. Owner: SAF-01 author.
9. **OQ-9 Widget catalogue.** PUB-01 confirms CNT-02's MVP keys unchanged and asks CNT-03 to name its V1 widget `national_campaigns`. Recommended: yes. Owners: CNT-02 and CNT-03 authors.
