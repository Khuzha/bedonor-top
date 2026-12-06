# SAF-01 — Anti-scam safeguards and contact masking

| Field | Value |
|---|---|
| Feature ID | SAF-01 |
| Portal | Platform (cross-cutting) |
| Area | Trust, Safety and Abuse Prevention |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01 |
| Related | Depend on it: PUB-04, REQ-01, REQ-04, RSP-03, GRW-10 (V2), TRS-03 (V1). Also: ACC-03, ACC-05, BOT-01, BOT-02, BOT-04, NTF-01, NTF-03, SAF-02, SAF-03, SAF-05, TRS-01, TRS-02, USR-04, USR-06, REQ-03, REQ-05, MOD-01, MOD-02, MOD-03, MOD-06, SHD-04, SHD-06, DPR-08, DNR-01, PRA-01, CFG-03, CFG-05, CFG-06, CFG-07, CNT-02, CNT-03, HOS-01, ONB-02, PUB-01, PUB-03, PUB-10, LOC-01, LOC-02, LOC-03, PRV-01, PRV-02, PRV-03, OPS-02; V1: SAF-04, BOT-05, USR-05, HOS-02, HOS-03, GRW-04, GRW-06, PRV-04, OPS-01, LOC-04; V2: GMA-05, TRS-05 |

## 1. Summary

SAF-01 keeps money out of Bedonor and keeps people's phone numbers away from strangers. It sets the platform rule that no money moves between users or through Bedonor and gives the rule four instruments. First, the scam warning [00 §2.14 Scam warning] on every request, pledge and contact screen and in every bot footer, backed by a public "Safety and scams" page that explains what a person may legitimately receive (statutory guarantees from the centre; partner offers from V1 and transport codes [00 §2.10 Transport code] from V2, only inside Bedonor after a centre-recorded event) and what is always a scam. Second, the masked contact relay [00 §2.11 Masked contact relay]: a pledged donor and the requester talk through the official bot and the portal without either seeing the other's number or handle, unless the donor chooses to share a number for that pledge; contact details are refused, and messages about money, card details or abuse are held for a platform moderator before they reach anyone. Third, the official handles [00 §2.11 Official handle] and the verified mark [00 §2.14 Verified mark], with a fast route for impersonation reports [00 §2.14 Impersonation]. Fourth, pattern detection [00 §2.14 Pattern detection]: three MVP detectors (one phone on requests for many patients, cloned request stories, repeated "unknown relation" replacement donors) that open items in the global moderation queue (TRS-01) and never act on their own. It protects families such as [00 P3], who get "transport money" calls from fake donors, donors such as [00 P1] and [00 P2], who must not be exposed to harassment, and it equips centre moderators ([00 P6]) and platform moderators ([00 P10]). Reference platforms: Friends2Support, whose public donor directory attracts scams, prints "Do not pay any amount to any person promising supply of blood packets or arranging donors" on its home page; fraudsters posing as donors demanded fares before donating in Hyderabad and Dhaka, where at least ten rings watched a plasma-donation group to harvest families' numbers; RoktoLagbe and GeoBlood mask contacts, DonorUA reveals contacts only after a donation is planned, Blood Link allows "no direct contact sharing before donation" and Roktoshare gives organisations verified badges (matching-platforms §2.7, §2.14). In Uzbekistan families sometimes pay strangers to stand in as replacement donors ([03 §11], [03 U13]) and look-alike bots are expected [03 §6].

## 2. Goals and non-goals

**Goals:**

- G1 Zero cases, in the quarterly audit sample (manual at MVP, OPS-01 from V1), of a requester's, contact person's or invitee's number shown to a donor, or of a donor's number shown to a requester without that donor's opt-in for that pledge.
- G2 100% of the surfaces listed in BR-5 carry their scam-warning variant in every live locale, checked before CFG-06 enables a region and after every release.
- G3 At least 95% of relay messages that platform moderators label in the monthly sample as asking for or offering money, card details or travel costs are held before delivery; at least 40% of money holds end upheld (otherwise the SAF-05 list is tuned).
- G4 90% of relay money holds decided within the urgent `report.review_sla_hours` [02 §16.11].
- G5 Fewer than 1 `scam_or_payment_request` report per 1,000 pledges within six months of a region going live (proposed target).
- G6 For a confirmed look-alike bot or channel, Telegram's report filed and a CNT-02 impersonation warning live within 24 hours (p90), as CNT-02 G3.
- G7 At least 25% of each detector's items end `report.actioned` over a quarter; a detector below 10% for two quarters has its parameters reviewed.

**Non-goals** (owner in brackets): the hold mechanics for stored content, the maintenance of the pattern lists, photo review and the PII checklist (SAF-05, MOD-01); the report and block screens, reason picker and personal blocks (SAF-02); triage screens, SLAs and actions (TRS-01); rate limits, CAPTCHA, duplicate accounts and blocklists (SAF-03; TRS-03 from V1); sanctions and appeals against decisions (USR-04 at MVP; SAF-04 from V1); fraud case files, rapid pledge and no-show cycle detection, look-alike monitoring and law-enforcement referrals (TRS-03, V1); the pledge flow, waitlist, pledge list and crediting (RSP-03, REQ-03, MOD-03); request text checks at creation (REQ-01); the public card and board (REQ-04, PUB-04); the texts of the scam warning, terms and community rules (PRA-01); the official-handle list and the bot footer (CFG-05, BOT-01); impersonation banners (CNT-02); organisation and department verification (USR-05, HOS-02, V1); staff contact with donors (OUT-02, DNR-09); the relation to patient captured at the desk (MOD-02); transport codes (GRW-10, V2), partner offers (GRW-06, V1) and the souvenir catalogue (GMA-05, V2); one-to-many messages from a requester to all pledged donors (not offered: changes reach donors as REQ-03 edits with their notices); intake of outside "qon kerak" posts (TRS-05, V2).

## 3. Users and roles

| Role | What it does in SAF-01 |
|---|---|
| `guest` ([00 P3] before registering) | Sees scam warnings and the "Safety and scams" page; reports a money request or a fake account where SAF-02 allows guests; has no relay |
| `donor` ([00 P1], [00 P2]) | Writes to and hears from the acting requester of a request they pledged for; shares their own number for one pledge; stops messages; reports ([00 §4.6 M05] own) |
| `requester` ([00 P3], [00 P4]) | As acting requester ([02 §3.4] invariant 10) writes to and hears from pledged donors; sees a number a donor chose to share; stops messages; reports. Invitees (REQ-05) act as `donor` or `guest` |
| `centre_registrar`, `centre_moderator` ([00 P6]) | Registrars record the relation to patient at case-tagged check-in (MOD-02), which feeds BR-27; centre moderators see the neutral pattern hint and read-only items about their centre's requests (MOD-01, [02 §13.1.1]); both may refer a suspected paid donor (SAF-02 `staff_referral`) and neither sees relay content |
| `centre_admin` ([00 P8]) | Receives Tasks for escalated unknown-relation items and for impersonation of its centre (BR-23, BR-27) |
| `platform_moderator` ([00 P10]) | Decides relay holds and detector items in TRS-01 ([00 §4.6 M44] full); reads a thread only inside an open item assigned to them (M05 read); adds detector exceptions; works impersonation reports; applies or proposes sanctions through USR-04 ([00 §4.6 M45]) |
| `support_agent` ([00 P10]) | Sees relay metadata; at a participant's request closes a thread or stops number sharing, recorded as acting on behalf ([00 §4.7 SG-9]); never reads, writes or reads out messages or shared numbers; files reports for callers (SAF-02) |
| `platform_admin` ([00 P9]) | Sets the SAF-01 product parameters (CFG-03 BR-28), the CFG-06 switches and the official-handle list (CFG-05); publishes impersonation warnings (CNT-02) ([00 §4.6 M50, M51]) |
| `compliance_officer` | Owns the scam-warning texts (PRA-01); approves Bedonor texts that mention statutory money (BR-4); reads the audit trail (PRV-03) |
| `regional_coordinator` (V1) | Reads items about requests of its viloyat ([00 §4.6 M44] read) |
| `system` | Opens and closes threads, runs the checks and detectors, sends the notices |

## 4. User stories

1. As the relative of a patient who needs blood tonight [00 P3], I want no stranger to get my number from Bedonor and every screen to tell me that real donors need nothing from me, so that "transport money" callers cannot exploit me.
2. As a first-time donor [00 P1], I want to write "I am at the centre now" without giving my number, so that I am not called at night or added to groups.
3. As a donor who prefers a call, I want to share my number for this pledge only and stop sharing it whenever I like.
4. As a requester, I want a message asking me for money to be stopped before it reaches me, and to be told when that happened.
5. As a donor, I want to report a requester who asks me to pay or to bring cash, so that it stops and nobody else is asked.
6. As a donor who keeps receiving messages, I want to end the conversation in one tap without cancelling my pledge.
7. As a donor who does not trust bots he has not heard of [00 P1], I want to check the official handle and see live warnings about fakes.
8. As a mother who posts requests for her child every month [00 P4], I want my repeated requests never to be treated as suspicious.
9. As a centre moderator [00 P6], I want to know when a request shares a contact number or a story with requests for other patients, so that I check with the hospital before approving.
10. As a platform moderator [00 P10], I want a held message with its context, or a detector's evidence, on one screen, so that I decide quickly and fairly.
11. As a platform moderator, I want to mark a hospital volunteer's number as known after checking it, so that I am not alerted every week.
12. As a family member without Telegram, I want an SMS that tells me a donor wrote, without the message itself, so that nothing private sits in my SMS inbox.
13. As a donor whose message was refused because it held my number, I want to be shown the safe way to share it.

## 5. How it works

### 5.1 Entry points

- **Relay:** "Write to the requester" on the donor's pledge screen (RSP-03) and on the bot's pledge messages (a BOT-02 quick action); "Write" next to each pledged donor in the requester's pledge list (REQ-03); "Reply" on a relayed bot message; the link in a relay SMS notice.
- **Number sharing:** "Share my number" in the donor's conversation panel.
- **Warnings:** the surfaces of BR-5, from request creation (REQ-01) to the bot footer (CFG-05 BR-19) and printed slips (MOD-06).
- **"Safety and scams" page:** the footer of every web page (PUB-01), bot Help (BOT-01), "Learn more" on every warning, the announcements page (CNT-02), CNT-03 alert pages ("Is this genuine?") and sanction notices (SAF-04 BR-33).
- **Reports:** "Report" on relayed messages and on the shared-number view; "Someone asked me for money" and "Report a fake account" on the "Safety and scams" page, request cards (REQ-04 BR-9) and bot Help.
- **Staff:** TRS-01 items carrying SAF-01 codes; the pattern hint in the centre's moderation inbox (MOD-01); "Refer to platform" on a visit (SAF-02 `staff_referral`); detector parameters (CFG-03); switches (CFG-06).

### 5.2 Main flow

The masked contact relay between a donor and the acting requester:

