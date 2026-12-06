# ONB-02 — Centre profile and public page management

| Field | Value |
|---|---|
| Feature ID | ONB-02 |
| Portal | Blood Center Portal |
| Area | Centre Onboarding, Profile and Staff Channels (ONB) |
| Priority | MVP |
| Status | Draft |
| Depends on | ONB-01, LOC-03, SHD-02 |
| Related | PUB-03 and APT-01 depend on this feature; ONB-03, ONB-04, ONB-05, ONB-06, ACC-05, ACC-07, ACC-08, SHD-01, SHD-03, LOC-01, LOC-02, CTR-01, CTR-02, CTR-05, CFG-03, CFG-06, CFG-07, SCH-01, SCH-03, SCH-04, APT-02, APT-04, APT-07, SAF-01, SAF-02, SAF-03, SAF-04, SAF-05, TRS-01, USR-06, PRA-01, PRA-03, PRV-01, PRV-02, PRV-03, NTF-01, NTF-03, CNT-02, REQ-04, LCY-01, LCY-02, DNR-09; V1: SCH-05, LOC-04, CTR-03, CTR-04, NTF-04, NTF-06, PRV-04 |

## 1. Summary

ONB-02 is where a centre keeps what the public reads about it. For the centre: names in four languages, a description, public contacts and photos. For each site: names, an address with a landmark and a map pin, weekly reception hours with a last arrival time, contacts, flags, notes and photos. And dated centre notices [00 §2.7 Centre notice] for closures, changed hours and, until SCH-05 ships at V1, mobile sessions [00 §2.6 Mobile session]. Staff edit a working version, preview it in PUB-03's templates and publish; PUB-03 and APT-01 render the result, and REQ-04, LCY-01, LCY-02 and DNR-09 show its contacts. ONB-02 also guards what reaches the public: a staff member's own mobile only with that person's consent, no prices, patient or donor data, no hours change that silently drops a donor's plan, and an alert to every administrator when contacts, names or an address change. With ONB-01 it defines checklist item CL-4. It serves [00 P8] and spares [00 P1] to [00 P3] the wasted trips that stale hours and personal contacts cause today [03 §2], [03 §12]. References: DonorSearch centre pages with a weekly schedule, phones with comments, "без прописки" and typing flags, expiring notices and "report an error" (research donorsearch §2.7); NHS Give Blood venue pages with hours, donation types, directions, parking and accessibility (research nhs-give-blood §2.6).

## 2. Goals and non-goals

- **Goals:**
  - G1 Every public venue of a connected centre [00 §2.7 Connected centre] is complete under BR-14 (target 100%).
  - G2 At least 90% of public venues are updated or confirmed within `centre_profile.review_due_days`, and under 5% of venue pages carry APT-01's stale warning.
  - G3 Fewer than 1 report of wrong hours, a wrong address or a closed venue per 1,000 intents and bookings (shared with APT-01).
  - G4 Median time from ONB-01 approval to CL-4 "Done" (ONB-01 BR-11) of 7 days or less.
  - G5 Zero published personal contacts without a confirmed consent record, zero prices or patient or donor data on public pages, and zero plans dropped silently by an hours change (monthly sample and audit).
- **Non-goals** (owner in brackets): page addresses, indexing, venue codes and QR sheets (PUB-03); the venue card, venue page, finder, open status and report flow (APT-01); site creation, kind, hospital link, public-venue switch, activation, primary site and closures (ONB-03); walk-in policy, enabled donation types, booking window, printout languages and documents to bring (ONB-05, SHD-03 BR-6); date exceptions and slots (SCH-01); cancelling and rebooking plans (SCH-04); need levels (STK-02); platform banners (CNT-02); registry entries and verified legal details (CTR-01, ONB-01 BR-17); mobile-session events (SCH-05, V1); pushing notices to donors or regional channels (none at MVP; NTF-06 from V1); support tickets (USR-06); the moderation queue and appeals (TRS-01, SAF-04); the consent log and consent texts (PRV-01, PRA-01).

## 3. Users and roles

| Actor | Who | In ONB-02 | Rights |
|---|---|---|---|
| `centre_admin` | [00 P8] or the deputy who administers | Edits, publishes, restores and confirms the profile; sends consent requests; manages every notice; answers forwarded reports | [00 §4.6 M38] full |
| `centre_coordinator` | [00 §4.3] | Creates, publishes, schedules, edits and removes general and mobile-session notices; reads the rest | M38 read plus the notice note ACC-07 accepted (ACC-07 P-9) |
| Other centre roles | `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_inventory`, `centre_moderator` [00 P6, P7] | Read the profile, notices and history; preview; download QR sheets (PUB-03 BR-23, BR-25); print notices | M38 read |
| `platform_admin` | [00 P9] | Edits on the centre's behalf in `centre.onboarding` only, and from V1 through CTR-03 (BR-2); reviews out-of-region districts (ONB-03 BR-4); proposes parameter values in CFG-03 | M38 full and its note |
| `platform_moderator` | [00 P10] | Works held text, reports and appeals in TRS-01; removes content (BR-13, BR-20) | M44; M45 for appeals |
| `support_agent` | [00 P10] | Reads; forwards public reports and records withdrawals that holders phone in (BR-9, BR-20); lifts barred numbers | M38 read; M42 |
| `regional_coordinator` (V1), `super_admin` | [00 §4.3] | Read | M38 read |
| `compliance_officer` | [00 §4.3] | Owns the consent text (Q-9) and `centre_profile.removed_media_retention_days`; reads consent records through PRV-01 | M56 |
| Holder of a personal contact | Any person, with or without an account; not a role | Confirms, declines or withdraws consent on S8 (BR-9) | Own consent only |
| `system` | Timers | Starts and ends notices, expires consent requests, raises review and reminder Tasks | — |
| `guest`, `donor`, `requester` | [00 P1] to [00 P4] | Read the result on PUB-03, APT-01 and REQ-04 pages; donors with plans at a moved site get the BR-22 message | M01 |

## 4. User stories

1. As a station director [00 P8], I want reception hours with a lunch break and a last arrival time per site so that donors stop arriving to a closed door.
2. As a deputy, I want to preview our pages in every language before go-live so that a wrong name or pin never goes public.
3. As a centre coordinator, I want to announce next week's mobile session at a university so that students know when and where to come, and I want the announcement to end by itself.
4. As a registrar [00 P6], I want to read what donors see so that I answer callers the same way.
5. As a donor [00 P2] with a plan for Saturday, I want to be told when the station moves to a new building so that I go to the right door.
6. Unhappy: as a deputy, I want to know that shortening Saturday hours would cancel 12 bookings, and be offered a start date that cancels none.
7. Unhappy: as a director, I want every administrator told when our contacts, names or address change so that a hijacked account cannot quietly redirect donors.
8. Unhappy: as a nurse, I want my personal mobile shown only with my consent and removed the day I stop working there.

## 5. How it works

### 5.1 Entry points

