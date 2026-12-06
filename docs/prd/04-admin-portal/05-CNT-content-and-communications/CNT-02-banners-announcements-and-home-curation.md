# CNT-02 — Banners, announcements and home curation

| Field | Value |
|---|---|
| Feature ID | CNT-02 |
| Portal | Admin Portal |
| Area | Content and Communications |
| Priority | MVP |
| Status | Draft |
| Depends on | PUB-01 |
| Related | NTF-06, TRS-03, OPS-05 (depend on this feature); CNT-01, CNT-03, CNT-05, OUT-03, NTF-05, SHD-08, CFG-05, CFG-06, CFG-07, LOC-01, LOC-02, LOC-03, SAF-01, SAF-02, SAF-05, TRS-01, BOT-01, BOT-04, ONB-06, PUB-03, PUB-04, APT-01, DPR-02, PRV-03 |

## 1. Summary

CNT-02 lets the platform operator publish time-bound notices without a software release. A platform announcement (proposed term, OQ-1) is written once in every required language, scoped nationally or to regions [03 §3], dated in Asia/Tashkent time and approved by a second administrator. It appears as a banner on public pages, signed-in screens and the Blood Center Portal, as a card after the donor and staff bots' menu replies, and on a public announcements page where every item has a number people can check. Kinds: information (holiday hours, a region's launch, Donor Week [00 §2.9 Donor Week]); warnings, above all impersonation warnings about look-alike bots and channels [00 §2.14 Impersonation], [03 §6]; and emergencies, which lead every page and may be published at once by the administrator on duty. CNT-02 also curates the PUB-01 home page per region and hands push messages to NTF-05. DonorSearch runs length-limited home banners and dated centre notices from its admin (research report donorsearch §2.7, §2.17); NHS Give Blood publicises national stock alerts (nhs-give-blood §2.13). From V1, OPS-05, CNT-03, CNT-05 and OUT-03 share the banner slot, TRS-03 drafts impersonation warnings and NTF-06 mirrors items into regional Telegram channels.

## 2. Goals and non-goals

**Goals**

- G1 An emergency is live within 15 minutes of its first save (p90); every item is gone within `announcement.display_lag_max_minutes` of its end.
- G2 Every live item is `public`-class [00 §5.1] and complete in its languages; non-emergencies carry a second `platform_admin`'s approval; 100% of solo emergencies are reviewed within `announcement.solo_review_hours`.
- G3 A look-alike confirmed by a platform moderator is named in a live warning within 24 hours (p90).
- G4 Home layouts change per region without a release and roll back in one step.

**Non-goals** (owner in brackets): centre notices [00 §2.7 Centre notice] (ONB-02); the fixed scam warning [00 §2.14 Scam warning] (SAF-01); official handles and the bot footer (CFG-05, BOT-01); maintenance, national-alert, mass-casualty and shortage banners (OPS-05, CNT-03, CNT-05, OUT-03, all V1) and impersonation cases (TRS-03, V1); audiences and sending (NTF-05, SHD-08); channel posts (NTF-06, V1); articles (CNT-01); widget content (PUB-01 and each owner) and the donor dashboard (DPR-02); switches (CFG-06); images, and targeting by district or any personal attribute.

## 3. Users and roles

| Role | Persona | Rights in CNT-02 |
|---|---|---|
| `platform_admin` | [00 P9] | Full ([00 §4.6 M55]): drafts, approves others' versions, publishes emergencies alone (BR-7), closes, re-opens, hands off to NTF-05, curates layouts, sets parameters |
| `platform_moderator` | [00 P10] | Read (M55); confirms look-alike reports in the global moderation queue (TRS-01) and asks the `platform_admin` on duty for a warning ([00 §4.6] note M51, proposed) |
| `super_admin` | — | Read (M55); told of solo emergencies and overdue reviews; removes a compromised administrator's role (USR-03) |
| `centre_admin`, `centre_coordinator`; `regional_coordinator` (V1) | [00 P8] | Read (M55) scheduled, live and ended items covering their centre's or viloyat's regions, without justifications or reports; request items through support (USR-06, OQ-9) |
| Other centre roles; `guest`, `donor`, `requester` | [00 P1, P2, P3, P4, P6, P7] | See staff banners and cards, or public banners, cards and pages ([00 §4.6 M01]); dismiss; report fake accounts (SAF-02) |

Staff actions need an active role assignment, an accepted undertaking and a second factor, checked at action time ([00 §4.7 SG-4, SG-5, SG-6]).

## 4. User stories

1. As a platform administrator [00 P9], I want a Navro'z hours banner for Samarqand viloyati that ends by itself, so that it is never out of date.
2. As the administrator on duty at night, I want to publish an emergency at once, so that people learn of a closed site before they travel.
3. As the second administrator, I want to approve exactly what I saw in every language, so that one compromised account cannot mislead the public.
4. As a platform moderator [00 P10], I want a confirmed look-alike bot named as plain text, so that families are warned without our banner linking to it.
5. As a relative in Andijon [00 P3], I want only national and Andijon notices in my script, each with a number, so that I can tell them from fake screenshots.
6. As a Telegram-only student [00 P1], I want the current notice when I open the bot menu and never an unprompted message, so that the bot stays quiet unless I use it.
7. As a donor [00 P2], I want a banner I dismissed to stay hidden on all my devices, so that I am not shown it again unless it changes.

## 5. How it works

### 5.1 Entry points

Admin Portal › Content › "Announcements" and "Home layout", with approval Tasks also sent to the administrator's linked Telegram chat. Viewers meet banner strips, the home featured card, bot cards (BOT-01, ONB-06), the announcements page and item pages ("Read more", "N more announcements", the bot's "Help", shared links).

### 5.2 Main flow