1. A visit of a donor's pledge enters `pledge.pledged` [02 §4.1] (a new pledge, an accepted waitlist offer or a family-invitation pledge). `system` opens one relay thread for the pledge between the donor and the acting requester (BR-10).
2. The pledge confirmation (RSP-03) shows the donor notice (BR-6) and "Write to the requester"; the requester's pledge notice (REQ-03) shows "Write" next to the donor.
3. The donor types in the conversation panel (web or mini app) or in the bot after "Write to the requester" or as a reply to a relayed message.
4. At commit SAF-01 checks the sender and the thread (BR-12), then the message: text only, length, contact details, money and card category, profanity (BR-13).
5. A clean message is delivered to the requester (BR-15): in the linked bot chat with the header "Donor ALIAS · request K-3T9A4C", the text, "Reply", "Report" and "Stop messages", followed by the footer; and in the conversation panel. A requester without a linked chat gets an SMS notice without the text.
6. The requester replies the same way; the donor sees the header "Requester · request K-3T9A4C" and never the requester's name or number.
7. When the last visit of the pledge ends, the panel shows "Messages open until DD.MM.YYYY HH:MM" and the thread closes `pledge.contact_relay_close_hours` later ([02 §4.2] invariant 5; BR-11).
8. After closing, both participants read the history until `relay.content_retention_days` have passed, then see "Messages deleted".

### 5.3 Alternative flows

- **A1 Contact details refused.** A message holding a phone number, an e-mail address, a Telegram username or link or a web address other than Bedonor's is not sent. A donor reads "Phone numbers and links can't be sent here. To let the requester call you, use 'Share my number'." A requester reads "To protect you, Bedonor keeps your number private. The donor knows where to go and needs nothing else." (BR-13).
- **A2 Held message.** A message in the money and card category (BR-3) or with listed profanity is held. The sender reads "Held for a safety check. It is delivered if it follows Bedonor's rules." A `report` item opens; the platform moderator delivers it, stops it, or stops it as a scam, which closes the thread and sends the other participant the safety notice (BR-14).
- **A3 Donor shares a number** (BR-16): sheet S4, step-up confirmation, the requester sees the number with the requester notice.
- **A4 Report from the relay** (BR-18): "Report" with relay reasons; the reporter confirms that a platform moderator will read the conversation.
- **A5 Stop messages or block:** "Stop messages" closes this thread for both sides; "Block" (SAF-02) also stops matching between the two accounts (BR-11).
- **A6 Early closure:** compassionate and takedown closures, cancellations and account cascades close threads at once (BR-11).
- **A7 Participant changes:** delegation, transfer, request or account merge, unclaimed guest request (BR-19).
- **A8 Pattern detection:** a detector opens an item, the centre moderator sees a neutral hint, the platform moderator dismisses (optionally with an exception) or acts through TRS-01 (BR-24 to BR-29).
- **A9 Impersonation report** (BR-23): confirm against the official list, file Telegram's report, escalate for a formal takedown, ask for a CNT-02 warning, tell an impersonated centre.
- **A10 No Telegram:** SMS notice and the web panel (BR-15).
- **A11 Staff referral:** a registrar who hears a donor say a family paid them uses "Refer to platform" on the visit (SAF-02 `staff_referral`); the item reaches TRS-01 with the case reference; the donation is recorded as usual ([02 §15.1] CS-6).
- **A12 Fraud ending:** when a request is cancelled with a code CFG-07 flags (w) (`fraud_or_scam`, `impersonation`), every thread of the request closes and SHD-04's neutral notices to pledged donors and invitees carry the safety reminder (BR-7, BR-11).

### 5.4 States and transitions

SAF-01 owns no lifecycle machine and adds no state or transition ([00 §5.5] RF-3). It reads these states and, as `system`, creates `report` items in `report.pending_review` only.

| Machine and states | What SAF-01 does |
|---|---|
| `pledge.pledged`, `pledge.confirmed`, `pledge.arrived` [02 §4.1] | The pledge's thread is open; the donor may share a number |
| `pledge.credited`, `pledge.no_show`, `pledge.withdrawn`, `pledge.released` | The end of the last visit starts the closing window `pledge.contact_relay_close_hours` [02 §16.2] |
| `pledge.waitlisted` | No thread |
| `request.cancelled`; `request.closed` with `patient_died` or `patient_withdrew_consent` [02 §3.1], [02 §3.3] | Threads close at once; (w) codes add the safety reminder (BR-7) |
| `report.pending_review → in_review → actioned`, `dismissed` or `escalated` [02 §13.1] | Relay holds and detector hits are report items; their outcomes drive delivery (BR-14) and closures (BR-11) |
| `account.suspended`, `account.banned`, `account.deleted`, `account.deceased` (V1), `account.merged` [02 §10.1]; flag `account.restricted` | Threads close at once (a merge moves them, [02 §15.2]); a restriction blocking `relay_message` refuses sending (BR-12) |
| `phone_verification.dormant`, `phone_verification.marked_foreign`, `phone_verification.detached` [02 §10.2.1] | No SMS notices to the number; a shared number stops being shown (BR-15, BR-16) |
| `telegram_link.linked`, `telegram_link.broken`, `telegram_link.not_linked` [02 §10.2.2] | Bot delivery only when `linked`; otherwise SMS notice and panel |
| `replacement_case.open`, `replacement_case.in_progress` [02 §5.1] | Case-tagged check-ins with their relation feed BR-27 |
| Flags `request.on_hold`, `request.hidden_from_public`, `request.urgent` | Detectors never set them; a platform moderator may hold a request as an interim action ([02 §13.1.1]); `urgent` raises item priority and lifts the quiet-hours wait for SMS notices |

Relay availability is a condition derived from the pledge and the closure rules, not a machine (OQ-1). Participants see it as:

| Condition | When | Panel label |
|---|---|---|
| Not available | No pledge yet, `pledge.waitlisted`, same account on both sides, a personal block, or `masked_relay` off when the pledge was made | No panel; or "Messages are not available for this pledge" |
| Open | At least one visit in `pledge.pledged`, `pledge.confirmed` or `pledge.arrived` | "Messages open" |
| Closing | Every visit ended, inside `pledge.contact_relay_close_hours` | "Messages open until DD.MM.YYYY HH:MM" |
| Closed | The window ended, or an early closure of BR-11 | "Messages closed on DD.MM.YYYY" and the reason category |

### 5.5 Screens and key UI elements

