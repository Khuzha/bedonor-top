# TRS-05 — External request intake from social channels

| Field | Value |
|---|---|
| Feature ID | TRS-05 |
| Portal | Admin Portal |
| Area | Trust and Moderation Operations (TRS) |
| Priority | V2 |
| Status | Draft |
| Depends on | REQ-01, MOD-01, BOT-05 |
| Related | No feature depends on this one. Uses or is used by: ACC-01, ACC-05, ACC-07, ANA-02, BOT-01, BOT-04, CFG-03, CFG-05, CFG-06, CFG-07, CNT-02, CTR-01, DNR-09, GMA-08, HOS-01, HOS-02, HOS-03, LOC-02, LOC-03, LOC-04, MOD-03, MOD-06, MOD-07, NTF-01, NTF-03, NTF-05, NTF-06, ONB-02, ONB-06, OPS-02, OPS-03, OUT-01, OUT-02, PRA-01, PRA-02, PRA-03, PRV-01, PRV-03, PRV-04, PRV-05, PUB-04, REQ-03, REQ-04, REQ-05, RSP-01, RSP-05, SAF-01, SAF-02, SAF-03, SAF-04, SAF-05, SHD-01, SHD-03, SHD-04, TRS-01, TRS-02, TRS-03, USR-04, USR-06, USR-07 |

## 1. Summary

Families in Uzbekistan look for donors by posting "qon kerak" ("blood needed") messages in Telegram groups and channels and on Facebook and Instagram, and hospital channels relay them [03 §12] ([03 U14]). These posts are unmoderated: phone numbers sit in the open, old copies keep circulating after the need has ended, and families are exposed to the "transport money" scam [03 §11], [00 §2.14 Scam warning]. TRS-05 is the platform's intake for such posts [00 §2.14 External request intake]. Anyone who has started the official bot can forward a post to it; platform moderators enter posts they see themselves, and support agents pass on posts that reach the support chat. Bedonor groups every tip about one need into an intake item and checks it against Bedonor's own requests. A platform moderator [00 P10] then triages the item, contacts the person named in the post through official routes only (a call from an official number through the in-app dialler, or a message from the official support chat), and helps that person turn the need into an ordinary blood request [00 §2.2 Blood request]: the platform moderator prepares a pre-fill and gives a completion code, and the family submits the request themselves through REQ-01 or the BOT-05 chat dialog, with their own verified number, attestation and consent, into the responsible centre's moderation (MOD-01). A family that cannot complete online is handed to its centre, which can create a desk-originated request by phone (MOD-06). Nothing from an outside post is ever published, sent to donors or turned into a request without the family's own submission and the centre's approval. People who forwarded the post receive one outcome message, with the official card to share instead of the post once the need is an approved request. Reference platforms: DonorUA's coordination staff monitor social media (YouScan) for unmet needs and phone families and hospitals; DonorFu scraped Facebook groups and pushed posts straight to donors, which Bedonor deliberately does not do; the recirculated "plasma" requests fact-checked by the Deccan Herald and the fare scams around Bangladeshi blood pages show what unmoderated reposting produces (research: matching-platforms §2.5, §2.14, §2.16).

## 2. Goals and non-goals

- **Goals:**
  - G1 Speed: 90% of urgent items taken within `intake.triage_sla_urgent_minutes` of the first tip, counted in intake working hours; a first contact attempt on 90% of urgent items within twice that time.
  - G2 Conversion: at least 40% of items about a current need at a hospital in a region where request creation is enabled end `converted`, `linked_to_existing_request` or `handed_to_centre`; median time from first tip to request submission under 3 hours for urgent items.
  - G3 Quality: converted requests approved by centres at a rate within 10 percentage points of other REQ-01 requests of the same regions; fewer than 2% cancelled with an `invalid_or_fraud` reason [02 §3.3].
  - G4 Safety: no outside content published or sent to donors except through a request the family submitted and a centre approved; no automated message to a number taken from a post other than a completion code the person asked for; no item converted while it carries the scam signals of BR-16.
  - G5 Privacy: every capture deleted `intake.capture_retention_days` after its item ends (100% of the monthly audit sample); no capture opened by a role outside [00 §4.6 M46].
  - G6 Feedback: 95% of forwarders who kept updates on receive their outcome message within one hour of the event that triggers it (BR-31).
- **Non-goals** (owner in brackets):
  - Automatic monitoring or scraping of groups, channels or social networks (none at V2, OQ-4).
  - Posting in outside groups or channels or answering their authors there; Bedonor's own regional channels (NTF-06).
  - The request form, its checks, guest requests and claim links (REQ-01); the chat dialog (BOT-05); request management (REQ-03); public cards and share links (REQ-04); family invitations (REQ-05).
  - Centre moderation, rejection and transfer (MOD-01); after-hours escalation (MOD-07); desk-originated requests (MOD-06); department authoring and verification (HOS-03, HOS-02); the hospital directory and national routing (HOS-01, TRS-02).
  - Report triage, sanctions and appeals against decisions (TRS-01, USR-04, SAF-04); fraud case files, blocklists and look-alike monitoring (TRS-03); impersonation takedowns (SAF-01 BR-23); pattern detectors (SAF-01).
  - Verifying the medical need, which the centre does with the hospital (MOD-01); anything involving money (SAF-01 BR-1, BR-2); contacting donors who answered an outside post, and matching (RSP-01).

## 3. Users and roles

| Actor | What they do in TRS-05 | Matrix |
|---|---|---|
| `platform_moderator` [00 P10] | Enters posts, takes items, merges and splits them, links them to requests, contacts posters, prepares pre-fills and completion codes, hands over to centres, refers scams and impersonation, ends and reopens items | [00 §4.6 M46] full; M44 to read requests nationally |
| `platform_admin` [00 P9] | Reads the queue summary and the dashboard, without capture content, numbers or contact logs; receives breach Tasks; keeps parameters, the keyword list, the feature flag and the kill switch | M46 read; M51 |
| `compliance_officer` | Approves the call script and notices (PRA-01); records the legal basis before enablement (BR-33); audits; answers data-subject requests about intake data | M46 read; M56, M57, M58 |
| `support_agent` | Passes posts received in the support chat into intake (BR-7); never sees items | M46 none; M42 |
| Forwarder (proposed glossary term, OQ-13): any person who started the official bot, as `guest` or account holder | Forwards or pastes a post, answers two optional questions, receives the acknowledgement and one outcome message | Own tips only |
| Poster (proposed glossary term): the person whose number or Telegram username appears in the post | Family member, reposter, volunteer or hospital department; holds no role until they submit a request and become `requester` | — |
| `requester`, `guest` [00 role requester] | The family member who submits the converted request through REQ-01 or BOT-05 | [00 §4.6 M03] own |
| `centre_moderator`, `centre_registrar` [00 P6] | Moderate the converted request with its intake marker (MOD-01); work handover Tasks (MOD-06); never see the intake queue | M29, M30; M46 none |
| `hospital_dept_user` | May be referred to HOS-03 when a post comes from its department | M03 own |
| `system` | Parses, groups, matches, keeps clocks, ends items on submission or expiry, sends acknowledgements and outcome messages | — |

`regional_coordinator`, `super_admin`, `platform_analyst` and every centre role other than those named have no rights here; analysts see suppressed aggregates through ANA-02 ([00 §4.7 SG-11]). Personas: [00 P3] (the relative who posts in groups), [00 P10], [00 P1] and [00 P2] (donors who see posts and forward them), [00 P6] (receives the converted request).

## 4. User stories

1. As a student donor who sees "qon kerak" in my university group [00 P1], I want to forward it to Bedonor in two taps, so that the family gets help through a checked channel instead of calls from strangers.
2. As a relative who posted in five groups last night [00 P3], I want a call from an official Bedonor number that explains in my language that finding donors through the centre is free, and a code that opens the form already filled with what I said, so that I finish in minutes.
3. As the same relative without a smartphone, I want the centre to call me and create the request with me, so that I am not left out.
4. As a platform moderator [00 P10], I want one item per need however many people forward it, with its age, money signals and any Bedonor request that already exists, so that I never call a family twice or revive a fraud.
5. As a platform moderator, I want a script with the privacy notice and outcome buttons, so that every call is polite, lawful and logged.
6. As a centre moderator [00 P6], I want to know that a request came through intake and what was learned on the call, without the raw post, so that I verify it like any other request.
7. As a forwarder, I want to hear once what happened and get the official card to share instead of the post.
8. As a family member who does not want calls, I want to say so once and never be called again about it.
9. Unhappy path: as a platform moderator facing a post that asks for money by card "for donors' transport", I want to refer it rather than call.
10. Unhappy path: as a platform moderator who reaches a number that now belongs to someone else, I want to end the attempt without revealing anything about the post.
11. Unhappy path: as a relative whose father has died, I want the call to end gently and nothing more to reach me.

## 5. How it works

### 5.1 Entry points

- Official donor bot (BOT-01): forwarding a message from any chat; pasting the text or link of a post or sending screenshots; the menu item "Send a blood request I saw elsewhere" in the guest and linked menus (BOT-01 owns the menus).
- Admin Portal › Trust › Outside requests (S1): "New capture" for a post a platform moderator saw; items, breach Tasks and handover confirmations, with a Telegram notice when the staff member's chat is linked (NTF-01).
- Support inbox (USR-06): "Pass to outside requests" on a message that carries a post.
- For posters: the completion code typed in the bot after "I have a code", its bot link, or the web link in the SMS sent at the poster's request (BR-25).
- For centres: the intake marker in the MOD-01 inbox and handover Tasks in the MOD-06 queue.

### 5.2 Main flow

A post forwarded by donors and converted by the family:

1. A donor forwards a "qon kerak" post from a Telegram group to the bot. The bot recognises a forward (BR-2) and shows B1. The donor taps "Yes, send it to Bedonor", answers or skips the two questions of B2 (BR-3) and receives the acknowledgement B3 (BR-6).
2. The system stores the tip (BR-8), extracts proposals (numbers, group, component, units, hospital, dates, money signals; BR-9), attaches the tip to an open item about the same post or need or opens a new item (BR-10), runs the request match (BR-11) and sets urgency and the due time (BR-13).
3. A platform moderator presses "Take next" (BR-14). S2 shows the tips with their origin and posting time, the flags, the proposals and the matches. No Bedonor request matches; the hospital is in a region where request creation is enabled; nothing points to money or impersonation (BR-15 to BR-18).
4. Inside the call window the platform moderator presses "Call" on the number in the post; the dialler calls from an official number of the platform operator (BR-19, BR-20). S3 shows the script: who is calling and why, the privacy notice, that finding donors through Bedonor is free and that Bedonor never asks for money; then whether the need is current and whether the person is family (BR-21, BR-22).
5. The relative confirms the need and wants to post. The platform moderator agrees the hospital, component, group, units and needed-by with them, saves the pre-fill (BR-24) and issues a completion code bound to the number reached, reads it out with the bot's handle and, as the relative asks, sends it once by SMS (BR-25). The item moves to `pending_poster`.
6. The relative opens the code in the bot and proves the number; the REQ-01 form opens in the mini app (or the BOT-05 dialog in chat) with the pre-filled answers marked "From your call". They add the patient's name for the centre, the age band, relationship, basis, attestation and consents, and submit. `request: draft → pending_moderation` [02 §3.1] runs under every REQ-01 rule, with the marker `external_intake` (BR-26). The item ends `converted`.
7. The responsible centre moderates the request in MOD-01 like any other, seeing the intake summary (BR-27). On approval (`request: pending_moderation → active`) the card becomes public (REQ-04).
8. Every forwarder who kept updates on receives one message with the public card and a suggestion to share it instead of the post (BR-31).