1. A `platform_admin` picks a kind (BR-1) and optionally a seeded preset: impersonation warning, holiday hours, planned maintenance (until OPS-05), region launch, Donor Week, alphabet switch (LOC-01), site closures after an emergency.
2. They write every language ("Derive Cyrillic" uses LOC-02) and set scope, surfaces, start and end. Each save runs the checks of BR-2 to BR-5, BR-8 and BR-14: errors block; warnings (a similar live item, a region not yet open, a button target switched off somewhere in scope) need an acknowledgement the approver sees. Previews show each language on each surface.
3. They submit (`announcement.pending_approval`), or publish an emergency alone (BR-7).
4. A second administrator approves, returns or rejects (BR-6).
5. At the start the item becomes `announcement.active` where BR-8 to BR-10 place it; "Prepare a broadcast" optionally hands it to NTF-05 (BR-18).
6. At the end it becomes `announcement.expired`, or earlier `announcement.closed` (BR-16), and leaves every surface within `announcement.display_lag_max_minutes`.

### 5.3 Alternative flows

- **A1 Impersonation warning.** A platform moderator confirms a look-alike in the global moderation queue (its report `escalated` for a takedown, or `actioned` [02 §13.1]) and asks the administrator on duty, who uses the preset: BR-5 entries, official-handle tokens and a "Report a fake account" button (SAF-02 with the CFG-07 `report_reason` code `impersonation`). A wave causing harm now goes out as an emergency. From V1, TRS-03 drafts it from its case.
- **A2 Emergency at night.** Drafted with "Instructed by", published alone, then upheld or closed by the next administrator (BR-7).
- **A3 Revision.** "Edit" on a live item opens a revision (BR-15), optionally with "Show again" (BR-11).
- **A4 Staff item.** Only the `staff` surface: Blood Center Portal and staff bot for staff whose sites lie in scope; English is required.
- **A5 Home layout.** Reorder, show or hide unlocked widgets for the national default or a region, preview, publish, restore or reset (BR-20 to BR-22).

### 5.4 States and transitions

02-lifecycles has no announcement machine, so this PRD proposes `announcement` (OQ-1), using only the shared vocabulary of [02 §1.2] and the precedents `shortage` [02 §14.2] and `broadcast` [02 §14.3]. Transitions are audited [02 R-2] and checked at commit [02 R-4]; ending and refusing ones carry a CFG-07 reason [02 R-3] (OQ-3).

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| Draft / `draft` | Being prepared; platform roles only | → `pending_approval`; → `scheduled` or `active` (emergency alone, BR-7); → `cancelled` | `platform_admin` | Checks |
| Pending approval / `pending_approval` | Awaiting a second `platform_admin` | → `scheduled` or `active` (approved before the end, or emergency alone); → `draft` (returned or withdrawn); → `rejected`; → `expired` (after `announcement.approval_timeout_hours` or at the end); → `cancelled` | approver, author, `system` | Task and Notify approvers [personal, T]; Notify author of the outcome [personal, T] |
| Scheduled / `scheduled` | Approved, before its start | → `active` (start); → `draft` (edited); → `cancelled` (reason) | `system`, `platform_admin` | None |
| Active / `active` | Live | → `expired` (end); → `closed`; → `active` (approved revision) | `system`, `platform_admin` | Feed: banners, cards, pages appear or change |
| Expired / `expired` | Ended by time, or approval lapsed | → `archived` | `system` | Feed removed; ended page; hand-off Task (BR-18); Notify author if approval lapsed [personal, T] |
| Closed / `closed` | Taken down early, with a reason | → `active` (re-opened, BR-16); → `archived` | `platform_admin`, `system` | As `expired`; Notify author [personal, T] |
| Cancelled / `cancelled` | Stopped before going live | → `archived` | author, `platform_admin` | None |
| Rejected / `rejected` | Refused with a reason | → `archived` | approver | Notify author [personal, T] |
| Archived / `archived` | Read-only after `announcement.archive_after_days` | None | `system` | None |

Flags, which never change the state: `published_without_approval` (BR-7), `revision_pending` (BR-15), `link_broken` (BR-14). Home layouts are versioned settings, not a lifecycle.

### 5.5 Screens and key UI elements