- "Public profile" (Ommaviy sahifa / Публичная страница) in the Blood Center Portal menu (S1), and ONB-01 checklist item CL-4 while the centre is in `centre.onboarding`.
- "Edit public details" on ONB-03's site screen, and ONB-03's closure flow, which commits the closure notice (BR-16).
- "Notices" (E'lonlar / Объявления) in the menu for `centre_admin` and `centre_coordinator` (S4).
- The Tasks and staff-bot messages of section 9.
- "Edit" in PUB-03's staff preview (PUB-03 BR-25).
- For a personal-contact holder: the link in the consent request, which opens S8 without sign-in.

### 5.2 Main flow

1. ONB-01 approval (ONB-01 BR-10) creates the profile: a centre section and one section per site draft, pre-filled under BR-1 and marked "Check".
2. A `centre_admin` opens S1, which shows per section what BR-14 still needs, and completes S2 (centre) and S3 (each site). Each "Save" validates one section and stores its working version (BR-3).
3. For a staff member's own mobile or email, the admin sends a consent request, and the holder confirms on S8 (BR-9).
4. The admin opens S5 in every live locale and presses "Looks right". Once the centre section and every site marked "Open at go-live" are complete, ONB-01 item CL-4 turns "Done" (BR-14).
5. Go-live (ONB-01 BR-14) publishes the working versions as version 1; PUB-03 publishes the pages and venue codes together (PUB-03 BR-18).
6. Later edits wait as unpublished changes. "Publish changes" opens S6, which lists the changes with their authors, runs the hours check (BR-7) and the relocation check (BR-22), asks for a step-up code when names, address, pin or contacts change (BR-10), and publishes all or nothing. Pages follow within `public_pages.publish_lag_minutes`.
7. A `centre_admin` or `centre_coordinator` publishes notices (BR-15, BR-17); ONB-03 commits closure notices (BR-16); every notice ends by itself.
8. Before `centre_profile.review_due_days` pass, a `centre_admin` confirms each site with "Details are current" or publishes a change (BR-18), and answers the reports that support forwards (BR-20).

### 5.3 Alternative flows

- **A1 On behalf during onboarding.** A `platform_admin` fills sections from the application or from paper (ONB-01 A1) with a reason; "Looks right" stays with a `centre_admin` (BR-2, BR-14).
- **A2 Hours cut with plans.** S6 offers a start date that cancels nothing, or cancellation through SCH-04 after a second confirmation (BR-7).
- **A3 Personal contact.** It stays unpublished until the holder confirms, and leaves at withdrawal or when the holder's role ends (BR-9).
- **A4 Temporary closure.** ONB-03 schedules it, and the closure notice goes live in the same commit (BR-16).
- **A5 Profile-only centre.** A short editor (BR-19).
- **A6 Restore.** An earlier version, or "Restore previous details" from the BR-10 message, loads into the working version for publication (BR-10, BR-21).
- **A7 Held or removed content.** Held text waits for TRS-01; a removal may be appealed (BR-13, BR-20).
- **A8 Relocation.** Moving a site tells the donors with plans there (BR-22).
- **A9 Onboarding withdrawn.** ONB-01 BR-16 discards the profile (BR-1).

### 5.4 States and transitions

ONB-02 owns no machine and adds no state or transition [00 §5.5 RF-3]. It reads these states:

| State read | Effect in ONB-02 |
|---|---|
| `centre.listed`, `centre.pending_verification`, `centre.needs_changes` | No profile; the CTR-01 registry entry is the public face (CTR-01 BR-20) |
| `centre.onboarding` | Editable; nothing public; notices only as drafts; CL-4 (BR-14). On `centre: onboarding → listed` the profile is discarded (BR-1) |
| `centre.active` | Editable; published content is public |
| `centre.suspended` | Read-only except the protective actions of BR-19 |
| `centre.closed`, `centre.archived` | Locked; notices ended; platform roles read (BR-19) |
| `site.draft` | Editable; published at go-live or at `site: draft → active` (ONB-03 BR-9); discarding the draft discards its section (ONB-03 BR-16 (c)) |
| `site.active`, `site.temporarily_closed` | Editable and published; a closure carries its notice (BR-16) |
| `site.closed` | Read-only; notices scoped only to it end; re-opening within `site.reopen_window_days` republishes it (BR-19) |
| `site.archived` | Read-only history |

Also read: open plans for BR-7 and BR-22 (`appointment.requested`, `appointment.booked`, `appointment.reminded`, `appointment.confirmed`, `walk_in_intent.declared`, `walk_in_intent.expected_today`) [02 §6], with `appointment: → cancelled_by_centre` and `walk_in_intent: → cancelled` caused only through SCH-04; `report` states and `appeal.upheld` for BR-13 and BR-20 [02 §13.1, §13.3]; `role_assignment.revoked`, `role_assignment.expired` [02 §10.3], `phone_verification.dormant`, `phone_verification.marked_foreign` and `phone_verification.detached` [02 §10.2] for BR-9.

**Notice labels** are computed from dates and flags; they are not states of a machine (Q-4):

| Label | When | Public | Actions |
|---|---|---|---|
| "Draft" | Saved, never published | No | Edit, publish, schedule, delete |
| "Scheduled" | Published with a future start | No | Edit, remove |
| "Live" | Start passed, end not passed, not held or removed | Yes | Edit, remove, print |
| "Held for review" | A new notice held under BR-13 | No | Edit (checked again) |
| "Expired" | End passed | No | Copy as new |
| "Removed" | Ended early by staff, by TRS-01, or by BR-16, BR-17 or BR-19 | No | Copy as new; for a TRS-01 removal, an appeal against the decision (BR-20) |

### 5.5 Screens and key UI elements

- **S1 Profile home:** per section "Published", "Unpublished changes: N", "Incomplete" (listing what BR-14 needs), "Check" or "Held for review"; per site "Information updated DD.MM.YYYY" and "Review due"; the consent status of each personal contact; live notices; "Reports about your pages" (BR-20); "Preview", "Publish changes", "Details are current", "History"; after go-live "View public page" and "Download QR sheet" per venue code (PUB-03 BR-21, BR-23). Empty: "No sites yet: sites appear here after approval". Load failure: "The profile could not be loaded; nothing has changed".
- **S2 Centre editor** and **S3 Site editor:** the section 7 fields with locale tabs ("Converted automatically" on derived uz-Cyrl); a map with "Enter coordinates" and "Paste a map link"; a Monday-to-Sunday hours grid with "Effective from", "Copy to other sites" and the label "Tashkent time"; read-only chips and donation types; links to "Add a date exception" (SCH-01) and "Structure" (ONB-03).
- **S4 Notices:** list by label and scope; editor; "Save draft", "Publish", "Schedule", "Remove", "Copy as new", "Print".
- **S5 Preview:** locale, page and width switchers; "Preview — not public"; missing fields, fallback locales and held text; "Looks right" for `centre_admin` only.
- **S6 Publish dialog:** pending changes per section with authors; the BR-7 counts and choices; the BR-22 count; the step-up code (BR-10); "Publish".
- **S7 History:** publications with their changed fields; "Restore".
- **S8 Consent page** (no sign-in, mobile-first): the centre, the contact exactly as it will appear, where it appears, the PRA-01 text, "I agree" (then a one-time code), "I do not agree", "This is not my number"; after confirmation, "Withdraw consent".
- **States:** "Saved at HH:MM" or "Not saved, retry" [00 §5.3 DP-1]; "Map unavailable: enter coordinates"; "No notices yet"; "Public page pending".

## 6. Business rules

**BR-1 Scope and pre-fill.**
- (a) Each centre in `centre.onboarding` or a later state has one profile: a centre section and one section per site that has not been discarded. The production enterprise and mobile units have none [00 §2.7].
- (b) ONB-01 approval pre-fills it, each value showing its source: centre names from the CTR-01 public names, else the ONB-01 short and legal names; sites as ONB-03 seeds them from the ONB-01 planned sites (ONB-03 BR-3 (c)), a department's address from its HOS-01 hospital, and the main building's address, landmark, pin and hours from the CTR-01 seat and weekly hours (seeded from [03 §2]); contacts from the ONB-01 official phone, email and Telegram and the CTR-01 contacts.
- (c) Pre-filled contacts have no owner and stay unpublished until a `centre_admin` sets "Centre line" or "Personal number" (BR-8), because station contacts are often staff members' own [03 §2].
- (d) A pre-filled value that breaks a section 7 rule (a legal name over 120 characters, a CTR-01 landmark over 120) is kept and marked with the rule, and the section cannot be saved until it is corrected.
- (e) Each pre-filled section shows "Check" until a person saves it.
- (f) On `centre: onboarding → listed` (ONB-01 BR-16) the sections, photos and draft notices are discarded, consent records stay as evidence (PRV-01), and a later approval starts a new profile. A discarded site draft (ONB-03 BR-16 (c)) discards its section.
- (g) From go-live the profile is the centre's public source (CTR-01 BR-20).

**BR-2 Who edits.** `centre_admin` edits the whole profile and every notice. `centre_coordinator` manages general and mobile-session notices only (ACC-07 P-9). Other centre roles, `support_agent`, `super_admin` and, from V1, the region's `regional_coordinator` read [00 §4.6 M38]. `platform_admin` edits on the centre's behalf only in `centre.onboarding`, and from V1 through CTR-03 (M38 note, Q-7), with a reason of 10-500 characters, recorded as acting on behalf [00 §4.7 SG-9] and notified to every `centre_admin`. `platform_moderator` acts only through TRS-01 (BR-13, BR-20). Role and scope are checked at every save and publication [00 §4.7 SG-6].

**BR-3 Save and publish.**
- (a) Each section and each notice has a working version and a published version.
- (b) "Save" validates one section and shows "Saved at HH:MM" only once confirmed, else "Not saved, retry" [00 §5.3 DP-1]. A save is refused, showing the other change and its time, if the section changed since it was opened [02 §1.6 R-4].
- (c) From `centre.active`, "Publish changes" publishes the sections selected in S6 all or none. Every rule is checked again at commit, and a publication that removes or invalidates a field BR-14 (a) requires is refused; a district flagged `needs_update` never blocks other changes (BR-5 (f)). "Discard" returns a section to its published version.
- (d) Go-live publishes the centre section and the sites opening with it (ONB-01 BR-14); a later site publishes at `site: draft → active` (ONB-03 BR-9).
- (e) A section left unpublished for `centre_profile.unpublished_reminder_hours` after its first unpublished save triggers one reminder for that batch of changes.
- (f) A failed page refresh never undoes a publication: S1 shows "Public page pending" while PUB-03 retries (PUB-03 BR-18).

**BR-4 Languages and names.**
- (a) Centre names have 3-120 characters and short names 2-40, per locale. Site names have 2-100 characters per locale and must differ from every other current site name of the centre after LOC-02 folding, as at creation (ONB-03 BR-3).
- (b) uz-Latn and ru names are required; en is optional; Karakalpak arrives with LOC-04 (V1). Russian names are typed, never transliterated.
- (c) LOC-02 derives uz-Cyrl unless a person typed it. A derived value is tagged "Converted automatically"; once a person has edited it, a later uz-Latn change flags it "Check".
- (d) Other texts are LOC-03 content: uz-Latn is required and gaps are filled by `loc.fallback_chain.<locale>` (LOC-01 BR-4).
- (e) uz-Latn names, addresses and landmarks are normalised under LOC-01 BR-17.
- (f) A change to a uz-Latn name warns that the page address changes while old links, QR sheets and codes keep working (PUB-03 BR-3); a change that leaves the slug unchanged, such as an apostrophe, does not warn.
- (g) A centre name that equals another centre's name after folding warns, never blocks.

**BR-5 Address and pin.**
- (a) Each site has a SHD-01 district current on the save date (SHD-01 BR-5, BR-10; mahalla optional), a uz-Latn address of 5-200 characters (uz-Cyrl derived, ru typed and optional) and an optional landmark (mo'ljal) of up to 120 characters [03 §7], [03 U8].
- (b) Coordinates are WGS 84 with six decimals inside Uzbekistan. They come from the SHD-02 geocoder, a moved pin, typed values, or a pasted Yandex, Google or 2GIS link that contains coordinates. Only the coordinates and their source are kept, never provider identifiers (`OD-11`). A link without coordinates is refused with "Place the pin or type the coordinates". Typed values outside Uzbekistan whose swap falls inside offer "Swap latitude and longitude?".
- (c) A pin farther than `centre_profile.pin_district_warning_km` from the district centroid (SHD-01 BR-27) needs "The pin is correct".
- (d) A pin within `site.duplicate_distance_m` (ONB-03, proposed) of another current site needs a reason of 10-500 characters, as at activation (ONB-03 BR-9 (e)).
- (e) A district outside the centre's region needs a reason of 10-500 characters and opens a `platform_admin` review Task (ONB-03 BR-4); the site's own region decides its area pages and its CFG-06 enablement.
- (f) A district flagged `needs_update` after a split (SHD-01 BR-15) shows "Check the district" on S1. The page stays, other fields can still be published, and activation and re-opening wait until a successor is chosen (ONB-03 E-3).
- (g) A relocation that keeps the site is an edit here (ONB-03 BR-22 (b)) and runs BR-22.

**BR-6 Reception hours.**
- (a) Per site and weekday: zero to two intervals on a five-minute grid within 00:00-23:59; each starts before it ends, and the second starts after the first ends. No interval means closed that weekday; 00:00-23:59 means round the clock.
- (b) An optional last arrival time per weekday lies after the start and not after the end of that day's last interval (the APT-01 format, stricter than CTR-01 BR-16).
- (c) Every hours version carries "Effective from", today or later. Published with today's date it applies at once; with a later date it becomes the scheduled version and applies at 00:00 of that date; the first version, published at go-live or activation, applies from that moment whatever date it carried. A site has at most one scheduled version: publishing any other version replaces it after S6 warns. APT-01 BR-8 reads the version in force on each date; CFG-03 days off and SCH-01 date exceptions are edited elsewhere and take precedence on their dates.
- (d) From a version's effective date, SCH-01 offers no slot and APT-07 no intent outside its hours; how SCH-01 trims templates is SCH-01's.
- (e) Times are Asia/Tashkent and labelled "Tashkent time" [01 §1.4 R-DATE-01].

**BR-7 Hours changes and plans.**
- (a) At publication, every open plan at the site dated on or after the new version's effective date is checked against the hours APT-01 BR-8 would give on its date: appointments in `appointment.requested`, `appointment.booked`, `appointment.reminded` or `appointment.confirmed` timed outside the new intervals or after the new last arrival time, and intents in `walk_in_intent.declared` or `walk_in_intent.expected_today` on dates left closed.
- (b) If any exist, S6 shows counts per date, never names, and offers (1) "Start on DD.MM.YYYY", the day after the last affected plan, or (2), after a second confirmation, "Start on the chosen date and cancel N plans". Option (2) hands the plans to SCH-04, which runs `appointment: → cancelled_by_centre` and `walk_in_intent: → cancelled` with `centre_cancellation.reception_hours_changed` (proposed, Q-2) and tells each donor, and the donors with pledge visits planned there on those dates, with alternatives [personal, T].
- (c) The check runs again at commit; if the counts changed, S6 shows the new counts and asks again. No plan is dropped silently ([02 §6.3] invariant 5).
- (d) Cancellations inside `appointment.short_notice_hours` count in RPT-01 [02 §6.1].
- (e) S6 offers an optional general notice pre-filled with the new hours.
- (f) A version that only adds reception time publishes without the dialog.

**BR-8 Contacts.**
- (a) The centre has 1-5 public phones and each site 0-5; a site with none uses the centre's. Numbers are +998 numbers in E.164 [03 §5], checked against the CFG-03 mobile and landline code lists (CFG-03 BR-26); an unknown code is confirmed once. Foreign numbers, short numbers (such as 1003) and extensions in the number field are refused; an extension goes in the label.
- (b) Each phone has a label (reception, donor registration, replacement donation, hotline, or free text of up to 30 characters) and an owner, "Centre line" or "Personal number". Landlines are always centre lines. A mobile is a centre line only when the saving `centre_admin` ticks "This number belongs to the centre, not to a person"; a free-text label on a centre line needs the tick "This label names no person". Both ticks are audited.
- (c) The first centre phone is the centre's primary phone (on the centre's QR sheet and profile-only page, and used by LCY-02 and DNR-09). A site's phone (on its QR sheet and used by LCY-01) is its first phone, else the centre's primary. Both first phones must be centre lines, because QR sheets are printed and posted (PUB-03 BR-23) and a printed number cannot be withdrawn.
- (d) An optional Telegram handle has 5-32 Latin letters, digits or underscores, starts with a letter and does not end with an underscore; it is entered as @name or a t.me link and stored without either. Invite links and the official handles [00 §2.11 Official handle] on `loc.contact_allowlist` (LOC-01) are refused, and the saving `centre_admin` ticks "This is the centre's own account or channel, not a person's".
- (e) An optional email of up to 254 characters has an owner: "Centre address", which the saving `centre_admin` ticks as the centre's and not a person's, or "Personal address" (BR-9). An optional website is an http or https address of up to 200 characters, not on SAF-05's list of link shorteners and not a bare IP address.
- (f) A contact that another centre publishes warns, never blocks.

**BR-9 Personal contacts.**
- (a) A personal mobile or email is published only with its holder's consent (Personal Data Law ZRU-547 (2019) Art. 21). This is not the publication consent of [00 §2.12 Publication consent], which concerns patients.
- (b) The `centre_admin` links the holder to a staff member of the centre (an ACC-08 assignment) or marks "Not on Bedonor staff", then sends the request. It goes by bot when the number belongs to an account with a linked chat, else by SMS, and to the address for an email, with a link valid for `centre_profile.contact_consent_valid_days` [personal, T]. These destinations are not yet verified, so this is a proposed exception to [00 §5.1 MS-5], like ONB-01's acceptance links (Q-11). No request goes to a number in `phone_verification.dormant` or `phone_verification.marked_foreign`.
- (c) S8 shows the centre, the contact exactly as it will appear with its label, the pages it will appear on, and the PRA-01 text. "I agree" sends a one-time code to that number or address, and entering it confirms; PRV-01 logs the text version, channel and time. The consent covers the holder's name only as the label shows it; no other person is named (PUB-03 BR-15).
- (d) Nobody confirms for the holder [00 §4.7 SG-9]. One reminder goes on the morning of the halfway day. At most `centre_profile.consent_requests_per_contact_per_day_max_count` requests per contact and `centre_profile.consent_requests_per_centre_per_day_max_count` per centre go out per calendar day (Asia/Tashkent), then "You can send again tomorrow".
- (e) Until confirmed, and after a decline or expiry, the contact stays unpublished. A contact confirmed after its section was published goes live at confirmation under the step-up given at that publication, with the BR-10 notice; otherwise it publishes with its section.
- (f) "This is not my number" declines, bars that number from the centre's contacts until a `support_agent` lifts the bar at the holder's request, and reports the event to SAF-03.
- (g) Changing the number or address of a consented contact creates a new contact that needs consent. Changing only its label needs renewed consent before the new label publishes; the old label stays live meanwhile.
- (h) The holder withdraws on S8, through the withdrawal link in the confirmation message, or through support (USR-06), which sends a one-time code to that number and records the withdrawal when the holder reads it back. The contact leaves both versions at once and the pages within `public_pages.publish_lag_minutes`.
- (i) The contact is unpublished at once, with a Task to every `centre_admin`, when the linked holder's last assignment at the centre becomes `role_assignment.revoked` or `role_assignment.expired`, or when the number becomes `phone_verification.marked_foreign` or `phone_verification.detached` on the holder's account. A blocked or suspended assignment only raises the Task.

**BR-10 Sensitive changes.**
- (a) A publication that changes a name, the district, address or pin, a phone (number, owner or order), the Telegram handle, the email or the website needs a step-up one-time code [00 §2.13 Step-up confirmation].
- (b) It tells every `centre_admin` the fields, old and new values, publisher and time [personal, T], with "Restore previous details", which loads the previous values into the working version for publication under BR-3 and BR-21. When the primary phone or a site address changes and CTR-01 holds an official email for the centre, that address is told too.
- (c) No approval is needed. Where an account may be hijacked, recovery goes through ACC-05, and a `platform_moderator` may remove the wrong contacts through TRS-01 (BR-20).

**BR-11 Flags and donation types.**
- (a) Three tri-state flags per site, "not stated" by default: "No local registration needed", "Step-free access" and "Parking", as APT-01 renders them and filters the first two (APT-01 BR-11). An express-typing flag is not captured at MVP (Q-6).
- (b) Read-only chips: Saturday, Sunday and evening reception, derived from the hours in force and `venue_finder.evening_from_time`, and the walk-in policy (ONB-05).
- (c) The donation types SHD-03 BR-6 offers at the site today, in SHD-03 BR-22 order and never AUT, each with an optional public note of up to 120 characters per locale ("Plasma: Tuesday and Thursday mornings, call first"). Types are added or removed only in ONB-05; the note of a type no longer offered is kept and hidden.

**BR-12 Texts and photos.**
- (a) A centre description of up to 1,000 characters and, per site, accessibility, transport and entrance notes of up to 500 each, per locale.
- (b) Up to `centre_profile.max_photos_per_page` photos per section: JPEG, PNG or WebP of at most `centre_profile.photo_max_mb` and at least 640 pixels on the short side, each with uz-Latn alternative text of 3-150 characters; the first is the cover.
- (c) The uploader ticks that the photo shows the venue and no identifiable person, identity document, screen content or readable car plate (PUB-03 BR-15). Location and device metadata are stripped at upload; an interrupted upload keeps nothing.
- (d) Removed photos leave storage after `centre_profile.removed_media_retention_days`.

**BR-13 Content checks.**
- (a) Scope: every public text of ONB-02 other than the contact values themselves, namely names, addresses, landmarks, the description, notes, donation-type notes, phone labels, alternative texts, and notice titles and texts.
- (b) Refused, with a pointer to the contact fields, using SAF-05's patterns: phone numbers other than the centre's published ones; card numbers; links other than the centre's website, its handle, Bedonor pages and `loc.contact_allowlist`; and money amounts ("Public pages never state prices or payments").
- (c) SAF-05's hold patterns (money, transport-money or bank wording, profanity) hold the text as a TRS-01 item [00 §2.14 Auto-hold], which TRS-01 treats as possible scam content with urgent priority [02 §13.1]. A held new notice stays hidden; a held required field (a name, the address) leaves its section incomplete; a held optional field is published empty; a held edit of live content leaves the live text in place.
- (d) On `report: → dismissed` the held text goes live if it is still the latest text of its field and its notice has not ended; on `report: → actioned` it is discarded and the author is told the CFG-07 `review_outcome` public text.
- (e) Words to avoid [00 §2.17] and blood-group names in notices only warn ("Need levels are published from stock: use the need indicator"). Nothing published names a patient or donor, recruits donors for a patient (REQ-01, MOD-06) or states a need level (STK-02); reports catch the rest (BR-20).

**BR-14 Completeness, preview and CL-4.**
- (a) The centre section is complete with uz-Latn and ru names and a primary phone that is a centre line. A site section is complete with uz-Latn and ru names, a current district, a uz-Latn address, a pin, at least one interval in its hours (the working version for a draft, else the version in force) and a phone (its own or the centre's primary). Neither may carry "Check" or a held required field, and a district flagged `needs_update` counts as not current here.
- (b) ONB-03 reads site completeness for `site: draft → active` and for re-opening, with ONB-05's walk-in policy and types [02 §9.2.1].
- (c) S5 is PUB-03 BR-25's preview: the working version, or a chosen published version, in PUB-03's templates for every live locale and width, marked "Preview — not public" and listing missing fields, fallback locales and held text. The centre's staff with M38 read and `platform_admin` see it.
- (d) CL-4 is "Done" while the centre section and every site marked "Open at go-live" are complete and a `centre_admin` has pressed "Looks right" at least once (ONB-01 BR-11, read strictly as "previewed and accepted"). It returns to "In progress" when a section stops being complete. `platform_admin` never presses "Looks right".

**BR-15 Notices.**
- (a) Fields: a type (general, closure, mobile session); a scope (the centre, or one or more of its sites in `site.active` or `site.temporarily_closed` at publication); a title of 3-80 and a text of 10-1,000 characters per locale (uz-Latn required, uz-Cyrl derived, ru and en optional); a start and an end, each a date with an optional time in Asia/Tashkent.
- (b) The start is "now" or later and never moves once live; a date-only start means 00:00 and a date-only end 23:59. The end is required, after the start and at most `centre_notice.max_validity_days` after it (closure notices excepted, BR-16).
- (c) At most `centre_notice.max_live_per_scope` live or scheduled notices per scope, counted for the centre and for each site; one more is refused, listing the others. Closure notices do not count.
- (d) Before go-live only drafts exist, and drafts may be deleted. Edits to a live or scheduled notice publish on save once BR-13 passes. "Remove" ends a notice at once.
- (e) Rendering (PUB-03 BR-10, APT-01 BR-21): a centre-scoped notice shows on the centre page and on every public site's venue page; a site-scoped notice shows on that site's venue page and on the centre page labelled with the site; a notice for a site that is not public shows only where that site's content shows (REQ-04 and plan confirmations, ONB-03 BR-7 (c)). Display is newest first, with language fallback under LOC-03.
- (f) "Print" gives an A4 sheet in uz-Latn and the ONB-05 printout languages: the centre name, the site name and address for a site scope, title, text, dates, the official handles and, for a single public site, its venue code with QR (PUB-03 BR-21). Notices are never sent to donors at MVP.

**BR-16 Closure notices.**
- (a) When ONB-03 commits a temporary closure (ONB-03 BR-13 (c)), the same commit publishes a notice scoped to that site, live at once even when the closure starts later: the fixed title "Temporarily closed", the public text of the CFG-07 `facility_status` reason in every locale, the dates or "Until further notice", and optional added text per locale from the scheduling `centre_admin`.
- (b) Its dates follow the closure: a changed reopen date or an open-ended extension updates them in the ONB-03 commit (ONB-03 BR-14 (b)). It ends at the reopen transition (00:00 of the reopen date), at an early reopening (ONB-03 BR-14 (a)), when a scheduled closure is cancelled (ONB-03 BR-14 (c)), and at `site: → closed`.
- (c) It is exempt from `centre_notice.max_validity_days` and `centre_notice.max_live_per_scope`, cannot be removed or re-dated in S4, and BR-13 and TRS-01 removals apply only to its added text.
- (d) It is created in `centre.suspended` too, as ONB-03 BR-21 (b) allows.
- (e) `site.closed` ends the notices scoped only to that site and removes the site from wider scopes; a notice left without a site ends.

**BR-17 Mobile-session notices (until SCH-05).**
- (a) The scope is exactly one site, the session's designated site (ONB-03 BR-20 (a)), which must be public (ONB-03 BR-7) and in `site.active` with no closure on the session date.
- (b) Added fields: the session date, today or later and within `centre_notice.max_validity_days` of the notice start; start and end times on the five-minute grid on that day; a venue name of 3-120 characters per locale; an address (uz-Latn required) and landmark under BR-5; a current district, with a warning when it lies outside the centre's region; an optional pin; an optional host organisation name of up to 120 characters; donation types from the designated site's SHD-03 BR-6 offer on that date (default WB); and "Open to everyone", which must be "Yes", since sessions closed to the public are never announced ([02 §11.2.2] invariant 7).
- (c) Fixed lines: "No booking through Bedonor: come during the session hours", ONB-05's documents to bring and, while `eligibility.age.first_time_over_max_fixed_site_only` holds, "First-time donors older than `eligibility.age.first_time_max_years` donate at fixed sites" [01 §4.1] (CNF-19), as APT-01 BR-28 shows from V1.
- (d) The notice ends at the session end and renders as a notice (PUB-03 BR-10; dated cards from V1, PUB-03 BR-26).
- (e) When a closure of the designated site covers the session date, or the site closes, the scope moves to the ONB-03 BR-20 (d) successor or the primary site if that site is public, else the notice is removed; nothing moves once the session has attendances. Either way every `centre_admin` and `centre_coordinator` gets a Task to confirm, re-scope or remove the notice.
- (f) Once SCH-05 is enabled for the centre (CFG-06), the type is no longer offered; live and scheduled ones run to their end (Q-8).

**BR-18 Information updated and review.**
- (a) A site's "Information updated" (APT-01 BR-23) is the date of its latest publication changing hours, address, pin or phones (the centre's, if it has none), or of its latest "Details are current", which first displays those details. The centre page's date is the latest publication changing the centre's names or contacts, or the latest "Details are current" for the centre. Notices, photos and texts do not count.
- (b) For the centre and each site in `site.active` or `site.temporarily_closed`, when its date is older than `centre_profile.review_due_days`, every `centre_admin` gets a Task and a message, repeated every `centre_profile.review_repeat_days`; the Task also lists the personal contacts with their consent dates. `centre_profile.review_due_days` stays shorter than `venue_finder.profile_stale_after_days`, so the Task always comes before APT-01's stale warning.

**BR-19 Profile-only centres and centre and site states.**
- (a) Where CTR-05 excludes donor recruitment (private plasma centres by default, `OD-04`), PUB-03 BR-20 shows only the name, type, region, address and public phone. The editor keeps names, site addresses with pins, hours (activation needs them [02 §9.2.1]) and the primary phone, and hides notices, photos, flags and texts.
- (b) When CTR-05 makes a centre profile-only, its live and scheduled notices end ("Removed") and hidden content stays stored but unpublished. The reverse change shows the full editor, with nothing new published until a `centre_admin` publishes it.
- (c) In `centre.suspended` centre roles read only, except these protective actions by a `centre_admin`: removing a contact or photo, replacing a wrong phone with another centre line under BR-10, ending a notice, and the closure notices of BR-16 (d); each takes effect at once as its own publication. Holders' withdrawals still apply. Live and scheduled notices run unless removed; review Tasks pause.
- (d) `centre: → closed` ends every notice and locks the profile; platform roles read. Re-opening within `centre.reopen_window_days` restores editing and the last published content, not the notices ([02 §15.1] CS-4).
- (e) `site: closed → active` within `site.reopen_window_days` (ONB-03 BR-16 (a)) republishes the site's last published section and opens a review Task at once; ended notices stay ended.

**BR-20 Reports, removals and appeals.**
- (a) Reports from APT-01 BR-26 and PUB-03 BR-17 reach the centre when support forwards the USR-06 ticket. S1 shows the venue, the CFG-07 `venue_info_report` reason, the comment with the reporter's data removed by support, and the date, never the reporter; every `centre_admin` gets a Task. Reports about one venue with one reason group into one item with a count.
- (b) A `centre_admin` answers "Corrected", allowed only after a publication changing that site after the report date, or "Information is correct", which records "Details are current" for that site (BR-18); either takes an optional note of up to 300 characters for support. After `centre_profile.report_response_working_days` platform working days (CFG-03 calendar) without an answer, one reminder goes and support sees "Not answered".
- (c) Held text and SAF-02 reports about centre content are worked in TRS-01 by `platform_moderator` [00 §4.6 M44]. A removal takes a notice ("Removed"), a photo, a text or a contact out of both versions and tells every `centre_admin` the CFG-07 `review_outcome` public text and how to lodge an appeal against the decision [personal, T]; the same content saved again is held.
- (d) A `centre_admin` may lodge an appeal against a decision (`appeal`) within `appeal.window_days` [02 §13.3]; the removal stands meanwhile. On `appeal: → upheld` the report becomes `report.dismissed` and the content returns: a notice only if its end has not passed, a personal contact only while its consent stays confirmed.

**BR-21 History, restore and audit.**
- (a) Each publication keeps the changed fields' old and new values, the publisher, any on-behalf reason and the time.
- (b) "Restore" loads chosen sections of an earlier version into the working version for publication under BR-3, BR-7 and BR-10. It never restores a withdrawn or unconfirmed consent, a TRS-01 removal or a notice; a notice is copied into a new draft instead.
- (c) In history a withdrawn personal contact shows masked (`+998 90 *** ** 67`) to everyone; the audit trail keeps the value.
- (d) Every save, publication, restore, "Looks right", "Details are current", notice action, photo action, consent event, attestation tick, report answer and TRS-01 action is audited with actor, role, scope, channel and before and after values (PRV-03, [02 §1.6 R-2]).

**BR-22 Relocation notice to donors with plans.**
- (a) A publication that changes a site's district, or moves its pin by more than `centre_profile.relocation_notice_m`, counts in S6 the donors with open plans there dated today or later (the BR-7 states) and those with pledge visits planned there without a booking.
- (b) After the commit each of them gets one message with the site name, the new address and landmark, a directions link carrying only the coordinates, and "Your plan stays as it is" [personal, T]. Later reminders carry the new address (APT-04, APT-07).
- (c) A move is published on the moving day; to announce it earlier, S6 offers a pre-filled general notice ("We are moving to ADDRESS on DATE").

**Parameters.** New names, proposed for a subsection of [02 §16] (Q-3) and seeded at deployment; CFG-03 edits them within these ranges with audit once it registers them (CFG-03 BR-28):

| Parameter | Unit | Default | Range | Who can change |
|---|---|---|---|---|
| `centre_profile.review_due_days` | days | 150 | 30-365, below `venue_finder.profile_stale_after_days` | `platform_admin` through CFG-03, maker and checker |
| `centre_profile.review_repeat_days` | days | 14 | 1-60 | As above |
| `centre_profile.unpublished_reminder_hours` | hours | 24 | 1-168 | As above |
| `centre_profile.contact_consent_valid_days` | days | 7 | 1-30 | As above |
| `centre_profile.consent_requests_per_contact_per_day_max_count` | count | 2 | 1-5 | As above |
| `centre_profile.consent_requests_per_centre_per_day_max_count` | count | 20 | 5-100 | As above |
| `centre_profile.pin_district_warning_km` | km | 25 | 5-200 | As above |
| `centre_profile.relocation_notice_m` | metres | 300 | 50-5,000 | As above |
| `centre_profile.report_response_working_days` | working days | 2 | 1-10 | As above |
| `centre_profile.max_photos_per_page` | count | 8 | 1-20 | As above |
| `centre_profile.photo_max_mb` | MB | 5 | 1-20 | As above |
| `centre_profile.removed_media_retention_days` | days | 30 | 0-365 | `compliance_officer` through CFG-03 |
| `centre_notice.max_validity_days` | days | 90 | 7-365 | `platform_admin` through CFG-03, maker and checker |
| `centre_notice.max_live_per_scope` | count | 5 | 1-20 | As above |

Read, not owned: `venue_finder.profile_stale_after_days`, `venue_finder.evening_from_time` (APT-01); `public_pages.publish_lag_minutes`, `public_pages.publish_alert_minutes` (PUB-03); `appointment.short_notice_hours` [02 §16.4]; `site.reopen_window_days`, `centre.reopen_window_days` [02 §16.7]; `appeal.window_days` [02 §16.11]; `site.duplicate_distance_m` (ONB-03, proposed); `loc.fallback_chain.<locale>`, `loc.contact_allowlist` (LOC-01); `eligibility.age.first_time_max_years`, `eligibility.age.first_time_over_max_fixed_site_only` [01 §4.1].

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (personal? visible to whom?) |
|---|---|---|---|---|
| Centre names, short names | Text per locale | uz-Latn and ru names | 3-120; 2-40 (BR-4) | Organisation data; public |
| Site names | Text per locale | uz-Latn and ru | 2-100; unique within the centre after folding (BR-4) | Organisation; public when the site is public |
| Facility type; site kind, number, hospital, public-venue switch | From CTR-01, ONB-03, HOS-01 | System | Read-only here | Type, kind and hospital public; switch internal |
| Description | Text per locale | No | Up to 1,000 (BR-12, BR-13) | Public |
| Accessibility, transport and entrance notes | Text per locale, per site | No | Up to 500 each | Public |
| Donation-type notes | Text per locale per offered type | No | Up to 120 (BR-11) | Public |
| District; mahalla | SHD-01 codes | District | Current on save (BR-5) | Public |
| Address | Text per locale | uz-Latn | 5-200; uz-Cyrl derived; ru typed | Public |
| Landmark (mo'ljal) | Text per locale | No | Up to 120 | Public |
| Coordinates and source | WGS 84, six decimals; geocoded, moved, typed or pasted link | For a site | Inside Uzbekistan (BR-5) | Coordinates public; source internal |
| Reception hours | Versions with "Effective from"; per weekday 0-2 intervals and an optional last arrival | One interval for a site | BR-6 | Public; at most one scheduled version |
| Phones | E.164 number, label, owner, attestation, holder link, order | Centre 1-5; site 0-5 | BR-8, BR-9 | Number and label public; owner, attestation, holder link and consent status staff only; a personal number is personal data |
| Telegram handle | Username and attestation | No | BR-8 (d) | Public; attestation internal |
| Email | Address, owner, holder link | No | Up to 254 (BR-8, BR-9) | Public; a personal email is personal data |
| Website | URL | No | http or https, up to 200 (BR-8) | Public |
| Flags | Three tri-states | Default "not stated" | BR-11 | Public |
| Photos | Image, alternative text per locale, order, uploader, content tick | No | BR-12 | Image and alternative text public; uploader and tick staff only |
| Information updated | Date; confirming or publishing account | System | BR-18 | Date public; account staff only |
| Pending changes | Per section: changed fields, authors, times, holds | System | BR-3 | Staff with M38 read |
| Notice | Type, scope, title and text per locale, start, end, publisher, hold, removal (who, reason) | Type, scope, uz-Latn title and text, end | Title 3-80, text 10-1,000 (BR-15) | Public while live; publisher and removal staff only; never a person's name |
| Mobile-session block | Session date, start and end; venue name, address, landmark, district, pin; host organisation; donation types; open to everyone | All but landmark, pin and host | BR-17 | Public while live |
| Consent record | Contact, label as shown, PRA-01 version, channel, times, outcome (requested, confirmed, declined, not the holder's number, expired, withdrawn) | For each personal contact | BR-9 | Personal; the holder; status and date for `centre_admin`; full record for `compliance_officer` (PRV-01) |
| Barred number | Number, centre, time, lifted by | System | BR-9 (f) | Personal; `centre_admin` sees "barred"; `support_agent` lifts |
| Forwarded report | Venue, CFG-07 `venue_info_report` reason, comment without reporter data, date, count, answer, note | System | BR-20 | Staff only; never the reporter |
| Version history | Sections, old and new values, publisher, on-behalf reason, time | System | BR-21 | Staff with M38 read; withdrawn personal contacts masked |

**Reference data:** SHD-01 regions, districts, mahallas and centroids; SHD-02 geocoder and distances (`OD-11`); SHD-03 donation types and the offer check; CTR-01 entries and facility types; CTR-05 capability policy; HOS-01 hospitals; ONB-03 sites, kinds, numbers, public-venue switch and closures; ONB-05 walk-in policy, enabled types, printout languages and documents to bring; the CFG-03 calendar and +998 code lists; the CFG-07 families `facility_status`, `centre_cancellation`, `review_outcome` and `venue_info_report`; LOC-01 `loc.contact_allowlist` and fallback chains; SAF-05 patterns and link-shortener list; the PRA-01 consent text.

**Seeded data assumed at MVP:** CTR-01 entries with hours and contacts from [03 §2], which each centre confirms ("Check"); SHD-01 units with centroids (SHD-01 BR-27, BR-28); the CFG-07 codes above plus the proposed `reception_hours_changed` (Q-2); the official handles on `loc.contact_allowlist`; SAF-05 patterns and a seeded list of link shorteners; a new PRA-01 text "Consent to publish a contact" in uz-Latn, uz-Cyrl and ru (Q-9); phone-label strings imported as LOC-01 files until CFG-04 (V1); NTF-03 templates for section 9; the parameters of section 6, seeded until CFG-03 registers them (Q-3). Every ONB-02 editor ships at MVP.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Holiday, transferred working day, Ramadan evening session; round-the-clock or overnight reception | CFG-03 and SCH-01, ordered by APT-01 BR-8; 00:00-23:59 is round the clock; overnight reception is an evening interval on one day and a morning interval on the next |
| 2 | Map provider or geocoder down | "Map unavailable: enter coordinates"; typed or pasted coordinates with every BR-5 check (BR-5 (b)) |
| 3 | District renamed, merged or split; Toshkent shahri versus Toshkent viloyati; a station outside its regional capital (Chirchiq) | SHD-01 BR-15 and BR-5 (f); the picker shows each unit's path (SHD-01 BR-6); a station city is never derived [03 §3] |
| 4 | Cyrillic typed in a uz-Latn field; poor conversion (s'h, х or ҳ, е) [03 §8]; the 2026 alphabet [03 U9] | "This looks like Cyrillic" warning; derived text editable (BR-4); both spellings accepted; LOC-03 content converts on display with a proofreading flag on S1 (LOC-01 BR-17, BR-18); names stay as typed |
| 5 | A site moves | BR-22: donors with plans are told once; S6 suggests a "We are moving" notice; reminders carry the new address |
| 6 | Hijacked or mistaken admin account changes contacts, names or address | Step-up code and the BR-10 notice to every `centre_admin` and the official email; "Restore previous details"; ACC-05 recovery; a `platform_moderator` removes wrong contacts (BR-20); impersonation reports go to SAF-02 |
| 7 | Holder withdraws consent or leaves the centre | Removed at once (BR-9 (h), (i)); a personal number is never a first phone, so printed QR sheets never carry it and the site keeps a centre line (BR-8 (c)) |
| 8 | Duplicate notice; mobile session cancelled | "A similar notice is live" warning; the cancelled session's notice is edited or removed, and no donor message exists at MVP |
| 9 | Notices used for adverts, prices or politics | BR-13; reports to TRS-01 (BR-20); repeated misuse goes to CTR-02 (reason `serious_misuse`) |
| 10 | Region not enabled (CFG-06); site not public (ONB-03 BR-7) | Publication works and planning actions follow APT-01 BR-20; a non-public site's content and notices serve only REQ-04 and plan confirmations |
| 11 | Last `centre_admin` gone | Review and report Tasks go to `platform_admin` ([02 §9.1.2] invariant 6); no consent request can be sent; edits wait for ACC-08, or CTR-03 at V1 |
| 12 | Concurrent edits; device in another time zone; a notice starting or ending near midnight | First commit wins (BR-3); times are entered and shown in Asia/Tashkent and judged by the platform clock, never the device clock (BR-6 (e)) |
| 13 | A pre-filled value breaks a rule (legal name over 120 characters, CTR-01 landmark over 120, last arrival inside a morning interval) | Kept and marked; the section cannot be saved until corrected (BR-1 (d)) |
| 14 | Onboarding withdrawn; a site draft discarded | Sections, photos and draft notices discarded; consent records kept (BR-1 (f)) |
| 15 | Latitude and longitude swapped; coordinates abroad; a short map link without coordinates | Swap offered; abroad refused; link refused with "Place the pin or type the coordinates" (BR-5 (b)) |
| 16 | District outside the centre's region; a pin within `site.duplicate_distance_m` of another current site | Reason and `platform_admin` Task; reason (BR-5 (d), (e)) |
| 17 | A donor books into removed hours while S6 is open; a scheduled hours version already exists | Counts refreshed at commit and asked again (BR-7 (c)); the scheduled version is replaced after a warning (BR-6 (c)) |
| 18 | "This is not my number"; the holder's number reissued or marked foreign | Declined and barred, SAF-03 told (BR-9 (f)); unpublished at once with a Task (BR-9 (i)) |
| 19 | Consent request to a dormant or marked-foreign number, to a landline, or to an email that bounces | Not sent: "This number cannot receive messages now"; landlines are always centre lines; "Not delivered" with "Resend" (BR-9 (b)) |
| 20 | Consent requests used to spam or harass | Daily caps per contact and per centre, barred numbers and a SAF-03 signal (BR-9 (d), (f)) |
| 21 | An administrator tries to confirm consent for a colleague | Not possible: the code goes only to the holder's number or address, and nobody confirms for another person (BR-9 (d)) |
| 22 | Label or number of a consented contact edited | New consent for a new number; renewed consent for a new label, the old label live meanwhile (BR-9 (g)) |
| 23 | A contact or centre name already used by another centre | Warning only (BR-4 (g), BR-8 (f)) |
| 24 | Short numbers, extensions, numbers typed with spaces or brackets | Short and foreign numbers refused; extension in the label; other formats normalised to E.164 [03 §5] (BR-8 (a)) |
| 25 | Held text at go-live | A held required field blocks completeness and CL-4; a held optional field goes live empty (BR-13 (c)) |
| 26 | PUB-03 publication fails | "Public page pending" and retries; a `platform_admin` Task after `public_pages.publish_alert_minutes` (PUB-03 BR-18); nothing undone |
| 27 | Two sites given the same name in different scripts | Refused after folding (BR-4 (a)) |
| 28 | A notice scoped to a site that becomes temporarily closed, non-public or closed; a multi-site notice losing one site | Stays beside the closure notice; shows only where the site's content shows; ends or narrows (BR-15 (e), BR-16 (e)) |
| 29 | The designated site of a session notice is closed on the session date; the session already has attendances; SCH-05 enabled | Scope moves with a Task; no move once attendances exist; type withdrawn, live ones run (BR-17 (e), (f)) |
| 30 | A suspended centre's phone changes | A `centre_admin` replaces it with another centre line under BR-10's step-up and notice, or removes it; nothing else is editable until reinstatement (BR-19 (c)) |
| 31 | CTR-05 moves the centre to or from profile-only | Notices end and hidden content is unpublished; or the full editor opens with nothing new published until published (BR-19 (b)) |
| 32 | Site re-opened in error within `site.reopen_window_days`; centre re-opened within `centre.reopen_window_days` | Last published content restored with a review Task; notices not restored (BR-19 (d), (e)) |
| 33 | A flood of reports, or false reports, about one venue | Grouped with a count (BR-20 (a)); throttled by SAF-03 in APT-01; "Information is correct" closes them |
| 34 | A removal appealed and upheld; removed content saved again | Content returns under BR-20 (d); resaved content is held (BR-20 (c)) |
| 35 | A photo shows donors or documents; an upload is interrupted | Content tick required; reports lead to TRS-01 removal; nothing partial kept (BR-12) |
| 36 | A notice written only in Russian; a site in Qoraqalpog'iston Respublikasi | uz-Latn title and text required (BR-15 (a)); Karakalpak names and texts from LOC-04 (V1); script never inferred from region (LOC-01 BR-5) |
| 37 | Hours changed on a temporarily closed site | Allowed; BR-7 checks plans from the reopen date, those inside the closure being already cancelled (ONB-03 BR-13) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Edit, save, publish | Text first, map and photos on tap; "Saved" or "Published" only when confirmed (DP-1); every check runs again at commit | Editing waits; published pages stay as they were | The centre's own hours sign at the entrance; the PUB-03 QR sheet carries name, address, landmark and phone, never hours (PUB-03 BR-23) | Publish when online; "Information updated" takes the publication date, never an earlier one |
| Hours change with plans (BR-7) | Counts shown only once loaded; the commit counts again | No change possible; the old hours stay public and plans stay valid | A dated sign at the entrance; the registrar phones affected donors from the watermarked SCH-03 printout of planned arrivals (DP-5) | Publish with BR-7 when online; plans in removed time are cancelled only through SCH-04, never silently |
| Same-day general notice (a shortened day, a water cut) | Text-only composer | Any phone browser on mobile data, else a door sign and the phone; no platform posting at MVP (Q-7) and no staff-bot notices (Q-5); a full-day closure follows ONB-03's paper route | The "Print" sheet (BR-15 (f)) prepared earlier, or a handwritten sign | Publish with the real start time; the text says since when |
| Mobile-session notice | As edits | Nothing needed at the venue: the notice was published ahead | Posters printed with "Print" | A session cancelled while offline: remove the notice as soon as online |
| Preview and QR sheet | Text-only preview; downloads resume | The last printed sheet | PUB-03 QR sheet | None |
| Consent request; "Details are current"; report answers | Shown as sent or confirmed only when confirmed | Wait; the contact stays unpublished; Tasks repeat | None at MVP: paper consent is not accepted (Q-9) | Send or confirm when online |

## 9. Notifications and integrations

All messages use NTF-01 with NTF-03 templates, are transactional (T) and carry no health data and nothing about patients. Staff messages go through the staff bot (ONB-06), with SMS fallback where marked, as portal Tasks or notices, and to the inbox from V1 (NTF-04). SMS uses the GSM-7 Latin variant unless the person chose Cyrillic [00 §5.1 MS-4]. Timer messages go on the morning of the due day; messages to holders and donors committed during quiet hours (SHD-08) wait until they end. Cascades override everything (MS-6). ONB-02 sends nothing budgeted. Published content (pages, notices, print sheets) is `public` class and is rendered, not sent. Plan cancellations under BR-7 are SCH-04's messages; messages about an appeal against a decision are SAF-04's [02 §13.3].

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Content |
|---|---|---|---|---|---|---|---|
| Sensitive details changed | BR-10 publication | Every `centre_admin`; the CTR-01 official email for a primary-phone or address change | `personal` | T | Staff bot, SMS fallback, email | At once; one per publication | Fields, old and new values, publisher, time, "Restore previous details" |
| Saved on your behalf | BR-2 | Every `centre_admin` | `personal` | T | Staff bot; portal notice | At once; at most one per section per day | Sections, reason |
| Unpublished changes waiting | BR-3 (e) | Authors and every `centre_admin` | `personal` | T | Staff bot; portal Task | Once per batch, in the morning | Sections, oldest save |
| Review due | BR-18 (b), BR-19 (e) | Every `centre_admin` (Task); `platform_admin` when the centre has none | `personal` | T | Portal Task; staff bot, SMS fallback | Morning of the due day; repeated every `centre_profile.review_repeat_days` | Sites and dates; personal contacts with consent dates |
| Consent request; reminder | BR-9 (b), (d) | The holder's number or email | `personal` | T | Bot when the number has an account with a linked chat, else SMS; email for an email | At once, held during quiet hours; one reminder on the halfway morning; BR-9 (d) caps | Centre, the contact as it will appear, where, link, expiry; no code |
| Consent code | "I agree" on S8 | The same number or address | `personal` | T | As ACC-01 sends codes; email | At once | One-time code |
| Consent outcome | Confirmed, declined, not the holder's number, expired, withdrawn | Every `centre_admin`; the holder for a withdrawal | `personal` | T | Staff bot, portal notice; the holder by the request channel | At once | Contact and outcome; the holder's withdrawal link after confirmation |
| Contact unpublished | BR-9 (i) | Every `centre_admin` (Task) | `personal` | T | Portal Task; staff bot | At once | Contact, reason, "Add another phone" |
| Held, cleared or removed | BR-13, BR-20 (c) | The author; every `centre_admin` for removals | `personal` | T | Staff bot; portal notice | At once | Item, CFG-07 `review_outcome` public text; for removals, how to appeal against the decision |
| Report forwarded; reminder | BR-20 (a), (b) | Every `centre_admin` (Task) | `personal` | T | Portal Task; staff bot | At once; one reminder after `centre_profile.report_response_working_days` | Venue, reason, date, count, comment |
| Session notice moved | BR-17 (e) | Every `centre_admin` and `centre_coordinator` (Task) | `personal` | T | Portal Task; staff bot | At once | Notice, old and new site |
| Address changed | BR-22 | Donors with open plans or pledge visits at the site | `personal` | T | Bot, SMS fallback; inbox from V1 | Once per donor per publication, held during quiet hours | Site name, new address and landmark, coordinates-only directions link, "Your plan stays as it is" |
| Out-of-region district | BR-5 (e) | `platform_admin` (Task) | `personal` | T | Portal Task | At once | Site, district, reason |

**Calls:** ONB-01, ONB-03, ONB-05, ACC-05 (step-up), ACC-08 (assignments), SHD-01, SHD-02, SHD-03, LOC-01, LOC-02, LOC-03, CTR-01, CTR-05, CFG-03, CFG-06, CFG-07, SCH-01, SCH-04, PUB-03, SAF-03, SAF-05, TRS-01, USR-06, PRA-01, PRV-01, PRV-03, NTF-01, NTF-03. **Called by:** ONB-01 (CL-4, go-live, withdrawal), ONB-03 (activation, closures, re-opening, designated sites), PUB-03, APT-01, APT-04 and APT-07 (addresses in reminders), CTR-01, REQ-04, LCY-01, LCY-02, DNR-09; DRV-08 from V1; CNT-02 defers to centre notices (CNT-02 E13).

## 10. Permissions and privacy

| Capability | Who | Source |
|---|---|---|
| Edit, publish, restore and confirm the profile; send consent requests; answer forwarded reports | `centre_admin`; `platform_admin` on behalf in `centre.onboarding`, and from V1 under CTR-03 | M38 full and its note |
| Manage general and mobile-session notices | `centre_admin`, `centre_coordinator` | M38; ACC-07 P-9 |
| Closure notices | `centre_admin` through ONB-03 | M38; ONB-03 BR-13 |
| Preview, QR sheets, notice print | The centre's staff with M38 read; `platform_admin` | M38; PUB-03 BR-23, BR-25 |
| Read the profile, notices and history | M38 readers | M38 |
| Decide holds, remove content | `platform_moderator` | M44 |
| Decide appeals against removals | Another `platform_moderator` | M45; [02 §13.3] |
| Forward reports; record phoned-in withdrawals; lift bars | `support_agent` | M42 |
| Consent records | The holder (own); `centre_admin` (status only); `compliance_officer` | PRV-01; M56 |
| Read public pages | Everyone | M01 |

- **Safeguards:** [00 §4.7 SG-4] (second factor; step-up under BR-10), SG-5 (undertaking), SG-6, SG-7 (CTR-05 caps and CFG-06 switches), SG-9 (on behalf; nobody consents for another) and SG-13 hold.
- **Data and legal basis** [00 §5.4 LC-8], operators as `OD-14` assigns them:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Centre and site content, notices, photos | Organisation data | Publication by the centre under the platform terms its authorised signatory accepted (PRA-03) | The centre for content, the platform for publication (PUB-03's reading of `OD-14`) | Versions and ended notices for the life of the centre record, then PRV-04 (V1); removed photos per BR-12 (d) |
| A staff member's personal number, email or name in a label | Personal, ordinary | The holder's consent (ZRU-547 Art. 21) | The centre | Published until withdrawn or BR-9 (i); masked in history (BR-21 (c)) |
| Consent records and barred numbers | Personal | Evidence of the consent or refusal (ZRU-547 Art. 21) | Platform | Life of the centre record, then PRV-04 |
| Donors reached by BR-22 | Personal, ordinary | The ordinary-data consent under which the plan was made (PRV-01) | Platform | Nothing new stored beyond NTF-01's delivery log |
| Staff identities in versions, ticks and audit | Personal, ordinary | The staff undertaking and the platform agreement (ZRU-547 Art. 18 as the research cites it, unverified; owner legal) | Platform | PRV-03 |
| Forwarded report items | Organisation data; support removes personal data from comments | Handling of the report under the platform terms | Platform | With the USR-06 ticket |

- **No health data:** no donor, patient or medical record is read; BR-7 and BR-22 show counts only and the BR-22 message names no health fact, so medical secrecy under Health Law 265-I Art. 45 is not engaged.
- **Audit:** BR-21 (d), plus every read of a consent record by a platform role (PRV-03).

## 11. Localization and regional notes

- Content in uz-Latn, uz-Cyrl and ru at MVP, en for staff screens and optional English names; donor English and Karakalpak with LOC-04 (V1), offered first to centres in Qoraqalpog'iston Respublikasi; script is never inferred from region (LOC-01 BR-5).
- Derived uz-Cyrl is tagged because of the pitfalls of [03 §8]; Russian names and addresses are typed, never transliterated; apostrophes are stored under LOC-01 BR-17; old and 2026 spellings are both accepted [03 U9].
- Phones are shown as +998 71 200 00 00 and stored in E.164; landlines are valid contacts [00 §5.6 WR-6], [03 §5]; the personal mail.ru and gmail contacts common at stations [03 §2] go through BR-8 and BR-9.
- Monday-first grid, 24-hour clock, DD.MM.YYYY, Asia/Tashkent labelled "Tashkent time" [03 §9]; holidays from CFG-03, movable dates unverified [03 U12]; region names per SHD-01, Cyrillic spellings unverified [03 U4]; landmarks and Tashkent kvartal or massiv numbering as entered [03 U8].
- S8 and consent messages use the language LOC-01 BR-5 resolves, with a switcher; SMS in the GSM-7 Latin variant unless Cyrillic was chosen [03 §5].
- Working labels, final through LOC-03 and, from V1, CFG-04: "Looks right" (Hammasi to'g'ri / Всё верно), "Details are current" (Ma'lumotlar dolzarb / Данные актуальны), "Reception hours" (Qabul vaqti / Часы приёма), "Last arrival" (Oxirgi kelish vaqti / Последний приём).
- Low digital maturity [03 §2]: pre-fill, on-behalf setup during onboarding, short forms and print sheets.

## 12. Analytics and success metrics

- **Events** (no personal data): `profile_section_saved`, `profile_published` (sections, sensitive fields changed, on behalf, hours-check outcome, relocation count), `profile_publish_failed`, `profile_restored`, `profile_preview_opened`, `profile_looks_right`, `details_confirmed`, `review_task_raised`, `notice_published` (type, scope, locales, role), `notice_held`, `notice_removed` (by whom), `notice_expired`, `contact_consent_outcome` (outcome, channel), `contact_unpublished` (reason), `photo_uploaded`, `photo_removed`, `venue_report_answered` (answer, working days), `relocation_message_sent` (count).
- **KPIs:** G1 to G5; public venues with pin, hours, phone and types (with PUB-03, target 95% or more); median age of "Information updated"; notices with ru text (target 70%); share of holds dismissed; BR-7 outcomes (start moved versus plans cancelled); median days to answer forwarded reports (target at most `centre_profile.report_response_working_days`); consent requests confirmed (target 80%); contact changes restored within 24 hours (security signal).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 (b), (c), (e) | A regional station approved with two planned sites; its CTR-01 entry holds weekday hours 09:00-17:00 and the application an official mobile | The profile opens | Three sections pre-filled with sources and marked "Check"; the hours pre-filled; the mobile without an owner and unpublished; nothing public |
| AC-2 | BR-1 (d), edge 13 | A CTR-01 landmark of 180 characters | The site section is saved unchanged, then shortened | First refused naming the 120-character limit; then saved |
| AC-3 | BR-1 (f), edge 14 | A centre in `centre.onboarding` with sections, a confirmed personal contact, photos and a draft notice | ONB-01 BR-16 withdrawal commits | Sections, photos and draft discarded; consent record kept; a later approval opens a new pre-filled profile |
| AC-4 | BR-3 (d), BR-9 (e) | A complete centre with a pending personal contact, one site marked "Open at go-live" and one not | ONB-01 go-live commits | The centre and the opening site published as version 1 without the pending contact; the other site's section waits for its activation |
| AC-5 | BR-2, Q-1 | A `centre_registrar` and a `centre_coordinator` | Each saves a site section; the `centre_coordinator` publishes a general notice | Both saves refused; the notice goes live |
| AC-6 | BR-2, A1 | A `platform_admin` and a centre in `centre.onboarding` | Saves without a reason, then with one | First refused; second saved as acting on behalf with the reason; every `centre_admin` told |
| AC-7 | BR-2, Q-7 | A `platform_admin` and a centre in `centre.active` | Opens S3 | Read-only at MVP, with "Changes are made by the centre" |
| AC-8 | BR-3 (b), edge 12 | Two `centre_admin`s with one site section open | Both save in turn | Second refused, showing the first change and its time |
| AC-9 | BR-3 (c), edge 3 | Pending changes in two sections; one site's district retired at 00:00 | "Publish changes" at 00:05 for both | Nothing published; the district named |
| AC-10 | BR-3 (c) | A published site | The ru name is deleted and published | Refused: a required field would be removed |
| AC-11 | BR-3 (e) | A change unpublished for `centre_profile.unpublished_reminder_hours` | Twice that time passes | One reminder to the authors and every `centre_admin`, no second one |
| AC-12 | BR-3 (f), edge 26 | PUB-03 refresh failing | A publication commits | Version published; "Public page pending"; nothing undone |
| AC-13 | BR-4 (b), (c), (e) | "Farg'ona viloyati qon quyish stansiyasi" typed with a straight apostrophe and no ru name | Saved | U+02BB stored; uz-Cyrl derived and tagged "Converted automatically"; section incomplete with "Russian name missing" |
| AC-14 | BR-4 (c) | A person edited the derived uz-Cyrl name | The uz-Latn name changes | uz-Cyrl flagged "Check"; the section cannot be published until uz-Cyrl is saved |
| AC-15 | BR-4 (f) | A published centre | The uz-Latn name changes by one letter; separately by an apostrophe only | The first warns about the page address; the second does not |
| AC-16 | BR-4 (a), edge 27 | A site named "Chilonzor punkti" | Another site is renamed "Чилонзор пункти" | Refused as the same name |
| AC-17 | BR-4 (g), BR-8 (f), edge 23 | A centre name equal after folding to another centre's name; a phone another centre publishes | Saved | Warnings only; both saved |
| AC-18 | BR-4 (e), edge 4 | "Фарғона вилояти қон қуйиш станцияси" typed in the uz-Latn name field | Saved | "This looks like Cyrillic" warning; saved only after the admin confirms |
| AC-19 | BR-5 (c) | `centre_profile.pin_district_warning_km` at 25 and a pin 40 km from the centroid | Saved | "The pin is correct" required first |
| AC-20 | BR-5 (a) | A uz-Latn address of 4 characters; a landmark of 121; no ru address | Saved | The first two refused; the missing ru address accepted, with uz-Latn as the fallback |
| AC-21 | BR-5 (b), edges 2, 15 | The map unavailable; a pasted 2GIS link with coordinates; a short Yandex link without; typed 69.2401, 41.2995 | Each is saved | Coordinates kept with source "pasted link" and no provider identifier; refused with the instruction; "Swap latitude and longitude?" giving 41.2995, 69.2401 |
| AC-22 | BR-5 (e), edge 16 | A site of the Namangan station | Its district is changed to one in Farg'ona viloyati | A 10-500 character reason required; a `platform_admin` Task opens |
| AC-23 | BR-5 (d), edge 16 | A pin moved within `site.duplicate_distance_m` of another centre's site | Saved | A reason required |
| AC-24 | BR-5 (f), edge 3 | A published site whose district splits (SHD-01 BR-15) | S1 opens; a phone change is published; ONB-03 re-opening is tried later | "Check the district"; page unchanged; the phone publishes; re-opening refused until a successor is chosen |
| AC-25 | BR-6 (a), (b) | Monday 08:00-12:00 and 13:00-16:00 with last arrival 15:30; then overlapping intervals; last arrival 16:30; last arrival 11:30; a start at 08:07 | Each is saved | The first accepted; each other refused naming the rule |
| AC-26 | BR-6 (a), edge 1 | Monday 00:00-23:59; Tuesday 20:00-23:59 and Wednesday 00:00-08:00 | Saved | Accepted as round-the-clock and overnight reception |
| AC-27 | BR-6 (c), edge 17 | A scheduled version from 01.12.2026 | Hours effective 15.11.2026 are published | S6 warns; afterwards only the 15.11 version is scheduled |
| AC-28 | BR-7 (a), (b), (e), BR-6 (d) | Saturdays removed from 07.11.2026 with 12 bookings and 3 intents on 07.11 and 14.11 | "Publish changes" | Counts per date, no names; option (1) "Start on 15.11.2026" and the pre-filled hours notice offered; once published, no Saturday slot or intent is offered from 15.11 |
| AC-29 | BR-7 (b), (d), Q-2 | As in AC-28 | Option (2) is confirmed twice with start 07.11 | SCH-04 cancels 15 plans with `centre_cancellation.reception_hours_changed` (until Q-2, `other_operational_reason` noted "Reception hours changed"); donors told with alternatives; those inside `appointment.short_notice_hours` flagged for RPT-01 |
| AC-30 | BR-7 (a) | Last arrival moved from 16:30 to 15:30 and a booking at 16:00 | Published | The booking counts as affected |
| AC-31 | BR-7 (c), edge 17 | S6 open showing 15 affected plans | A donor books an affected Saturday before the commit | The commit shows 16 and asks again |
| AC-32 | BR-7 (f) | Hours only lengthened | Published | No dialog |
| AC-33 | BR-7 (a), edge 37 | A site temporarily closed until the reopen date 21.11.2026, and 2 bookings on Saturday 28.11 | Saturdays are removed effective today | S6 counts the 2 bookings on 28.11 and nothing inside the closure |
| AC-34 | BR-8 (a), edge 24 | "+7 495 123 45 67", "1003", "+998 71 200 00 00 ext 5" | Each is saved | Refused; refused; refused with "Put the extension in the label" |
| AC-35 | BR-8 (b), (c) | A landline marked "Personal number"; a mobile marked "Centre line" without the tick; a personal mobile placed first among the centre's phones, then first among a site's phones | Each is saved | Refused; refused until ticked, then audited; refused as the first phone in both cases |
| AC-36 | BR-8 (d), (e) | Handles "@bedonor" (official), "t.me/namanganqon", "t.me/+AbCdEf", "qon_"; websites "bit.ly/x" and "http://10.0.0.1" | Each is saved | Refused; stored as "namanganqon"; refused; refused; both websites refused |
| AC-37 | BR-9 (a), (b), (c), (e) | A nurse's mobile marked "Personal number", labelled "Nodira, registration" and linked to her assignment, in a published section | The request goes; she opens S8, taps "I agree" and enters the code | S8 shows the number and label as they will appear; consent logged with version, channel and time; the contact goes live at confirmation with the BR-10 notice |
| AC-38 | BR-9 (d), edge 21 | A `centre_admin` opens the S8 link sent to a colleague's number | Taps "I agree" | The code goes only to the colleague's number; nothing is confirmed without it |
| AC-39 | BR-9 (d), (e) | No answer within `centre_profile.contact_consent_valid_days` | The validity ends | One halfway reminder was sent; "Expired"; unpublished; every `centre_admin` told |
| AC-40 | BR-9 (h) | A published personal contact | Withdrawn through the withdrawal link with a code | Removed from both versions and from the pages within `public_pages.publish_lag_minutes`; admins and holder told |
| AC-41 | BR-9 (i), edge 7 | A published personal contact linked to a staff member | Her last assignment becomes `role_assignment.revoked` | Unpublished at once; the site's first phone and the centre's primary are unaffected; Task to every `centre_admin` |
| AC-42 | BR-9 (f), edge 18 | A pending request | The holder taps "This is not my number" | Declined; number barred; SAF-03 told; a new request to it refused until support lifts the bar |
| AC-43 | BR-9 (d), edge 20 | `centre_profile.consent_requests_per_contact_per_day_max_count` at 2 | A third request for one contact the same day | "You can send again tomorrow" |
| AC-44 | BR-9 (b), edge 19 | A number in `phone_verification.dormant` | A request is sent | Not sent: "This number cannot receive messages now" |
| AC-45 | BR-9 (g), edge 22 | A consented personal contact | Its label is changed and published | The old label stays live; the new one publishes after renewed consent |
| AC-46 | BR-10 (a), (b) | A Telegram handle change | "Publish changes" | Step-up code required; every `centre_admin` gets old and new values, publisher, time and "Restore previous details" |
| AC-47 | BR-10 (b), BR-21 (b) | A handle changed, and a personal contact withdrawn since | "Restore previous details" | The old handle loads into the working version for publication; the withdrawn contact does not |
| AC-48 | BR-10 (b) | A centre whose CTR-01 entry holds an official email | The primary phone changes | The official email is told as well |
| AC-49 | BR-10 (c), edge 6 | A `centre_admin` account publishes a scam number as a second centre phone | Another `centre_admin` presses "Restore previous details" and publishes; a `platform_moderator` removes the number through TRS-01 | The first change needed no approval; the restore republishes the old phones with its own BR-10 notice; the removal takes the number out of both versions |
| AC-50 | BR-11 | Saturday hours, an interval to 19:00, `venue_finder.evening_from_time` at 18:00, PL enabled in ONB-05 | S3 opens | "Saturday" and "Evening" chips; three flags "not stated"; PL with a note field; no AUT; no control to add or remove types |
| AC-51 | BR-12, edge 35 | `centre_profile.max_photos_per_page` at 8 | A ninth photo; a photo with GPS metadata; a photo without alternative text; a photo without the content tick; an upload interrupted half-way | Refused; stored with the metadata stripped; refused; refused; nothing kept |
| AC-52 | BR-13 (a), (b) | An unpublished phone number in a description and in a free-text phone label | Saved | Both refused, pointing to the contact fields |
| AC-53 | BR-13 (c), (d), edge 9 | "Transport money" wording in a new notice | Published | Held, hidden, urgent TRS-01 item; on `report: → dismissed` live if not ended; on `report: → actioned` discarded and the author told the `review_outcome` text |
| AC-54 | BR-3 (a), BR-13 (c), edge 25 | A held edit of a live description; a held optional note at go-live | S1 opens; go-live commits | The live description stays with "Held for review"; the site goes live with the note empty |
| AC-55 | BR-13 (e) | "Save a life" and "O− needed" in a notice | Saved | Warnings only |
| AC-56 | BR-14 (d) | Complete sections and "Looks right" by a `centre_admin` | The ru name is deleted and saved | CL-4 "Done", then "In progress" |
| AC-57 | BR-14 (a), (b) | A site draft without a pin | ONB-03 activation runs | Refused naming the pin |
| AC-58 | BR-4 (d), BR-14 (c) | A notice without ru text | Previewed in ru | uz-Latn text with the fallback mark under "Preview — not public"; no "Looks right" for `platform_admin` |
| AC-59 | BR-15 (b), (c) | `centre_notice.max_validity_days` at 90 and `centre_notice.max_live_per_scope` at 5 | An end 100 days out; a sixth notice for one scope | Refused; refused, listing the five |
| AC-60 | BR-15 (b) | A live notice with a date-only end of 30.11.2026 | 23:59 on 30.11 passes | "Expired" and off the pages |
| AC-61 | BR-15 (e) | A centre-scoped notice and a notice scoped to site A | The centre page, A's venue page and site B's venue page render | Centre page both, the second labelled "A"; A both; B only the centre-scoped one |
| AC-62 | BR-15 (d) | A centre in `centre.onboarding`; later a live notice | A notice is saved; after go-live the live notice's text is edited, then "Remove" is pressed | Only "Save draft" is offered before go-live; the edit is live on save; "Removed" at once |
| AC-63 | BR-15 (f) | A notice scoped to one public site and ONB-05 printout language ru | "Print" | An A4 sheet in uz-Latn and ru with the centre and site names, address, title, text, dates, official handles, venue code and QR |
| AC-64 | BR-15 (a), edge 36 | A notice with only a ru title and text | Saved | Refused: uz-Latn title and text required |
| AC-65 | Edge 8 | A live notice and a new one with the same title for the same scope | Published | "A similar notice is live" warning; published after acknowledging |
| AC-66 | BR-16 (a), (b) | On 01.11.2026 ONB-03 schedules a closure of a site from 10.11 to 20.11 | The commit; 00:00 on 20.11 | A closure notice with the reason's public text and dates is live from 01.11; it ends at the reopen transition |
| AC-67 | BR-16 (b), (c) | A scheduled closure with its notice and five live notices on the site | The reopen date is extended; later the closure is cancelled; a removal is tried in S4 | The cap never blocked it; dates updated; "Removed" on cancellation; the S4 removal refused |
| AC-68 | BR-16 (e), edge 28 | A notice scoped to sites A and B and another scoped to A only | A closes for good | The first shows only for B; the second ends as "Removed" |
| AC-69 | BR-16 (d), BR-19 (c), edge 30 | A suspended centre with a live general notice | The description is edited; a photo is removed; ONB-03 schedules a closure | Edit refused; photo removed; closure notice live; the general notice kept |
| AC-70 | BR-17 (a), (b) | Session notices with "Open to everyone: no"; a date 120 days ahead with `centre_notice.max_validity_days` at 90; the whole centre as scope; a non-public department as scope | Each is published | Each refused |
| AC-71 | BR-17 (c) | `eligibility.age.first_time_over_max_fixed_site_only` true | A session notice renders | The fixed-site line with `eligibility.age.first_time_max_years` shows |
| AC-72 | BR-17 (d) | A session notice for 20.11.2026, 10:00-14:00 | 14:00 on 20.11 passes | "Expired" and off the pages |
| AC-73 | BR-17 (e), edge 29 | A live session notice for 20.11 scoped to site A | ONB-03 schedules a closure of A covering 20.11 | Scope moved to the successor or primary site; Task to every `centre_admin` and `centre_coordinator` |
| AC-74 | BR-17 (f), Q-8 | SCH-05 enabled for the centre with one live and one scheduled session notice | S4 opens | The type is not offered; both run to their end |
| AC-75 | BR-18 | A site's date 151 days old, `centre_profile.review_due_days` at 150, `centre_profile.review_repeat_days` at 14 | The timer runs; 14 days pass; "Details are current"; a notice is published | Task and message; one repeat; the date becomes today; the notice changes nothing |
| AC-76 | BR-19 (a) | A private plasma centre (`OD-04`) | The editors open | Names, site addresses with pins, hours and the primary phone only |
| AC-77 | BR-19 (b), edge 31 | A centre with a live notice | CTR-05 makes it profile-only | The notice "Removed"; photos and texts unpublished but stored |
| AC-78 | BR-19 (d) | A centre with a live notice | `centre: → closed`, then re-opened within `centre.reopen_window_days` | The notice ends and the profile locks; editing returns, the notice does not |
| AC-79 | BR-19 (e), edge 32 | A site closed in error | Re-opened within `site.reopen_window_days` | Last published section republished; review Task at once |
| AC-80 | BR-20 (a), (b), edge 33 | Two forwarded "wrong hours" reports for one venue | S1 opens; "Corrected" without a later publication; "Information is correct" | One item with count 2 and no reporter; "Corrected" refused; "Information is correct" records "Details are current" |
| AC-81 | BR-20 (b) | A report unanswered for `centre_profile.report_response_working_days` working days | The time passes | One reminder; support sees "Not answered" |
| AC-82 | BR-20 (c), (d), edge 34 | A TRS-01 photo removal | It commits; an appeal against the decision is later upheld | Photo gone from both versions; admins told the reason and how to appeal against the decision; after `appeal: → upheld` the photo returns |
| AC-83 | BR-21 (a), (c), (d) | A withdrawn personal number in history | A `centre_registrar` opens S7 | S7 lists the publication with changed fields, publisher and time; the number masked; the audit keeps it with actor, role, scope, channel, before and after |
| AC-84 | BR-22 (a), (b), (c), BR-5 (g), edge 5 | A site with 4 bookings and 2 intents from today and `centre_profile.relocation_notice_m` at 300 | The pin moves 2 km and is published | S6 shows 6 and offers the "We are moving" notice; each donor gets one message with the new address and a coordinates-only link |
| AC-85 | BR-22 (a) | As in AC-84 | The pin moves 120 m and is published | No message |
| AC-86 | DP-1, BR-6 (e), edge 12 | A device in UTC+3 entering 09:00; a save that times out | Saved | 09:00 Tashkent time stored; "Not saved, retry" for the timed-out save, never "Saved" |
| AC-87 | Edge 11 | The last `centre_admin` assignment ends | A review comes due | The Task goes to `platform_admin` |
| AC-88 | Edge 10 | A region not enabled in CFG-06 | A publication | Pages publish; planning actions follow APT-01 BR-20 |

## 14. Open questions

Open decisions and confirmations this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Profile-only editor (BR-19 (a)) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Read from CTR-05 when the editor opens; BR-19 (b) on change |
| `OD-11` | Geocoding and map (BR-5) | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | Product | Coordinates without provider identifiers; typed or pasted entry |
| `OD-14` | Operators of published content, personal contacts and consent records (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table; PRA-03 terms |
| CNF-19 | Fixed-site line on session notices (BR-17 (c)) | `eligibility.age.first_time_over_max_fixed_site_only` [01 §4.1] | RBTC | Rule-profile parameter |
| [03 U5] | Code lists and number reissue (BR-8 (a), BR-9 (i)) | Seeded code lists; reissue detected only through ACC-05 | RBTC for lists; ACC-05 | CFG-03 lists; ACC-05 states |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | May `centre_coordinator` manage notices? | Accepted by ACC-07 (P-9) as a note to M38, notices only, and applied in BR-2; to be written into [00 §4.6] | Lead product manager |
| Q-2 | Add `centre_cancellation.reception_hours_changed` (category scp) to CFG-07? | Yes; until then `other_operational_reason` with the staff note "Reception hours changed" | `platform_admin` through a CFG-07 change set; lead product manager |
| Q-3 | Where do `centre_profile.*` and `centre_notice.*` live, and who edits them? | A new subsection of [02 §16]; CFG-03 BR-28 registers them with the section 6 ranges; seeded until then | Owner of 02-lifecycles; CFG-03 owner |
| Q-4 | Should [02] gain a `centre_notice` machine? | No while labels are computed; revisit if V1 adds approvals or NTF-06 posts | Owner of 02-lifecycles |
| Q-5 | Notices from the staff bot for centres whose desk computer is offline? | Proposed to ONB-06 for V1 as the same audited operation, together with ONB-03 Q-6 | Product with the ONB-06 author |
| Q-6 | Do stations refuse donors without local registration (unverified), and should an express-typing flag [00 §2.4 Express typing] be captured? | Keep "No local registration needed" tri-state and "not stated"; propose an express-typing flag to APT-01 and PUB-03 with DRV-07 (V1) rather than capture a field nobody renders | RBTC; APT-01 author |
| Q-7 | Platform edits of a live centre at MVP | No: on behalf only in `centre.onboarding`, TRS-01 removals, and a CNT-02 regional item linking the centre page in an emergency; CTR-03 from V1 | Lead product manager |
| Q-8 | Mobile-session notices once SCH-05 is live | Type withdrawn per centre; live and scheduled ones run to their end; staff remove a notice once its SCH-05 event is published; no migration | Product with the SCH-05 author |
| Q-9 | Wording and form of the consent to publish a contact | Short PRA-01 text in uz-Latn, uz-Cyrl and ru, confirmed by one-time code; paper consent not accepted at MVP | `compliance_officer` |
| Q-10 | Add "Reception hours", "Last arrival time" and "Information updated" to [00 §2.6], and "Personal contact" to [00 §2.12], under [00 §1.5]? | Yes, as BR-6, BR-9 and BR-18 define them | Lead product manager |
| Q-11 | An [00 §5.1 MS-5] exception for consent requests and codes sent to the unverified number or address being confirmed | Adopt, worded with ONB-01 Q-8's exception for acceptance links | Lead product manager |
| Q-12 | The BR-22 "address changed" message: NTF-03 template key and fit with APT-04 reminders | ONB-02 sends it through NTF-01 with a new NTF-03 template; APT-04 and APT-07 keep reading the current address | NTF-03 and APT-04 authors |