### 5.3 Alternative flows

- **A. The family's own post.** "It's my own request" on B1 opens REQ-01 or the BOT-05 dialog with the parsed proposals; no item is created (BR-4).
- **B. Already on Bedonor.** A live request for the same need matches; the platform moderator links the item; the request gets `seen_outside`; forwarders receive the card once it is approved and public (BR-11, BR-12, BR-31).
- **C. No smartphone.** The family agrees to be called by the centre; the platform moderator hands over to the responsible centre (BR-28).
- **D. Department, reposter or minor.** A hospital department is referred to HOS-03; a reposter is asked to pass Bedonor's link to the family; a minor gets REQ-01's pointers to an adult relative and the centre (BR-22, BR-28).
- **E. No answer, refusal, need ended, patient died.** Attempts and callbacks (BR-20), then `poster_unreachable`, `poster_declined`, `no_longer_needed` or `patient_died` (BR-30), the last with the compassionate rule.
- **F. Money, scam or impersonation.** Referral to TRS-03, or a `report` item about an impersonating channel or bot (BR-16, BR-17).
- **G. Old post.** Flagged "possibly old"; the call only asks whether a need exists now (BR-18).
- **H. Out of scope.** Not a patient's need, outside Uzbekistan, region not enabled (the serving centre's phone is given on the call), or no contact route (BR-15).
- **I. Staff capture and support pass-through** (BR-7).
- **J. Duplicates and multi-patient posts:** attach, merge and split (BR-10).
- **K. Completion not done in time:** a follow-up call and a new code, or `poster_did_not_complete` (BR-29).
- **L. Item ended in error:** reopened within `intake.reopen_window_hours` (BR-30).

### 5.4 States and transitions

TRS-05 owns no machine and adds no state or transition ([00 §5.5] RF-3); `02-lifecycles` has no machine for intake items. An item carries a work status, an operational attribute like a Task, not a lifecycle state; OQ-1 offers the values below to the owner of `02-lifecycles` as a machine `external_intake`, as GMA-08 does for its queue. `pending_poster` uses the `pending_*` meaning of [02 §1.2]; `new`, `in_review` and `done` are work-queue words, as in GMA-08.

| Work status | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `new` | In the pool: created, released, lapsed, reopened, or waiting for a scheduled callback time | → `in_review` (taken); → `done` (merged, unworked expiry) | `platform_moderator`; `system` | Due time runs from the first tip (BR-13) |
| `in_review` | Assigned to one platform moderator for triage and contact | → `new` (released, idle lapse, role ended, callback scheduled); → `pending_poster` (code issued); → `done` (ended by the platform moderator, or `converted` when a still-valid code is used during a follow-up) | `platform_moderator`; `system` | — |
| `pending_poster` | A completion code is valid and waits for the family; the item is unassigned | → `done` with `converted` (submission); → `in_review` (taken for a follow-up while the code is valid); → `new` (code expired with attempts left and the needed-by ahead); → `done` with `poster_did_not_complete` (otherwise) | `system`; `platform_moderator` | Completion clock (BR-25, BR-29) |
| `done` | Ended with exactly one outcome code (BR-30) | → `new` by reopening within `intake.reopen_window_hours`, never after `converted`, `patient_died`, `suspected_scam` or `impersonation` | `platform_moderator`; `system` | Outcome messages (BR-31); retention clock (BR-35) |

Machines TRS-05 touches, all owned elsewhere:

| State or transition | When | Who/what triggers | Side effects |
|---|---|---|---|
| `request: draft → pending_moderation` [02 §3.1] | The family submits through the completion code | `requester` or `guest` (REQ-01) | REQ-01 BR-27; marker `external_intake`; item `done` with `converted` |
| `request.active`, `request.partially_covered`, `request.covered`, `request.rejected`, `request.cancelled`, `request.expired`, flag `request.hidden_from_public` (read) | Outcome messages wait for approval and fall back to the neutral wording (BR-31) | MOD-01, SHD-04 | — |
| Live request states and ended requests (read) [02 §3.4] invariant 7 | Matching and linking (BR-11, BR-12) | `system` | Marker `seen_outside` on link |
| New `report` item in `report.pending_review` [02 §13.1] | Impersonation referral (BR-17) | `platform_moderator`, source "referral by staff", code `impersonation` | Worked under SAF-01 BR-23 and TRS-01 |
| `account.suspended`, `account.banned` [02 §10.1] (read) | Forwarders with these states cannot tip (BR-5) | — | — |

### 5.5 Screens and key UI elements

Admin Portal:

- **S1 Outside requests.** Tabs "To triage", "Mine", "Scheduled callbacks", "Waiting for the family", "Recently ended"; search by item reference, number, username or request code with a purpose prompt (platform moderators and `compliance_officer`). Columns: reference ("IN-" and six characters), urgency, flags (possibly old, money signal, impersonation signal, possible match, do not contact), region and hospital as confirmed or proposed, component, tips, first tip time, due time (amber in its last quarter, red when breached). Actions: "Take next", "Take", "New capture". `platform_admin` sees the same list without hospital names, numbers or text. Empty: "Nothing to triage." Error: "The queue could not load. Nothing was lost." with "Try again".
- **S2 Item.** Left: the tips, with text (card and account numbers masked), images in a viewer without download, origin, posting time, where seen and whether the forwarder knows the family, never the forwarder's name or number. Middle: proposals with "Confirm"; the confirmed facts (hospital picker from HOS-01, department, need type, component, patient's group, amount, needed-by, urgency); the responsible centre and whether request creation is enabled there. Right: matches with request code, state, centre and submission time and "Link"; numbers and usernames with "Call" and "Message from support chat"; the contact log; actions "Issue completion code", "Hand over to centre", "Refer to department", "Refer as suspected scam", "Report impersonation", "Merge", "Split", "End", "Release", "Recuse". Every change saves; "This is no longer possible" appears when the item changed underneath ([02 §1.6] R-4).
- **S3 Call panel.** Opens with "Call": the script in the chosen language with the privacy notice first, the questions as a checklist, the outcome picker (`intake_contact`), "Call back at", "Do not contact again" and a note.
- **S4 Completion code.** Pre-fill review, bound number (masked), validity, the code in large spaced characters for reading aloud with the bot's handle, and "Send by SMS", enabled only when "The person asked for an SMS" is ticked during or right after a connected call.
- **S5 Handover.** Responsible centre, given name and number of the family member, confirmed facts, urgency, best time to call, note, and a preview of the centre Task.
- **S6 Intake dashboard** (`platform_moderator`, `platform_admin`). Tips and items per day, items by work status, breaches, the funnel from tip to approval, median times, outcomes by region and source, top public source channels, muted chats.

Bot, for forwarders:

- **B1** "Is this a request for blood donors that you saw somewhere else?" with "Yes, send it to Bedonor", "It's my own request", "No".
- **B2** "Where did you see it?" (Telegram group or channel, Facebook, Instagram, someone I know, other) and "Do you know the family?" (yes, no), each with "Skip".
- **B3** Acknowledgement (BR-6) with "Don't send me updates"; with the REQ-01 link when the forwarder knows the family.
- **B4** Outcome message (BR-31). **B5** Daily limit, mute and switch messages (BR-5, BR-33).

For posters:

- **C1 Completion.** "Someone from Bedonor's team prepared your request. Check each answer before you send it." Number proof, then REQ-01 S1 to S9 (or the BOT-05 dialog) with pre-filled answers marked "From your call".
- **C2 Code refusals.** Another number, expired, used or voided (BR-26), each with "Request blood for a patient".