- **List:** filters (state, kind, scope, surface, flag); number, title, kind, state, scope, start and end labelled "Tashkent time", flags; the empty state offers presets.
- **Editor:** language tabs (uz-Latn; uz-Cyrl with "Derive Cyrillic" and "Cyrillic reviewed"; ru; en for staff items) with counters; "Insert" (official handle, Bedonor page, article); look-alike entries; regions with their CFG-06 rollout state; surfaces; start ("Now" or a time) and end; "Instructed by" and justification for emergencies; checks; previews. A stale save shows "Changed by NAME at HH:MM" and keeps the text.
- **Review:** previews, acknowledgements, revision diff, look-alikes with reports, the BR-2 checklist; "Approve" (step-up), "Return", "Reject", disabled for author and editors.
- **Item detail:** timeline, counters, flags, hand-offs; "Edit", "End earlier", "Remove regions or surfaces", "Close" (two clicks and a reason), "Re-open", "Uphold", "Duplicate", "Prepare a broadcast".
- **Home layout:** scope selector; draggable widgets with visibility toggles and locks; switched-off widgets greyed with the switch named; preview; note; "Publish", "History", "Restore", "Reset to national default".
- **Banner** (text only; kind by icon and word, never colour alone): Information (Ma'lumot / Информация), Warning (Ogohlantirish / Предупреждение) or Emergency (Favqulodda xabar / Экстренное сообщение); region chips; headline; summary; button; "Read more"; close control if dismissible; "N more announcements". A failed strip is left out.
- **Bot card:** kind, headline, summary, "Read more" (item page in the mini app, BOT-04), "Report a fake account" on impersonation warnings, BOT-01 footer.
- **Item page:** number (ANN-000123), kind, regions, texts, "Valid until DD.MM.YYYY HH:MM (Tashkent time)". **Announcements page:** live items with numbers, filtered to the viewer's regions plus national, with "How to tell a genuine message" (CFG-05 handles, SAF-01 rules link); empty state "No announcements now". The Blood Center Portal shows the M55 read list.

| Step (viewer, MVP; [00 §5.2] format) | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| See an item | Complete | Complete (card after the person's own command) | Complete | None; Notify only via NTF-05 | Assisted (staff banners) |
| Read details, dismiss | Complete | Handoff → mini app | Complete | None | Assisted |
| Check genuineness, report a fake | Complete | Complete ("Help", "Report a fake bot", BOT-01) | Complete | None | Assisted (USR-06) |
| Recovery: ended item, failed strip | Complete (ended page; page renders) | Complete (no card) | Complete | None | None |

## 6. Business rules

**Content**

- **BR-1 Kinds.** One kind per item, fixed after first publication; durations count from the first start.

| Kind | Use | Approval | Dismissible | Maximum duration |
|---|---|---|---|---|
| `information` | Holiday hours, region launch, Donor Week, planned maintenance until OPS-05, alphabet switch, featured cards | BR-6 | Yes | `announcement.information_max_days` |
| `warning` | Impersonation and scam patterns; changes people must act on | BR-6 | Yes; returns after `announcement.warning_reshow_days` | `announcement.warning_max_days` |
| `emergency` | What people must know before travelling today: sites closed after a disaster, a severe incident, an impersonation attack causing harm now | BR-7 or BR-6 | No; collapses to one line after the first view | `announcement.emergency_max_hours` |

- **BR-2 Public class only.** Renderings are `public` [00 §5.1]: no identifiable person, nothing stating or implying anyone's health ([00 §2.12 Health data]; Health Law 265-I Art. 45), no restated request (link the REQ-04 card), and no need level for a region or the country, which only a declared shortage may state ([02 §14.1.2] invariant 6); groups centres ask for may be named. Emergency copy is non-emotive, says what to do and never asks everyone to come at once ([02 §14.2.2] invariant 7; [00 §5.6 WR-10]). The approver, or under BR-7 the author, ticks a checklist of these points.
- **BR-3 Languages.** Per language: headline up to `announcement.headline_max_chars`, summary up to `announcement.summary_max_chars`, details up to `announcement.details_max_chars`, button label up to `announcement.button_label_max_chars`; text only. Required: uz-Latn, uz-Cyrl and ru, plus en for staff items. Uzbek Cyrillic counts once ticked "Cyrillic reviewed"; any Uzbek Latin change clears the tick. Missing, unreviewed or over-long text blocks submission, so no item mixes languages (LOC-03); Karakalpak and donor English follow LOC-04 (V1) with the LOC-03 whole-item fallback.
- **BR-4 Contacts and terms.** Free text holds no phone number, email, @handle or web address except `loc.contact_allowlist` support contacts (LOC-01) and CNT-01's allowlisted public service numbers (CNT-01 BR-4); official handles enter only as tokens rendering the CFG-05 list. SAF-05 hold patterns (card numbers, bank names, money or transport wording) block submission; CNT-01's term list blocks directed-donation promises and [00 §2.17] names and flags emotive or ambiguous wording ([00 §5.6 WR-11]) for acknowledgement.
- **BR-5 Look-alike entries.** Impersonation warnings only: 1 to 10 Telegram usernames, bot or channel names or web domains, each linked to a report in `report.escalated` or `report.actioned` [02 §13.1]; never phone numbers, which are spoofed and reissued [03 §5]. They render as plain text labelled "Fake", never as links; one equal to an official handle or Bedonor domain (ignoring "@", case and spaces) is refused; one whose report becomes `report.dismissed` disappears at once and the author is told.

**Approval**

- **BR-6 Four eyes.** Non-emergency items, revisions that extend the end or widen scope or surfaces, and re-openings take effect only when a `platform_admin` who neither wrote nor edited the version approves it with step-up confirmation and the BR-2 checklist (proposed extension of [00 §4.7 SG-3], OQ-4). Approval covers that exact version; a later edit returns it to `draft`. Approval after the start goes live at once and is impossible after the end. Without another eligible administrator the screen says "No second approver available" and `super_admin` is told; super administrators do not approve.
- **BR-7 Solo emergencies.** An emergency's author may publish it, or an emergency revision, alone with step-up confirmation, the BR-2 checklist, a justification of 20 to 500 characters and "Instructed by" (body and role, OQ-11). It is flagged `published_without_approval` and its full text goes at once to the other administrators and `super_admin`. Another `platform_admin` upholds it (clearing the flag) or closes it within `announcement.solo_review_hours`; when overdue, one reminder goes to all of them. No timer closes an emergency; `super_admin` gets a monthly count per administrator.

**Audience**

- **BR-8 Scope, surfaces and time.** Scope: national or ISO 3166-2 regions ([00 §2.15 Region], [03 §3]), opened by CFG-06 or not. Surfaces, one or more: `public_pages` (all, or home only), `signed_in` (web portal and mini app), `donor_bot`, `staff` (Blood Center Portal and staff bot), `home_feature` (information only) and, from V1, `regional_channels`. Start "Now" or within `announcement.schedule_ahead_max_days`; end within the kind's maximum; all times Asia/Tashkent ([01 §1.4 R-DATE-01]).
- **BR-9 Who sees an item.** It shows when national or when its scope holds the surface's region: (a) a page about one place or filtered to one region (PUB-03 region, city and centre pages, APT-01 venue pages, REQ-04 cards, the PUB-04 board by region): that region; (b) the APT-01 finder: its origin's region; (c) the home page: the region PUB-01 shows; (d) signed-in screens and donor-bot cards: the account's regions in the order RSP-06 temporary location, DPR-01 home region, RSP-06 second location; (e) staff surfaces: the regions of the person's active sites; (f) other pages (regions index, articles, the unfiltered board) or an unknown region: national items only. On signed-in screens and in bot cards, `account.suspended` and `account.banned` accounts see only emergencies, and chats linked to `account.deceased` accounts (V1) get no cards ([02 §10.1]; [00 §5.1 MS-6]); public pages show everyone the same items ([00 §4.6 M01]).

**Display**

- **BR-10 Order and capacity.** Levels: (1) emergencies, the CNT-05 mass-casualty banner first (V1); (2) OPS-05 maintenance and incident banners (V1); (3) CNT-03 national shortage alerts (V1); (4) OUT-03 shortage banners on covered sites' pages (V1) [02 §14.2]; (5) warnings, TRS-03's included; (6) information. Within a level: regional before national, then the BR-9 (d) region order, then the latest start. Levels 1 to 4 always show; warnings and information share `announcement.max_visible_banners` places, the rest behind "N more announcements" (the filtered announcements page). An item matching several viewer regions shows once; owners of levels 1 to 4 keep their banners' content and lifecycle.
- **BR-11 Dismissal and timing.** Dismissal hides the display version for the account on all devices, or on a guest's device. "Show again" on a revision makes a new display version; dismissed warnings return after `announcement.warning_reshow_days`. Items appear and disappear within `announcement.display_lag_max_minutes` of start, end or closure.
- **BR-12 Bot cards.** A card only follows the bot's reply to the person's own /start, /menu or /help (BOT-01) or the staff bot's menu (ONB-06) [00 §2.11 Telegram bot]: at most one, the highest-ranked live item for the chat's regions not yet shown there at its display version nor dismissed; emergencies repeat at most every `announcement.bot_card_emergency_reshow_hours`. Unlinked chats get national items only; donor-bot accounts that switched off "news" (NTF-02) get warnings and emergencies but no information cards. Cards use the chat language (BOT-01 BR-7) and the footer ([00 §5.1 MS-7]).
- **BR-13 Pages.** Every item that went live has an item page and, while live, a numbered line on the announcements page; ended items' pages show only number, headline and "Ended on DD.MM.YYYY". Item pages are never indexed; the announcements page is.
- **BR-14 Buttons.** Targets are Bedonor destinations (CNT-01 items, PUB-03 pages, the APT-01 finder and venue pages, the PUB-04 board, REQ-04 cards, ELG-01, REQ-01, the SAF-02 report form, the announcements page) or CNT-01-allowlisted domains (OQ-7), checked at submission and every `announcement.link_check_interval_hours`. A target unavailable in the viewer's region (CFG-06, CTR-05, closed, archived) hides the button, not the item; a dead target sets `link_broken` and tells author and approver.

**Changes**

- **BR-15 Live edits.** Editing a scheduled item returns it to `draft`. Editing a live item creates a revision; the live version shows with `revision_pending` until approval (BR-6) or solo publication (BR-7), and a return or rejection discards the revision. "End earlier" and "Remove regions or surfaces" apply at once. A revision cannot change the kind or pass the kind's maximum.
- **BR-16 Closing and re-opening.** Any `platform_admin` closes a live item or cancels a scheduled one at once with a reason. A closed item re-opens (`closed → active`) only within `announcement.reopen_window_hours`, before its end and under its kind's approval rule; expired items can only be duplicated ([02 R-6]). One open revision per item; the first committed change wins and stale actions are refused showing the current state ([02 R-4]).
- **BR-17 Switches win.** Kill switches, flags and the capability policy override content and curation and never change an item's state ([00 §4.7 SG-7], [02 R-7]).

**Hand-offs**

- **BR-18 Push only through NTF-05.** CNT-02 never sends to an audience ([02 §14.3.2] invariant 1). "Prepare a broadcast" creates an NTF-05 draft of purpose `campaign` with the texts and a deep link and records it on the item; NTF-05 applies two-person approval for national scope ([00 §4.6] note M55), SHD-08 caps and quiet hours, and NTF-03 template rules including pre-approved SMS texts [03 U6]; caps lift only through the logged emergency override ([00 §4.7 SG-12]). If the item ends while a linked broadcast is not yet `completed`, `cancelled`, `rejected` or `expired`, the author and the broadcast's approver get a Task to cancel it (OQ-2).
- **BR-19 From V1.** OPS-05, CNT-03, CNT-05 and OUT-03 use the slot under BR-10 and BR-11; TRS-03 drafts warnings under BR-5, still subject to BR-6 or BR-7; NTF-06 posts `regional_channels` items in the covered regions' channels and edits or deletes the posts when an item changes or ends.

**Home curation**

- **BR-20 Layouts.** The PUB-01 home follows its region's own layout, else the national default: an ordered list of widget keys with visibility. One `platform_admin` publishes with a note of 10 to 300 characters (OQ-12); every version is restorable; "Reset to national default" removes a region's layout. Curation sets order and visibility, never content; DPR-02 is not curated.
- **BR-21 Catalogue and locks.** The section 7 catalogue is the contract with PUB-01, which owns widget content. `primary_actions` stays first and `official_handles` and `trust_and_legal` last; none of the three can hide. Widgets switched off in the region (CFG-06, CTR-05) or empty never show. New widgets join every layout hidden, before the locked pair.
- **BR-22 Featured card.** An information item with `home_feature` fills `featured` for its scope: one card, regional first, then the latest start; on the home page it shows only as the card, not in the strip.

**Records**

- **BR-23 Audit.** Every save, decision, solo publication, upholding, closure, re-opening, expiry, flag change, layout publication or restore, hand-off and parameter change is audited with actor, role, before and after values and reason ([02 R-2], PRV-03, [00 §4.7 SG-13]).
- **BR-24 Viewer records.** Dismissal and card-shown records are deleted `announcement.viewer_record_retention_days` after the end state; guest dismissals stay on the device; counters per item, surface, region, language and day are aggregates only.

**Parameters.** Proposed product configuration, seeded at launch and changed by `platform_admin` under [00 §4.6 M55] with audit; proposed for [00 §7]; the timers marked * move to [02 §16] if OQ-1 is adopted ([00 §5.5 RF-2]).

| Parameter | Default | Who can change |
|---|---|---|
| `announcement.headline_max_chars`, `announcement.summary_max_chars`, `announcement.details_max_chars`, `announcement.button_label_max_chars` | 80, 240, 2,000 and 24 characters | `platform_admin` |
| `announcement.information_max_days`, `announcement.warning_max_days`, `announcement.emergency_max_hours` | 60 days, 90 days, 72 hours | `platform_admin` |
| `announcement.schedule_ahead_max_days`, `announcement.max_visible_banners`, `announcement.display_lag_max_minutes` | 90 days, 2 banners, 5 minutes | `platform_admin` |
| `announcement.warning_reshow_days`, `announcement.bot_card_emergency_reshow_hours`, `announcement.link_check_interval_hours`, `announcement.ending_soon_notice_hours` | 30 days; 12, 24 and 6 hours | `platform_admin` |
| `announcement.viewer_record_retention_days` | 30 days | `platform_admin` with `compliance_officer`; PRV-04 from V1 |
| `announcement.approval_timeout_hours` *, `announcement.solo_review_hours` *, `announcement.reopen_window_hours` *, `announcement.archive_after_days` * | 24, 12 and 24 hours; 365 days | `platform_admin` |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Number; internal title; preset | "ANN-" and six digits; text; enumeration | Number: system; title: yes; preset: no | Unique, never reused; title 3 to 80 characters | Number public; title and preset platform only |
| Kind; scope; surfaces | Enumerations; national or 1 to 14 region codes | Yes | BR-1; SHD-01 regions in force; BR-8 | Kind word and region chips public |
| Texts per language | Headline, summary, details, button label and target | Headline and summary per required language | BR-3, BR-4, BR-14 | Public once live |
| Cyrillic reviewed | Yes/no, reviewer, time | For uz-Cyrl | Cleared by any Uzbek Latin change | Platform only |
| Start, end | Asia/Tashkent date and time | Yes | BR-1, BR-8 | Public on the item page |
| Look-alike entries | Type (Telegram username, bot or channel name, web domain), value, report | Impersonation preset | 1 to 10; usernames 5 to 32 letters, digits or underscores; BR-5 | Value public as plain text; report platform only |
| Instructed by; justification | Body (RBTC, regional health administration, a CTR-01 centre, platform operator) and role; text | Emergencies; solo publication | Role 3 to 80, justification 20 to 500 characters | Platform only; never an outside person's name or phone |
| Reason | CFG-07 code and note | Rejection, closure, cancellation | Proposed family (OQ-3); system codes otherwise | Internal-only codes never public |
| Versions, flags, acknowledgements, hand-offs | Version numbers; 5.4 flags; checks acknowledged; NTF-05 references | System | Display version changes only with "Show again" | Platform only |
| Authors, approvers, upholders | Accounts and times | System | — | Staff personal data |
| Dismissal; card shown | Account or chat, item, display version, time | System | BR-11, BR-12, BR-24 | Ordinary personal data |
| Home layout | Scope, version, widget keys with order and visibility, note, publisher, time | Per scope | BR-20, BR-21 | Result public |

**Widget catalogue** (initial contract with PUB-01, which confirms names and content; later widgets come from their owners):

| Key | Shows (owner) | Default position | Rule |
|---|---|---|---|
| `primary_actions` | "Donate blood", "I need blood for a patient" (PUB-01) | 1 | Locked |
| `needs_by_group` | Per-site need levels and "especially needed" (STK-02) | 2 | Never a merged regional level |
| `open_requests` | Open requests in the region (PUB-04) | 3 | Hidden where the board is switched off |
| `find_centre`, `featured` | Venue search (APT-01); featured card (BR-22) | 4, 5 | `featured` hidden when empty |
| `how_it_works`, `replacement_explainer`, `self_check` | Steps for donors and families, replacement donation (PUB-01); "Check if you can donate" (ELG-01) | 6 to 8 | |
| `knowledge_highlights`, `top_donors`, `badge_feed` | Articles (PUB-02, CNT-01); top list (GAM-05); recent badges (GAM-03) | 9 to 11 | Suppression and visibility stay with GMA-03 and DPR-08 |
| `events` | Sessions and drives (GRW-05) | V1 | Joins hidden |
| `official_handles`, `trust_and_legal` | CFG-05 handles; terms, privacy notice, rules (PRA-01) and the SAF-01 rules page | Last two | Locked |

**Seeded at MVP:** regions (SHD-01); handles (CFG-05); `loc.contact_allowlist` (LOC-01); CNT-01's allowlists and term list; SAF-05 patterns; the CFG-03 holiday calendar (read by the holiday-hours preset); CFG-06 switches and the CTR-05 policy; the proposed CFG-07 codes; the national default layout above; presets in uz-Latn, uz-Cyrl, ru and en, natively reviewed and kept through LOC-01 file maintenance (LOC-01 BR-22) until CFG-04 (V1).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Two administrators save one draft or layout | First save wins; the second sees the difference and keeps their text ([02 R-4]) |
| E2 | Approval after the start | Live at once; after the end approval is impossible and the item expires |
| E3 | Only one active `platform_admin` | "No second approver available", `super_admin` told; emergencies still publish (BR-7) |
| E4 | The author's role assignment leaves `active` [02 §10.3] | Drafts discarded, pending versions withdrawn; scheduled and live items stay |
| E5 | A compromised administrator publishes a misleading emergency | Everyone is told at once (BR-7); any administrator closes it in two clicks; `super_admin` removes the role (USR-03); BR-4 kept outside contacts out |
| E6 | Fake "Bedonor" screenshots or look-alike bots circulate | Impersonation warning (A1); numbers on the announcements page prove what is genuine; reports go to SAF-02 |
| E7 | CFG-05 changes the official bot username | Tokens render the new handle on the next view |
| E8 | The request board is switched off in a region | `open_requests` and board buttons vanish there; the editor warns (BR-14, BR-17) |
| E9 | An item ends while a bot reply is built | No card if it is no longer live at commit ([02 R-4]); an older card's "Read more" opens the ended page |
| E10 | The administrator's device is in another time zone | Entered and shown in Asia/Tashkent with the label [03 §9] |
| E11 | A similar item, or a second emergency, is live for the scope | Warning to acknowledge, never a block |
| E12 | The strip, or Bedonor itself, is unavailable | Pages render without the strip; in an outage the support chat (USR-06) and centre phones inform, and from V1 the OPS-05 status page |
| E13 | An item mentions a site that closes or a suspended centre | Their own status and notices prevail (ONB-02, PUB-03, APT-01); items link those pages rather than restating hours |
| E14 | A movable holiday moves after scheduling | The author gets a Task when CFG-03 changes [03 §10], [03 U12] |
| E15 | A region is not yet open (CFG-06) | Allowed for launch notices; its PUB-03 pages show the item |
| E16 | A look-alike's report is reversed after an upheld appeal against a decision ([02 §13.3]) | The entry disappears and the author is told (BR-5) |
| E17 | A linked broadcast is still scheduled when the item closes | Cancel Task (BR-18); delivered messages stay delivered ([02 §14.3]) |
| E18 | Low literacy, shared phones, costly data ([00 §5.2] OL-2 to OL-6) | Icons with words, one button, no images, nothing personal (BR-2); desk staff relay staff items |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Approval needed; decision | → `pending_approval`; approved, returned, rejected, lapsed | Other administrators; author | `personal` | T | Admin Portal Task; Telegram via NTF-01 | Kind, scope, deadline; reason |
| Solo emergency; review overdue | BR-7 | Other administrators, `super_admin` | `personal` | T | Telegram; Admin Portal | Full text, justification, "Instructed by" |
| Ending soon; attention | `announcement.ending_soon_notice_hours` before a warning or emergency ends; broken link, moved holiday, reversed report, hand-off to cancel | Author (all administrators for emergencies; approver for links) | `personal` | T | Admin Portal Task; Telegram | |
| Banner, item page, featured card | `active` | Viewers in scope (BR-9) | `public` | Not a message: on a page the person opened | Web, mini app, Blood Center Portal | BR-10, BR-11 |
| Bot card | The person's own command | That chat | `public` | T (follows the reply to the person's action) | Donor bot, staff bot | BR-12 |
| Pushed announcement | NTF-05 broadcast, purpose `campaign` | NTF-05 audience | `public` | B (promotional) | Bot; SMS only with a pre-approved text | Owned by NTF-05 (BR-18) |

Staff messages carry no donor or patient data. **Calls:** SHD-01, DPR-01, RSP-06, PUB-01 (regions); LOC-01 to LOC-03; CFG-05; CNT-01; SAF-05; CFG-03; CFG-06; CTR-05; CFG-07; NTF-01; NTF-02; NTF-05; SAF-02; TRS-01; PRV-03. **Called by:** PUB-01 to PUB-04, REQ-01, REQ-03, REQ-04, APT-01, DPR-02 and Blood Center Portal pages (strip); BOT-01, ONB-06 (cards); LOC-01 (alphabet-switch notice); from V1 OPS-05, CNT-03, CNT-05, OUT-03, TRS-03, NTF-06, PUB-06.

## 10. Permissions and privacy

Rights follow section 3, [00 §4.6 M55] and M01; switches override grants ([00 §4.7 SG-7]). Legal bases are under the Personal Data Law ZRU-547 (2019) ([00 §5.4 LC-8]); the operator is the platform (`OD-14` default), with Telegram as processor for bot cards. No health data is processed or shown ([00 §2.12 Medical secrecy]).

| Data | Personal? | Legal basis | Retention |
|---|---|---|---|
| Texts, scopes, layouts | No (BR-2) | Not personal data | All versions kept as evidence of what was shown |
| Look-alike entries | Possibly (a name may identify who runs the account) | Fraud prevention on a report a platform moderator confirmed (BR-5); ground confirmed by legal (OQ-6) | Removed when the item ends; the report keeps its retention ([02 §13.1.3]) |
| Authors, approvers, justifications, "Instructed by" | Staff data; outsiders by body and role only | Contract (staff engagement) with the undertaking (PRA-03) | With the audit trail (PRV-03; PRV-04 from V1) |
| Dismissals, cards shown | Ordinary personal data | Contract: the service under the platform terms (PRA-01) | `announcement.viewer_record_retention_days` after the end state |
| Viewer regions | Ordinary, read at display and never stored here | Ordinary-data consent held by PRV-01 [00 §2.12 Ordinary-data consent] | Not kept |
| Guest dismissals; counters | Device only; aggregates | None on the platform; anonymised statistics | Device; kept |

Audit events are those of BR-23, searchable by `compliance_officer` ([00 §4.6 M58]).

## 11. Localization and regional notes

- uz-Latn is the source; uz-Cyrl is derived by LOC-02 and reviewed for the pitfalls of [03 §8]; ru is written; en is for staff items; Karakalpak (UZ-QR) and donor English come with LOC-04 (V1). Script is the person's choice, never the region's; Telegram "uz" gives uz-Latn. Apostrophes follow LOC-01 BR-20; old and revised spellings are both accepted [03 U9].
- Dates DD.MM.YYYY and 24-hour times in Asia/Tashkent, labelled [03 §9]; numbers as +998 90 123 45 67 ([00 §5.6 WR-6]); region names from SHD-01 [03 §3], [03 U4], never deriving a station city from a capital (Toshkent viloyati's station is in Chirchiq).
- Holiday presets read CFG-03 because movable holidays shift [03 §10]; Ramadan items give practical hours and never rule on fasting [03 §13]; the Donor Week preset follows the monthly window of Presidential Resolution PP-348 (09.08.2022) [03 §10]. Tone is official and non-emotive ([00 §5.6 WR-10]); labels here are working terms ([00 §6.1] UV-1).

## 12. Analytics and success metrics

Aggregated events, never per person: transitions with reasons; solo publications and review times; impressions, clicks and dismissals per item, surface, region, language and day; bot cards shown and tapped; page views; "Report a fake account" taps; broken links; layout changes; widget clicks per layout version; hand-offs.

KPIs: emergency first save to `active` p90 ≤ 15 minutes; zero items visible after end plus `announcement.display_lag_max_minutes` (synthetic check every five minutes); approval p90 ≤ 4 working hours for warnings and 1 working day for information; 100% of solo emergencies reviewed in time; confirmed look-alike to warning p90 ≤ 24 hours; items dismissed by over 60% of viewers flagged for fatigue; home click-through per region across layout versions; zero personal or health data found in the monthly review of published items.

## 13. Acceptance criteria

| AC | Given | When | Then | Covers |
|---|---|---|---|---|
| AC-1 | A live emergency and a live information item | A page in scope renders | Only the information banner has a close control | BR-1 |
| AC-2 | A warning ending after `announcement.warning_max_days`; a past start | Submitted | Refused naming the rule; "Now" accepted | BR-1, BR-8 |
| AC-3 | A version in review with an unticked BR-2 point | The approver tries to approve | "Approve" is disabled; the editor offers no image or other targeting | BR-2, BR-6, E18 |
| AC-4 | An over-long Russian headline; unreviewed Cyrillic; a staff item without English; a Latin edit after review | Submitted | Each blocked naming language and field; the edit cleared the tick | BR-3 |
| AC-5 | A typed phone number, @handle, web address or card number; an allowlisted support contact; a handle token | Submitted; later CFG-05 renames the bot | The first four blocked; the others pass; the token shows the new name | BR-4, E7 |
| AC-6 | Look-alikes "@BEDONORBOT" (official, other case), "+998 90 000 00 00", one with a `pending_review` report, and "bedonor_help_uz_bot" with an actioned report | Saved | First three refused; the last shows as plain text labelled "Fake" | BR-5 |
| AC-7 | A live warning whose look-alike report becomes `report.dismissed` | The report changes | The entry disappears and the author is told | BR-5, E16 |
| AC-8 | A warning written by A, edited by B | A, B, then C review it | Disabled for A and B; C approves with step-up | BR-6 |
| AC-9 | An approved scheduled item; another approved after its start; one whose end passed | Edited; approved; approval attempted | Back to `draft`; live at once; refused and `expired` | BR-6, E2 |
| AC-10 | One active `platform_admin` | An information item is submitted | "No second approver available"; `super_admin` told | BR-6, E3 |
| AC-11 | Emergencies with and without "Instructed by" | Each is published alone | The first is live, flagged, its full text sent to administrators and `super_admin`; the second refused | BR-7, E5 |
| AC-12 | A solo emergency unreviewed after `announcement.solo_review_hours` | The timer passes; then "Uphold" | One reminder, item still live; then the flag clears | BR-7 |
| AC-13 | An item for UZ-AN | A guest with PUB-01 region UZ-SA opens home, then an Andijon venue page | Absent on home, shown on the venue page | BR-8, BR-9 |
| AC-14 | A national and a UZ-SA item | The regions index and an article render | National item only | BR-9 |
| AC-15 | A donor with home UZ-SA, temporary location UZ-TK; one item each and one for both | The dashboard opens | UZ-TK first, then UZ-SA; the shared item once | BR-9, BR-10 |
| AC-16 | A suspended account; a warning and an emergency in its region | It signs in | Only the emergency | BR-9 |
| AC-17 | An emergency, regional and national warnings, two information items; `announcement.max_visible_banners` = 2 | A page renders | Emergency, regional warning, national warning, "2 more announcements" | BR-10 |
| AC-18 | A donor dismissed an item on the web; a guest dismissed it on a phone | The donor opens the mini app; the guest signs in on a laptop; a revision with "Show again" goes live | Hidden for the donor until the revision; shown on the laptop | BR-11 |
| AC-19 | A dismissed warning | `announcement.warning_reshow_days` pass | It returns | BR-11 |
| AC-20 | An item ending or closed at 18:00 | Surfaces load after 18:00 plus `announcement.display_lag_max_minutes` | Absent; its page shows number, headline and "Ended on DD.MM.YYYY", unindexed | BR-11, BR-13, BR-16 |
| AC-21 | A linked UZ-NG chat with two items; an unlinked chat; an account with "news" off | /start twice; /start; /menu | One card per reply, higher-ranked first, nothing unprompted; national only; no information card | BR-12 |
| AC-22 | An item expiring while a reply is prepared | The reply is committed | No card | BR-12, E9 |
| AC-23 | Two live items | The announcements page opens | Both with numbers and "How to tell a genuine message" | BR-13, E6 |
| AC-24 | A button to an article later closed | The link check runs | Button hidden, `link_broken` set, author and approver told | BR-14 |
| AC-25 | The board off in UZ-XO; an item with a board button for UZ-XO and UZ-FA | Both regions render | Item in both, button only in UZ-FA, no `open_requests` on the UZ-XO home | BR-14, BR-17, BR-21, E8 |
| AC-26 | A live warning; a live emergency | The warning's summary is revised, then "End earlier"; the emergency's end is moved past its maximum | Old warning shown with `revision_pending` until approval, earlier end at once; emergency change refused | BR-15 |
| AC-27 | A closed item; an expired item | "Re-open" within `announcement.reopen_window_hours` | The closed one returns after its kind's approval; the expired one offers only "Duplicate" | BR-16 |
| AC-28 | Two administrators editing one draft | Both save at once | The second is refused, shown the first | BR-16, E1 |
| AC-29 | A live item | "Prepare a broadcast", then closure while the broadcast is `scheduled` | An NTF-05 `campaign` draft exists and CNT-02 sent nothing; author and approver get a cancel Task | BR-18, E17 |
| AC-30 | UZ-FA without its own layout | Render; publish a UZ-FA layout; reset; restore a version | Default; UZ-FA's; default; the restore is current and audited | BR-20, BR-23 |
| AC-31 | The layout editor; a new widget | Hiding `official_handles` or moving `primary_actions`; opening layouts | Impossible; the new widget is hidden everywhere until placed | BR-21 |
| AC-32 | Regional and national featured items, the regional also on `public_pages` | The home renders; the regional one ends | Regional card only, not in the strip; then the national card; none leaves no widget | BR-22 |
| AC-33 | Any transition or parameter change | Saved | An audit entry with actor, role, before and after values and reason | BR-23 |
| AC-34 | An item ended over `announcement.viewer_record_retention_days` ago | Records are queried | Viewer records gone; counters kept | BR-24 |
| AC-35 | The author's assignment becomes `revoked` | Revocation | Drafts discarded, pending versions withdrawn, live items unchanged | E4 |
| AC-36 | A device in another time zone | 09:00 is scheduled | Stored and shown as 09:00 Asia/Tashkent, labelled | BR-8, E10 |
| AC-37 | A live warning for UZ-AN | Another is saved for UZ-AN | Similar-item warning to acknowledge, not a block | E11 |
| AC-38 | The strip fails; a temporarily closed site with an item in its region | Pages render | Pages render without banners; the venue page shows APT-01's closure and the item | E12, E13 |
| AC-39 | A scheduled holiday item; a region not open in CFG-06 | CFG-03 moves the holiday; an item is scoped to the region | The author gets a Task; the item is accepted and shows on that region's pages | E14, E15 |
| AC-40 | V1: an OUT-03 shortage banner and a CNT-02 warning on a covered site's page; a live item with `regional_channels` in a region NTF-06 serves | The page renders; the item closes | The shortage banner precedes the warning; NTF-06 edits or deletes the channel post | BR-10, BR-19 |

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5 RF-5])

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of viewer and staff data; Telegram as processor | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table |
| `OD-04` | Private plasma centres in `needs_by_group` | "Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it" | Ministry / RBTC | The CTR-05 entry the widget obeys |
| [03 U6], [03 U9], [03 U12] | Pushed SMS texts; Uzbek Latin spelling; holiday dates | Pre-approved texts; both spellings valid; yearly CFG-03 calendar | Legal with gateways; LOC-01; CFG-03 (unverified) | NTF-05 refusal; LOC-01 BR-20; Task (E14) |