- **S1 Conversation panel** (web and mini app; placed by RSP-03 on the donor's pledge screen and by REQ-03 on each pledged donor). Header: the other side ("Donor ALIAS" per DPR-08, or "Requester"), the request code, the condition label. The audience notice of BR-6 pinned at the top with "Learn more". Messages with time and status: "Delivered", "Held for a safety check", "Waiting" (queued behind a hold), "Not delivered", "Delivered after a safety check". Composer with a character counter and a guidance line: for requesters "Do not write the patient's name, diagnosis or any phone number. Donors are never asked why they could not come."; for donors "Never send money, card details or codes." Actions: "Share my number" (donor), "Report", "Stop messages", "Block". Empty state: "No messages yet. You do not need to write: the centre has everything for the visit." Error: "Not sent. Try again." A message is shown as sent only when the commit is confirmed. Closed: history read-only with the closing line.
- **S2 Relayed bot message.** Header line, the plain text, "Reply", "Report", "Stop messages", footer (CFG-05 BR-19). The first message of a thread to each participant adds the one-line audience notice.
- **S3 Send outcomes.** Inline in S1 and as the bot's reply to the sender's own message: refused (with the A1 wording, or "Only text can be passed on", "Too long", "Daily limit reached, try again after 00:00 Tashkent time", "Messages are paused"), held (A2 wording), "This is no longer possible" with the current condition ([02 R-4]).
- **S4 Share my number** (donor). What the requester will see, for how long, that sharing can be stopped but the requester may already have noted the number; the donor notice; "Share for this pledge" behind step-up confirmation (ACC-05); afterwards "Stop sharing".
- **S5 Shared number** (requester, in S1 and REQ-03). The donor's number with "Call", the requester notice above it ("This donor chose to share their number. Donors never need money: if anyone asks, do not pay and report it."), "Report this donor".
- **S6 Report sheet in the relay** (rendered by SAF-02). Options "Asked me for money", "Rude or threatening", "Pretends to be someone else", "Shared someone's private details", "Other"; the line "A platform moderator will read this conversation"; then "Stop messages" offered.
- **S7 "Safety and scams" page** (BR-8). Text first, no images except the verified mark; printable safety card (BR-30).
- **S8 Staff panels in TRS-01 items.** Held message: the message, the previous `relay.review_context_messages` messages, participants with account links, request and centre, "Deliver", "Do not deliver", "Scam: stop and warn". Detector evidence: phone reuse (number, requests with code, centre, state, date and the number's role), cloned story (both normalised texts side by side, shared runs marked, similarity), unknown relation (cases with reference, centre, date, credited or not); "Dismiss", "Dismiss and add exception" (phone reuse), interim actions of [02 §13.1.1].
- **S9 Pattern hint** (rendered by MOD-01): "Similar details appear on other requests. Check carefully with the hospital before approving." with "View item" (read-only).

Channel matrix ([00 §5.2]; SAF-01 is a platform feature with donor-facing steps):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: open the conversation from a pledge | Complete (S1) | Complete ("Write to the requester" on BOT-02 pledge messages; "Reply") | Complete | Notify (relay notice with link) | None: centre staff never relay; families and donors talk to the centre directly |
| Identify the person | Complete (ACC-01) | Complete (linked chat, BOT-01) | Complete (BOT-04) | None | None |
| Write a message | Complete | Complete (text replies only) | Complete | None (no inbound SMS at MVP; BOT-06 keywords from V2 never relay) | None |
| Receive a message | Complete | Complete | Complete | Notify (no text) | None |
| Share my number (donor) | Complete (step-up) | Handoff → mini app | Complete | None | None |
| See a shared number (requester) | Complete | Complete (message with the number) | Complete | Notify (link only, never the number) | None |
| Report a message or donor; stop messages | Complete | Complete (buttons) | Complete | None | Assisted (support at the person's request, [00 §4.7 SG-9]; reports through SAF-02) |
| See the scam warning and the "Safety and scams" page | Complete | Complete (footer; Help links the page) | Complete | Partial: one-time code messages carry the warning (ACC-01 BR-22), other SMS links lead to pages that show it | Assisted (printed slips and the safety card, BR-30) |
| Report a fake account | Complete | Complete (Help, BOT-01) | Complete | None | Assisted (support, USR-06) |
| Recovery: thread closed or action no longer possible | Complete (condition and reason shown) | Complete ("This is no longer possible", [02 R-4]) | Complete | Notify | Assisted |

## 6. Business rules

**Money**

- **BR-1 No money between users.** No user may ask for, offer, promise or arrange money, payment, reimbursement, "transport money", a fee, a deposit, a tip or a gift of value with another user through Bedonor or in connection with a request, pledge, donation, event or team (PRA-01 terms TU-3 and community rule CR-2). Bedonor never pays donors and never handles money ([01 §13] R-BEN-01). Donation is voluntary and free for the donor, whose examination and documents are free (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Arts. 4, 9); paid donation exists only between a paid donor and a centre allowed to pay (Law 402-II Art. 8; CTR-05; DEF-10 from V1) and never passes through Bedonor. Breaches are handled in TRS-01 with the CFG-07 codes `scam_or_payment_request` or `fraud_or_scam` and the sanction model (USR-04; SAF-04 from V1).
- **BR-2 No in-product cash; permitted benefits.** No feature takes a payment, moves money, holds a balance, collects money for Bedonor or anyone else, or runs a fundraiser. A money-like benefit may exist only if all of the following hold: (a) the operator, a centre or a partner funds it, never a user; (b) it is non-cash and cannot be turned into cash; (c) it is personal and cannot be passed to another user; (d) it is issued only inside Bedonor or at the centre, after a centre-recorded event (a check-in or a verified donation); (e) it is listed on the "Safety and scams" page in the regions where it is live (BR-8). None exists at MVP; GRW-06 partner offers (V1), GRW-10 transport codes (V2) and GMA-05 (V2) are planned in line with PP-348's non-cash rewards [03 §1]. A PRD that adds such a benefit cites this rule.
- **BR-3 Money category.** The SAF-05 patterns behind the codes `auto_hold_bank_money_or_transport` and `auto_hold_phone_or_card_number` (CFG-07) must catch at least the following in every user-written text Bedonor carries (request texts of REQ-01, relay messages, public profile texts of DPR-08, and from V1 team, event and virtual-campaign texts): (a) payment details: card and bank-account numbers in any grouping, names of banks, card schemes and payment services, payment and wallet links; (b) a money expression (an amount with a currency or "thousand" word, or a money word) together with a request, offer or payment verb, or with a transport, fuel, fee, deposit, advance, reward or "paid donor" word; (c) both in uz-Latn (1995 and 2026 spellings, [03 U9]), uz-Cyrl, ru and en, after LOC-02 normalisation of script, Latin and Cyrillic look-alike letters, apostrophe forms and digits written with spaces, dots or words. A word that only names transport ("public transport stops at the gate") does not match without a money expression. SAF-05 maintains the lists from the seed in section 7 and may catch more.
- **BR-4 Bedonor's own words.** No Bedonor template, page, bot reply, printout, document or staff script asks anyone for money, card details, a one-time code, a PINFL or document number by message or phone, or to continue in another chat, messenger or number (ACC-01 BR-22, ACC-03 BR-12). SAF-01 asks CFG-05 (templates), CNT-02 (BR-4) and PRA-01 to run the BR-3 category on Bedonor texts; a matching text is published only after the `compliance_officer` records that it describes a statutory guarantee (for example the meal allowance, `benefit.meal_allowance_percent_of_mrot` [01 §13]) or a BR-2 benefit.

**Scam warning**

- **BR-5 Where the warning appears.** Each surface renders the variant below; the owner feature places it, SAF-01 sets the requirement. Every variant links "Learn more" to the "Safety and scams" page where the surface allows links.

| Surface | Variant | Rendered by |
|---|---|---|
| Every bot message of every feature | Short, in the footer with the official handle | CFG-05 BR-19, BOT-01 BR-2 |
| Request creation start and review; requester dashboard | Requester notice | REQ-01 (S0, S9, BR-28), REQ-03 |
| Public request card, board and share image | Short, above the actions | REQ-04 BR-9, PUB-04 |
| Pledge form and confirmation; family-invitation landing | Donor notice | RSP-03, REQ-05 |
| Conversation panel S1 and the first relayed message of a thread | Audience notice (donor or requester) | SAF-01 |
| Share-my-number sheet S4 | Donor notice | SAF-01 |
| Shared-number view S5 and the "number shared" message | Requester notice | SAF-01 |
| Centre and city pages | Short, beside the contacts | PUB-03 |
| Family slips, request QR cards and start-code posters | Short, with the official handle | MOD-06, REQ-04, BOT-01 (BR-30) |
| "Safety and scams" page | Full | SAF-01 |
| Sanction notices | "Lifting a restriction never needs a payment, code or call" | USR-04; SAF-04 (its sanction-notice rule) |

  SMS other than one-time codes carries no warning text (segment length); its links open pages that show the warning.
- **BR-6 Content of the variants.** Texts live in PRA-01: `warning.scam` (short and full) and the proposed keys `warning.scam_requester` and `warning.scam_donor` (OQ-3). Each conveys at least:
  - Short: nobody (Bedonor, centre staff, donors or requesters) may ask you for money or card details for donating or for finding donors (SW-1 read this way, OQ-4); one-time codes are never shared (SW-2).
  - Requester notice: finding donors through Bedonor is free; real donors go to the centre and need nothing from you: no "transport money", fee or deposit; never pay a caller who offers donors or blood; the hospital treats the patient whether or not donors come (REQ-01 BR-28); report with one tap.
  - Donor notice: donating is free and the requester owes you nothing; you never pay or get paid to donate for a patient through Bedonor; the centre gives the statutory guarantees (Law 402-II Art. 17; Labor Code ZRU-798 Art. 283); anyone, even someone calling themselves a doctor or Bedonor, who asks you for money, a code or your PINFL is running a scam; report.
  - Full: all of the above, SW-3 (official handles only), Bedonor never asks for a PINFL or document number by phone or message (ACC-03 BR-12), and Bedonor never charges for approval, publication, certificates, badges or lifting a restriction.
  Wording is non-emotive ([00 §5.6] WR-10), names no nationality, region or group as scammers, uses short sentences with an icon and words (OL-4) and never promises that Bedonor can recover money.
- **BR-7 Safety reminders at moments of raised risk.** The audience notice is added, once per person per request, to: (a) SHD-04's neutral notice to pledged donors and invitees when a request is cancelled with a code flagged (w) (CFG-07 BR-17; [02 §15.3] cancelled row); (b) SAF-01's safety notice to the other participant when a hold is decided as a scam (BR-14); (c) the requester's first view of a shared number and the "number shared" message (BR-16); (d) REQ-01's "request received" notice of every request, sent when families start receiving calls ([00 P3] design cue: "put the scam warning where the phone calls start"); (e) TRS-01's outcome message to the reporter of an upheld `scam_or_payment_request` report. No reminder names the person suspected or says why a request ended ([02 §3.3], `invalid_or_fraud` messaging rule).
- **BR-8 "Safety and scams" page.** A public page "Safety and scams" (Xavfsizlik va firibgarlik / Безопасность и мошенничество), open to guests, indexable, in every live locale and linked as section 5.1 lists and from CNT-02's `trust_and_legal` widget. Blocks in order: (1) the full `warning.scam`; (2) "What is always a scam" (from the full text); (3) "What you may receive, and from whom": the free examination (Law 402-II Art. 9), the meal or meal money after donation (Law 402-II Art. 17; Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 22) and paid release from work with the extra rest day (Labor Code ZRU-798 Art. 283), each marked "from the centre or your employer, never from a donor or requester", with a link to DPR-06 for the donor's own guarantees, and each BR-2 benefit live in the viewer's region (CFG-06), described as "only inside Bedonor, after you check in at the centre; never cash"; (4) the official handles with the verified mark (CFG-05, BR-20); (5) live impersonation warnings (CNT-02 items of kind `warning`); (6) "Check a document" (PUB-10); (7) "Someone asked me for money" (SAF-02, `scam_or_payment_request`) and "Report a fake account" (`impersonation`); (8) support contacts from `loc.contact_allowlist` (USR-06); (9) the community rules (PRA-01). No amount is typed into the page ([01 §13] R-BEN-02).

**Masked contact relay**

- **BR-9 Masking.** Bedonor never shows, sends or reads out to a donor any number, username or address of a requester, contact person or invitee, and never shows a donor's number or handle to a requester unless that donor shares it under BR-16. Public cards show only the centre's official numbers (REQ-04 BR-3). Before a pledge exists there is no contact route between a donor and a requester through Bedonor. Centre staff reach donors and families through their own routes (OUT-02, DNR-09, [00 §4.7 SG-8]), never through the relay, and never write in it.
- **BR-10 Threads and participants.** `system` opens one thread per pledge when its first visit enters `pledge.pledged`, between the donor and the acting requester ([02 §3.4] invariant 10). No thread opens when the donor is the acting requester, when a personal block exists between the two (SAF-02), or while the pledge is only `pledge.waitlisted`; when `masked_relay` is off, the thread opens when the switch returns if the pledge is still open. A multi-visit pledge keeps one thread across its visits. A requester who delegated keeps read-only access to messages up to the handover; the new acting requester sees the whole thread.
- **BR-11 Closing.** A thread closes `pledge.contact_relay_close_hours` after the last visit of its pledge ends (`pledge.credited`, `pledge.no_show`, `pledge.withdrawn` or `pledge.released`), and at once when: (a) the request is cancelled, or closed with `patient_died` or `patient_withdrew_consent` ([02 §3.3]); (b) either participant's account enters `account.suspended`, `account.banned`, `account.deleted` or `account.deceased` (V1); on `account.merged` the thread moves with its pledge to the surviving account and closes only where the pledge is released ([02 §15.2]); (c) either participant taps "Stop messages", or a personal block is created between them; (d) a platform moderator decides a hold or a report about the thread as a scam, harassment or a threat (BR-14, BR-18); (e) the request has no acting requester because the responsible centre took it over ([02 §15.2]). Closing a thread never changes a pledge or a request. Held messages not yet decided are never delivered after closing. Participants then see the history read-only with the closing date and a neutral reason category ("The request ended" for (a) and the window, "A participant stopped messages" for (c), "Closed for safety" for (d), "No longer available" for (b) and (e)) until `relay.content_retention_days`.
- **BR-12 Who may send.** At commit ([02 R-4]) the sender must be a participant of an open thread (on the requester side, the acting requester), must not be suspended or banned or have a sanction in force that blocks `relay_message` (SAF-04's blockable action, applied through USR-04 at MVP), must be under `relay.max_messages_per_sender_day` in that thread for the Asia/Tashkent day, and `masked_relay` must be on in the request's region. Otherwise the message is refused with its S3 wording; a restricted sender sees SAF-04's blocked-action screen. Reading is never blocked while the thread is open.
- **BR-13 Message checks.** Only text of up to `relay.max_message_chars` is relayed; photos, files, voice and video, stickers, locations, contact cards and polls are refused with "Only text can be passed on". Formatting is removed and link previews are off. The text is normalised (LOC-02) and checked with SAF-05's patterns:

| Match | Outcome | Item |
|---|---|---|
| Phone number, e-mail address, Telegram username or t.me link, web address other than the Bedonor domain and `loc.contact_allowlist` | Refused with the A1 wording for the sender's side; nothing stored but a counter by category; numbers found feed BR-25 | None |
| Card or account number, or the money category (BR-3) | Held | `report` item, code `auto_hold_phone_or_card_number` or `auto_hold_bank_money_or_transport`, subject the relayed message, urgent priority (BR-24) |
| Listed profanity | Held | `auto_hold_profanity`, standard priority |
| Contact details together with a money or card match | Held, so that the evidence is kept | The money or card code |

  The sender is never told which word matched (REQ-01 BR-21's rule); a refused message can be edited and sent again.
- **BR-14 Held messages.** While a sender's message is held, that sender's later messages in the thread are queued behind it as "Waiting" and released only after the decision; the other side's messages are unaffected. The platform moderator sees the held message, the previous `relay.review_context_messages` of the thread and both participants, and decides: **Deliver** (`report: in_review → dismissed`): the held and waiting messages are delivered in order with "Delivered after a safety check" and their original times, and the sender is told; **Do not deliver** (`→ actioned`, the auto-hold confirmed): the message is never delivered, the waiting messages are checked one by one, the sender is told the rule (CR-2) and the route for an appeal against a decision ([02 §13.3]), and a warning may be applied through USR-04; **Scam** (`→ actioned` with `scam_or_payment_request`): not delivered, the thread closes (BR-11 d), the other participant receives the safety notice (BR-7 b), and the platform moderator may propose a sanction with `fraud_or_scam` (a ban always needs a second reviewer, [00 §2.14 Ban]) and, when the requester side is the scammer, refer the request to its centre or cancel it with `invalid_or_fraud` ([02 §13.1.1] actioned row). An item still open when the thread closes stays open; whatever its outcome, nothing is delivered and the sender is told "Not delivered: the conversation had closed".
- **BR-15 Delivery and display.** A relayed message is a message of the relay sent through NTF-01 (NTF-01 BR-1): class `personal`, transactional and outside the contact budget ([00 §5.1] MS-2), to the participant's chat in `telegram_link.linked` and to the panel. Headers: for the requester "Donor ALIAS" with DPR-08's public display; for the donor "Requester", never a name; both with the request code and the Asia/Tashkent time. Text is shown as written: never translated, transliterated, edited, or sent by SMS or e-mail. A participant without a linked chat, or with `telegram_link.broken`, gets the SMS notice "New message about request K-3T9A4C: LINK" at most once per thread per `relay.sms_notice_min_interval_hours`, only to a number in `phone_verification.verified` ([00 §5.1] MS-5); the platform pays these notices, not a centre's budget (OPS-02). Between `quiet_hours.start_time` and `quiet_hours.end_time` (CFG-05) bot messages arrive without sound and SMS notices wait for the end, except on requests flagged `urgent`. No read receipts, typing signals or last-seen times exist. Relayed bot messages are sent with forwarding and saving disabled where Telegram allows it (unverified).
- **BR-16 Donor shares a number.** Only the donor shares, only their own number in `phone_verification.verified`, for one pledge, through S4 with step-up confirmation (ACC-05; contact reveal, [00 §4.7 SG-4]), while the thread is open and `donor_number_sharing` is on. The requester then sees it in S1 and REQ-03's pledge list (S5) with the requester notice and receives one "number shared" message in the bot; without a linked chat an SMS notice with a link, never the number by SMS. Sharing ends when the donor taps "Stop sharing", the thread closes, or the binding becomes `dormant`, `marked_foreign` or `detached`; the number then leaves every Bedonor screen (S4 warns that the requester may have noted it). Requesters cannot share their own numbers (OQ-6). Sharing is never a condition of a pledge; Bedonor never prompts a donor to share, and a request to share is not a breach but can be reported as harassment when repeated. This reads [02 §3.4] invariant 11 and the [00 §4.6] note M05 ("never a phone number") as "never without the donor's opt-in" ([02 §4.2] invariant 5; OQ-7).
- **BR-17 Staff access.** Relay content is seen only by its participants. A `platform_moderator` sees a thread's content only while an item about the thread or one of its messages is open and assigned to them, never in an item where they are a participant, the reporter or the subject ([02 §13.1.2] invariant 4); every view writes an audit entry (PRV-03, [00 §4.7 SG-13]). `support_agent` sees metadata only (condition and closing reason, message counts per side, delivery statuses, hold item numbers, whether a number is shared) and, at a participant's request, closes the thread or stops number sharing as acting on behalf ([00 §4.7 SG-9]). Centre roles, hospital and organisation users and `platform_analyst` see nothing of the relay except aggregates for analysts. Nobody writes a message on another person's behalf.
- **BR-18 Report and stop in the relay.** Every received message and S5 carry "Report", which opens SAF-02 with the message (or the donor) as subject and the S6 options mapped to CFG-07 codes: "Asked me for money" `scam_or_payment_request`, "Rude or threatening" `harassment_or_threats`, "Pretends to be someone else" `impersonation`, "Shared someone's private details" `personal_data_exposed`, "Other" `other`. The reporter confirms "A platform moderator will read this conversation" before sending. Reporting does not close the thread; "Stop messages" does, for both sides, and cannot be undone for that pledge. The person reported never learns who reported ([02 §13.1.2] invariant 1).
- **BR-19 Changes of participant.** Delegation (REQ-03): the thread passes to the new acting requester and the donor reads "The person managing this request changed". Transfer of the request to another centre: the thread continues ([02 §3.4] invariant 2). A request merged into a live duplicate (`duplicate_merged`): the thread moves with the pledge, and a different acting requester on the surviving request is treated as a delegation. Unclaimed guest request (REQ-01): messages to the requester side wait, the donor reads "The requester has not opened Bedonor yet", REQ-01's claim reminder tells the guest once per thread that a donor has written, and on claim the waiting messages are delivered in order; if the thread closes first they are not delivered.

**Verified mark and official handles**

- **BR-20 Verified mark.** One mark, labelled "Verified by Bedonor" (Bedonor tomonidan tasdiqlangan / Проверено Bedonor), whose tooltip says what was checked. It appears only (a) next to Bedonor's official handles wherever they are listed (the "Safety and scams" page, bot Help, the announcements page, web footers), from MVP; (b) on a verified organisation and next to its name on what it authors (USR-05, V1); (c) on a verified hospital department and on the requests it authors (HOS-02, HOS-03, V1). It is derived from those verifications and the CFG-05 list, never set by hand, and disappears on the next rendering after a revocation. It is never drawn into share images, printouts or documents, so no copy can outlive a revocation.
- **BR-21 No person carries a mark.** No donor, requester, staff member or volunteer, and no team, request or event in its own right, carries the mark or any "verified", "official" or tick label; identity levels are never shown to others (ACC-03 BR-1; [02 §8.4.2] invariant 9) and DPR-08 renders no verification label on public profiles. SAF-05 holds display names, team names and profile texts that use "verified", "official" or "rasmiy", "Bedonor", a centre's or the Ministry's name as one's own, or the mark's symbol (OQ-11).
- **BR-22 Official handles.** The list is a CFG-05 setting (BOT-01 BR-1; CNT-02 OQ-5 default). Every bot message carries the footer with the handle and the short warning and nothing is sent without it (CFG-05 BR-19, BOT-01 BR-2); web footers (PUB-01), one-time code messages (ACC-01 BR-22), the "Safety and scams" page and the printouts of BR-30 show the handle. Bedonor writes to people only from its official bots and support chat; centres call from the numbers on their public page (ONB-02, PUB-03). The operator holds the obvious look-alike usernames of each official handle where Telegram allows; held variants are never listed publicly (OQ-10).

**Impersonation**

- **BR-23 Impersonation reports at MVP.** "Report a fake account" (SAF-02, `impersonation`, urgent) asks for the username, link or number, where it was seen and an optional screenshot. The platform moderator: (1) compares it with the CFG-05 list and answers a genuine handle with "This is a genuine Bedonor account" (`report.dismissed` with that note); (2) for a look-alike, files Telegram's own impersonation report at once and notes it on the item; (3) escalates the item to the `compliance_officer` for a formal takedown notice (`report.escalated`, [02 §13.1.1]), which becomes `actioned` when the notice is sent; (4) asks the `platform_admin` on duty for a CNT-02 impersonation warning, which CNT-02 BR-5 allows once the item is `escalated` or `actioned`; (5) when a centre or hospital is impersonated, gives its `centre_admin` a Task, or tells the hospital through TRS-02. Reporters receive the generic outcome. Impersonating phone numbers are never published (CNT-02 BR-5) but feed BR-25 and, from V1, TRS-03 blocklists. From V1 TRS-03 adds case files and monitoring.

**Pattern detection**

- **BR-24 Detector principles.** Detectors run when their inputs are committed (submission, edit, check-in, back-entry) and once a night over their window. They never hide, hold, reject, cancel, release, sanction, block or change matching or fan-out by themselves. A hit opens a `report` item in `report.pending_review` with the detector's internal-only code (`pattern_phone_reuse`, `pattern_cloned_story`, `pattern_unknown_relation_donors`, CFG-07 (i)) and the section 7 evidence, or attaches to the open item of the same subject ([02 §13.1.2] invariant 2). Priority is urgent when the subject is a request in a live state or a request flagged `urgent` awaiting moderation, when a user report with an (u) code is attached, and for relay money and card holds; otherwise standard (OQ-5). Codes never appear outside staff screens ([02 R-3]). While an item about a request is open, the centre's moderation inbox shows S9 and grants read-only access to the item ([02 §13.1.1] Centre visibility; MOD-01). A platform moderator may take the interim actions of [02 §13.1.1] (hide, `request.on_hold`).
- **BR-25 Phone reuse.** Inputs: the verified phone of the account or guest that submitted each request, the contact person numbers REQ-01 passes (REQ-01 BR-24), numbers found in held or refused request and relay texts, and numbers named in `scam_or_payment_request` and `impersonation` reports, all compared in E.164 (ACC-01 BR-2). Excluded: numbers of HOS-01 hospitals and departments, of ONB-02 centres and sites, of `loc.contact_allowlist`, and numbers with a live exception (BR-28). A hit is one number linked to requests for at least `pattern.phone_reuse_min_patients` distinct patients, as REQ-01's duplicate rule distinguishes patients, submitted or live within `pattern.phone_reuse_window_days`; one patient's requests for several components, re-opened requests and merged duplicates count as one patient. Subject: the newest request; evidence: each request with code, centre, state, submission date and the number's role (requester, contact person, in text, in a report).
- **BR-26 Cloned story.** Input: the message to donors of each request (REQ-01 BR-21) at submission and at every edit; from V1 also virtual-campaign and event descriptions (GRW-04, SHD-07). Texts are normalised (LOC-02 to Latin, lower case, digits, punctuation, emoji and repeated spaces removed); texts shorter than `pattern.cloned_story_min_chars` are skipped. Each is compared with the texts of requests submitted within `pattern.cloned_story_window_days` by another account for another patient (any state but `request.draft`, until `request.archived`). A hit: at least `pattern.cloned_story_min_similarity_percent` of the shorter text's runs of `pattern.cloned_story_run_words` consecutive words appear in the other text. Texts identical to wording Bedonor supplies (REQ-01 suggestions, MOD-06 desk defaults, HOS-03 templates from V1) are excluded. Subject: the newer request; evidence: both normalised texts with the shared runs marked and the similarity.
- **BR-27 Unknown-relation replacement donors.** Input: case-tagged check-ins recorded with the relation "unknown" (MOD-02, [00 §2.2 Relation to patient]) whose arrival was not attached to a Bedonor pledge or family invitation (MOD-03, REQ-05): donors who reach a case through Bedonor never count. Person key: the account, otherwise the PINFL or document number recorded at check-in (DNR-01). A hit is the same person on at least `pattern.unknown_relation_min_cases` distinct replacement cases within `pattern.unknown_relation_window_days`. Subject: the account, or the centre's donor record when there is none; evidence: the cases with reference, centre, date and whether credited, never a patient's identity or medical data. When there is no account, or the platform moderator decides the centres should know, the item is escalated ([02 §13.1.1] `escalated`) to the `centre_admin` of the latest check-in's centre with the Task "Repeated replacement donations with unknown relation: talk with the donor at the next visit". Donation is never barred ([02 §15.1] CS-6) and credits change only through MOD-03 corrections.
- **BR-28 Dismissal, exceptions and re-alerting.** After a detector item is dismissed, its detector counts only inputs committed after the dismissal for that subject. For phone reuse the platform moderator may add an exception with a category (`known_organiser`, `hospital_or_ngo_volunteer`, `family_several_patients`, `other`) and a note, for at most `pattern.exception_days`; exceptions are listed, audited and can be ended early. A user report on the subject always opens or re-opens an item ([02 §13.1.3] `report.reopen_window_days`).
- **BR-29 Actions after confirmation.** Actions belong to TRS-01: hiding content; holding a request or referring it to its centre; cancelling it with `fraud_or_scam` or `impersonation`, which triggers BR-7 (a) and BR-11 (a); sanctions through USR-04 (SAF-04 from V1), a ban always with a second reviewer; blocklisting through SAF-03 (TRS-03 from V1). Detector findings reach donors, requesters and the public only through those actions' own neutral notices.

**Printed materials and switches**

- **BR-30 Printed and shared materials.** Every family slip, request QR card and start-code poster that Bedonor generates (MOD-06, REQ-04, BOT-01) carries the official handle and the short warning; share images (REQ-04, GRW-08) carry the short warning and "Bedonor cards never show a requester's phone number" (REQ-04 BR-9). The "Safety and scams" page offers a one-page printable safety card in uz-Latn, uz-Cyrl and ru that desk staff hand out with family slips (OQ-12).
- **BR-31 Switches and rollout.** Two CFG-06 switches (proposed, OQ-9): `masked_relay` (new threads and sending) and `donor_number_sharing`. A switch blocks and never moves ([02 R-7]): open threads keep their windows, histories stay readable, held items continue (cleared messages are delivered when the switch returns, if the thread is still open), and shared numbers stay hidden while sharing is off. Panels then read "Messages are paused. For questions, call the centre:" with the centre's official numbers (ONB-02). The relay goes live in a region with pledging (CFG-06) and only once `warning.scam`, and the two audience keys once they exist (OQ-3), are active there (PRA-01 BR-5).

**Configurable parameters.** Names marked "proposed" are new: SAF-01 registers them under CFG-03 BR-28 with unit, default and range and proposes them for [00 §7] (OQ-2). Seeded values apply until changed.

| Parameter | Default; range | Unit | Who can change |
|---|---|---|---|
| `pledge.contact_relay_close_hours` [02 §16.2] | 48; 12-168 (range proposed here) | Hours after the last visit ends | `platform_admin` (CFG-03 BR-28) |
| `relay.max_message_chars` (proposed) | 500; 200-1,000 | Characters | `platform_admin` (CFG-03 BR-28) |
| `relay.max_messages_per_sender_day` (proposed) | 20; 5-50 | Messages per sender per thread per Asia/Tashkent day | `platform_admin` (CFG-03 BR-28) |
| `relay.sms_notice_min_interval_hours` (proposed) | 3; 1-12 | Hours per thread and participant | `platform_admin` (CFG-03 BR-28) |
| `relay.review_context_messages` (proposed) | 10; 5-30 | Earlier messages shown with a held one | `platform_admin` (CFG-03 BR-28) |
| `relay.content_retention_days` (proposed) | 30; 7-90 | Days after closing | `compliance_officer` through the PRV-04 schedule (V1); seeded until then |
| `pattern.phone_reuse_min_patients` (proposed) | 3; 2-10 | Distinct patients | `platform_admin` (CFG-03 BR-28) |
| `pattern.phone_reuse_window_days` (proposed) | 30; 7-180 | Days | `platform_admin` (CFG-03 BR-28) |
| `pattern.cloned_story_min_chars` (proposed) | 80; 40-300 | Normalised characters | `platform_admin` (CFG-03 BR-28) |
| `pattern.cloned_story_min_similarity_percent` (proposed) | 85; 60-100 | Percent of runs | `platform_admin` (CFG-03 BR-28) |
| `pattern.cloned_story_run_words` (proposed) | 5; 3-8 | Words per run | `platform_admin` (CFG-03 BR-28) |
| `pattern.cloned_story_window_days` (proposed) | 90; 30-365 | Days | `platform_admin` (CFG-03 BR-28) |
| `pattern.unknown_relation_min_cases` (proposed) | 3; 2-10 | Distinct replacement cases | `platform_admin` (CFG-03 BR-28) |
| `pattern.unknown_relation_window_days` (proposed) | 365; 90-730 | Days | `platform_admin` (CFG-03 BR-28) |
| `pattern.exception_days` (proposed) | 180; 30-365 | Days, the longest exception | `platform_admin`; each exception set by a `platform_moderator` up to it |
| CFG-06 switches `masked_relay`, `donor_number_sharing` (proposed) | On wherever pledging is enabled | — | `platform_admin` ([00 §4.6 M51]) |
| `report.review_sla_hours`, `report.reopen_window_days`, `report.archive_after_days` [02 §16.11] | As there | — | Their owners (TRS-01, SAF-02); read here |
| `quiet_hours.start_time`, `quiet_hours.end_time` | CFG-05 | — | `platform_admin` (CFG-05); read here |

## 7. Data

**Relay thread** (personal data; participants, and staff as BR-17 allows)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Thread ID | Identifier | Yes | System-issued | Internal |
| Pledge; request and request code | References (RSP-03, SHD-04) | Yes | One thread per pledge | Code shown to both sides |
| Donor | Account | Yes | | Shown to the requester only as DPR-08's display |
| Acting requester; earlier acting requesters | Account, or the guest submission until claimed (BR-19) | Yes | Changes per BR-19, each with its handover time | Never shown to the donor |
| Opened at; closes at; closed at | Date-time, Asia/Tashkent | Yes; computed; when closed | Closes at = end of last visit + `pledge.contact_relay_close_hours` | |
| Closing reason | `window_ended`, `request_ended_early`, `account_cascade`, `participant_stopped`, `personal_block`, `safety_action`, `no_acting_requester` | When closed | BR-11 | Participants see the BR-11 category |
| Number sharing | Shared at; stopped at; stop reason (`donor`, `thread_closed`, `binding_changed`, `support_on_request`) | No | BR-16 | The number is rendered from the donor's binding, never copied |

**Relayed message** (personal data; may contain whatever people type)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Message ID; thread; sender side (`donor`, `requester`); sender account | Identifiers, enumeration | Yes | | |
| Text | Text | Yes | Up to `relay.max_message_chars`; BR-13 | Deleted per section 10 |
| Sent at; delivered at | Date-time, Asia/Tashkent | Yes; when delivered | | Original time shown after a hold |
| Status | `delivered`, `held`, `waiting`, `not_delivered` | Yes | BR-13, BR-14 | Refused messages are not stored |
| Hold item | `report` reference and CFG-07 code | When held | | Staff only |
| Delivery | Bot (yes or no); SMS notice sent (yes or no); after a safety check (yes or no) | Yes | BR-15 | For OPS-02 and KPIs |

**Refusal counter:** thread, date, category (`contact_details`, `link`, `non_text`, `too_long`, `limit_reached`, `not_allowed`), count. No text is kept.

**Detector evidence** (attached to the `report` item; staff only)

| Field | Type | Notes |
|---|---|---|
| Code; subject | `pattern_*` code; request, account or centre donor record | |
| Inputs | Phone reuse: requests with code, centre, state, date and the number's role. Cloned story: both normalised texts, shared runs, similarity. Unknown relation: case reference, centre, check-in date, credited or not | Never a patient's identity, diagnosis or any medical data |
| Number | E.164 | Full to `platform_moderator`; masked as `+998 90 *** ** 67` to other readers (ACC-01 BR-2) |
| Parameters in force | Values used at detection | So that a later change does not rewrite history |

**Detector exception:** number (E.164), category (BR-28), note of up to 300 characters, set by, set at, valid until (at most `pattern.exception_days`), ended early by and when.

**Reference data:** CFG-07 codes: `report_reason` (`scam_or_payment_request`, `impersonation`, `harassment_or_threats`, `personal_data_exposed`, `fake_or_misleading`, `auto_hold_phone_or_card_number`, `auto_hold_bank_money_or_transport`, `auto_hold_link`, `auto_hold_profanity`, `pattern_phone_reuse`, `pattern_cloned_story`, `pattern_unknown_relation_donors`, `staff_referral`, `other`) and `request_end` (`fraud_or_scam`, `impersonation`, both (w)); SAF-05 pattern lists; PRA-01 keys `warning.scam` and the proposed `warning.scam_requester`, `warning.scam_donor`; CFG-05 official handles and quiet hours; HOS-01 and ONB-02 contact numbers; `loc.contact_allowlist` (LOC-01); CFG-06 switches.

**Seed for SAF-05's money category.** Examples only; the full list, uz-Cyrl forms (LOC-02) and spellings need native-speaker review before launch ([03 U9], OQ-11).

| Concept | uz-Latn | ru | en |
|---|---|---|---|
| Transport money | yo'l puli, yo'lkira, taksi puli, yo'l haqi, benzin puli | на дорогу, на такси, на проезд, на бензин | fare, taxi money |
| Send or pay | pul o'tkazing, pul tashlang, kartaga tashlab bering, to'lab bering, to'lov | переведите, скиньте на карту, оплатите, перевод | send money, transfer, pay |
| Advance, deposit, fee | oldindan, avans, zalog, xizmat haqi | предоплата, аванс, залог, за услуги | deposit, advance, fee |
| Paid donor, reward | pullik donor, pulga topshiraman, haq beramiz, mukofot puli | платный донор, за деньги, заплатим, вознаграждение | paid donor, we will pay |
| Amounts | 50 ming, 100k, so'm, sum, dollar, $ | тысяч, сум, долларов, $ | thousand, dollars |
| Payment details | Uzcard, Humo, Click, Payme, karta raqami | номер карты, Click, Payme | card number |

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | The donor pledges to their own request | No thread (BR-10) |
| E-2 | A personal block exists, or is created mid-thread | No thread, or the thread closes at once; what happens to the pledge is SAF-02's rule (BR-10, BR-11 c) |
| E-3 | A waitlisted donor is offered a place and accepts | The thread opens on entry to `pledge.pledged` (BR-10) |
| E-4 | Multi-visit platelet pledge over several weeks | One thread, open until `pledge.contact_relay_close_hours` after the last visit ends (BR-10, BR-11) |
| E-5 | A message is sent the moment the thread closes | Checked at commit; refused with "This is no longer possible" and the condition ([02 R-4]) |
| E-6 | A number written in words, with spaces, or with Cyrillic look-alike letters | Normalised first, then refused as contact details (BR-3, BR-13) |
| E-7 | A message holds both a card number and a phone number | Held, not refused, so the evidence stays (BR-13) |
| E-8 | "The bus stops at the hospital gate" | No money expression: delivered (BR-3) |
| E-9 | A requester offers to pay a donor's taxi in good faith | Held; "Do not deliver"; the requester is told the rule and the "Safety and scams" page; no scam notice to the donor (BR-14) |
| E-10 | A donor asks the requester for "yo'l puli" | Held urgent; "Scam": not delivered, thread closed, the requester receives the safety notice, sanction proposal (BR-14) |
| E-11 | The sender rephrases after a hold | Later messages wait behind the hold and are checked with it (BR-14) |
| E-12 | Both sides have held messages | Each side's queue is separate (BR-14) |
| E-13 | A hold is decided after the thread closed | Nothing delivered; sender told (BR-14) |
| E-14 | A photo of a card, a voice note, a contact card or a location is sent to the bot | Refused "Only text can be passed on" (BR-13) |
| E-15 | The daily message limit is reached | Refused until 00:00 Asia/Tashkent (BR-12) |
| E-16 | The sender is under a cooling-off that blocks `relay_message` | Refused with SAF-04's blocked-action screen; reading continues (BR-12) |
| E-17 | Requester without Telegram | SMS notices, throttled; text only in the panel (BR-15) |
| E-18 | The participant's number is `dormant` or `marked_foreign` | No SMS notice; messages wait in the panel; a shared donor number stops showing (BR-15, BR-16) |
| E-19 | The Telegram link breaks mid-thread | SMS notice from the next message; the panel keeps working (BR-15) |
| E-20 | Guest request not yet claimed | Messages wait; one claim reminder; delivered on claim or never if the thread closes first (BR-19) |
| E-21 | The requester delegates to a relative | The thread passes on; the donor gets the neutral line; the earlier requester reads up to the handover (BR-10, BR-19) |
| E-22 | The requester is suspended and no delegate exists | The thread closes (`no_acting_requester`); the donor's panel shows the centre's official numbers (BR-11 e) |
| E-23 | The patient dies and the request is closed compassionately | Threads close at once with "The request ended"; no relay message is sent ([00 §5.1] MS-6; BR-11 a) |
| E-24 | The request is cancelled as fraud | Threads close at once; SHD-04's notices carry the safety reminder (BR-7 a, BR-11 a) |
| E-25 | The donor shared a number, then withdrew the pledge | The number shows until the thread closes, or until "Stop sharing" (BR-16) |
| E-26 | After a shared number, someone asks for money by phone | Outside Bedonor; the notices were shown; "Report this donor" or "Report" opens `scam_or_payment_request` (BR-18) |
| E-27 | A requester asks a donor why they could not donate | The composer line says donors are not asked; the donor may stop messages or report harassment ([02 §4.2] invariant 6; BR-18) |
| E-28 | Someone types a patient's diagnosis in a message | Not blocked; the composer advises against it; deleted with the thread content (section 10); `personal_data_exposed` reports are possible (BR-18) |
| E-29 | `masked_relay` is switched off mid-conversation | Sending refused with the centre's numbers; history readable; held items continue (BR-31) |
| E-30 | A genuine official handle is reported as fake | Dismissed with "This is a genuine Bedonor account" (BR-23) |
| E-31 | A look-alike bot uses a centre's name | Impersonation flow with a Task to the `centre_admin` (BR-23) |
| E-32 | A hospital ward's number is on many requests | Excluded as a HOS-01 number (BR-25) |
| E-33 | A mahalla activist posts for four patients from one phone | Item; dismissed with `known_organiser` and an exception (BR-28) |
| E-34 | A mother posts monthly for one child [00 P4] | One patient: no hit (BR-25) |
| E-35 | One patient, requests for three components | Counted as one patient (BR-25) |
| E-36 | Two genuine families reuse a viral text | Cloned-story item; dismissed after the centres confirm both with the hospitals (BR-26) |
| E-37 | A short generic text such as "Please help, A+ needed" | Below `pattern.cloned_story_min_chars`: skipped (BR-26) |
| E-38 | The same story in Uzbek and in Russian | Not detected at MVP (no cross-language comparison); a known gap for TRS-03 |
| E-39 | A voluntary donor answers many requests through Bedonor and is recorded "unknown" each time | Pledge- and invitation-linked arrivals are excluded (BR-27) |
| E-40 | A donor without an account repeats unknown-relation donations | Keyed on PINFL or document; escalated to the latest centre's `centre_admin` (BR-27) |
| E-41 | The relation is back-entered from paper | The detector runs on back-entry with the original date ([00 §5.3] DP-6) |
| E-42 | The assigned platform moderator is a participant of the thread | Cannot review; reassigned ([02 §13.1.2] invariant 4) |
| E-43 | A caller asks support to read out the messages or the donor's number | Refused; support may close the thread or stop sharing at the participant's request (BR-17) |
| E-44 | The bot footer cannot render | The message is not sent (BOT-01 BR-2) |
| E-45 | A display name "Bedonor rasmiy" or with a tick symbol | Held by SAF-05 (BR-21) |
| E-46 | Two accounts of one donor are merged | Threads move with the pledges; conflicting pledges are released and their threads close (BR-11 b) |
| E-47 | A Bedonor template mentions the meal allowance | Published only after the compliance acknowledgement (BR-4) |
| E-48 | A screenshot of a fake "Bedonor" message asking for money circulates | "Safety and scams" page and CNT-02 warning; reports as `impersonation` (BR-23) |
| E-49 | An urgent request's donor writes at 02:00 to a requester without Telegram | The SMS notice is sent at once because the request is `urgent` (BR-15) |
| E-50 | A participant's account deletion is executed | The thread closes; that person's messages are deleted at once except those in open items or under legal hold; the other side sees "Message from a deleted account" (section 10) |

**Offline and low-literacy** ([00 §5.2]):

- **OL-1 No connection.** The relay needs a connection; nothing in it is needed for the visit, which runs on the request code or QR at the desk (REQ-04, DNR-01). A Telegram message typed offline reaches Bedonor when the phone reconnects and is checked against the thread as it is then.
- **OL-2 No smartphone.** SMS notices lead to the web panel; a family without a smartphone deals with the centre at the desk or by phone (MOD-06); a donor goes to the centre with the code.
- **OL-3 Shared phone.** Relayed text sits in the Telegram chat and is visible to whoever holds the phone; the composer advises against private details; shared numbers sit behind the panel; the app PIN protects it (ACC-05).
- **OL-4 Low literacy.** Warnings are short sentences with a warning icon and the words "Never pay"; desk staff say the warning aloud when handing over slips and the printable safety card (BR-30); voice from V2 (NTF-07).
- **OL-5 Language and script.** Headers, notices and buttons follow each participant's language; relayed text is shown as written; uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); SMS in the GSM-7 Latin variant unless Cyrillic was chosen.
- **OL-6 Data cost.** Text only: no images, previews or attachments in the relay; the "Safety and scams" page is text with one icon.

**Degraded connection and paper fallback** (desk steps that feed SAF-01; [00 §5.3])

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Relation to patient at a case-tagged check-in (MOD-02) | Recorded as usual; the detector runs on the confirmed save | Not recorded in Bedonor | Daily donor log entry with the case code and relation (RPT-05) | Back-entered before the close-out with the paper reference; BR-27 runs with the original date |
| Family slip and safety card | Printed as usual | Pre-printed stock of the safety card | The printable safety card (BR-30) | None |
| Pattern hint in the moderation inbox | The last loaded hint with its time | Not shown; the centre moderator calls the hospital as the PII checklist requires (MOD-01) | — | Shown when back online |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Relayed message | A clean message, or a hold decided "Deliver" | The other participant | `personal` | T | Bot (linked chat), panel | Plain text; header; "Reply", "Report", "Stop messages"; footer; silent during quiet hours (BR-15) |
| Relay notice | A message delivered or waiting for a participant without a linked chat | That participant | `personal` | T | SMS | No message text; once per `relay.sms_notice_min_interval_hours`; waits for the end of quiet hours unless `urgent`; never to `dormant` or `marked_foreign` numbers; gateway-approved template ([03 U6]) |
| Send outcome | The sender's own message refused or held | Sender | `personal` | T | Panel; the bot's reply in the conversation (NTF-01 BR-1 exception) | The general rule, never the matched word |
| Hold decided | `report: → dismissed` or `→ actioned` | Sender | `personal` | T | Bot, panel; SMS notice without a chat | "Delivered after a safety check", or "Not delivered" with the rule and the appeal route |
| Not delivered: conversation closed | A hold decided after closing | Sender | `personal` | T | Bot, panel | Neutral |
| Safety notice | A hold decided as a scam (BR-14) | The other participant | `personal` | T | Bot, panel; SMS notice | Audience notice; no accusation; names no person and only says the message broke the rule on money |
| Number shared | BR-16 | Acting requester | `personal` | T | Bot with the number and the requester notice; SMS notice with a link only | Once per sharing |
| Change of acting requester | BR-19 | Donor | `personal` | T | Panel line and bot | "The person managing this request changed" |
| Claim reminder | First message to an unclaimed guest request | Guest's number | `personal` | T | REQ-01's claim message (SMS or Telegram) | REQ-01 template, once per thread (MS-5 claim-link exception) |
| Safety reminder block | BR-7 (a), (d), (e) | Pledged donors and invitees; requester; reporter | `personal` | T | Inside the owners' messages (SHD-04, REQ-01, TRS-01) | Not a separate message |
| Tasks: pattern hint, unknown-relation Task, impersonation Task | BR-24, BR-27, BR-23 | Centre moderators; `centre_admin` | — | — | MOD-01 inbox; Blood Center Portal Tasks | Not messages |

No SAF-01 message states anyone's medical status, so none needs the `health` class; relayed text is user content that the composer asks people to keep free of health details (OQ-8). Every message goes only to verified destinations ([00 §5.1] MS-5), carries the official-handle footer in the bot (MS-7), tells third parties only neutral facts (MS-3) and yields to the cascades and the compassionate closure (MS-6). Nothing is budgeted (SHD-08).

- **Calls:** NTF-01 (delivery), NTF-03 (templates), BOT-01 and BOT-02 (bot surfaces, buttons), BOT-04 (mini app), ACC-05 (step-up), SAF-05 (patterns), SAF-02 (reports, blocks), TRS-01 (items), USR-04 (sanctions; SAF-04 from V1, blockable action `relay_message`), DPR-08 (donor display), LOC-01, LOC-02, LOC-03 (strings, normalisation), CFG-03 (parameters), CFG-05 (handles, footer, quiet hours), CFG-06 (switches), CFG-07 (codes), PRA-01 (texts), CNT-02 (warnings), HOS-01 and ONB-02 (excluded numbers), PUB-10 (document check), PRV-03 (audit), OPS-02 (SMS cost).
- **Called by:** RSP-03 (opens and closes threads, places S1), REQ-03 (S1, S5), REQ-01 (notices, pattern inputs, claim reminder), REQ-04, PUB-04, PUB-03, REQ-05 (warnings), SHD-04 (safety reminder on (w) endings), MOD-01 (hint), MOD-02 and MOD-03 (relation and pledge-link inputs), MOD-06 (printed slips), CNT-02 and CNT-03 ("Is this genuine?"), DRV-07 and DRV-08 (the safety line), SAF-04 (sanction notice line); V1: GRW-06, GRW-04, TRS-03 (builds on the detectors and evidence), BOT-05 (relay inside chat flows); V2: GRW-10.

## 10. Permissions and privacy

| Capability | Who |
|---|---|
| Read and write in a thread | Its two participants: the `donor` and the acting `requester`, own only ([00 §4.6 M05]) |
| Share or stop sharing a number | The donor; `support_agent` stops sharing at the donor's request |
| Close a thread | Either participant; `support_agent` at a participant's request ([00 §4.7 SG-9]); `system` (BR-11); a `platform_moderator` through an item decision |
| Read thread content | `platform_moderator` inside an open item assigned to them, audited (BR-17) |
| Read relay metadata | `support_agent`, `platform_moderator`, `platform_admin` |
| Decide holds and detector items; add exceptions | `platform_moderator` ([00 §4.6 M44]), never in an item where they are a participant, reporter or subject |
| Read detector items | `platform_moderator`; `platform_admin` and `support_agent` (read, M44); `regional_coordinator` for its viloyat (V1); centre moderators of the request's centre, read-only, for items about their requests |
| Parameters (CFG-03), switches (CFG-06), handles (CFG-05) | `platform_admin` ([00 §4.6 M50, M51]) |
| Scam-warning texts | `compliance_officer` (PRA-01) |

**Personal and medical data.** Relay threads, messages and shared numbers are personal data; message text may hold anything people type, including details of a patient's health that Bedonor does not ask for. Detector inputs are phone numbers, request texts and the relation to patient recorded at the desk; no detector reads medical data, and evidence never names a patient. Medical secrecy (Health Law 265-I Art. 45) is kept by design: staff never write in the relay, no centre-held medical information enters it, and requesters never learn why a donor did not come ([02 §4.2] invariant 6).

Legal basis ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator |
|---|---|---|
| Relay threads and messages | Ordinary-data consent and the terms accepted at registration (PRV-01; PRA-01 TU-3, CR-2) under Personal Data Law ZRU-547 (2019); article named by legal in the PRV-04 register (unverified) | Platform (`OD-14` default: the platform operates pledges) |
| Health details someone types into a message | Not sought; the composer advises against them; kept only for `relay.content_retention_days`; whether ZRU-547 Art. 25 requires more is OQ-8 | Platform |
| A donor's number shown to a requester | The donor's own instruction for one pledge, confirmed by step-up (BR-16), under the ordinary-data consent; whether the ZRU-547 Art. 31 notice of transfer applies when the person instructs it is OQ-8 (unverified) | Platform |
| Detector inputs, evidence and exceptions | Fraud prevention under the terms and community rules accepted at registration and the ordinary-data consent; article named by legal (unverified) | Platform; the relation to patient is recorded by the centre (MOD-02) and read by the platform for this purpose under `OD-14` (OQ-8) |
| Reports and held messages | As SAF-02 and TRS-01 | Platform |

- **Retention (PRV-04 from V1; seeded until then):** message text is deleted `relay.content_retention_days` after the thread closes, except messages in an open item or attached to a report, which follow `report.archive_after_days` [02 §16.11], and messages under legal hold. Thread metadata, sharing times and refusal counters are kept until the request is archived (`request.archive_after_days` [02 §16.1]) and then anonymised with it. Detector evidence follows its report; an exception is deleted when it ends, leaving its audit entry. On an executed account deletion the person's messages are deleted at once, except those in open items or under legal hold ([02 §15.2]).
- **Rights:** access and export of one's own threads and messages are part of data-subject requests (PRA-02 from V1; ACC-06 at MVP); correction does not apply to messages already delivered; deletion as above (ZRU-547 Art. 31).
- **Automated decisions:** refusals at send and holds are automatic but temporary and explained; every non-delivery, closure for safety and sanction is a platform moderator's decision, open to an appeal against a decision ([02 §13.3]).
- **Audit** (PRV-03, [02 R-2]): thread opened and closed with reason; message refused (category only) and held (code); hold decisions; every staff view of thread content; number shared and stopped, including by support on request; support closures on behalf; detector items, exceptions and their ends; parameter and switch changes; impersonation steps (Telegram report filed, escalation, warning requested).

## 11. Localization and regional notes

- Terms [00 §2.11], [00 §2.14]: Masked contact relay (yashirin aloqa / маскированная связь через бота), Scam warning (firibgarlikdan ogohlantirish / предупреждение о мошенничестве), Official handle (rasmiy akkaunt nomi / официальный аккаунт), Verified mark (tasdiqlangan belgi / отметка «проверено»), Impersonation (o'zini boshqa shaxs qilib ko'rsatish / выдача себя за другого), Pattern detection (shubhali holatlarni aniqlash / выявление подозрительных шаблонов). Working labels (LOC-03 review): "Write to the requester" (So'rov muallifiga yozish / Написать автору запроса), "Share my number" (Raqamimni ulashish / Поделиться номером), "Stop messages" (Yozishmani to'xtatish / Остановить переписку), "Safety and scams" (Xavfsizlik va firibgarlik / Безопасность и мошенничество).
- Relayed text is never transliterated: an Uzbek Cyrillic message reaches a Latin-script reader as written. Detection compares across scripts and both Uzbek Latin alphabets ([03 §8], [03 U9]) and treats straight, curly and backtick apostrophes alike.
- Phone numbers are recognised in every format ACC-01 BR-2 accepts and compared in E.164; landlines count for BR-25 [03 §5]; numbers are reissued after inactivity ([03 U5]), which is why notices never go to dormant or foreign numbers.
- Times show in Asia/Tashkent as DD.MM.YYYY HH:MM; the daily message limit resets at 00:00 Tashkent time ([00 §5.6] WR-7).
- SMS notices use the GSM-7 Latin variant with plain apostrophes, Cyrillic only by the person's choice, and need gateway-approved templates ([03 §5], [03 U6]).
- Some women prefer contact through family or female staff ([03 §13], [03 U15]): the relay protects donors' numbers by default and never prompts sharing; DPR-08's alias is the donor's only name in the relay.
- Payment names in the seed list follow local usage (Uzcard, Humo, Click, Payme); new services are added by SAF-05.
- Regions go live through CFG-06, Toshkent shahri (UZ-TK) first; Karakalpak and donor English arrive with LOC-04 (V1).

## 12. Analytics and success metrics

**Events:** thread opened and closed (reason); message delivered, refused (category), held (code), waiting; hold decided (outcome, minutes to decision); SMS notice sent; number shared and stopped (reason); report from the relay (code); "Stop messages", "Block"; "Safety and scams" page view, "Learn more" clicks, report buttons used there; detector hit (code, subject type, priority), item outcome, exception added and ended; impersonation report, Telegram report filed, escalation, CNT-02 warning live (times).

**KPIs:** the goals of section 2; share of pledges with at least one relay message and median time from pledge to first message; stop and block rates; refusal rate by category; hold rate and upheld share by code; `scam_or_payment_request` reports per 1,000 pledges and per 1,000 approved requests (also a TRS-01 KPI); detector volumes and action rates per detector and region; time from a confirmed look-alike to Telegram's report and to the CNT-02 warning; relay SMS notices per 100 relayed messages and their cost (OPS-02); reports after number sharing per 100 shares. Figures are reported by region, never below the GMA-03 minimum cell size for anything that could identify a person.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-13, E-10)** Given a pledged donor, when they send "yo'l puliga 50 ming tashlab bering" in the relay, then the message is held, a `report` item with `auto_hold_bank_money_or_transport` opens with urgent priority, the requester receives nothing and the donor sees "Held for a safety check".
2. **AC-2 (BR-2)** Given the MVP release, then no screen or bot flow accepts card details, shows a balance, takes a payment or runs a fundraiser; given GRW-06 live in one region (V1), then only that region's "Safety and scams" page lists partner offers.
3. **AC-3 (BR-3, E-6, E-8)** Given the uz-Cyrl message "йўл пулини картага ташланг", then it is held after LOC-02 normalisation; given "Avtobus darvoza oldida to'xtaydi", then it is delivered.
4. **AC-4 (BR-4, E-47)** Given a CFG-05 template draft that states the meal allowance, when it is submitted, then it matches the money category and cannot be approved until the `compliance_officer` records the statutory-guarantee acknowledgement.
5. **AC-5 (BR-5, BR-31, G2)** Given a region about to open the relay, when the readiness check runs, then every BR-5 surface shows its variant in uz-Latn, uz-Cyrl and ru, and a missing variant or an inactive PRA-01 key keeps `masked_relay` off there.
6. **AC-6 (BR-5)** Given any SMS other than a one-time code, then it carries no warning text and its link opens a page that shows the short or audience variant.
7. **AC-7 (BR-6)** Given the PRA-01 versions in force, then the short variant carries SW-1 as BR-6 reads it and SW-2, and the requester and donor notices each carry every BR-6 topic; a version missing a topic cannot be approved.
8. **AC-8 (BR-7, BR-11, BR-29, E-24)** Given a live request with two pledged donors and one invitee, when it is cancelled with `fraud_or_scam`, then all its threads close at once and SHD-04's notices to the three people carry the audience notice without naming anyone or the reason.
9. **AC-9 (BR-7)** Given any request, when REQ-01 sends "request received", then it carries the requester notice once; given a reporter whose `scam_or_payment_request` report is upheld, then TRS-01's outcome message carries the audience notice.
10. **AC-10 (BR-7, BR-14, E-10)** Given a hold decided "Scam", then the other participant receives one safety notice [personal, T], both sides see "Closed for safety", the sender's waiting messages are never delivered, and the platform moderator can propose a `fraud_or_scam` sanction that needs a second reviewer to become a ban.
11. **AC-11 (BR-8)** Given a guest in Andijon viloyati at MVP, when they open "Safety and scams", then they see blocks 1 to 9 in their language with the cited statutory guarantees, the official handles with the verified mark and no partner offer or transport code, and no amount in so'm.
12. **AC-12 (BR-9, G1)** Given a request whose contact person number is +998 90 123 45 67, then no donor-facing screen, bot message, SMS or support answer shows it; given a donor who has not shared, then no requester-facing surface shows the donor's number or username.
13. **AC-13 (BR-10, E-1, E-3)** Given a pledge in `pledge.waitlisted`, then no thread exists, and when the offer is accepted a thread opens; given a donor pledging for a request they act for, then no thread opens.
14. **AC-14 (BR-10, BR-11, E-2)** Given a personal block between the donor and the requester, then no thread opens on a pledge; given a block created during an open thread, then the thread closes at once.
15. **AC-15 (BR-11, E-4)** Given a two-visit plasma pledge whose second visit is credited on 17.11.2026 at 11:20, then the thread stayed open between the visits and closes at 19.11.2026 11:20 with the default `pledge.contact_relay_close_hours`.
16. **AC-16 (BR-11, E-23)** Given an open thread, when the request is closed with `patient_died`, then the thread closes at once, both sides see "The request ended" and no relay message is sent to either side.
17. **AC-17 (BR-11, E-22)** Given an open thread, when the donor's account becomes `account.suspended`, then the thread closes at once and the requester sees "No longer available"; given a suspended requester without a delegate, then the request's threads close and each donor's panel shows the centre's official numbers.
18. **AC-18 (BR-11, BR-18)** Given an open thread, when the requester taps "Stop messages", then the thread closes for both sides, cannot be reopened for that pledge, and the pledge state does not change.
19. **AC-19 (BR-12, E-15)** Given a donor who has sent `relay.max_messages_per_sender_day` messages in a thread today, when they send another at 23:50, then it is refused with "Daily limit reached", and at 00:05 Asia/Tashkent a new message is accepted.
20. **AC-20 (BR-12, E-16)** Given a donor under a sanction that blocks `relay_message`, when they send, then SAF-04's blocked-action screen shows and nothing is sent, while the requester's messages still reach them.
21. **AC-21 (BR-13, A1)** Given the donor message "Call me: 90 123 45 67", then it is refused with the wording that offers "Share my number", only a `contact_details` count is stored and the number joins BR-25's inputs; given the requester message "@sardor_uz ga yozing", then it is refused with the requester wording.
22. **AC-22 (BR-13, E-14)** Given a photo, voice note, contact card or location sent to the bot in a thread, then the bot replies "Only text can be passed on" and nothing is relayed.
23. **AC-23 (BR-13, E-7)** Given "Kartam 8600 1234 5678 9012, tel 90 123 45 67", then the message is held under `auto_hold_phone_or_card_number`, not refused; no sender notice ever names the matched word.
24. **AC-24 (BR-14, E-11, E-12)** Given a held donor message, when the donor sends two more, then both show "Waiting" and reach nobody, while the requester's own messages are still delivered to the donor.
25. **AC-25 (BR-14)** Given a held message decided "Deliver", then it and the waiting messages are delivered in order with their original times and "Delivered after a safety check", and the sender is told.
26. **AC-26 (BR-14, E-9)** Given a held requester message offering to pay a donor's taxi, when it is decided "Do not deliver", then it is never delivered, the waiting messages are checked one by one, the requester is told the rule and the route for an appeal against a decision, and the donor receives no safety notice.
27. **AC-27 (BR-14, E-13)** Given a held message whose thread closes before the decision, when the item is later dismissed, then nothing is delivered and the sender reads "Not delivered: the conversation had closed".
28. **AC-28 (BR-15, E-17)** Given a requester without a linked chat and with a verified number, when a donor sends three messages within an hour, then one SMS notice without the text is sent, no other until `relay.sms_notice_min_interval_hours` has passed, and all three messages are in the panel.
29. **AC-29 (BR-15, E-18, E-19)** Given a requester whose binding is `phone_verification.dormant`, then no SMS notice is sent and messages wait in the panel; given a link that becomes `telegram_link.broken`, then the next message produces an SMS notice.
30. **AC-30 (BR-15, E-49)** Given quiet hours, then relayed bot messages arrive without sound; an SMS notice for a request flagged `urgent` is sent at once and one for a standard request waits until `quiet_hours.end_time`.
31. **AC-31 (BR-15)** Given a uz-Cyrl message to a requester who reads uz-Latn, then the text arrives exactly as written with the header and buttons in uz-Latn; no relayed text is ever sent by SMS or e-mail; the requester's name never appears to the donor.
32. **AC-32 (BR-16)** Given an open thread, when the donor taps "Share my number" and passes step-up, then the requester sees the number in S1 and in the pledge list with the requester notice and receives one bot message with it; an SMS-only requester receives a link and never the number.
33. **AC-33 (BR-16, E-18, E-25)** Given a shared number, when the donor taps "Stop sharing", the thread closes or the binding becomes `dormant`, then the number leaves every requester screen at the next rendering; requesters have no control to share their own number.
34. **AC-34 (BR-17, E-43)** Given a support agent asked by a caller to read the messages or the shared number, then support sees only metadata and cannot open content, and can close the thread or stop sharing at the participant's request, recorded as on behalf.
35. **AC-35 (BR-17, E-42)** Given a held message whose assigned platform moderator is a participant of the thread, then they cannot open the item and it is reassigned; each content view by the assigned platform moderator writes an audit entry; centre staff have no view of any thread.
36. **AC-36 (BR-18)** Given a received message, when the requester reports "Asked me for money" and confirms the line about the platform moderator, then a `scam_or_payment_request` report opens about that message with the thread available to the assigned platform moderator, the thread stays open and the donor never learns who reported.
37. **AC-37 (BR-19, E-21)** Given an open thread, when the requester's delegate accepts, then the donor sees "The person managing this request changed", new messages go to the delegate, and the earlier requester reads only messages up to the handover.
38. **AC-38 (BR-19, E-20)** Given an unclaimed guest request with a pledge, when the donor writes, then the message waits, REQ-01's claim reminder is sent once for the thread and the message is delivered on claim; if the thread closes first, it is never delivered.
39. **AC-39 (BR-20)** Given the CFG-05 list, then each official handle on the "Safety and scams" page and in bot Help carries the verified mark; when a handle leaves the list, its mark disappears at the next rendering; no share image, printout or document contains the mark.
40. **AC-40 (BR-21, E-45)** Given the display name "Bedonor rasmiy" or one with a tick symbol, then SAF-05 holds it; no public donor profile, request card or event shows a verification label of a person.
41. **AC-41 (BR-22, E-44)** Given any bot message, then it ends with the footer carrying the CFG-05 handle and the short warning, and a message whose footer cannot render is not sent.
42. **AC-42 (BR-23, E-30, E-31)** Given a report of "@bedonor_yordam_bot", when the platform moderator confirms a look-alike, then Telegram's report is noted, the item is `escalated` to the `compliance_officer`, a CNT-02 warning can be published and, if it imitates a centre, the `centre_admin` gets a Task; given a report of an official handle, the reporter is told "This is a genuine Bedonor account".
43. **AC-43 (BR-24)** Given a detector hit about a request in `request.pending_moderation`, then a `report` item with the internal code opens, the detector holds, hides and delays nothing, the centre inbox shows S9 with read-only access, and the requester never sees the code; the item is urgent when the request is flagged `urgent` or live, otherwise standard.
44. **AC-44 (BR-25, E-32 to E-35)** Given one number as contact person on requests for three distinct patients within 30 days, then a `pattern_phone_reuse` item opens about the newest; given one patient with three components or monthly requests for one child, or a HOS-01 department's number, then no item opens.
45. **AC-45 (BR-26, E-36, E-37)** Given two requests by different accounts for different patients whose 120-character normalised messages share at least 85% of their five-word runs, then a `pattern_cloned_story` item opens about the newer with both texts; given a text shorter than `pattern.cloned_story_min_chars` or identical to a MOD-06 desk default, then no item opens.
46. **AC-46 (BR-27, E-39 to E-41)** Given a person recorded "unknown" at case-tagged check-ins for three cases within 365 days without a pledge or invitation link, then a `pattern_unknown_relation_donors` item opens, escalated to the latest centre's `centre_admin` as a Task when the person has no account; pledge-linked arrivals never count; back-entered check-ins count from their original dates; the donations stay recorded.
47. **AC-47 (BR-28)** Given a phone-reuse item dismissed with the exception `known_organiser`, when the number appears on a fourth patient's request within `pattern.exception_days`, then no item opens; when a user reports the number with `scam_or_payment_request`, then an item opens regardless.
48. **AC-48 (BR-30)** Given a family slip printed at the desk (MOD-06), then it carries the official handle and the short warning; the printable safety card is downloadable in uz-Latn, uz-Cyrl and ru from the "Safety and scams" page.
49. **AC-49 (BR-31, E-29)** Given `masked_relay` switched off in Samarqand viloyati, then sends there are refused with the centre's official numbers, open threads keep their closing times, histories stay readable and held items continue; when it is switched back on, cleared messages of still-open threads are delivered.
50. **AC-50 (BR-11, E-46)** Given two accounts of one donor merged, then threads move with their pledges to the surviving account and threads of released conflicting pledges close.
51. **AC-51 (section 10, E-50)** Given an executed deletion of a donor's account, then the thread closes, the donor's messages are deleted except those in an open item, and the requester sees "Message from a deleted account".
52. **AC-52 (section 10)** Given a thread closed on 01.12.2026, then its message text is deleted on 31.12.2026 with the default `relay.content_retention_days`, except messages attached to a report or under legal hold.
53. **AC-53 (BR-11, BR-12, E-5)** Given a thread whose closing time is 19.11.2026 11:20, when a message is committed at 11:20:01, then it is refused with "This is no longer possible" and the panel shows "Messages closed on 19.11.2026".
54. **AC-54 (BR-18, E-26)** Given a donor's shared number, when the requester taps "Report this donor" and picks "Asked me for money", then a `scam_or_payment_request` report opens about the donor with the pledge and request references.
55. **AC-55 (BR-13, BR-18, E-27, E-28)** Given the requester's composer, then it shows "Do not write the patient's name, diagnosis or any phone number. Donors are never asked why they could not come."; a message naming a diagnosis is delivered as written, and the donor can report it as "Shared someone's private details" or "Rude or threatening" and stop messages.
56. **AC-56 (BR-23, BR-26, E-38, E-48)** Given a screenshot of a fake "Bedonor" message asking for money, when a visitor reports it with "Report a fake account" on the "Safety and scams" page, then an urgent `impersonation` item opens with the screenshot and follows BR-23; given the same story posted in Uzbek and in Russian for two patients, then no cloned-story item opens at MVP.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Should relay availability become a `contact_relay` machine in 02-lifecycles? | No: keep it a condition derived from `pledge` states and BR-11; if a machine is added, the four conditions of section 5.4 become its states | Lead product manager (owner of 02-lifecycles) |
| OQ-2 | Register the `relay.*` and `pattern.*` names in [00 §7] and under CFG-03 BR-28, and the range of `pledge.contact_relay_close_hours`? | Yes, as section 6 | Lead product manager with the CFG-03 author |
| OQ-3 | Add PRA-01 keys `warning.scam_requester` and `warning.scam_donor` with the BR-6 topics as MVP keys of the launch seed? | Yes; until approved, the short variant is shown in their places | `compliance_officer` with the PRA-01 author |
| OQ-4 | Read SW-1 as "nobody (Bedonor, centre staff, donors or requesters) may ask you for money or card details for donating or for finding donors"? | Yes | `compliance_officer`, legal |
| OQ-5 | Let CFG-07 set urgency by subject: relay money and card holds and detector items about live or urgent requests are urgent although their codes are not (u)? | Yes, as BR-24 | CFG-07 author |
| OQ-6 | May requesters share their own number with a pledged donor? | No: the "transport money" scam targets families, and the visit needs no contact with the family | Product owner |
| OQ-7 | Align [02 §3.4] invariant 11 and the [00 §4.6] note M05 ("never a phone number") with [02 §4.2] invariant 5 (donor opt-in)? | Yes, opt-in under BR-16; if refused, `donor_number_sharing` stays off everywhere | Lead product manager |
| OQ-8 | Legal questions: the basis and class of relay content (`personal`, or content only behind sign-in as for `health`); whether the ZRU-547 Art. 31 transfer notice applies when a donor instructs sharing; reading the desk-recorded relation to patient for fraud detection under `OD-14` | Section 10 as written; class `personal` with the composer guidance | Legal |
| OQ-9 | Add the CFG-06 switches `masked_relay` and `donor_number_sharing`? | Yes, behaving as BR-31 | CFG-06 author |
| OQ-10 | Should the operator hold look-alike usernames of the official handles? | Yes: register the obvious variants at launch, unlisted | `platform_admin` for the operator |
| OQ-11 | SAF-05 ownership of the money and impersonation word lists, their native-speaker review, and the code for BR-21 holds | SAF-05 owns and maintains the lists from the section 7 seed, reviewed through LOC-03 before launch; BR-21 holds use `impersonation` | SAF-05 author |
| OQ-12 | Offer a printable safety card for desks? | Yes: one page in uz-Latn, uz-Cyrl and ru, reviewed by the RBTC | Product owner with the RBTC |

Open decisions and unverified facts this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Who operates relay content, shared numbers and detector data | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table; OQ-8 |
| `OD-12` | Terms of appeals against non-delivery, closures for safety and sanctions | Configurable SLAs seeded with NHSBT-style values | Legal | `appeal.*` parameters [02 §16.11], applied through SAF-04 |
| [03 U13] | Informal paid replacement donors exist and families sometimes pay strangers | Assumed real; BR-27 flags repeated unknown-relation donors | RBTC | `pattern.unknown_relation_*` parameters; the detector can be left without items by raising the threshold |
| [03 U5] | Numbers are reissued after inactivity and phones are shared | Assumed real | Not named in [03 §14] | Notices only to verified numbers (BR-15); shared numbers stop on dormancy (BR-16) |
| [03 U6] | SMS sender names and templates need gateway approval | Assumed | Legal with the gateways | The relay notice is a CFG-05 template |
| [03 U9] | Revised Uzbek Latin alphabet and spellings in the word lists | Old and new spellings both valid | LOC-01 | SAF-05 lists, normalisation by LOC-02 |