Channel matrix for the steps outside the Admin Portal, in the format of [00 §5.2], at V2:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: send a post seen elsewhere | None (forward it in Telegram) | Complete | None | None | None |
| Acknowledgement and outcome | None | Notify | None | None | None |
| Identification of the poster | Complete (sign-in, or REQ-01's guest code) | Complete (linked chat; own contact plus one-time code, BOT-01 BR-8) | Complete (launch data or guest code) | Notify (one-time code; the completion code on request) | Assisted (after handover, MOD-06) |
| Complete the pre-filled request | Complete | Complete (BOT-05 dialog) or Handoff → mini app | Complete | None | Assisted (desk-originated request by phone, MOD-06) |
| Recovery: code expired, used or for another number | Complete (start a new request) | Complete (neutral reply and new-request button) | Complete | None | Assisted |

## 6. Business rules

**Capture**

- **BR-1 Tips.** A tip is one outside post submitted to Bedonor: a message forwarded to the official bot; text or a link pasted there; up to `intake.max_images_per_tip` screenshots sent together; a post entered by a platform moderator in S1; or a post passed from the support chat (USR-06). A message carrying a Bedonor request code or share link is not a tip: the bot resolves the code (BOT-01 BR-26, BR-27) and shows the card or its unavailable state. Tips are accepted only while BR-33's flag and kill switch allow.
- **BR-2 Recognition in the bot.** Before BOT-01 BR-28 answers free text with the menu, the bot shows B1 for a forwarded message of any kind, and for pasted text, a link or a photo outside any dialog step when the text matches the intake keyword list (normalised by LOC-02 across scripts, apostrophe forms and look-alike letters) or contains both a phone number and a group notation that SHD-03 BR-21 recognises. Inside another feature's dialog step B1 never appears. "No" returns to the menu and stores nothing.
- **BR-3 Questions to the forwarder.** After "Yes", B2 asks only where the post was seen and whether the forwarder knows the family, both skippable. Bedonor never asks a forwarder for the patient's details, the family's number or anything else about the post, and never asks them to contact the family.
- **BR-4 The family's own post.** "It's my own request" opens REQ-01 in the mini app (BOT-04), or the BOT-05 dialog when the person chooses "Answer in chat", with the BR-9 proposals for the fields BR-24 allows, marked "From your post". No item is created and every REQ-01 rule applies.
- **BR-5 Who may tip.** Any chat that started the bot, linked or not. A linked account in `account.suspended` or `account.banned` [02 §10.1] sees its account notice and nothing is stored; a chat whose account phone or device is on a blocklist [00 §2.14 Blocklist] (SAF-03, TRS-03) sees B3 and nothing is stored. A chat sends at most `intake.max_tips_per_chat_day` tips per Asia/Tashkent day ([01 §1.4] R-DATE-01); further tips get B5 "We can take more posts from you tomorrow". When `intake.junk_mute_threshold_count` of a chat's tips end `not_a_patient_request` with the junk tick within `intake.junk_window_days`, B1 stops appearing for that chat for `intake.tip_mute_days` and its forwards get the menu. SAF-03 may throttle earlier.
- **BR-6 Acknowledgement.** At once, B3: "Thank you. Bedonor's team will check this post. Nothing is published until a blood centre checks it. Never send money to anyone for blood donation." Outside intake working hours (`intake.working_start_time` to `intake.working_end_time`) it adds when the team starts. When the forwarder knows the family it adds: "If you are in touch with the family, send them this link so they can post the request on Bedonor themselves" with the REQ-01 start link. B3 carries the link to the privacy notice (PRA-01) and the "Don't send me updates" button, and reads the same whatever happens next (BR-5).
- **BR-7 Staff capture.** A platform moderator creates an item in S1 with the source (`telegram_group`, `telegram_channel`, `facebook`, `instagram`, `other`), an optional link, the post text (20 to 4,000 characters) or up to `intake.max_images_per_tip` images or both, the posting time when known and where it was seen. A support agent's "Pass to outside requests" creates a tip with source `support_chat` from the message; the agent sees "Passed" and never the item. Both run BR-9 to BR-11.
- **BR-8 What is stored.** Per tip: the text (up to 4,000 characters), images (metadata removed, malware-checked, at most 10 MB each), the origin as Telegram provides it (channel or public group title and username, message link, original posting time, the author's public username, or "hidden"; to confirm at integration, OPS-03), the B2 answers, the updates choice and the forwarder's chat or account reference. Nothing else from the forwarder's chat is read. Card, bank-account and wallet numbers are masked to their last four digits in every view; the full text opens only in the evidence view, which writes an audit entry ([00 §4.7 SG-13]). Captures are visible only under BR-36, never published, never shown to centres, donors or forwarders, and deleted under BR-35.

**Items, grouping and matching**

- **BR-9 Proposals.** From text only, never from images, the system extracts: phone numbers normalised to E.164 (ACC-01 BR-2, landlines kept), Telegram usernames, group notations (SHD-03 BR-21), component words, unit counts ("3 doza"), hospital names matched against HOS-01 in any script (LOC-02), region and city names (SHD-01), dates and day words ("bugun", "ertaga", "сегодня", "завтра") read in Asia/Tashkent, and the money category of SAF-01 BR-3 with card numbers and payment links. A proposal is used only after a platform moderator confirms it; values read from images are typed by the platform moderator.
- **BR-10 Items, attaching, merging and splitting.** An item is one outside need: one patient, hospital and component. A new tip attaches to an open item with the same Telegram origin message, the same normalised text, or the same number with the same proposed hospital and component within `intake.attach_window_days`. A tip matching an item that ended within that window attaches to it and receives that item's outcome message (BR-31) without new work, unless the item ended `poster_unreachable`, `poster_did_not_complete`, `expired_unworked` or `insufficient_information`, in which case a new item opens marked "Seen before" with a link to the old one. Otherwise a new item opens. S2 lists open items as "Possibly the same need" when they share a number or their texts meet SAF-01 BR-26's similarity test with its `pattern.cloned_story_*` parameters. "Merge" moves every tip to the surviving item and ends the other `merged_into_other_item`; "Split" copies a tip that describes several patients into new items, one per need. The number of tips never changes priority.
- **BR-11 Matching with Bedonor requests.** When an item opens, when a tip attaches and when S2 opens, the system lists requests that match: a number in the post equal to the verified number of the request's requester or guest submitter, or to its contact person's number; the same hospital and component with a patient name in the post equal to the request's patient name for the centre after LOC-02 normalisation; or post text meeting SAF-01 BR-26's similarity test against the request's message to donors. Requests in live states [02 §3.4] invariant 7, and requests that reached an end state within `intake.request_lookback_days`, are searched. Matches appear only in S2, for platform moderators acting under [00 §4.6 M44], with request code, state, centre and submission time; S1, S6 and every message show no patient name.
- **BR-12 Linking by the state of the match.** "Link" needs the platform moderator to confirm the same patient, hospital and component. (a) A live request: the item ends `linked_to_existing_request`, the request gains the marker `seen_outside` (first tip time and tip count, shown to its centre moderators in MOD-01), and nobody is called. (b) A request in `request.cancelled` with `fraud_or_scam` or `impersonation`, the CFG-07 codes of the `invalid_or_fraud` group [02 §3.3]: handled as BR-16's scam referral and never converted. (c) A request in `request.rejected`: linked as (a) without contact, since its requester holds the resubmission and appeal-against-a-decision routes [02 §3.1]. (d) A request that ended with `patient_died` or `withdrawn_patient_died`, or with `patient_withdrew_consent` or `requester_account_closed` (CFG-07, [02 §3.3]): the item ends at once without contact, with `patient_died` for the first two and `poster_declined` for the others. (e) Any other ended request (`request.fulfilled`, `request.expired`, other closures and cancellations): no link; the item is worked as possibly old (BR-18).

**Triage**

- **BR-13 Urgency, order and SLA.** An item is urgent when its confirmed (otherwise proposed) needed-by falls within `request.urgent_window_hours` (REQ-01) of now, or its text carries an urgency word of the keyword list; a platform moderator may change it. "Take next" offers urgent items first, then the earliest first tip, skipping items whose callback time is still ahead. The due time is the first tip plus `intake.triage_sla_urgent_minutes` or `intake.triage_sla_standard_hours`, counted only within intake working hours, every day including public holidays. At the due time without a take, the platform moderators on shift and the on-duty `platform_admin` get a breach Task. An item still `new` `intake.unworked_expiry_days` after its last tip ends `expired_unworked` and counts as a breach.
- **BR-14 Taking and segregation.** "Take next" and "Take" assign an item to one platform moderator only; "Assign to" names a colleague, who is told. The item returns to `new` after `intake.assignment_idle_minutes` without activity, at once when the assignee's role assignment stops being usable ([00 §4.7 SG-6]), and on "Release". Nobody works an item in which they are a forwarder (refused automatically), the poster or a relative of the patient (declared with "Recuse"), and nobody is offered an item they recused from ([00 §4.7 SG-2]).
- **BR-15 Scope checks before contact.** The platform moderator ends the item without contact as: `not_a_patient_request` for a centre's shortage appeal, a mobile-session notice, a paid-plasma advertisement or any unrelated post (with the junk tick for spam), and S2 suggests it when the origin or a number belongs to a centre or site (ONB-02); `outside_uzbekistan` for a hospital abroad; `insufficient_information` when there is no number, no username and no match. When request creation is not enabled for the hospital's region (CFG-06; REQ-01 BR-3), the platform moderator may call only to give the serving centre's phone from the registry (HOS-01) and then ends the item `region_not_enabled`. A hospital missing from HOS-01 is routed by district as REQ-01 BR-5 does; when routing returns no centre, TRS-02 gets a Task to fix the directory and the platform moderator gives the family the phone of the region's station from the registry (CTR-01).
- **BR-16 Money and scam signals.** When a capture asks for money, a card transfer or "transport money" in connection with donors or blood, or offers or seeks paid donors (SAF-01 BR-3), nobody is called: the item ends `suspected_scam` and its numbers, masked card numbers, texts and origins go to TRS-03 as a case input with the evidence view. When a post asks for donors and separately collects money for treatment, contact is allowed: the script says that Bedonor only helps find donors through the centre and never handles money, no card number is ever copied anywhere, and the converted request carries the marker `money_in_source` for the centre moderator. A platform moderator may refer any item to TRS-03 at any point; a referral never names anyone to forwarders (BR-31).
- **BR-17 Impersonation.** When a post, its channel or bot, or a number in it presents itself as Bedonor, a centre, a hospital or the Ministry, the platform moderator opens a `report` item [02 §13.1] with code `impersonation` whose subject is that channel, bot or post, handled under SAF-01 BR-23 (Telegram's report, the takedown escalation, a CNT-02 warning, a Task to an impersonated centre). The item ends `impersonation`; a family's real need found in the same post is worked as a separate item.
- **BR-18 Possibly old posts.** An item is flagged "possibly old" when its original posting time is more than `intake.stale_post_days` before the first tip, its proposed needed-by has passed, or BR-12 (e) applies. The call then asks only whether a need exists now, and no proposal is pre-filled unless the person states it again on the call.

**Contact**

- **BR-19 Contact routes.** Only two: (a) a call through the in-app dialler (OUT-02; [00 §2.12 Minimum disclosure]) from an official number of the platform operator listed on the "Safety and scams" page (SAF-01 BR-8, BR-22), to a number published in the post, or in the original post a reposter points to (BR-22); (b) a message from the official support chat (USR-06) to a Telegram username in the post or its origin, when there is no number or the calls failed. Never: SMS, bot or Telegram Gateway messages to a number from a post, except the completion code the person asks for (BR-25); a personal phone or account; telling anyone who forwarded the post. Each attempt writes a contact log entry with time, route, masked destination, outcome (`intake_contact`), language and note; a call cannot be closed in S3 without an outcome.
- **BR-20 Call window, attempts and callbacks.** Calls are placed between `intake.call_window_start_time` and `intake.call_window_end_time` Asia/Tashkent; an urgent item may be called outside the window only when its post was published less than `intake.urgent_fresh_post_hours` earlier. At most `intake.max_contact_attempts` unanswered attempts per item, spaced by `intake.retry_interval_urgent_minutes` or `intake.retry_interval_standard_hours`; then the item ends `poster_unreachable`. "Call back at TIME", inside the window, returns the item to `new` with that time, and it reappears in "Take next" then. An answer "this is not my post" (`wrong_person`) ends attempts on that number for the item, and nothing about the post is said ([03 U5]).
- **BR-21 Script and what is never asked.** Every call and support-chat message follows the approved script (PRA-01, proposed key `script.intake_call`) in uz-Latn, uz-Cyrl or ru: the caller's given name and "Bedonor, the national blood-donation platform", the official handle, and that the number can be checked on the "Safety and scams" page; the privacy notice (Bedonor saw the post the person published, uses the number only for this call and this request, and will not call again if asked); that finding donors through Bedonor is free, that the hospital treats the patient whether or not donors come (REQ-01 BR-28) and that Bedonor never asks for money. The platform moderator then asks whether the need is current, whether the person is family and whether they want to post on Bedonor. Never: asking for a one-time code, a PINFL or document number, money or a diagnosis (SAF-01 BR-4; Health Law 265-I Art. 45); promising donors, or that donated blood goes to the patient ([00 §2.2 Directed donation]; [00 §5.6] WR-10); asking the person to continue anywhere but the official bot, the official website or the centre.
- **BR-22 Who receives a code.** Only a person who may submit under REQ-01 BR-1, BR-2 and BR-18: the patient, a relative or legal representative, or a person the patient authorises (`patient_consent`). A reposter or volunteer who is not family is asked where the original post came from and to pass on the REQ-01 link; the platform moderator may call a number published in that original post but never asks for or records any other number; the item ends `passed_on_by_reposter` when the reposter agrees. A minor's contact is logged `reached_minor`, which never allows a code, and the minor gets REQ-01 BR-2's pointers (an adult relative, the centre's phone, the desk). A hospital department number leads to BR-28's referral. Nobody submits, consents or attests for the family ([00 §4.7 SG-9]): when asked to "just post it", the platform moderator offers the code or the handover.
- **BR-23 Do not contact.** "Do not contact again" puts the number or username on the intake do-not-contact list for `intake.do_not_contact_days`; every item showing it carries the flag and "Call" and "Message from support chat" are refused for it. The person may ask support (USR-06) to remove the entry. The list affects nothing outside TRS-05, and a centre's do-not-contact setting (DNR-09 BR-24) does not affect it.

**Conversion**

- **BR-24 Pre-fill.** Only these fields, each stated by the person on the call: hospital (HOS-01 entry, or region, district and name as REQ-01 BR-5), department, need type, component, patient's group, amount and its unit, needed-by date and time, urgency, search-until. Never pre-filled: the patient's name for the centre, age band, display mode, photo, public-board choice, relationship, basis, patient's phone, contact person, message to donors, requisition, attestation and consents (REQ-01 BR-15 to BR-22). When the form opens, a value that fails REQ-01's checks at that moment (a past needed-by, a region no longer enabled, an inactive hospital) is left empty with "Please check this answer". The pre-fill is deleted when its code is used, voided or expires.
- **BR-25 Completion code.** "Issue completion code" needs a confirmed hospital and component and a logged contact outcome `reached_family` or `agreed_to_post` in this item. The code is a short code [00 §2.11 Short code] of a new code family in BOT-01 BR-36's registry (prefix X proposed, OQ-5), single-use, carrying no personal data, valid for `intake.completion_window_hours` (urgent items: `intake.completion_window_urgent_hours`), and bound to one mobile number: the number reached, or a mobile number the reached person gives on the call for the relative who will fill the form, recorded in the contact log, once per code. A landline is never bound. The platform moderator reads the code out with the bot's handle; when the person asks, it is also sent once by SMS to the bound number (+998, or a country ACC-01 allowlists for SMS) or written in the support-chat conversation. Issuing a code moves the item to `pending_poster` and unassigns it; a new code for the item voids the previous one.
- **BR-26 Completion.** Opening the code (bot "I have a code", its bot link, or the SMS web link) first asks the person to prove the bound number under ACC-01: an account or linked chat whose verified number is the bound number, otherwise sign-in or REQ-01's guest code (`guest_request`) on that number. A different number gets C2 "This code was given for another phone number. Ask the person from Bedonor who called you, or start a new request" and no pre-fill. Then REQ-01 (mini app or web) or the BOT-05 dialog opens with the pre-fill marked "From your call", and every REQ-01 rule applies unchanged: routing, live-request limit, duplicates, text checks, guest claim and refusals. On "Submit", REQ-01 BR-27 performs `request: draft → pending_moderation` with the marker `external_intake` naming the item, and the item ends `converted`. A code opened after use, voiding or expiry, or after the item ended, gets C2 "This code is no longer valid" with "Request blood for a patient" (REQ-01 without pre-fill). A refusal by REQ-01 leaves the item in `pending_poster` and the code valid until its window ends. A request the person submits without the code is not linked automatically; BR-11 shows it as a match.
- **BR-27 What the centre sees.** In MOD-01 the marker `external_intake` shows "Came through Bedonor's outside-request team", the source (Telegram, Facebook, Instagram, support chat, other), the first tip time, the number of tips, the contact outcome, the platform moderator's display name and note (up to 500 characters, no diagnosis, checked by SAF-05's patterns), and `money_in_source` when set. The centre never sees the capture, images, forwarders or contact log. A converted request is moderated like any other: SLA classes and escalation (MOD-07) apply, nothing is approved on creation (`OD-07` default), and the platform moderator who worked the item is never the one who approves it as the last after-hours step (`OD-06` default; [00 §4.7 SG-2] extension, OQ-10).
- **BR-28 Handover and department referral.** When the family cannot complete online and agrees on the call to be called by the centre, "Hand over to centre" creates a Task in the MOD-06 queue of the responsible centre (routing as REQ-01 BR-6) for its `centre_moderator` and `centre_registrar` holders, with the family member's given name and number, the confirmed facts, urgency, the best time to call and the note, never the capture. The item ends `handed_to_centre`, and the platform moderator tells the family the centre's phone and hours. The centre decides whether to create a desk-originated request by phone [00 §2.2 Desk-originated request]. When the number belongs to a hospital department, the platform moderator tells the department, on the call, that a verified department posts through HOS-03 (HOS-02) and that otherwise the family can post on Bedonor, and ends the item `referred_to_department`.
- **BR-29 Completion not done.** When a code expires unused, the item returns to `new` for a follow-up call if attempts remain under `intake.max_contact_attempts` (follow-ups count) and the needed-by is still ahead; otherwise it ends `poster_did_not_complete`. No automated reminder is ever sent to the family.

**Ending and feedback**

- **BR-30 Outcomes and reopening.** Every item ends with exactly one code of the proposed CFG-07 family `intake_outcome` (staff labels; OQ-6): sys `converted`, `merged_into_other_item`, `expired_unworked`; dup `linked_to_existing_request`; ops `handed_to_centre`, `referred_to_department`, `passed_on_by_reposter`; pat `no_longer_needed`, `patient_died` (k); per `poster_declined`, `poster_unreachable`, `poster_did_not_complete`; scp `not_a_patient_request`, `outside_uzbekistan`, `region_not_enabled`; inf `insufficient_information`; frd `suspected_scam` (i), `impersonation` (i); oth `other`, with a note of 10 to 500 characters. When the family says the patient has died, the platform moderator offers condolences from the script, ends the call and the item with `patient_died`, and nothing more reaches the family. A platform moderator may reopen an item ended in error within `intake.reopen_window_hours`, except after `converted`, `patient_died`, `suspected_scam` or `impersonation`; reopening recalls nothing already sent.
- **BR-31 Outcome messages to forwarders.** Each tip whose chat kept updates on receives at most one outcome message, in the chat's language. (a) For `converted` and `linked_to_existing_request`: when the request is in `request.active`, `request.partially_covered` or `request.covered` without `request.hidden_from_public`, "The post you sent on DATE is now a Bedonor request. Share this link instead of the post:" with the public card (REQ-04); sent at linking when already so, otherwise at the first such moment within `intake.outcome_wait_days` of the item's end, following the surviving request after a merge (`duplicate_merged`); otherwise (b). (b) Every other outcome, or no qualifying state in time: "Thank you. Bedonor's team handled the post you sent. You can see open requests near you here:" with the public request board (PUB-04). No message gives a reason, a suspicion, the centre's decision or anything about the family. A tip that attaches after its item ended (BR-10) gets its message at once, by the request's state at that moment. Messages stop under the account cascades ([00 §5.1] MS-6) and never go by SMS.
- **BR-32 Anonymity.** The poster, the family, the centre and the requester never learn who forwarded a post, and forwarders learn nothing about the family beyond the public card. Staff see a forwarder only as "linked account" or "unlinked chat" with the B2 answers; the forwarder's identity opens only inside a TRS-03 case.

**Switches, purpose, retention and access**

- **BR-33 Switches and the legal gate.** The CFG-06 feature flag `external_intake` (national) enables the feature and may be turned on only after the `compliance_officer` has recorded the legal basis of section 10 in the PRV-04 register of processing with Legal's written opinion (OQ-2). The kill switch `external_intake_tips` stops B1 and the support pass-through, so that forwards get BOT-01 BR-28's menu, while staff capture, open items, valid codes and completions continue. Neither switch moves an item ([02 §1.6] R-7). Request creation per region (REQ-01 BR-3) applies at completion.
- **BR-34 Purpose limitation.** Intake data is used only to contact the poster about the post they published, link it to Bedonor requests, help the family post, hand over to the centre and detect scams. Numbers and usernames from posts never enter an audience, segment, call list or contact directory (NTF-05, OUT-01, OUT-02), are never used to register, match or identify anyone, and are never exported.
- **BR-35 Retention.** Tip texts, images, origins, forwarder references, proposals, confirmed facts and the contact log are deleted `intake.capture_retention_days` after the item ends; the pre-fill when its code is used, voided or expires; a do-not-contact entry at its end. Kept afterwards without personal data: item reference, work-status history, outcome, times, counts, source types and the link to a request. Evidence referred under BR-16 or BR-17 is copied into the TRS-03 case or the `report` item and follows their retention ([02 §13.1.3] `report.archive_after_days`). A legal hold postpones deletion (PRV-04). Markers on a request follow the request (`request.archive_after_days` [02 §3.5]).
- **BR-36 Access.** Under [00 §4.6 M46]: `platform_moderator` full; `platform_admin` reads S1 without text, numbers or hospital names, and S6; `compliance_officer` reads everything for audit, data-subject requests and incidents, behind a purpose prompt. Every opening of a capture, evidence view or contact log is audited (PRV-03). `support_agent` and every centre, hospital, regional and analyst role have no access.

**Parameters.** All are new, proposed for [02 §16.11] under [00 §5.5] RF-2 (OQ-7). They are seeded with the V2 release and changed by the role shown through CFG-03's change control, audited.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `intake.max_tips_per_chat_day` | 10 | `platform_admin`, with SAF-03 | BR-5 |
| `intake.junk_mute_threshold_count` | 3 | `platform_admin` | BR-5 |
| `intake.junk_window_days` | 30 | `platform_admin` | BR-5 |
| `intake.tip_mute_days` | 30 | `platform_admin` | BR-5 |
| `intake.max_images_per_tip` | 5 | `platform_admin` | BR-1, BR-7 |
| `intake.working_start_time`, `intake.working_end_time` | 08:00 and 22:00, every day | `platform_admin` | BR-6, BR-13 |
| `intake.attach_window_days` | 14 | `platform_admin` | BR-10 |
| `intake.request_lookback_days` | 30 | `platform_admin` | BR-11 |
| `intake.triage_sla_urgent_minutes` | 30, counted in intake working hours | `platform_admin` | BR-13 |
| `intake.triage_sla_standard_hours` | 8, counted in intake working hours | `platform_admin` | BR-13 |
| `intake.unworked_expiry_days` | 3 after the last tip | `platform_admin` | BR-13 |
| `intake.assignment_idle_minutes` | 30 | `platform_admin` | BR-14 |
| `intake.stale_post_days` | 10 | `platform_admin` | BR-18 |
| `intake.call_window_start_time`, `intake.call_window_end_time` | 09:00 and 21:00 | `platform_admin` with `compliance_officer` | BR-20 |
| `intake.urgent_fresh_post_hours` | 3 | `platform_admin` with `compliance_officer` | BR-20 |
| `intake.max_contact_attempts` | 3 | `platform_admin` | BR-20, BR-29 |
| `intake.retry_interval_urgent_minutes` | 30 | `platform_admin` | BR-20 |
| `intake.retry_interval_standard_hours` | 4 | `platform_admin` | BR-20 |
| `intake.do_not_contact_days` | 365 | `compliance_officer` | BR-23 |
| `intake.completion_window_hours` | 24 | `platform_admin` | BR-25 |
| `intake.completion_window_urgent_hours` | 6 | `platform_admin` | BR-25 |
| `intake.outcome_wait_days` | 3 | `platform_admin` | BR-31 |
| `intake.reopen_window_hours` | 72 | `platform_admin` | BR-30 |
| `intake.capture_retention_days` | 30 after the item ends | `compliance_officer` (PRV-04 schedule) | BR-35 |

Read, not owned: `request.urgent_window_hours` (REQ-01, proposed), `pattern.cloned_story_min_chars`, `pattern.cloned_story_min_similarity_percent` and `pattern.cloned_story_run_words` (SAF-01), `report.archive_after_days` [02 §16.11], `request.archive_after_days` [02 §16.1].

| Setting (not a parameter) | V2 seed | Who can change |
|---|---|---|
| Intake keyword list | "qon kerak", "donor kerak", "donorlar kerak", "shoshilinch", "кровь нужна", "нужна кровь", "нужны доноры", "донор нужен", "срочно", in both Uzbek Latin spellings and Uzbek Cyrillic, plus Karakalpak terms from LOC-04 | `platform_admin` |
| Call script, privacy notice, B3 and B4 texts | PRA-01 versions approved before enablement | `compliance_officer` |
| CFG-07 families `intake_outcome` and `intake_contact` | As BR-30 and section 7 | `platform_admin` by CFG-07 change set |
| Official numbers of the platform operator | CFG-05 official-handle list (SAF-01 BR-22) | `platform_admin` |
| Feature flag `external_intake`; kill switch `external_intake_tips` | Off; off | `platform_admin` (CFG-06), the flag only after BR-33's record |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Tip reference | System | System | — | Platform moderators |
| Tip source | Enum: `bot_forward`, `bot_paste`, `bot_image`, `staff_entry`, `support_chat` | System | — | Platform moderators; analytics |
| Forwarder | Chat or account reference | System (none for staff entry) | — | Personal; shown only as "linked account" or "unlinked chat" (BR-32) |
| Where seen | Enum: `telegram_group`, `telegram_channel`, `facebook`, `instagram`, `from_someone_i_know`, `other`, `not_answered` | No | — | Platform moderators |
| Knows the family | Enum: `yes`, `no`, `not_answered` | No | — | Platform moderators |
| Updates wanted | Yes or no, default yes | System | — | System |
| Origin | Type (`channel`, `public_group`, `user`, `hidden`), title, username, message link, original posting time | When Telegram provides it | As received | Personal when it is a person; platform moderators |
| Post text | Text 0-4,000 (staff entry 20-4,000) | Text or images | Card and account numbers masked in views | May hold third-party personal and health data; platform moderators, `compliance_officer` |
| Images | 0 to `intake.max_images_per_tip`; JPEG, PNG or HEIC, up to 10 MB each | Text or images | Metadata removed; malware check | As post text; viewed, never downloaded |
| Received at | Date-time, Asia/Tashkent | System | — | — |
| Item reference | "IN-" plus six characters | System | — | Staff |
| Work status; outcome; outcome note | Section 5.4 value; `intake_outcome` code; text 10-500 for `other` | System; outcome at the end | BR-30 | Staff; analytics |
| Urgency | `urgent`, `standard` | System, editable | BR-13 | Staff |
| Flags | `possibly_old`, `money_signal`, `impersonation_signal`, `possible_match`, `do_not_contact`, `seen_before` | System | — | Staff |
| Proposals | Numbers (E.164), usernames, group codes, components, units, hospital candidates, regions, dates, money matches | System | BR-9 | Platform moderators only |
| Confirmed facts | Hospital (HOS-01 reference, or region, district and name 3-120), department, need type, component, patient's group, amount and unit, needed-by, urgency, search-until | Before a code | REQ-01 BR-5 to BR-13 checks | Health-related: platform moderators; the family through C1; the centre only through the request |
| Assignment | Platform moderator, taken at, callback time | System | BR-14, BR-20 | Staff |
| Due time; breach | Date-time; yes or no | System | BR-13 | Staff |
| Contact log entry | Time; route `dialler_call` or `support_chat_message`; masked destination; outcome (`intake_contact`: `reached_family`, `reached_reposter`, `reached_department`, `reached_minor`, `wrong_person`, `no_answer`, `busy_or_unavailable`, `number_not_in_service`, `call_back_requested`, `declined`, `no_longer_needed`, `patient_died` (k), `agreed_to_post`, `agreed_to_centre_call`, `do_not_contact`); language; call duration; note up to 500 | One per attempt | Outcome required (BR-19) | Personal; platform moderators, `compliance_officer` |
| Completion code | Code; bound number (E.164 mobile); issued; valid until; delivery (`voice`, `sms`, `support_chat`); status (`valid`, `used`, `expired`, `voided`); resulting request | System | BR-25 | Number masked in views |
| Pre-fill | The BR-24 fields | With a code | BR-24 | The person who proves the bound number; platform moderators |
| Links | Matched request code, handover Task, `report` item, TRS-03 case, earlier item ("Seen before") | System | — | Staff |
| Do-not-contact entry | Number (E.164) or username; until | On request | BR-23 | Personal; platform moderators, `compliance_officer` |
| Request marker `external_intake` | Item reference, source, first tip time, tip count, contact outcome, platform moderator display name, note, `money_in_source` | Converted requests | Note checked by SAF-05 | Centre moderators of the request; platform moderators |
| Request marker `seen_outside` | First tip time, tip count | Linked requests | — | Centre moderators of the request; platform moderators |

The two markers are request data that MOD-01 reads, like REQ-01's markers, not flags of [02 §3.1] (OQ-6). Reference data: HOS-01 hospitals, departments and routing; SHD-01 regions and districts; SHD-03 groups, components and notation synonyms; SAF-01 BR-3 money category and SAF-05 patterns; the intake keyword list; CFG-07 families `intake_outcome` and `intake_contact` (proposed) and `report_reason`; PRA-01 script and notices; CFG-05 official handles and numbers; CFG-06 flag and switch; BOT-01's code registry; ONB-02 centre and site contacts.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | The same post forwarded by 150 donors within an hour | One item with 150 tips; one acknowledgement and at most one outcome message each; priority unchanged (BR-10, BR-31) |
| E-2 | The same need posted in different words in several groups | "Possibly the same need"; merge (BR-10) |
| E-3 | One post lists three patients | "Split" into three items (BR-10) |
| E-4 | Two platform moderators press "Take" at the same moment | The first commit wins; the other sees "This is no longer possible" ([02 §1.6] R-4) (BR-14) |
| E-5 | A forward of Bedonor's own card or regional-channel post | Resolved as a code; no tip (BR-1) |
| E-6 | Forward from a private group with a hidden author | Origin "hidden"; text and posting time kept when given (BR-8) |
| E-7 | Only a screenshot of a Facebook or Instagram post | No automatic reading; the platform moderator types what matters (BR-9) |
| E-8 | Russian text with "III+", "2 дозы" and a hospital abbreviation | Normalised proposals; hospital candidates from HOS-01 synonyms; nothing used until confirmed (BR-9) |
| E-9 | Uzbek post mixing old and 2026 Latin spellings or Cyrillic | Keyword list covers both alphabets and scripts ([03 U9]) (BR-2) |
| E-10 | The forwarder is the family itself | Alternative flow A (BR-4) |
| E-11 | The forwarder's account is suspended or banned | Account notice; nothing stored (BR-5) |
| E-12 | One chat floods the bot with unrelated forwards | Daily limit, then mute after junk endings (BR-5) |
| E-13 | A live Bedonor request already exists for this patient | Link; nobody is called; `seen_outside` for the centre (BR-12) |
| E-14 | The match was cancelled as `fraud_or_scam` and the post still circulates | Scam referral; never converted (BR-12, BR-16) |
| E-15 | The match was rejected by its centre | Linked without contact (BR-12) |
| E-16 | The match was closed with `patient_died` | Item ends `patient_died` at once; no call; forwarders get the neutral message (BR-12, BR-31) |
| E-17 | A post three weeks old is circulating again | "Possibly old"; the call asks only whether a need exists now (BR-18) |
| E-18 | Post asks for "transport money" for donors or gives a card for it | `suspected_scam`; no call; TRS-03 case input (BR-16) |
| E-19 | Post asks for donors and gives a card for treatment costs | Call allowed; `money_in_source` on the request; card never copied (BR-16) |
| E-20 | A channel named like Bedonor posts requests | `report` item with `impersonation` under SAF-01 BR-23 (BR-17) |
| E-21 | The number belongs to a centre (the centre's own shortage appeal) | Suggested and ended `not_a_patient_request` (BR-15) |
| E-22 | The number belongs to a hospital department | Department referral (BR-28) ([03 U14]) |
| E-23 | A reissued number: a stranger answers | `wrong_person`; nothing said about the post; other numbers tried (BR-20) ([03 U5]) |
| E-24 | Only a landline in the post | It may be called; the code is bound to a mobile number given on the call (BR-25) |
| E-25 | A number outside +998 | Called only if the dialler allows the destination (OUT-02); otherwise the support chat when a username exists; SMS only to an ACC-01 allowlisted country; else `poster_unreachable` (BR-19, BR-25) |
| E-26 | Urgent post published at 22:00, the platform moderator takes it at 22:30 | Call allowed within `intake.urgent_fresh_post_hours` (BR-20) |
| E-27 | The person asks to be called tomorrow at 10:00 | Callback scheduled; item in "Scheduled callbacks" (BR-20) |
| E-28 | The person refuses and asks never to be called | Do-not-contact entry; `poster_declined` (BR-23) |
| E-29 | The person says the patient has died | Condolences from the script; `patient_died`; nothing more to the family; neutral message to forwarders (BR-30, BR-31) |
| E-30 | The hospital covered the need from stock, or the patient was discharged | `no_longer_needed` (BR-30) |
| E-31 | A reposter answers and does not know the family's number | Asked to pass on the REQ-01 link; `passed_on_by_reposter` (BR-22) |
| E-32 | A 17-year-old posted for their mother | REQ-01 BR-2 pointers; handover if an adult relative agrees on a call (BR-22, BR-28) |
| E-33 | An elderly relative without a smartphone | Handover to the centre (BR-28) |
| E-34 | The person asks the platform moderator to post for them | Not possible; code or handover offered ([00 §4.7 SG-9]) (BR-22) |
| E-35 | The code is opened from another number, or forwarded to a stranger | C2; no pre-fill shown (BR-26) |
| E-36 | The code expires unused while the needed-by is still ahead | Follow-up call; a new code voids the old one (BR-29, BR-25) |
| E-37 | The family posts on Bedonor without the code | A normal request; it appears as a match and the platform moderator links it (BR-26, BR-11) |
| E-38 | REQ-01 refuses the completion (live-request limit, suspended account, region switched off, SAF-03) | Item stays `pending_poster`; code valid until its window ends; then BR-29 (BR-26) |
| E-39 | The pre-filled needed-by passed before the family opened the code | That answer left empty with "Please check this answer" (BR-24) |
| E-40 | A converted urgent request arrives at night | MOD-07 chain; the platform moderator who worked the item cannot be the approving last step (BR-27) |
| E-41 | The centre rejects the converted request, or approves it hidden from public | Item stays `converted`; forwarders get the neutral message after `intake.outcome_wait_days` (BR-31) |
| E-42 | The converted request is merged into another live request | Forwarders' card message follows the surviving request (BR-31) |
| E-43 | Kill switch turned on while items are open | No new tips; open work, codes and completions continue (BR-33) |
| E-44 | Tip at 02:00 when the team is off | Accepted; B3 says when the team starts; the SLA counts from then (BR-6, BR-13) |
| E-45 | Nobody takes an item for days | `expired_unworked`; counted as a breach (BR-13) |
| E-46 | Hospital not in the directory, or in a region where requests are not enabled | District routing and a TRS-02 Task; or the serving centre's phone and `region_not_enabled` (BR-15) |
| E-47 | The post shows the patient's name, diagnosis and photo | Never shown outside S2; the name is not pre-filled; deleted under BR-35 (BR-8, BR-24) |
| E-48 | The poster asks what Bedonor holds about them, or for deletion | Through support to the `compliance_officer`: search by number, export (PRA-02), deletion unless referred or on legal hold (BR-35, section 10) |
| E-49 | A platform moderator recognises the post of a relative | "Recuse" (BR-14) |
| E-50 | The forwarder blocked the bot before the outcome | NTF-01 records the failure; nothing else (BR-31) |
| E-51 | A family that ended `no_longer_needed` calls support the next day with a new need | Reopened within `intake.reopen_window_hours`, or REQ-01 directly (BR-30) |
| E-52 | Telegram changes what forward data it provides | Origin fields become "hidden"; recognition still works on the forward itself (BR-2, BR-8) |

**Offline and low-literacy** (for posters and forwarders, following [00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** The call itself needs none on the family's side; the family can finish later from the code within its window, or ask for the handover.
- **OL-2 No smartphone.** Handover to the centre, which creates a desk-originated request by phone or at the desk (MOD-06).
- **OL-3 Shared phone.** The SMS carries only the code, the link and the official domain; no health term, patient detail or hospital ([00 §5.1] MS-4); nothing else is ever sent to the number.
- **OL-4 Low literacy.** The call explains everything aloud; the form shows one question per screen with answers already in place; the centre fills gaps through `request.needs_changes` (REQ-01).
- **OL-5 Language and script.** Calls in Uzbek or Russian; scripts in uz-Latn, uz-Cyrl and ru; the form in the person's language, Karakalpak and donor English through LOC-04; SMS in GSM-7 Latin.
- **OL-6 Data cost.** Forwarding is text; B3 and B4 carry no images.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Tip acknowledgement (B3) | Tip accepted (BR-6) | The forwarder's chat | `public` | T | Bot | Immediate; fixed text, REQ-01 link when the forwarder knows the family; official-handle footer ([00 §5.1] MS-7) |
| Limit, mute or switch notice (B5) | BR-5, BR-33 | The forwarder's chat | `public` | T | Bot | Immediate; neutral |
| Outcome with card (B4 a) | BR-31 (a) | The forwarder's chat: linked, or the unlinked chat that sent the tip, as REQ-01 BR-30 does for guests | `personal` | T | Bot only | Once per tip; public card link; no reason or family detail; arrives silently in CFG-05 quiet hours |
| Neutral outcome (B4 b) | BR-31 (b) | As above | `personal` | T | Bot only | Once per tip; link to the public board |
| Completion code by SMS | The person's request on a connected call (BR-25) | The bound number | `personal` | T | SMS from the platform sender (CFG-05 BR-20), GSM-7 Latin unless the person asks for Cyrillic | Code, web link and official domain only (MS-4); an exception to MS-5 like the guest claim link, proposed to 00 §5.1 (OQ-3); paid by the platform (OPS-02) |
| Handover Task | BR-28 | The responsible centre's `centre_moderator` and `centre_registrar` holders | `personal` | T | Blood Center Portal Task; staff bot notice without details (ONB-06) | Details only in the portal; due in the centre's next moderation period, highlighted when urgent |
| Breach Task | BR-13 | Platform moderators on shift; the on-duty `platform_admin` | `personal` | T | Admin Portal Task; Telegram when the staff chat is linked (NTF-01) | Reference and due time only |
| Call to the poster (spoken, not a template) | BR-19, BR-20 | The poster | `personal` | T | Dialler call from an official number | Script approved in PRA-01; no health detail beyond the person's own post; logged in the item |
| Support-chat message to the poster (typed by a platform moderator, not a template) | BR-19, BR-25 | The poster's Telegram username | `personal` | T | Official support chat (USR-06) | Script text; may carry the completion code; logged in the item |

Messages about the request after submission are REQ-01's, MOD-01's and SHD-04's. The cascades of [02 §15] override every message here ([00 §5.1] MS-6).

- **Calls:** BOT-01 (B1 ahead of BR-28, the code family, code resolution, menus), BOT-04 and BOT-05 (completion), REQ-01 (form, checks, guest path), HOS-01, SHD-01, SHD-03, LOC-02 (parsing and matching), SAF-01 (money category, similarity test, impersonation flow), SAF-03 (throttles, blocklists), SAF-05 (patterns for notes), OUT-02 (dialler), USR-06 (support chat account, pass-through), TRS-02 (directory Tasks), TRS-03 (case inputs), SAF-02 and TRS-01 (`report` items), MOD-01 (markers), MOD-06 (handover Tasks), HOS-03 (referral), NTF-01, NTF-03, CFG-05, CFG-06, CFG-07, PRA-01, PRV-03, PRV-04, ANA-02 (events), OPS-03 (dialler and bot integrations).
- **Called by:** BOT-01 (forwards and pasted posts before its menu fallback), USR-06 (pass-through), REQ-01 and BOT-05 (completion through the code), MOD-01 (marker display).

## 10. Permissions and privacy

- **Who may do what.** BR-36 and section 3 ([00 §4.6 M46]). Platform moderators read matched requests under [00 §4.6 M44]. Nobody submits a request, gives consent or attests for the family; the platform moderator prepares only the pre-fill ([00 §4.7 SG-9]). Staff never act on intake items in which they are involved ([00 §4.7 SG-2]).
- **Data classes.** A capture may hold the poster's name and number, the patient's name, photo, group and hospital and sometimes a diagnosis. It is treated as health data (Personal Data Law ZRU-547 (2019) Art. 25) and, where it names a diagnosis, as covered by medical secrecy (Health Law 265-I Art. 45) for the whole of its life in TRS-05. Forwarder data is personal, never health data.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Forwarder's chat reference, B2 answers, updates choice (unlinked chat) | Steps taken at the person's own request (ZRU-547 Art. 18 per the research (unverified), as BOT-01 reads it for chat data before an account) | Platform operator (`OD-14` default) | Telegram |
| Forwarder's account reference (linked chat) | Ordinary-data consent of the account (ZRU-547 Art. 21; PRV-01 purpose `service`) | Platform operator | Telegram |
| Captured post: third-party personal data and health facts the poster published | Proposed: data the poster made public to find donors, processed only to contact the poster about that post, link it and detect scams (ZRU-547 Art. 18 per the research: public sources and legitimate interest) (unverified); whether this covers health data under ZRU-547 Arts. 21 and 25 is decided by Legal with the State Personalization Center, and the flag stays off until it is recorded (BR-33, OQ-2) | Platform operator | Telegram (forwarded content), hosting per `OD-14` |
| Contact log and call metadata | As the captured post | Platform operator | Telephony provider of the dialler, to be listed under `OD-14` (OQ-11) |
| Do-not-contact entry | The person's own request, kept only to honour it (ZRU-547 Art. 31 duties per the research (unverified)) | Platform operator | None |
| Completion SMS | The person's request on the call | Platform operator | SMS gateways |
| Pre-fill; the resulting request | Pre-fill as the captured post; the request on REQ-01's bases once submitted (the family's own consent and attestation, PRV-05; `OD-09` for the form of health-data consent) | Platform operator | As REQ-01 |
| Handover Task to the centre | The family member's oral request on the call, logged (ordinary data in any provable form, ZRU-547 Art. 21); centre staff act under PRA-03 agreements, read as processing rather than a transfer to a third party (PRV-01 OQ-8 default) | Platform operator; the centre for the desk-originated request it creates (MOD-06) | As MOD-06 |
| Scam and impersonation referrals | Scam prevention, PRV-01 purpose `identity_and_safety` (terms and the operator's duty, as SAF-01) | Platform operator | None |

- **Transparency.** The poster is told on the call who is calling, why, what is kept and how to object (BR-21). A poster who is never reached is never contacted, and their data is deleted under BR-35; whether a notice is still owed under ZRU-547 Art. 31 is part of OQ-2 (unverified).
- **Transfers abroad.** Telegram processes forwarded content outside Uzbekistan; as for BOT-01, legal decides under `OD-14` whether anything here counts as data that must stay in the country under ZRU-547 Art. 27-1 [03 §1] (unverified).
- **Data-subject requests.** The `compliance_officer` finds intake data by number or username behind a purpose prompt, exports it for an access request (PRA-02) and deletes it on request unless BR-35's referral or legal-hold exceptions apply.
- **Retention.** BR-35.
- **Audit** (PRV-03, [02 §1.6] R-2, channel "Admin Portal", "donor bot" or "support"): tip accepted or refused (source, reason; no content); item created, merged, split, taken, released, recused, reopened; every opening of a capture, evidence view or contact log; match shown and link made; each dialler call (start, duration, outcome) and support-chat message; pre-fill saved; code issued, sent, opened, used, voided or expired (masked number); handover and referrals; `report` item opened; outcome set; do-not-contact entries; switch changes; data-subject searches.

## 11. Localization and regional notes

- The keyword list, proposals and day words cover uz-Latn in the 1995 and 2026 spellings ([03 U9]), uz-Cyrl, ru and en, with Karakalpak terms once LOC-04 is live for posts from Qoraqalpog'iston Respublikasi; LOC-02 normalises scripts, apostrophe forms and look-alike letters [03 §8].
- Group notations and unit words follow SHD-03 per locale ("III+", "B(III) Rh+", "uchinchi musbat", "doza", "доза"); hospital names in Russian abbreviations or Uzbek forms match HOS-01 synonyms.
- Numbers are stored in E.164, displayed per [00 §5.6] WR-6 and masked in S1, logs and C2; landlines are valid for calls but never receive codes [03 §5].
- All times are Asia/Tashkent; dates DD.MM.YYYY; working hours and the call window apply on public holidays too ([00 §5.6] WR-7; [03 §9], [03 §10]).
- Calls start in the language of the post, Uzbek or Russian, and switch at the person's wish; scripts are approved in uz-Latn, uz-Cyrl and ru through LOC-03 and PRA-01; the language spoken is logged for follow-ups.
- Families are under stress and keep illness private [03 §13]: calls are calm and non-emotive ([00 §5.6] WR-10), never ask for a diagnosis and never promise donors. Some people prefer contact through family or female staff ([03 U15]); when the person asks, the callback is given to a female platform moderator on shift where one is available, noted on the callback.
- Region names follow [03 §3]; the responsible centre comes from HOS-01 routing and is never inferred from a regional capital.
- SMS is GSM-7 Latin with plain apostrophes unless the person asks for Cyrillic ([00 §5.1] MS-4, [03 §5]).

## 12. Analytics and success metrics

Events: `intake_tip_received` (source, where seen, knows the family, linked or not), `intake_tip_refused` (limit, mute, account state, switch), `intake_item_created` (urgency, flags, seen before), `intake_item_merged`, `intake_item_split`, `intake_item_taken` (minutes since the first tip), `intake_match_shown` (match kind), `intake_item_linked` (request state), `intake_contact_attempt` (route, outcome, language, minutes since the first tip), `intake_code_issued` (delivery), `intake_code_opened` (channel, number-proof result), `intake_converted` (minutes since the first tip), `intake_handover`, `intake_referred` (scam, impersonation, department), `intake_item_ended` (outcome, minutes), `intake_outcome_sent` (kind), `intake_reopened`. Joined with REQ-01, MOD-01 and MOD-03 events by the marker, they give approval and fulfilment.

KPIs: the goals of section 2; the funnel tip → item → contact attempt → family reached → code issued → submitted → approved → fulfilled; median times from first tip to take, first attempt, submission and approval (the inventory's time to approval); outcome mix by region and source; share of converted requests credited at least once (MOD-03) and their rejection codes; tips per item; share of forwarders with a donor account; do-not-contact requests per 100 calls; scam referrals and the share TRS-03 confirms. ANA-02 publishes these as aggregates with cell-size suppression ([00 §4.7 SG-11]).

## 13. Acceptance criteria

1. **AC-1 (BR-1, E-5)** Given a forwarded message containing a valid Bedonor request link, when it reaches the bot, then the code is resolved as BOT-01 BR-27 sets and no tip is stored.
2. **AC-2 (BR-2)** Given a forwarded message, then B1 appears; given pasted text "Qon kerak! III+ +998 90 123 45 67" outside a dialog step, then B1 appears; given "Salom", then the menu appears and nothing is stored.
3. **AC-3 (BR-2)** Given a chat inside a REQ-01 or BOT-05 dialog step, when a forwarded message arrives, then B1 does not appear.
4. **AC-4 (BR-3)** Given "Yes, send it to Bedonor", then B2 asks only where the post was seen and whether the forwarder knows the family, each with "Skip".
5. **AC-5 (BR-4, E-10)** Given "It's my own request", then REQ-01 opens with the parsed hospital, component, group, amount and needed-by marked "From your post", the patient name field empty, and no item exists.
6. **AC-6 (BR-5, E-11)** Given a linked account in `account.suspended`, when it taps "Yes", then the account notice is shown and no tip is stored.
7. **AC-7 (BR-5, E-12)** Given `intake.max_tips_per_chat_day` tips from a chat today, then the next "Yes" gets B5 and nothing is stored; given `intake.junk_mute_threshold_count` junk endings within `intake.junk_window_days`, then B1 no longer appears for that chat for `intake.tip_mute_days`.
8. **AC-8 (BR-5, BR-6)** Given a chat whose account phone is blocklisted, then B3 is shown exactly as to others and nothing is stored.
9. **AC-9 (BR-6, E-44)** Given a tip received outside `intake.working_start_time` to `intake.working_end_time`, then B3 says when the team starts; given "Do you know the family?" answered yes, then B3 contains the REQ-01 start link.
10. **AC-10 (BR-7)** Given a support agent's "Pass to outside requests", then a tip with source `support_chat` exists and the agent cannot open any item.
11. **AC-11 (BR-8, BR-36, E-47)** Given a capture with a card number, then every view shows only its last four digits and opening the evidence view writes an audit entry; given a centre moderator, then no intake screen or capture is reachable.
12. **AC-12 (BR-9, E-8)** Given "Нужна кровь III+, 2 дозы, завтра" naming a directory hospital, then S2 proposes group B Rh+, 2 units, the hospital and tomorrow's date, none confirmed, and none reaches a pre-fill before confirmation.
13. **AC-13 (BR-10, E-1)** Given 150 forwards of one Telegram message, then one item holds 150 tips and its place in "Take next" equals that of an item with one tip.
14. **AC-14 (BR-10, E-2, E-3)** Given two open items sharing a number, then each lists the other under "Possibly the same need", and "Merge" moves all tips and ends one item `merged_into_other_item`; given a tip with three patients, then "Split" creates three items referring to it.
15. **AC-15 (BR-10)** Given a new tip matching an item that ended `patient_died` within `intake.attach_window_days`, then it attaches to that item, no new item opens and its forwarder receives the neutral message.
16. **AC-16 (BR-11)** Given a number in a post equal to a live request's contact person number, then S2 lists that request with code, state, centre and submission time, and S1 shows no patient name.
17. **AC-17 (BR-12, E-13)** Given a confirmed live match, when "Link" is used, then the item ends `linked_to_existing_request`, MOD-01 shows `seen_outside` on the request, and no call is possible on the item.
18. **AC-18 (BR-12, E-14, E-16)** Given a match in `request.cancelled` with `fraud_or_scam`, then "Issue completion code" is unavailable and only the scam referral can end the item; given a match closed with `patient_died`, then the item ends `patient_died` without any call.
19. **AC-19 (BR-13, E-45)** Given an urgent item not taken by its due time, then the platform moderators on shift and the on-duty `platform_admin` receive a breach Task; given an item still `new` `intake.unworked_expiry_days` after its last tip, then it ends `expired_unworked`.
20. **AC-20 (BR-14, E-4)** Given two platform moderators taking one item at once, then exactly one holds it and the other sees "This is no longer possible"; given no activity for `intake.assignment_idle_minutes`, then the item returns to `new`.
21. **AC-21 (BR-14, E-49)** Given a platform moderator whose account sent one of the item's tips, then "Take" is refused; given "Recuse", then the item is never offered to them again.
22. **AC-22 (BR-15, E-21, E-46)** Given a hospital in a region where request creation is disabled, then "Issue completion code" is unavailable and `region_not_enabled` is offered; given a number of an ONB-02 centre, then S2 suggests `not_a_patient_request`; given routing that returns no centre, then TRS-02 receives a Task.
23. **AC-23 (BR-16, E-18)** Given a capture asking for a card transfer for donors' transport, then "Call" is unavailable, the item ends `suspected_scam` and a TRS-03 case input with the evidence exists.
24. **AC-24 (BR-16, E-19)** Given a donor post that also collects money for treatment, when it is converted, then the request carries `money_in_source` and no card number appears in the pre-fill, note, marker or request.
25. **AC-25 (BR-17, E-20)** Given a channel presenting itself as Bedonor, when "Report impersonation" is used, then a `report` item in `report.pending_review` with code `impersonation` and that channel as subject exists, and the item ends `impersonation`.
26. **AC-26 (BR-18, E-17)** Given an original posting time older than `intake.stale_post_days`, then the item is flagged "possibly old" and S4 accepts no pre-fill value that was not entered again during a logged call.
27. **AC-27 (BR-19)** Given "Call", then the dialler places the call from an official number of the platform operator and S3 cannot close without an outcome; given a number from a post, then no bot, SMS or Telegram Gateway message can be sent to it except BR-25's code.
28. **AC-28 (BR-20, E-26)** Given a standard item and a time after `intake.call_window_end_time`, then "Call" is refused with the call window; given an urgent item whose post was published within `intake.urgent_fresh_post_hours`, then the call is allowed.
29. **AC-29 (BR-20, E-27)** Given `intake.max_contact_attempts` unanswered attempts, then the item ends `poster_unreachable`; given "Call back at 10:00" tomorrow, then the item sits in "Scheduled callbacks" and returns to "Take next" at 10:00.
30. **AC-30 (BR-20, E-23)** Given the outcome `wrong_person` on a number, then "Call" on that number is refused for the item.
31. **AC-31 (BR-21)** Given S3 in any language, then the script opens with the privacy notice and contains no question about a one-time code, PINFL, document number, money or diagnosis.
32. **AC-32 (BR-22, E-31, E-34)** Given the outcome `reached_reposter`, then no code can be bound to that number and `passed_on_by_reposter` is offered; given any item, then no screen lets a platform moderator submit a request, record a consent or tick an attestation.
33. **AC-33 (BR-23, E-28)** Given "Do not contact again", then the number is on the intake list for `intake.do_not_contact_days`, "Call" on it is refused in every item, and no centre's do-not-contact setting changes.
34. **AC-34 (BR-24, E-39)** Given an issued code, then its pre-fill contains only BR-24 fields and never the patient name, relationship, basis or consents; given a pre-filled needed-by in the past when the form opens, then that answer is empty with "Please check this answer".
35. **AC-35 (BR-25)** Given no logged `reached_family` or `agreed_to_post` outcome, or no confirmed hospital and component, then "Issue completion code" is unavailable; given a code issued, then the item is `pending_poster`, unassigned, and the code is single-use, bound to one mobile number and valid for its window; a second code voids the first.
36. **AC-36 (BR-25, E-24)** Given the reached number is a landline, then the code can be bound only to a mobile number entered on the call; "Send by SMS" is enabled only with "The person asked for an SMS" ticked and sends once.
37. **AC-37 (BR-25, OL-3)** Given the completion SMS, then it contains only the code, the link and the official domain, in GSM-7 Latin unless Cyrillic was asked for, and no health term, patient detail, hospital or component.
38. **AC-38 (BR-26, E-35)** Given the code opened by a chat or browser whose proven number differs from the bound number, then C2 is shown and no pre-filled value is displayed.
39. **AC-39 (BR-26)** Given the bound number proven, when the family submits, then the request is in `request.pending_moderation` with the marker `external_intake`, the item ends `converted`, and REQ-01's checks ran (a phone number in the message to donors puts the request on `request.on_hold` as REQ-01 BR-21 sets).
40. **AC-40 (BR-26, E-38)** Given REQ-01 refuses the submission for the live-request limit, then no request exists, the item stays `pending_poster` and the code stays valid until its window ends.
41. **AC-41 (BR-26, E-37)** Given the family submitted a request without the code, then it appears in S2's matches and is linked only when a platform moderator presses "Link".
42. **AC-42 (BR-27, E-40)** Given a converted request, then MOD-01 shows the marker with source, first tip time, tips, contact outcome, platform moderator and note, and no capture, image or forwarder; the request is never created in `request.active`; given its urgent escalation reaches the platform step, then the platform moderator who worked the item cannot approve it.
43. **AC-43 (BR-28, E-33)** Given "Hand over to centre", then a Task with given name, number, confirmed facts, urgency and best time to call exists in the responsible centre's MOD-06 queue, the staff bot notice carries no details, and the item ends `handed_to_centre`.
44. **AC-44 (BR-29, E-36)** Given a code expired unused with attempts left and the needed-by ahead, then the item is `new` for a follow-up; with no attempts left, it ends `poster_did_not_complete`; in neither case is any automated message sent to the family.
45. **AC-45 (BR-30, E-29)** Given the outcome `patient_died`, then the item cannot be reopened, nothing more is sent to the family, and forwarders receive only the neutral message.
46. **AC-46 (BR-30, E-51)** Given an item ended `poster_unreachable` less than `intake.reopen_window_hours` ago, when it is reopened, then it is `new`; given `converted`, `suspected_scam` or `impersonation`, then "Reopen" is unavailable.
47. **AC-47 (BR-31, E-41, E-42)** Given a converted request that reaches `request.active` without `request.hidden_from_public` within `intake.outcome_wait_days`, then each forwarder with updates on receives one card message; given rejection or approval hidden from public, then the neutral message after `intake.outcome_wait_days`; given a merge into another live request, then the card is the surviving request's; given "Don't send me updates", then nothing.
48. **AC-48 (BR-31)** Given any outcome message, then it names no reason, suspicion, centre decision or family detail and is never sent by SMS.
49. **AC-49 (BR-32)** Given the centre, the requester or the poster, then no screen or message reveals a forwarder; given S2, then each forwarder shows only as "linked account" or "unlinked chat".
50. **AC-50 (BR-33, E-43)** Given the flag off, then B1 never appears and S1 is unavailable, and the flag cannot be turned on without the `compliance_officer`'s legal-basis record; given the kill switch on, then B1 and the pass-through stop while open items, valid codes and completions continue unchanged.
51. **AC-51 (BR-34)** Given any audience, segment or call-list builder (NTF-05, OUT-01, OUT-02), then no number or username taken from intake is selectable or exportable.
52. **AC-52 (BR-35)** Given an item ended `intake.capture_retention_days` ago, not referred and not on legal hold, then its texts, images, origins, forwarder references, confirmed facts and contact log are deleted and its outcome, times and counts remain; given a `suspected_scam` item, then its evidence remains in the TRS-03 case.
53. **AC-53 (BR-36)** Given `platform_admin` in S1, then no text, number or hospital name is shown; given the `compliance_officer` opening a capture, then a purpose prompt appears and an audit entry is written.
54. **AC-54 (section 9)** Given B3, B4 or B5, then each carries the official-handle footer, and B4 is sent at most once per tip.
55. **AC-55 (BR-8, BR-2, E-6, E-52)** Given a forward whose author is hidden or whose origin Telegram does not provide, then B1 still appears, and the tip is stored with origin "hidden" and its text and any posting time.
56. **AC-56 (BR-9, E-7)** Given a tip made only of images, then no proposal is extracted, and "Issue completion code" stays unavailable until the platform moderator has typed and confirmed the hospital and component.
57. **AC-57 (BR-2, E-9)** Given pasted text with a group notation and "Қон керак", "qon kerak" or the same words in the 2026 Latin spelling, then B1 appears for each.
58. **AC-58 (BR-12, E-15)** Given a match in `request.rejected`, when "Link" is used, then the item ends `linked_to_existing_request` and no call is possible on it.
59. **AC-59 (BR-28, E-22)** Given a number that belongs to a hospital department, when "Refer to department" is used after a logged call, then the item ends `referred_to_department` and no code exists for it.
60. **AC-60 (BR-19, BR-25, E-25)** Given a number outside +998 in a country not on ACC-01's SMS allowlist, then "Send by SMS" is unavailable and the code can be given by voice or in the support chat; given a destination the dialler cannot reach, then "Call" is unavailable and "Message from support chat" is offered when the post shows a username.
61. **AC-61 (BR-30, BR-31, E-30)** Given the person says the hospital covered the need, when the item ends `no_longer_needed`, then forwarders with updates on receive only the neutral message.
62. **AC-62 (BR-22, E-32)** Given a contact logged `reached_minor`, then no code can be bound to that number and S3 shows REQ-01 BR-2's pointers; given an adult relative then agrees on a logged call, then "Hand over to centre" is available.
63. **AC-63 (BR-35, BR-36, E-48)** Given a data-subject request, when the `compliance_officer` searches by the person's number behind a purpose prompt, then every tip, item and contact-log entry holding it is listed, and a deletion removes them unless the item was referred under BR-16 or BR-17 or is on legal hold.
64. **AC-64 (BR-31, E-50)** Given a forwarder who blocked the bot, when the outcome message is due, then NTF-01 records the failure and no other channel is tried.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Should intake items become a machine `external_intake` in `02-lifecycles`? | Keep the work status as a Task attribute, as GMA-08 does; if the owner prefers a machine, adopt `new`, `in_review`, `pending_poster` and `done` with section 5.4's transitions | Lead product manager (owner of `02-lifecycles`) |
| OQ-2 | What is the legal basis for keeping outside posts that carry third-party and health data, and for calling numbers published in them (ZRU-547 Arts. 18, 21, 25, 31)? Is a notice owed to posters who are never reached? | Proceed only on Legal's written opinion recorded in the PRV-04 register; keep the flag off until then; minimise as BR-8, BR-24, BR-34 and BR-35 set | Legal with the State Personalization Center |
| OQ-3 | May the completion code go by SMS to a number not yet verified? | Yes, as an exception to [00 §5.1] MS-5 like the guest claim link: once per code, only at the person's request on a connected call, code and link only | Lead product manager (owner of 00 §5.1) |
| OQ-4 | Should Bedonor monitor public Telegram channels and groups automatically? | Not at V2; reconsider with Legal and Telegram's terms after a year of tip data | Product with Legal |
| OQ-5 | Which prefix does the completion code family take in BOT-01 BR-36's registry? | X, registered with the V2 release | Owner of BOT-01 |
| OQ-6 | Adopt the CFG-07 families `intake_outcome` and `intake_contact`, and the request markers `external_intake`, `seen_outside` and `money_in_source`? | Yes; the markers are request data read by MOD-01, not [02 §3.1] flags, as REQ-01 OQ-8 proposes for its markers | Owner of CFG-07; lead product manager |
| OQ-7 | Add the `intake.*` parameters to [02 §16.11]? | Yes, as section 6 proposes | Lead product manager |
| OQ-8 | Should SAF-01 BR-25's phone-reuse detector read numbers from items ended `suspected_scam`? | Yes, as inputs under SAF-01 BR-24's rule that detectors never act alone | Owners of SAF-01 and TRS-03 |
| OQ-9 | Should the intake team work around the clock? | No: `intake.working_start_time` to `intake.working_end_time` every day; at night B3 gives the REQ-01 link so families can post directly | Platform operations (`platform_admin`) |
| OQ-10 | Should the platform moderator who worked an item be barred from approving its request as MOD-07's last step? | Yes, as an extension of [00 §4.7 SG-2] | Owners of MOD-07 and ACC-07 |
| OQ-11 | Is the dialler's telephony provider a processor to list under `OD-14`? | Yes, named in the PRV-04 register before enablement | Legal |
| OQ-12 | Should a forwarder's later registration record the acquisition source `intake_tip` (ACC-01)? | Yes, to measure forwarders who become donors | Owner of ACC-01 |
| OQ-13 | Add "tip", "forwarder", "poster", "intake item" and "completion code" to [00 §2.14]? | Yes, with the meanings of sections 3 and 6 | Lead product manager (owner of 00) |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-06` | Converted urgent requests outside moderation hours; the platform step and its exclusion (BR-27) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | MOD-07 timers and rota; roles `centre_moderator` (on-call), `regional_coordinator`, `platform_moderator` |
| `OD-07` | Converted requests are never approved on creation (BR-27) | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | MOD-06 and HOS-03 settings only |
| `OD-08` | Amount and unit in the pre-fill (BR-24) | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | Ministry / RBTC with hospitals | REQ-01 BR-10 |
| `OD-09` | The family's consent is taken in REQ-01, never by phone (BR-26) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | REQ-01 and PRV-05 |
| `OD-12` | Complaints from people called by intake go through USR-07 | Configurable SLAs seeded with NHSBT-style values | Legal | USR-07 settings |
| `OD-14` | Operators and processors of section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table; OQ-11 |
| [03 U14] | Posts relayed by hospital channels (BR-28) | Treated as posts; department referral | Product | Outcome `referred_to_department` |
| [03 U5] | Reissued numbers and shared phones (BR-20, BR-25, OL-3) | `wrong_person`; codes bound and proven; SMS without detail | Product | ACC-01 and ACC-05 rules |
| [03 U9] | Spelling variants in the keyword list (BR-2) | Both Latin alphabets and Cyrillic | Owner of LOC-02 | Keyword-list setting |
| [03 U15] | Contact preferences (section 11) | Female callback on request where available | Product | Team practice |
| [02 §17 OI-16] | `report` timers for impersonation referrals (BR-17) | [02 §16.11] | TRS-01 | Parameters |
| [02 §17 OI-01] | Request timers read through REQ-01 at completion (BR-26) | [02 §16.1] | REQ-03, MOD-01, MOD-07, RSP-05, SHD-04 | Parameters |