**Open questions**

1. **OQ-1 Machine and terms.** Default: adopt `announcement` (5.4), its flags and starred timers into 02-lifecycles, the parameters into [00 §7], and the terms platform announcement, banner, bot card, impersonation warning and home layout into [00 §2.16]. Owner: lead product manager.
2. **OQ-2 Broadcast link.** Default: make "announcement" a linked object of broadcasts in [02 §14.3] so ending an item cancels unfinished broadcasts; the BR-18 Task until then. Owners: lead product manager, NTF-05.
3. **OQ-3 Reason family.** Default: CFG-07 adds `announcement_end` with rejection codes `inaccurate`, `not_public_class`, `wrong_scope_or_dates`, `wording_or_tone`, `translation_problem`, `duplicate`, `other`; closure codes `no_longer_accurate`, `situation_resolved`, `superseded`, `published_in_error`, `security_concern`, `other`; system codes `end_passed`, `approval_deadline_passed`, `discarded_by_author`. Owner: CFG-07.
4. **OQ-4 Maker and checker.** Default: extend [00 §4.7 SG-3] to announcements with the solo-emergency exception, as CNT-01 OQ-3 and CFG-05 OQ-2 do for theirs. Owner: ACC-07.
5. **OQ-5 Official handles.** LOC-01 says `loc.contact_allowlist` handles "change only as CNT-02 approves them"; CFG-05 BR-19 and BOT-01 BR-1 make the list a CFG-05 setting. Default: CFG-05 owns it, LOC-01 is corrected, CNT-02 only reads it. Owner: lead product manager.
6. **OQ-6 Look-alike names.** Default: published only on a report confirmed under BR-5, name only, removed when the item ends, as fraud prevention; legal confirms the ZRU-547 ground. Owner: legal.
7. **OQ-7 External domains.** Default: CNT-01's allowlist only (seed lex.uz, qonber.uz); others, such as the Ministry of Health's site, stay (unverified) until legal adds them through CNT-01. Owners: `platform_admin`, legal.
8. **OQ-8 Safety broadcast purpose.** Default: no new purpose in [02 §14.3] at MVP; `campaign` with the logged emergency override when caps must lift; revisit with CNT-05 (V1). Owners: lead product manager, NTF-05.
9. **OQ-9 Centre requests.** Default: `centre_admin` asks through support (USR-06) at MVP; a request form at V1. Owner: product.
10. **OQ-10 Images.** Default: none before PUB-06 (V1) defines accessible images and the reduced-data mode. Owner: product.
11. **OQ-11 Instructing bodies.** Default: the RBTC or regional health administration for blood-service operations, a centre's `centre_admin` for that centre, the platform operator for platform incidents. Owner: RBTC.
12. **OQ-12 Layout approval.** Default: one administrator publishes layouts, since curation changes only order and visibility, locks protect the essentials and versions restore in one step. Owner: product.
