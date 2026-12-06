# NTF-01 — Notification core and delivery channels

| Field | Value |
|---|---|
| Feature ID | NTF-01 |
| Portal | Platform (cross-cutting) |
| Area | Notifications and Messaging |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01 |
| Related | NTF-02, NTF-03, NTF-05, SHD-08, RSP-03, RSP-05, GAM-03, BOT-01, BOT-02, SCH-04, MOD-01, USR-06, OPS-02, CFG-05, CFG-06, ACC-02, ACC-05, ACC-06, ACC-08, ONB-01, ONB-04, ONB-06, LOC-01, REQ-01, USR-02, USR-04, DNR-09, PRV-02, PRV-03; from V1 NTF-04, NTF-06, LCY-04, GRW-04, DRV-07, OPS-03, OPS-05, USR-08, USR-09, PRV-04, PRA-02, PRA-05; V2 NTF-07, BOT-06 |

## 1. Summary

NTF-01 is the single delivery service through which every Bedonor feature reaches a person. An owner feature that commits a transition whose side effect is a message (Notify X [class, T or B], [02 §1.5]) hands NTF-01 a message request. NTF-01 decides whether the message may still go, when, and on which channel; has NTF-03 render it at the moment of sending; and delivers it along the notification cascade [00 §2.11 Notification cascade]: the donor Telegram bot first, SMS from a registered sender as the fallback, the staff bot and portal notices for staff work, email only when switched on, the in-app inbox from V1 (NTF-04) and voice from V2 (NTF-07). It retries, removes duplicates, suppresses what must not go (accounts that are suspended, deleted, merged or deceased; numbers that are dormant or marked foreign; people reported deceased; refusals by preferences or the contact budget) and writes the delivery log [00 §2.16 Delivery log] that support (USR-06) and operations (OPS-02) read. It serves the student who lives in Telegram [00 P1], the relative without an account who needs an SMS tonight [00 P3] and the station director who wants a predictable SMS bill [00 P8]. Local facts shape it: Telegram reaches 76% of the internet audience [03 §6] and bot messages are free, while SMS is paid per segment and Uzbek apostrophe letters or Cyrillic cut a segment from 160 to 70 characters [03 §5]; numbers are reissued after inactivity [03 U5]; and medical secrecy under Health Law 265-I Art. 45 keeps health content out of message bodies [00 §5.1]. Reference platforms: the American Red Cross separates transactional from promotional messages, yet a deferred donor kept receiving its promotional texts; NHS Give Blood makes cancellation notices impossible to switch off and piloted a one-tap "Please Confirm" message 48 hours before the slot; DonorUA notifies donors through a Telegram bot they opt into; BloodConnect calls a donor at most twice a month; Damu-Sasa and LifeBank reach feature phones by SMS and USSD.

## 2. Goals and non-goals

- **Goals:**
  - G1: At least 98% of transactional messages that are not suppressed are delivered on some channel before their send-by time (measured in OPS-02 as its G4).
  - G2: Transactional messages due at once reach a first delivery within 30 seconds at the median and 5 minutes at the 95th percentile, excluding the waits the rules impose (BR-5, BR-9, BR-15).
  - G3: At least 85% of messages to accounts with a linked chat are delivered by the bot without an SMS.
  - G4: Zero `personal` or `health` deliveries outside the destinations of BR-9 to BR-12 (OPS-02's `possible_misdirection` count, OPS-02 BR-19) and zero health content in any bot, SMS or email body.
  - G5: Zero duplicate deliveries of one dedup key to one addressee.
  - G6: Every message has a final outcome by its send-by time plus `delivery.receipt_wait_hours`.
- **Non-goals** (owner in brackets): template keys, texts, variables and rendering (NTF-03, CFG-05); preferences, opt-outs, STOP handling and email addresses (NTF-02, PRV-01); caps, exemptions, digests and the emergency override (SHD-08, values in CFG-05; CNT-05 from V1); audiences, broadcast approval and staging (NTF-05, OUT-01); channel health, the bounce catalogue, SMS holds, costs and bulk resends (OPS-02); the support screens for one person's log and a single resend (USR-06); one-time codes, which ACC-01 sends itself (ACC-01 BR-5, BR-6); transitions of the phone binding and the Telegram link (ACC-05, ACC-02); bot dialogue and button actions (BOT-01, BOT-02); the staff-bot link and dialogue (ONB-06); masked contact relay rules (RSP-03, SAF-01); the donor inbox (NTF-04, V1); regional channel posts (NTF-06, V1); voice (NTF-07, V2); SMS keywords and USSD (BOT-06, V2); death reports (DNR-09 at MVP, USR-09 from V1); the retention schedule (PRV-04, V1); gateway contracts and credentials (deployment configuration until OPS-03, V1).

## 3. Users and roles

| Actor | What they do in NTF-01 |
|---|---|
| `system` | Accepts requests, checks them, plans channels, sends, retries and records outcomes |
| Owner features | Raise requests after their transitions commit, may withdraw waiting messages about an object, read outcomes; never send by themselves (BR-1) |
| `donor`, `requester` | Receive messages on their verified destinations, act through deep links and BOT-02 buttons, set preferences in NTF-02 |
| `guest` | Receives only the messages of their guest request, on the number and chat proved for it (BR-11) |
| Centre roles, `regional_coordinator` (V1), platform roles | Receive staff-work messages in portal notices and the staff bot while their assignment covers the object (BR-12) |
| `support_agent` [00 §4.6 M42] | Opens one person's delivery log with a recorded purpose and resends one transactional message, in USR-06 (BR-31, BR-32) |
| `platform_admin` [00 §4.6 M51, M60] | Changes NTF-01's settings in CFG-05 (BR-34); monitors and resends in batches in OPS-02; receives flood-guard notices (BR-26) |
| `compliance_officer` | Sees the key and object of a `health` row only while recording a data-subject request or a breach case (BR-32) |
| `super_admin` | Reads USR-06 and OPS-02 as [00 §4.6 M42, M60] allow |

Personas served: [00 P1, P2, P3, P4, P6, P8, P9, P10].

## 4. User stories

1. As a first-time donor who lives in Telegram [00 P1], I want my booking messages in the bot, so that I do not hunt through SMS.
2. As a regular donor who reads Cyrillic [00 P2], I want SMS in the letters I chose when the bot cannot reach me, and no shortage appeals at night.
3. As a relative who submitted a request without an account [00 P3], I want its status and claim link by SMS on the number I proved.
4. As the mother of a child with thalassaemia [00 P4], I want a centre's cancellation to reach me although I switched off promotions.
5. As a deferred donor who shares a phone with family, I want the phone to show only "you have a new message".
6. As the new holder of a reissued SIM card, I do not want the previous holder's reminders.
7. As a registrar [00 P6], I want staff notices in the staff bot and the portal, never in my personal donor chat.
8. As a station director [00 P8], I want SMS used only when Telegram fails, so that the bill stays predictable.
9. As a support agent [00 P10], I want to see what was sent, when and how, without seeing health content.
10. As a platform administrator [00 P9], I want a defective feature to be unable to flood a person with messages.

Unhappy paths: the person blocks the bot while a reminder waits; the only SMS gateway is down; a request closes while its alert waits for the morning; the account is suspended between request and send; two features message one person about one appointment.

## 5. How it works

### 5.1 Entry points

- Side effects of committed owner transitions and owner timers such as reminders [02 §1.5].
- Broadcast stages handed over by NTF-05 (OUT-01 for centres, RSP-05 for request fan-out), and digests requested by SHD-08.
- Resends: one message from USR-06; batches from OPS-02 (OPS-02 BR-17). Test sends from CFG-05 (CFG-05 BR-13) and probes from OPS-02 (OPS-02 BR-3).
- Inbound signals: Telegram's chat reports, provider receipts and, where a gateway offers a reply route, SMS replies (BR-29).
- For the people messaged: the message, its deep link and its buttons; for staff, "Notices" in the portal header (S1).

### 5.2 Main flow

A booking reminder [personal, T] to a donor whose chat is linked:

1. APT-04 commits its timer and raises a request: the key, the donor's account in the context `own_activity`, the appointment as triggering object with the states in which the reminder applies (`appointment.booked`, `appointment.reminded`, `appointment.confirmed`), a dedup key, the variables, not-before now and send-by at the slot start (BR-2, BR-5).
2. NTF-01 validates the request, applies deduplication and records the message `in_delivery` (BR-2, BR-4).
3. It checks, in this order: account state (BR-7), person flags (BR-8), destinations for the class (BR-9) and the appointment's current state (BR-27). A budgeted message would also pass preferences, the contact budget and quiet hours (BR-13 to BR-15).
4. It builds the channel plan: donor bot, then SMS (BR-17).
5. NTF-03 renders the bot text in the donor's language with BOT-02's buttons, the footer and a deep link (BR-19 to BR-21).
6. Telegram accepts it: the attempt and the message become `delivered`, and APT-04 is told (BR-28).
7. Had the bot not delivered within `notification.telegram_fallback_seconds`, NTF-01 would have sent the SMS text from the sender, and on the budget line, of the appointment's centre and awaited the gateway's receipt (BR-18, BR-22).

### 5.3 Alternative flows

- **A. No linked chat.** SMS is the first channel; with no reachable destination the message ends `suppressed` (`no_destination`) and the owner is told (BR-17).
- **B. Budgeted message.** SHD-08 answers send, wait, digest or refuse; SMS only while the budget class's fallback is on (BR-14, BR-18).
- **C. Health class.** Bot, SMS and email carry only the neutral notice and a deep link; the content is read behind sign-in (BR-19).
- **D. Staff work.** Portal notice and staff bot; SMS only where the key allows it (BR-12).
- **E. Guest request.** The number proved with the guest code, and the originating chat (BR-11).
- **F. Binding not verified.** `public` messages and security notices go; `personal` and `health` messages wait for re-verification (BR-9, BR-10).
- **G. Disruptions.** Outages (BR-18, BR-22), kill switches (BR-16) and account cascades (BR-7) change at once what may go; resends are new linked messages (BR-31); the V1 inbox and V2 voice join the plan under BR-24.

### 5.4 States and transitions

NTF-01 adds no machine, state or transition of [02] ([00 §5.5 RF-3]). It reads `account` [02 §10.1], `phone_verification` and `telegram_link` [02 §10.2], `role_assignment` [02 §10.3], `broadcast` [02 §14.3] and the state of each triggering object. It contributes to `telegram_link: linked → broken` only by passing failures to ACC-02 (ACC-02 BR-16), and to `phone_verification` transitions only by passing replies to ACC-05 (BR-29). Its own records carry attribute values, as OPS-02 proposed (OPS-02 section 7 and OQ-1), with the reasons of BR-27:

| Record value | Meaning | Changes to | Who or what | Side effects |
|---|---|---|---|---|
| Message `in_delivery` | Accepted; attempts waiting, running or being retried | `delivered`, `undelivered`, `suppressed` | `system` | Current wait reason kept (BR-27) |
| Message `delivered` | At least one attempt delivered | None (final) | `system` | Owner told (BR-28); SHD-08 told for budgeted messages (BR-14) |
| Message `undelivered` | Attempts were made and none delivered; end reason `failed` (channels failed, or skipped after an attempt), `unconfirmed` or `send_by_passed` | `delivered` on a late receipt | `system`, provider receipt | Owner told; resendable (BR-31) |
| Message `suppressed` | Ended by a message-level reason of BR-27, or every channel skipped before any attempt; attempts already made are kept | None (final) | `system`, owner withdrawal | Owner told; never a failure in OPS-02 (OPS-02 BR-1) |
| Attempt `queued` | Waiting on its channel | `accepted`, `delivered`, `failed_temporary`, `failed_permanent`, `suppressed` | `system` | Wait reason |
| Attempt `accepted` | The provider took it; a receipt is awaited | `delivered`, `failed_temporary`, `failed_permanent`, `unconfirmed` | Provider, `system` | Fallback stops (BR-18) |
| Attempt `delivered` | Receipt received; for a bot, accepted by Telegram; for a portal notice, placed | None (final) | Provider, `system` | Cascade ends unless `every_destination` (BR-17); a portal notice never ends it (BR-23) |
| Attempt `failed_temporary` | Retryable failure (OPS-02 BR-6) | `queued` for a retry; final when retries end | `system` | Retry (BR-25) |
| Attempt `failed_permanent` | Not retryable on this destination | None (final) | `system` | Next channel; Telegram failures to ACC-02 or ONB-06 (BR-21); SMS failures count toward OPS-02's hold (OPS-02 BR-7) |
| Attempt `unconfirmed` | Accepted, no receipt within `delivery.receipt_wait_hours` | `delivered` on a late receipt | `system` | No retry, no fallback (BR-22) |
| Attempt `suppressed` | This channel was skipped for the message | None (final) | `system` | Skip reason (BR-27) |

### 5.5 Screens and key UI elements

- **S1 Notices** (Bildirishnomalar / Уведомления): the portal-notice list in the header of the Blood Center Portal and the Admin Portal. It shows an unread count and items newest first with title, time and source feature; opening an item marks it read and follows its deep link; "Mark all as read". Items drop off after `notification.portal_notice_days`. Empty: "No notices". An item whose target the viewer may no longer open shows "No longer available to you" ([00 §4.7 SG-6]). Load failure: "Could not load notices" with "Try again"; nothing is marked read until the platform confirms it.
- **S2 Delivery status labels**, wherever an owner screen (OUT-01, SCH-03, MOD-03, REQ-03 and others) or USR-06 shows a message: "Sending" (Yuborilmoqda / Отправляется), "Waiting until HH:MM", "Waiting for the person to confirm their number", "Delivered by Telegram", "Delivered by SMS", "Sent, delivery not confirmed", "Not delivered" (Yetkazilmadi / Не доставлено) and "Not sent: [reason]", derived from section 7 and worded in LOC-01's catalogue. A message never shows as delivered before a delivery is confirmed.
- **S3 Delivery-log record**, laid out by USR-06: per message the key name (or "Health notice"), class, T or B with budget class, triggering object (never for `health`), times, outcome and reason; per attempt the channel, masked destination, sender, gateway, language, letters, encoding, segments, status, error class and rendered body (for `health`, the neutral notice).

Channel matrix ([00 §5.2]). NTF-01 is a PLT feature, but every donor channel carries its output:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: open a message's deep link | Complete (target behind sign-in) | Complete (link or BOT-02 button) | Complete (launch data, BOT-04) | Handoff → web or mini app | None |
| Identification of the addressee | None at MVP; inbox from V1 (NTF-04) | The `telegram_link.linked` chat (ACC-02) | Same account as the chat | The verified number, or a guest's proved number (BR-11) | Assisted: staff confirm identity before telling anything (DNR-01) |
| Receive a transactional message | Partial: owner screens show the current state; inbox from V1 | Complete (first channel) | Partial: inbox from V1 | Complete (fallback, or first channel without a chat) | Assisted: staff tell the person under the owner's rules |
| Receive a budgeted message | Partial: inbox from V1 | Complete, within the contact budget (SHD-08) | Partial: inbox from V1 | Complete only while the class's SMS fallback is on | None |
| Receive a `health` message | Complete (content behind sign-in) | Notify (neutral notice and link) | Complete (behind launch data and the PIN, ACC-05) | Notify (neutral notice and link) | Assisted (screening room; class C reasons only in person) |
| Act on a message | Complete | Complete (BOT-02 buttons) | Complete | Handoff → web or mini app; keywords from V2 (BOT-06) | Assisted |
| Recovery: a message did not arrive | Complete (owner screen; support route, USR-06) | Complete (Start restores a broken link after the challenge, ACC-02 BR-17) | Handoff → bot | Notify (ACC-05 challenge to a dormant number) | Assisted (support resends one transactional message, BR-31) |

## 6. Business rules

**Intake**

- **BR-1 One route.** Every message addressed to a person goes through NTF-01, the only sender through the donor bot, the staff bot, the SMS gateways, the email provider and, from V2, voice. Not NTF-01's: one-time codes, which ACC-01 sends through Telegram Gateway, SMS and missed calls and writes to the same delivery log (ACC-01 BR-5, BR-6); replies inside a conversation the person started (BOT-01, BOT-02, ONB-06); posts in public regional channels (NTF-06, V1). Masked-relay messages between a donor and a requester are requests of their owner (RSP-03, SAF-01) carrying the relayed text as a variable that SAF-01 and SAF-05 have cleared; NTF-01 never adds a number or handle. Test sends (CFG-05 BR-13) and probes (OPS-02 BR-3) are NTF-01 messages marked "TEST", outside the contact budget, on the platform budget line and excluded from the KPIs.
- **BR-2 Message request.** An owner raises a request only after its transition commits ([02 §1.6] R-4); a rolled-back transition raises none. A request names:
  - the template key (NTF-03);
  - one addressee: an account in the context `own_activity` or `staff_work`, an object destination (BR-11), or the destinations of a security notice (BR-10);
  - the triggering object and the states, and any flags, in which the message still applies;
  - a dedup key and the variable values;
  - optionally a not-before time (default: at once), a send-by time (BR-5), a raised class (BR-3), the version a broadcast pinned (OUT-01 BR-12) and a broadcast reference and stage.

  NTF-01 refuses, sends nothing and tells the owner the reason when the key has no active version (CFG-05), the key does not allow the addressee type, a declared variable is missing or over its limit (CFG-05 BR-5), or send-by has passed.
- **BR-3 Key attributes.** NTF-01 takes from each key's NTF-03 definition (proposed to NTF-03, OQ-1): the floor class; the delivery type, T or B with its budget class (`urgent_request_alerts`, `shortage_appeals`, `recall`, `promotional`); the allowed channels; the budget-line rule (CFG-05 BR-25); and the flags `hold_in_quiet_hours` (BR-15), `every_destination` (BR-17), `stops_at_sms_cap` (BR-22), `security_notice` (BR-10), `rights_and_sanctions` (BR-7), `object_destination` with its object type (BR-11) and `no_inbox` (BR-24). A broadcast message takes its delivery type and budget class from the broadcast's purpose [02 §14.3]. An owner may raise a message's class above the floor, never lower it; NTF-01 records the class applied (OUT-01 BR-12; [00 §5.1 MS-1, MS-8]).
- **BR-4 Deduplication.** One owner, addressee and dedup key give one message. A repeat within `notification.dedup_window_days` after the first message's send-by returns the first message's reference and is recorded `suppressed`, reason `duplicate`. Retries, fallbacks, re-checks and outage recovery never create a second message, and one broadcast reaches an account once across its stages (NTF-05). Owners choose dedup keys that change only when the person should hear again (LCY-02 BR-17 (a)); dedup keys hold no personal data.
- **BR-5 Timing.** No attempt is made before not-before or after send-by, both Asia/Tashkent ([02 R-5]).
  - Send-by is the owner's, else the key's NTF-03 default, else `notification.default_send_by_hours` after acceptance. Owners set it to the latest useful moment, for a reminder the slot start.
  - A broadcast message's send-by is the broadcast's latest send time (`broadcast.latest_send_hours` [02 §16.12]); a request alert's ends with the request's live states.
  - When send-by passes, a message never attempted ends `suppressed` (`send_by_passed`); one with attempts ends `undelivered` (end reason `send_by_passed`).
  - Messages caused by records made offline (SCH-07, V1) or entered from paper are requested only when the record syncs or is back-entered, and their times count from then ([02 R-8]; [00 §5.3 DP-8]).
- **BR-6 Order and priority.** For one addressee and one triggering object, messages are attempted in the order their requests were accepted: a later message waits (`ordering`) while an earlier one waits for anything other than its not-before time, and the earlier one is re-checked first (BR-27). When provider throughput is the limit, NTF-01 serves in this order: transactional messages whose send-by, or the event they announce, falls within `notification.urgent_window_minutes`; other transactional messages; budgeted messages of purpose `request_alert`, then `shortage_appeal`, `recall` and `campaign`; within a level, the earlier send-by first. NTF-01 traffic never queues ahead of ACC-01's one-time codes on a shared gateway.

**Who may receive**

- **BR-7 Account state**, read at every attempt ([02 §10.1.2] invariant 6):

| Account state | Transactional | Budgeted |
|---|---|---|
| `account.active`, `account.locked` | Sent | Sent |
| `account.pending_deletion` | Sent: open commitments and ACC-06's deletion notices | Suppressed (`account_state`) |
| `account.suspended`, `account.banned` | Only keys flagged `rights_and_sanctions`: the sanction, the appeal against a decision, data rights | Suppressed |
| `account.deleted` | Only ACC-06's confirmation, to the number before it is erased | Suppressed |
| `account.merged` | Only USR-02's merge notices. A waiting transactional message whose triggering object moved to the surviving account ends (`account_state`) and is carried over: a new linked message to the survivor, checked as new | Suppressed |
| `account.deceased` (V1), `account.archived` | Nothing, on every channel | Nothing |
| `account.pre_member` (V2) | LCY-05's keys only | LCY-05's keys only |

  When a cascade trigger commits, NTF-01 applies the new state to every waiting message of the account before the cascade's own notices are created, so nothing budgeted follows the trigger ([02 §15.1] CS-2). A message a provider has already accepted cannot be recalled.
- **BR-8 Person flags.** At MVP, while DNR-09's death report on the person is "Reported" or "Verified", nothing goes to the person's account or destinations (DNR-09 BR-21 (b)); only ACC-01 may still send a code the person requests. While a centre's do-not-contact flag is set (DNR-09 BR-24), messages of that centre's broadcasts of purpose `shortage_appeal`, `recall` or `campaign` are suppressed; transactional messages, request alerts and other centres' messages are not. The reason is `person_flag`. When the flags cannot be read, budgeted messages wait (`check_unavailable`) and transactional messages proceed (DNR-09 BR-20). A rejected or reversed flag never causes a re-send (DNR-09 BR-23; [02 §15.1] CS-4).
- **BR-9 Verified destinations of an account** ([00 §5.1 MS-5]; [02 §10.2.4] invariant 1; BOT-01 BR-5).
  - `personal` and `health` messages go only while the binding is `phone_verification.verified`, and only to that number, the `telegram_link.linked` chat and a confirmed email address (BR-24).
  - While the binding is `phone_verification.dormant`, `phone_verification.marked_foreign` or `phone_verification.detached`, or the account has none, `public` messages go to the linked chat and by SMS, and `personal` and `health` messages wait (`binding_unverified`) until the binding is `verified` again or send-by passes. From V1 they are placed in the inbox at once (NTF-04), since opening it needs sign-in and ACC-05's challenge.
  - Nothing of any class goes by SMS or voice to a number whose binding is `phone_verification.marked_foreign` (channel skipped, `binding_state`).
  - A chat in `telegram_link.not_linked`, `telegram_link.pending_confirmation` or `telegram_link.broken` receives nothing except under BR-10 and BR-11.
- **BR-10 Security notices.** Keys flagged `security_notice` go to the destinations their owners name in the side effects of [02 §10.2], whatever the binding or link state, and say nothing beyond the security event: ACC-05's re-verification challenge to a `phone_verification.dormant` number [public, T]; its "confirm or replace" notice through the other verified channel of a `phone_verification.marked_foreign` binding [personal, T]; its phone-change notice to the old number and the linked chat [personal, T]; its prompt to add a number after `phone_verification.detached` [personal, T]; the notices to a chat that is replaced, moved or unlinked and the SMS that follows (ACC-02 BR-5; BOT-01 BR-18, BR-22, BR-30); ACC-06's deletion confirmation; and ACC-01's "number now free" notice [public, T] (ACC-01 BR-11). Each named destination gets its own attempt. No other key may carry the flag.
- **BR-11 Destinations of one object.** A destination that belongs to no account receives only the messages of its object, from keys flagged `object_destination` for that object type: transactional, `personal` at most, never `health`, never budgeted.
  - (a) Proved: the number a guest proved with an ACC-01 `guest_request` code and, for a request submitted from the mini app, the originating bot chat (REQ-01 BR-29 to BR-31). They serve until the claim; then waiting messages end (`no_longer_relevant`) and are carried over to the requester's account in the key's account variant, checked as new.
  - (b) Named but unproved: the number an administrator names for a staff invitation (ACC-08) or a signatory acceptance link (ONB-01) and, from V1, the number read back at a typing event for DRV-07's claim SMS (DRV-07 BR-12, BR-13). Their keys carry only the link, the expiry and the minimum the owner names: the object's short name with the inviter's given name and position (ACC-08, ONB-01), or the venue and date (DRV-07). This is a proposed exception to [00 §5.1 MS-5] (OQ-2).
  - Any other number that staff or another person typed (a desk record, a contact field) never receives a `personal` or `health` message.
- **BR-12 Staff destinations.** Staff-work messages go to portal notices (BR-23) and to the staff-bot chat that ONB-06 links, in `staff_language` (LOC-01 BR-3, BR-11), never to the person's donor-bot chat; by SMS only where the key allows SMS, to a `phone_verification.verified` number, as a transactional fallback (CFG-05 BR-21). They go only while the addressee holds a `role_assignment.active` assignment whose scope covers the triggering object at the attempt ([00 §4.7 SG-6]); otherwise they are suppressed (`role_scope`). The exceptions are the notices that ACC-08, ONB-04 and PRA-03 address to invitees and to holders of `role_assignment.invited`, `role_assignment.blocked`, `role_assignment.suspended` or ending assignments.

**Budget, timing and switches**

- **BR-13 Preferences.** For budgeted messages NTF-01 applies NTF-02's choices at every attempt: a purpose switched off suppresses the message (`preference`) and a channel switched off leaves the plan. Transactional messages ignore purpose choices and STOP; a channel the person switched off carries them only when no other channel of the plan delivered (OQ-3). No preference loosens a class rule ([00 §5.1 MS-8]).
- **BR-14 Contact budget.** Before the first attempt of a budgeted message NTF-01 asks SHD-08 and carries out the answer: send now; wait until a stated time (`contact_budget`); fold into a digest that SHD-08 then requests as its own message (the folded message ends `suppressed`, reason `digested`, linked to the digest); or refuse (`contact_budget`), after which the owner acts under its own rules (RSP-05 routes the match to OUT-02). NTF-01 tells SHD-08 each budgeted outcome; what counts against a cap is SHD-08's rule. An emergency override reaches NTF-01 only through SHD-08's answers ([00 §4.7 SG-12]).
- **BR-15 Quiet hours.** No budgeted message is attempted between `quiet_hours.start_time` and `quiet_hours.end_time`, Asia/Tashkent, including CFG-05's dated exceptions (CFG-05 BR-23). Transactional messages go at any hour unless the key is flagged `hold_in_quiet_hours` (LCY-01 BR-4). Waiting messages go when the window ends, in BR-6 order, each re-checked first.
- **BR-16 Switches.** While a CFG-06 kill switch covers the surface a message serves (request fan-out for `request_alert` messages), its messages are neither started nor continued: they wait (`switch_off`) and continue when the switch is turned back on, if still relevant and before send-by ([02 R-7]; [02 §14.3.2] invariant 5). A channel switched off in CFG-05 (`channel.email_enabled`, `sms.budgeted_fallback.<budget class>`) is skipped for the message (`switch_off`).

**Channels**

- **BR-17 Channel plan.**
  - Own activity, in order: (1) the donor bot when the chat is `telegram_link.linked`; (2) SMS to the verified number when it is a +998 mobile, or abroad only for countries on `channel.sms_international_allowlist`; (3) email to an address NTF-02 confirmed, only while `channel.email_enabled` is on; (4) from V2, voice (NTF-07).
  - Staff work: a portal notice is always placed (BR-23), and the cascade runs over the staff bot, then SMS and email where the key allows them.
  - Only channels the key allows enter the plan; an OUT-01 author may remove SMS from a broadcast (OUT-01 BR-14).
  - The cascade ends at the first delivery (BR-18). Keys flagged `every_destination` are delivered on every channel of the plan; USR-02's merge notices use it (USR-02 BR-18).
  - An empty plan ends the message `suppressed` (`no_destination`) and the owner is told; ACC-01 BR-25 tells the person why.
- **BR-18 Fallback.** NTF-01 moves to the next channel when the current one fails permanently, is `down` in OPS-02 (OPS-02 BR-4), is skipped for the message, or, for a transactional message, has not delivered within `notification.telegram_fallback_seconds` of the first bot attempt. Moving on cancels the previous channel's pending retries.
  - Transactional messages always fall back to SMS where the key has an SMS text (CFG-05 BR-21).
  - Budgeted messages fall back to SMS only while `sms.budgeted_fallback.<budget class>` is on, and not before `notification.budgeted_fallback_minutes` after the first bot attempt.
  - Once an attempt is `delivered`, `accepted` or `unconfirmed`, no further channel is tried, except under `every_destination`.
  - While a channel is `down`, one message in `delivery.probe_one_in_count` still tries it first and falls back at once on failure (OPS-02 BR-3).
- **BR-19 Content by class.** NTF-03 renders each attempt from the version the request pinned, else the version active at the attempt (CFG-05 BR-2), in the language of LOC-01 BR-11.
  - `public` and `personal` content may travel in bot, SMS and email bodies; SMS carry no health terms and no patient names ([00 §5.1 MS-4]).
  - For `health` messages the bot, SMS and email bodies are only NTF-03's neutral notice with a deep link (CFG-05 BR-6); the content shows only on the authenticated surface the link opens and, from V1, in the inbox ([01 §8.3] N-08).
  - A rendering that fails, lacks its footer (BR-21) or puts a blocked term of CFG-05 BR-11 into a bot, SMS or email body is not sent on that channel: the attempt is `failed_permanent` with error class `content` and the next channel is tried.
  - Content that only a person may give (reactive, indeterminate or positive infection results, a blood-group discrepancy, class C deferral reasons, look-back reasons) has no key ([00 §5.1]; [01 §8.3] N-01, N-02).
- **BR-20 Deep links.** Every bot, SMS and email body of a `personal` or `health` message carries a deep link [00 §2.11 Deep link] with an opaque message reference that holds no personal data. The link opens its target only behind web sign-in, mini-app launch data (BOT-04) or the linked chat and never signs anyone in, so a forwarded SMS reveals nothing beyond its body. Owners use the reference to attribute responses within `broadcast.response_window_days` ([02 §14.3.2] invariant 8).
- **BR-21 Telegram bots.**
  - The donor bot writes only to chats that pressed Start or granted write access (BOT-01 BR-4).
  - Every bot message ends with the footer; without a rendered footer nothing goes by bot (BOT-01 BR-2; CFG-05 BR-19).
  - Buttons are BOT-02's and answer in the current language (LOC-01 BR-8). Delivered messages are never edited or deleted; a lapsed action answers "this is no longer possible" with the current status ([02 §1.6] R-4).
  - A message accepted by Telegram counts as `delivered` (OPS-02 BR-1).
  - A `destination_permanent` failure (bot blocked, chat not found, Telegram account deleted) goes at once to ACC-02 for the donor bot (ACC-02 BR-16) and to ONB-06 for the staff bot; nothing more is attempted in that chat.
  - A throttling answer is `temporary`: the attempt waits the time Telegram states and does not count against channel health (OPS-02 BR-3).
- **BR-22 SMS.**
  - Sender: the one CFG-05 BR-20 selects, that is the platform sender, or the centre's registered sender chosen in ONB-05 for messages on the centre's line (ONB-05 BR-32). Without a usable platform sender no SMS goes.
  - Text: the GSM-7 Latin text, or the Cyrillic text when `sms_letters` is `cyrillic` and one exists (LOC-01 BR-12).
  - Budget line: the one CFG-05 BR-25 assigns, written on the attempt at send and never changed.
  - Gateways: in deployment order, skipping a `down` gateway except for probes (OPS-02 BR-4).
  - Never to a number on an OPS-02 SMS hold (`sms_hold`, OPS-02 BR-7), to a landline [03 §5], or outside +998 except to allowlisted countries.
  - On a line SHD-08 reports at its cap, budgeted SMS are skipped (`sms_budget_cap`) and transactional SMS go as over-cap use, except keys flagged `stops_at_sms_cap` (CFG-05 BR-26; DRV-07 BR-13).
  - An SMS a gateway accepted is never sent through another gateway; without a receipt after `delivery.receipt_wait_hours` it is `unconfirmed`. A multipart SMS with a failed part is not retried automatically, so that delivered parts are not repeated.
  - Each attempt records encoding, segments, NTF-03's Latin-equivalent segments and the traffic type for OPS-02 (OPS-02 BR-8).
- **BR-23 Portal notices.** NTF-01's in-app channel for staff work at MVP is the notice list of S1 in the Blood Center Portal and the Admin Portal; the "portal notice" of other PRDs (ONB-02, ONB-04, ACC-07) is this channel. A notice is placed at the first attempt and never ends the cascade; it counts as `delivered` only when the portal is the only channel of the plan, is visible only to its addressee while BR-12 holds, and is removed after `notification.portal_notice_days`. Tasks stay in their owners' queues.
- **BR-24 Email, inbox and voice.** Email is off at launch (`channel.email_enabled`, CFG-05). When on, it follows BR-17 to BR-22 within CFG-05 BR-10, and a permanent failure retires the address, after which NTF-02 asks for a new one (OPS-02 BR-7). From V1 every message to an account, except keys flagged `no_inbox`, is also handed to NTF-04 with its outcome; the inbox copy never ends the cascade. From V2 voice follows the class, budget, quiet-hours and audit rules of SMS (NTF-07).

**Retries, checks and outcomes**

- **BR-25 Retries.** Each result is classed by OPS-02's bounce catalogue (OPS-02 BR-6). `temporary`: retried on the same channel after each interval of `notification.retry_intervals_seconds` in turn, never after send-by; the channel ends when the list is used up. `destination_permanent` and `content`: the channel ends. `provider`: the next gateway, else the message waits (`channel_down`). `unclassified`: one retry, then as `provider`. Waiting for a `down` channel or gateway uses no retries.
- **BR-26 Flood guard.** An account receives at most `notification.person_hourly_ceiling_count` own-activity messages in a rolling hour; one-time codes and staff work do not count. The excess waits (`flood_guard`) for the next free place and is re-checked then. Every `platform_admin` holder gets one notice per account per day naming the keys and counts, never content (section 9).
- **BR-27 Re-check before every attempt.** Before the first attempt and after every wait, retry or fallback, NTF-01 checks again: account state (BR-7), person flags (BR-8), destinations (BR-9 to BR-12), preferences and budget for budgeted messages (BR-13, BR-14), switches (BR-16), send-by (BR-5) and that the triggering object is still in a named state. An owner may withdraw the waiting messages about an object at any time, as the compassionate closure requires [00 §2.2 Compassionate closure].
  - A failed check ends the message `suppressed` with one reason: `account_state`, `person_flag`, `role_scope`, `preference`, `contact_budget`, `digested`, `duplicate`, `no_longer_relevant` (also for withdrawals), `no_destination` or `send_by_passed`.
  - A channel skipped for one message records `binding_state`, `switch_off`, `sms_budget_cap` or `sms_hold`. When every channel is skipped, the message ends `suppressed` with the last skip reason if no attempt was made, otherwise `undelivered`.
  - A waiting message carries one wait reason: `scheduled`, `ordering`, `quiet_hours`, `contact_budget`, `binding_unverified`, `switch_off`, `channel_down`, `retry`, `flood_guard` or `check_unavailable`.
  - These lists extend OPS-02's suppression reasons (OPS-02 section 7, OQ-1).
- **BR-28 Outcomes to owners.** Each owner is told the final outcome of its messages, `delivered` with the channel, `undelivered` with the end reason or `suppressed` with the reason, and on request the status and wait reason of a waiting message. An `unconfirmed` message is never reported as delivered; a late receipt that makes it `delivered` is reported again. Owners act under their own rules: for example SAF-04 counts a sanction as told once its notice is delivered on any channel (SAF-04 BR-14), and USR-02 starts its dispute window on the first delivery (USR-02 BR-18).
- **BR-29 Inbound signals.** NTF-01 passes on, without acting on their content: Telegram's chat reports, to ACC-02 or ONB-06 (BR-21); provider receipts, to their attempts, a late one updating the attempt and its day (OPS-02 BR-1); and, where a gateway offers a reply route (OQ-4), each SMS reply, to NTF-02 for STOP and other opt-out words and to ACC-05 for "wrong person" and challenge answers, which ACC-05 may turn into `phone_verification: → marked_foreign` [02 §10.2.1]. Replies neither recognises get no answer and are kept only as a count.

**Log and access**

- **BR-30 Delivery log.** NTF-01 writes one record per message and per attempt with the fields of section 7; ACC-01 writes its code attempts in the same form, never the code. Bodies of `public` and `personal` attempts are kept so that support can show what was sent. For `health` messages the log keeps only the neutral notice: the content is never logged, being rendered from the owner's record when the person opens it, and the message's variable values are deleted when its outcome is final. Destinations are stored for sending and always shown masked: `+998 90 *** ** 67` (ACC-01 BR-2) or "Telegram chat".
- **BR-31 Resend.** A resend is a new message linked to its original, rendered from the active version, checked under BR-27 as new and counted on the original's budget line. `support_agent` may resend one transactional message once per original in USR-06, when it is `undelivered` or the person says it did not arrive; never a one-time code (ACC-01 BR-8, BR-23), never a budgeted message and never one that BR-7 to BR-12 would now stop. Batches follow OPS-02 BR-17. A resend whose original was delivered meanwhile, by a late receipt, is skipped.
- **BR-32 Access to the log.** `support_agent` opens one person's records in USR-06 after recording a purpose, and each opening is audited ([00 §4.6 M42]). `platform_admin` and `super_admin` see aggregates in OPS-02 ([00 §4.6 M60]) and one person's records only through USR-06 with a purpose. `health` rows show to all of them as "Health notice" with time, channel, status and the neutral body, without key or triggering object (OPS-02 BR-15). `compliance_officer` sees a `health` row's key and object only while recording a data-subject request or a breach case (ACC-06 at MVP; PRA-02 and PRA-05 from V1), audited. Centre staff see only the S2 status of their own centre's messages inside owner screens.
- **BR-33 Retention.** Records are kept for `delivery.log_retention_days` (PRV-04 from V1), then reduced to daily counts and costs per key, channel, budget line and outcome, without destination, account or body. When an account becomes `account.deleted`, its records lose destination, account link and bodies at once and keep only what OPS-02 needs to close the month's costs (OPS-02 BR-10). A legal hold [00 §2.12 Legal hold] postpones both (PRV-04, V1). Portal notices follow BR-23.
- **BR-34 Configuration.** NTF-01's values below are registered settings of CFG-05 (CFG-05 BR-28): `platform_admin` changes them under maker and checker (CFG-05 BR-14), each change is audited (CFG-05 BR-30) and applies only to attempts made after it takes effect. Until CFG-05's editor is live they are seeded configuration [00 §2.15 Seeded configuration] changed by a configuration release.

Configurable values. They are NTF-01 configuration, not rule-profile parameters or lifecycle timers ([00 §5.5 RF-2]); names and defaults are proposals (OQ-5).

| Value | Default | Who can change | Used in |
|---|---|---|---|
| `notification.telegram_fallback_seconds` | 60 | `platform_admin`, maker and checker (BR-34) | BR-18 |
| `notification.budgeted_fallback_minutes` | 30 | Same | BR-18 |
| `notification.retry_intervals_seconds` | 15, 60, 300, 900, 3600 | Same | BR-25 |
| `notification.default_send_by_hours` | 24 | Same | BR-5 |
| `notification.dedup_window_days` | 30 | Same | BR-4 |
| `notification.urgent_window_minutes` | 180 | Same | BR-6 |
| `notification.person_hourly_ceiling_count` | 10 | Same | BR-26 |
| `notification.portal_notice_days` | 30 | Same | BR-23 |

Values read but owned elsewhere: `quiet_hours.start_time`, `quiet_hours.end_time`, `sms.budgeted_fallback.<budget class>`, `channel.email_enabled` and `channel.sms_international_allowlist` (CFG-05); `delivery.receipt_wait_hours`, `delivery.probe_one_in_count` and `delivery.log_retention_days` (OPS-02); `broadcast.latest_send_hours` and `broadcast.response_window_days` [02 §16.12]; and, through the states they drive, `phone_verification.dormancy_months`, `phone_verification.detach_grace_days` and `telegram_link.broken_clear_days` [02 §16.8].

## 7. Data

**Message** (one per addressee):

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Message reference | Opaque identifier | Yes | Unique, unguessable, no personal data | Carried in deep links (BR-20) |
| Owner feature | Feature ID | Yes | An inventory feature | Platform |
| Template key; version per attempt | NTF-03 key; integer | Yes | Key active at request (BR-2) | `health` keys hidden from operator roles (BR-32) |
| Class | `public`, `personal`, `health` | Yes | Floor or raised (BR-3) | — |
| Delivery type | `T`; or `B` with `urgent_request_alerts`, `shortage_appeals`, `recall` or `promotional` | Yes | From the key or the broadcast purpose (BR-3) | — |
| Addressee | Account with context `own_activity` or `staff_work`; object destination (object type, reference, destination); or named security destinations | Yes | BR-9 to BR-12 | Personal |
| Triggering object | Machine, reference, applicable states and flags | Yes, except tests and probes | States of that machine in [02] | Hidden on `health` rows |
| Dedup key | Text, 1-128 characters | Yes | BR-4; no personal data | — |
| Variables | Name and value pairs the key declares | As declared | Declared limits (CFG-05 BR-5) | Personal; `health` values deleted at the final outcome (BR-30) |
| Not-before; send-by | Date and time, Asia/Tashkent | Send-by yes | Send-by later than not-before and in the future | — |
| Broadcast reference, stage, pinned version | References; integers | Broadcast messages | — | — |
| Outcome; end or suppression reason; wait reason | Section 5.4; BR-27 lists | Yes; reasons when they apply | One reason at a time | Owner (S2), support, OPS-02 |
| Carried over from; resend of | Message reference | When they apply | One support resend per original (BR-31) | Support, OPS-02 |
| Times | Requested, first attempt, first delivery, final | Yes | Asia/Tashkent | — |
| Test or probe | Yes or no | Yes | BR-1 | Excluded from KPIs |

**Attempt** (OPS-02 section 7 reads these fields):

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Attempt number; channel | Integer; `donor_bot`, `staff_bot`, `sms`, `email`, `portal_notice`; `donor_inbox` (V1); `voice` (V2); `telegram_gateway`, `missed_call` (ACC-01 only) | Yes | — | — |
| Gateway; sender; traffic type | Provider; sender name; `transactional`, `promotional`, `untyped` | SMS, email, voice | CFG-05 BR-20; traffic type as registered [03 §5] | — |
| Destination | Telegram chat, E.164 number or email address | Yes | BR-9 to BR-12 | Personal; always shown masked |
| Language; letters; encoding | Locale; `latin`, `cyrillic`; `gsm7`, `ucs2` | Yes | LOC-01 BR-11, BR-12 | — |
| Segments; Latin-equivalent segments | Integers | SMS | From NTF-03 (OPS-02 BR-8) | — |
| Budget line | `platform` or a centre reference | SMS | CFG-05 BR-25, written at send | — |
| Requested, accepted, receipt times | Date and time | As they occur | Asia/Tashkent | — |
| Status; provider code; error class | Section 5.4; text; `temporary`, `destination_permanent`, `content`, `provider`, `unclassified` | Status yes; code and class on failure | OPS-02 BR-6 | — |
| Rendered body | Text | Bot, SMS, email | Neutral notice only for `health` (BR-19) | Personal; support only (BR-32) |
| Skip reason | BR-27 list | When `suppressed` | — | — |

**Portal notice:** addressee, message reference, title (up to 80 characters), body (up to 2,000), deep link, placed, read and removed times (CFG-05 BR-10).

**Reference data and seeds:** key definitions and flags (NTF-03); senders, switches, the allowlist, quiet hours and budget lines (CFG-05); kill switches (CFG-06); bounce catalogue, channel and gateway health and SMS holds (OPS-02); contact-budget answers and line caps (SHD-08); preferences and email addresses (NTF-02); account, binding and link states (ACC-01, ACC-02, ACC-05); staff-bot links (ONB-06); person flags (DNR-09); language settings (LOC-01); gateway order (deployment configuration until OPS-03, V1). Seeds: the values of section 6.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | An owner repeats a request after a timeout | One message; the repeat returns the first reference, recorded `duplicate` (BR-4) |
| EC-2 | A reminder and a cancellation of one appointment are requested seconds apart | The reminder is re-checked first and suppressed `no_longer_relevant`; the cancellation follows (BR-6, BR-27) |
| EC-3 | The owner's transition is rolled back | No request exists (BR-2) |
| EC-4 | The key has no active version, or a variable exceeds its limit | Refused with the reason, which the owner records (BR-2) |
| EC-5 | No text exists in the person's language | The whole message falls back (LOC-01 BR-11) |
| EC-6 | The person changes language or `sms_letters` while a message waits | The attempt renders with the settings current at that moment (BR-19; LOC-01 BR-8) |
| EC-7 | A template version activates between request and attempt | The active version is used, except a broadcast's pinned version (BR-19) |
| EC-8 | The person blocks the donor bot while a reminder waits | ACC-02 makes the link `telegram_link.broken`, the binding becomes `phone_verification.dormant` and ACC-05's challenge goes by SMS; the reminder waits `binding_unverified` until re-verification or send-by (BR-9, BR-10, BR-21) |
| EC-9 | Telegram answers with a flood limit | `temporary`; retried after the stated wait; channel health unaffected (BR-21) |
| EC-10 | The donor bot is `down` | Transactional messages go straight to SMS; budgeted ones only where their fallback is on; probes continue; non-urgent broadcasts pause (BR-18; OPS-02 BR-4) |
| EC-11 | The only SMS gateway is `down` | SMS waits `channel_down` until recovery or send-by; the bot continues; codes go by Telegram Gateway (ACC-01 BR-6) |
| EC-12 | Telegram and SMS are both down past send-by | `undelivered` or `suppressed` with `send_by_passed`; owner told; nothing goes after recovery; OPS-02 may batch-resend failed transactional messages (BR-5, BR-31) |
| EC-13 | A gateway accepts an SMS and never sends a receipt | `unconfirmed`; never sent again through another gateway or channel (BR-22) |
| EC-14 | A receipt arrives after the message ended `undelivered` | Attempt and message become `delivered`; the owner is told again (BR-28) |
| EC-15 | One part of a multipart SMS fails | The attempt fails; no automatic retry (BR-22) |
| EC-16 | Number outside +998, not allowlisted, no linked chat | `suppressed` `no_destination`; ACC-01 BR-25's banner asks the person to connect Telegram; inbox from V1 (BR-17) |
| EC-17 | A number on an OPS-02 SMS hold | No SMS except ACC-01's codes; the bot continues (BR-22) |
| EC-18 | Binding `phone_verification.dormant` | `public` messages go; `personal` and `health` messages wait, and from V1 sit in the inbox at once (BR-9) |
| EC-19 | Binding `phone_verification.marked_foreign`, chat linked | Nothing goes to the number; the chat receives `public` messages and the "confirm or replace" notice; the rest waits (BR-9, BR-10) |
| EC-20 | Binding `phone_verification.detached`, chat linked | The chat receives `public` messages and the prompt to add a number; the rest waits for a new verified number (BR-9, BR-10) |
| EC-21 | The account is suspended while a recall and a reminder wait | Both suppressed at once; USR-04's sanction notice goes (BR-7; [02 §15.1] CS-2) |
| EC-22 | Deletion executes with messages waiting | Only ACC-06's confirmation goes, to the number before erasure (BR-7) |
| EC-23 | Two accounts are merged | Merge notices reach every destination of both; waiting transactional messages whose object moved are carried over to the survivor; the rest is suppressed (BR-7, BR-17) |
| EC-24 | A DNR-09 death report at MVP is later rejected | Nothing was sent meanwhile; nothing is re-sent (BR-8) |
| EC-25 | A death is recorded (V1) | Every waiting message is suppressed at once; a message already accepted by a provider cannot be recalled (BR-7) |
| EC-26 | A budgeted alert waits for the morning and its request closes at 06:00 | At the end of quiet hours the alert is suppressed `no_longer_relevant` (BR-15, BR-27) |
| EC-27 | Compassionate closure while reminders and alerts wait | SHD-04 withdraws them and all are suppressed at once; only its neutral thanks go ([02 §15.3]; BR-27) |
| EC-28 | Ramadan dates are announced | Quiet hours follow CFG-05's dated exception with no NTF-01 change (BR-15) |
| EC-29 | A key flagged `hold_in_quiet_hours` is requested at 23:00 | Attempted at `quiet_hours.end_time` (BR-15) |
| EC-30 | A staff member's assignment is revoked between request and attempt | Suppressed `role_scope` (BR-12) |
| EC-31 | Staff member without a staff-bot link; key without SMS | Portal notice only, `delivered` on placement (BR-23) |
| EC-32 | A guest claims the request while a guest message waits | Carried over to the account in the account variant and checked as new (BR-11) |
| EC-33 | The guest's originating chat blocks the bot | That chat ends for the request; SMS to the proved number continues; no `telegram_link` transition, as no link exists (BR-11, BR-21) |
| EC-34 | Request fan-out is switched off while alerts wait | They wait `switch_off` and continue when it is switched on, if still relevant (BR-16) |
| EC-35 | A defective owner requests 50 messages for one donor in an hour | The flood guard holds the excess; administrators are told once that day (BR-26) |
| EC-36 | A variable puts a blocked term into an SMS body | Not sent by SMS; `content` failure; next channel; OPS-02 template alert (BR-19) |
| EC-37 | The key allows only email and email is off | Suppressed `switch_off`; the owner is told (BR-16, BR-17) |
| EC-38 | The number changes (ACC-05) between request and attempt | Account messages go to the number verified at the attempt; the phone-change notice still goes to the old number (BR-9, BR-10) |

Offline and low-literacy, applied to messages ([00 §5.2] OL-1 to OL-6):

| # | Situation | Handling |
|---|---|---|
| OL-1 | No connection | Messages wait in NTF-01 or at the provider until send-by; the QR card (DPR-03) and printed codes work at the desk without any message |
| OL-2 | No smartphone | SMS carries every transactional message; the desk tells the person in person; proxy profiles from V1 (DPR-09) |
| OL-3 | Shared phone | `health` bodies say only "you have a new message" and the content needs sign-in or the PIN (ACC-05); bodies use the given name only |
| OL-4 | Low literacy | One action per message (NTF-03); plain-language variants from V1 (PUB-06); voice from V2 (NTF-07) |
| OL-5 | Language and script | uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin unless Cyrillic was chosen |
| OL-6 | Data cost | Bot messages are plain text with one deep link and no attachments (CFG-05 BR-10) |

Degraded connection for staff ([00 §5.3]):

| # | Situation | Handling |
|---|---|---|
| DC-1 | The desk computer is offline | Staff-work messages still reach the staff bot on mobile data ([00 §5.3 DP-4]); portal notices appear at the next load |
| DC-2 | Bedonor is unavailable | Accepted requests wait and are re-checked on recovery; S2 never shows a message as sent before it is ([00 §5.3 DP-1]) |
| DC-3 | Records made offline or on paper | Their messages are requested only after sync or back-entry (BR-5; [00 §5.3 DP-8]) |

## 9. Notifications and integrations

Every other feature's messages are listed in its own PRD with class and T or B ([00 §5.1]); NTF-01 delivers them. NTF-01's own messages:

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling |
|---|---|---|---|---|---|---|
| Flood guard engaged | BR-26 | Every `platform_admin` holder with an active assignment | `personal` (keys, counts and a masked account reference; no content) | T | Portal notice in the Admin Portal | Once per account per day |
| Probe | OPS-02 BR-3 | NTF-05 seed list | `public` ("TEST") | T, outside the contact budget | The `down` channel or gateway | When no message is due for `delivery.probe_interval_minutes` |
| Test send | CFG-05 BR-13 | The administrator's own destinations and the seed list | The template's class, synthetic data | T, outside the contact budget | As requested | CFG-05 BR-13 limits |

- **Calls:** NTF-03 (key definitions, rendering), LOC-01 (language, letters), NTF-02 (preferences, email addresses, replies), SHD-08 (budget answers, line caps), CFG-05 (senders, switches, quiet hours, settings), CFG-06 (kill switches), OPS-02 (bounce catalogue, health, holds), ACC-01, ACC-02 and ACC-05 (binding and link states; failures and replies passed on), ONB-06 (staff-bot links), DNR-09 (person flags), ACC-07 and ACC-08 (assignments and scope), PRV-03 (audit); Telegram and the SMS gateways as processors (`OD-14`); from V1 NTF-04 and OPS-03; from V2 NTF-07.
- **Called by:** every feature that sends messages, among them NTF-05 with OUT-01 and RSP-05, SHD-08 (digests), APT-04, SCH-04, MOD-01, MOD-07, REQ-01, REQ-03, RSP-03, GAM-03, LCY-01, LCY-02, USR-02, USR-04, ACC-05, ACC-06, ACC-08, ONB-01, ONB-04; USR-06 (log, single resend); OPS-02 (log, batch resend, probes); CFG-05 (test sends); from V1 LCY-04, GRW-04, DRV-07, USR-08, USR-09, OPS-05; from V2 BOT-06.

## 10. Permissions and privacy

- **Who may do what.** People see their own messages on their own channels; staff see S1 for themselves and S2 statuses of their own centre's messages in owner screens (BR-32). `support_agent` reads one person's log and resends one transactional message in USR-06 ([00 §4.6 M42]); `platform_admin` and `super_admin` read aggregates in OPS-02 (M60); `platform_admin` changes the settings in CFG-05 (M51). No role can send a free-text message to a person outside an owner feature's template.
- **Personal data.** Destinations (numbers, chat identifiers, email addresses), rendered bodies with given names and object details, variables, delivery metadata and SMS replies. `health` content is never stored in the log (BR-30), and the fact that a person received a `health` message is treated as health data: its key and object are hidden from operator roles (BR-32), and OPS-02 shows `health` figures only above its cell-size floor (OPS-02 BR-15).
- **Consent.** Transactional messages rest on the ordinary-data consent and cannot be switched off [00 §2.11 Transactional message]; budgeted messages also follow NTF-02's preferences and, for call-ups, the opt-in [00 §2.12 Opt-in]; `health` content is shown only on authenticated surfaces whatever form the health-data consent takes (`OD-09`).
- **Legal basis and operator** ([00 §5.4 LC-8]):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Messages about the person's own account, requests, bookings, pledges and recognition, transactional and budgeted | Ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01), with NTF-02 preferences and opt-ins for budgeted messages | Platform operator (`OD-14` default) | Telegram and SMS gateways (`OD-14` default); email and voice providers once listed |
| Guest-request and named-number messages (BR-11) | Steps taken at the person's own request or on the inviting organisation's instruction (ZRU-547 Art. 18 per the research, (unverified), [00 §5.4 LC-6]) | Platform operator | As above |
| `health` notices and their delivery records | Health-data consent (ZRU-547 Arts. 21, 25; `OD-09` default) under medical secrecy (Health Law 265-I Art. 45) | The centre holding the record (`OD-14` default: centres operate medical records, deferrals and results), the platform delivering on its behalf (OQ-6) | As above, for the neutral notice only |
| Staff-work messages | The role assignment and its undertaking (PRA-03; ZRU-547 Art. 18 per the research, (unverified)) | Platform operator | As above |
| Delivery log and SMS replies | The bases above, for service, security and cost control | Platform operator | None |

- **Transfers and localisation.** Numbers and chat identifiers go to Telegram and the SMS gateways as processors (`OD-14` default). Whether numbers in the log are telecom-user data that must stay in Uzbekistan (ZRU-547 Art. 27-1) is open with legal (OQ-6; ACC-01 OQ-5; OPS-02 OQ-4).
- **Retention and deletion.** BR-33: the log for `delivery.log_retention_days`, then aggregates; at `account.deleted`, destinations, account link and bodies are erased at once; a legal hold postpones (V1). Portal notices for `notification.portal_notice_days`.
- **Audit** (PRV-03; [02 R-2]; [00 §4.7 SG-13]): every opening of a person's log with its purpose; every resend and batch; every owner withdrawal (owner, object, count); every `compliance_officer` view of a `health` row; flood-guard engagements; refused requests (owner, key, reason). CFG-05 audits configuration changes (CFG-05 BR-30). Each entry records actor or `system`, role, scope, time and reason.

## 11. Localization and regional notes

- **Language.** Each message renders in LOC-01 BR-11's language: `interface_language` for own activity, `staff_language` for staff work, the language recorded with the object for guests and named numbers; a missing text makes the whole message fall back. Karakalpak and donor English arrive with LOC-04 (V1) without NTF-01 changes.
- **Letters.** Bot, email, inbox and portal texts use the official characters (oʻ, gʻ, ʼ) [03 §8]. SMS use the GSM-7 Latin text with plain apostrophes and 1995 spellings and Russian romanised (CFG-05 BR-8); Cyrillic only when `sms_letters` is `cyrillic` (LOC-01 BR-12; [00 §5.1 MS-4]).
- **Names and numbers.** Messages use the given name only [03 §8] and never name a patient in SMS. Numbers are stored in E.164 and shown masked (ACC-01 BR-2; [00 §5.6 WR-6]); landlines never receive messages [03 §5]. Amounts are whole so'm with a plain space in SMS (LOC-01 BR-16).
- **Time.** Every time is Asia/Tashkent [03 §9]; texts never convert or label times for a person abroad (LOC-01 BR-15). Quiet hours, send-by and digests use Tashkent time, and the Ramadan exception follows the CFG-03 calendar (CFG-05 BR-23).
- **Culture.** Phones are shared and some people prefer contact through family [03 §13] ([03 U15]), so bodies say nothing a relative should not read; wording is non-emotive ([00 §5.6 WR-10]).

## 12. Analytics and success metrics

Events, without destination, body or name: `notification_requested` (owner, key, class, T or B), `notification_refused` (reason), `notification_suppressed` (reason), `notification_waited` (wait reason, minutes), `attempt_sent` (channel, gateway, budget line, segments, encoding), `attempt_result` (status, error class, seconds), `notification_delivered` (channel, seconds from request), `fallback_used` (from, to, cause), `flood_guard_engaged`, `notification_resent` (single or batch). Events of `health` messages carry no key outside platform aggregates.

KPIs: G1 to G6; the bot's share of deliveries to accounts with a linked chat; fallback rate; SMS segments per delivered message and the GSM-7 share (with OPS-02); suppressions by reason and owner, where a rising `binding_unverified` share signals dormant numbers; the `unconfirmed` share per gateway; time to delivery per priority level of BR-6.

## 13. Acceptance criteria

1. **AC-1 (BR-1)** Given APT-04 has a reminder to send, then it exists only as an NTF-01 message with a delivery-log record; given ACC-01 sends a code, then its attempt is in the same log without the code.
2. **AC-2 (BR-1)** Given a CFG-05 test send, then it is marked "TEST", outside the contact budget, on the platform line and excluded from the KPIs.
3. **AC-3 (BR-2, EC-3, EC-4)** Given a rolled-back transition, then no request exists; given a key without an active version or a variable over its limit, then nothing is sent and the owner receives the refusal reason.
4. **AC-4 (BR-3)** Given an OUT-01 broadcast filtered by blood group on a `public` key, when the owner raises the class to `personal`, then `personal` applies and is recorded; a request below the key's floor is refused.
5. **AC-5 (BR-4, EC-1)** Given a repeat with the same owner, addressee and dedup key inside `notification.dedup_window_days`, then one message is delivered and the repeat returns the first reference with `duplicate`; given an account in stages 1 and 3 of one broadcast, then it receives one message.
6. **AC-6 (BR-5)** Given a reminder with send-by 10:00 waiting `binding_unverified`, when 10:00 passes, then it ends `suppressed` `send_by_passed`; a message with failed attempts ends `undelivered`; the owner is told in both cases.
7. **AC-7 (BR-5, DC-3)** Given a donation recorded on paper and back-entered at 16:00, then its messages are requested at 16:00 and timed from then.
8. **AC-8 (BR-6, EC-2)** Given a reminder waiting on `retry` and a cancellation of the same appointment requested next, then the reminder is re-checked first and suppressed `no_longer_relevant`, and the cancellation is delivered after it.
9. **AC-9 (BR-6)** Given throughput is the limit while a stage of a national campaign broadcast (purpose `campaign`) is queued, when a same-day cancellation is requested, then the cancellation is attempted first.
10. **AC-10 (BR-7, EC-21)** Given `account.suspended` with a waiting recall and reminder, then both end `suppressed` `account_state` and the sanction notice, flagged `rights_and_sanctions`, is delivered.
11. **AC-11 (BR-7, EC-22)** Given `account.pending_deletion`, then transactional messages about open commitments go and budgeted ones are suppressed; at `account.deleted` only ACC-06's confirmation goes, to the number before it is erased.
12. **AC-12 (BR-7, EC-23)** Given a merge executes while the merged account's booking reminder waits and the appointment moved to the survivor, then the reminder ends `account_state` and a carried-over message reaches the survivor after a check as new; other waiting messages are suppressed.
13. **AC-13 (BR-7, EC-25)** Given V1 and `account.deceased`, then every waiting message is suppressed at once on every channel.
14. **AC-14 (BR-8, EC-24)** Given a DNR-09 death report "Reported", then nothing goes to the person; when the report is rejected, nothing suppressed meanwhile is re-sent.
15. **AC-15 (BR-8)** Given centre X's do-not-contact flag, then X's recall is suppressed `person_flag` while a request alert and centre Y's recall go; given the flags cannot be read, then budgeted messages wait `check_unavailable` and transactional messages go.
16. **AC-16 (BR-9, EC-18)** Given a `phone_verification.dormant` binding and a linked chat, then a `public` notice is delivered and a `personal` message waits `binding_unverified`, going out if the binding is re-verified before send-by.
17. **AC-17 (BR-9, EC-19, EC-20)** Given a `phone_verification.marked_foreign` binding, then no SMS of any class goes to the number (`binding_state`) and the chat receives only `public` messages and the "confirm or replace" notice; given `phone_verification.detached`, the chat receives the prompt to add a number.
18. **AC-18 (BR-10, EC-38)** Given a phone change, then the phone-change notice goes to the old number and the linked chat, and later account messages go to the new verified number; a key without `security_notice` naming the old number is refused.
19. **AC-19 (BR-11, EC-32)** Given a guest request submitted from the mini app, then "Request received" goes by SMS to the proved number and to the originating chat; after the claim, a waiting status message is carried over to the account in its account variant.
20. **AC-20 (BR-11)** Given a desk record with a typed number, then it receives no `personal` message; given an ACC-08 invitation, then the SMS carries only the link, the short name, the inviter's given name and position, and the expiry.
21. **AC-21 (BR-12, EC-30)** Given a moderation notice to a `centre_moderator` whose assignment is revoked before the attempt, then it ends `suppressed` `role_scope`; no staff-work message ever goes to a donor-bot chat.
22. **AC-22 (BR-12, BR-23, EC-31)** Given a staff member without a staff-bot link and a key without SMS, then a portal notice is placed and the message is `delivered`; the notice leaves S1 after `notification.portal_notice_days`.
23. **AC-23 (BR-13)** Given a donor who switched off shortage appeals and SMS, then a shortage appeal is suppressed `preference`, and a centre cancellation goes by bot and uses SMS only if the bot did not deliver.
24. **AC-24 (BR-14)** Given SHD-08 answers "digest", then the alert ends `suppressed` `digested` linked to the digest message; given "refuse", then the owner receives `contact_budget`; given "wait until 10:00", then the first attempt is at 10:00.
25. **AC-25 (BR-15, EC-26, EC-29)** Given `quiet_hours.start_time` 22:00 and `quiet_hours.end_time` 08:00, then a request alert accepted at 23:00 waits until 08:00 and is suppressed `no_longer_relevant` if its request closed at 06:00; a key flagged `hold_in_quiet_hours` requested at 23:00 goes at 08:00; an unflagged transactional message goes at 23:00.
26. **AC-26 (BR-15, EC-28)** Given CFG-05's Ramadan exception, then budgeted messages follow its window without an NTF-01 change.
27. **AC-27 (BR-16, EC-34)** Given request fan-out switched off, then `request_alert` messages wait `switch_off` and continue when it is switched on, if still relevant and before send-by.
28. **AC-28 (BR-17, EC-16, EC-37)** Given a number outside +998, not allowlisted, and no linked chat, then the message ends `suppressed` `no_destination` and the owner is told; given an email-only key while `channel.email_enabled` is off, then it ends `suppressed` `switch_off`.
29. **AC-29 (BR-17)** Given USR-02's merge notice flagged `every_destination`, then it is attempted on the linked chat, the verified number and a confirmed email, and USR-02 is told at the first delivery.
30. **AC-30 (BR-18, EC-10)** Given a transactional message whose bot attempts fail temporarily, when `notification.telegram_fallback_seconds` pass, then the SMS is sent and bot retries stop; given the bot `down`, then SMS goes at once except the one message in `delivery.probe_one_in_count` that probes the bot.
31. **AC-31 (BR-18)** Given a recall the bot cannot deliver, then no SMS goes while `sms.budgeted_fallback.recall` is off; when it is on, the SMS goes no earlier than `notification.budgeted_fallback_minutes` after the first bot attempt.
32. **AC-32 (BR-19, EC-36)** Given a `health` deferral notice, then bot and SMS bodies are the neutral notice with a deep link and the content opens only after sign-in; given a variable that puts a blocked term into an SMS, then the SMS is not sent, the error class is `content` and the next channel is tried.
33. **AC-33 (BR-19)** Given a reactive infection result, then no key can message it; only the neutral "please contact your centre" goes, after staff decide.
34. **AC-34 (BR-20)** Given a forwarded SMS deep link opened on another phone, then the target asks for sign-in and shows nothing about the person, and the reference contains no personal data.
35. **AC-35 (BR-21, EC-8)** Given the donor blocks the bot, when an attempt returns `destination_permanent`, then ACC-02 records `telegram_link: linked → broken`, nothing more goes to the chat and a waiting `personal` reminder waits `binding_unverified`.
36. **AC-36 (BR-21, EC-9)** Given a Telegram flood-limit answer, then the attempt waits the stated time and retries without affecting channel health; given a footer that cannot render, then nothing goes by bot.
37. **AC-37 (BR-22, EC-13, EC-15)** Given an SMS accepted with no receipt for `delivery.receipt_wait_hours`, then it is `unconfirmed`, never reported delivered and never sent through another gateway; given a multipart SMS with one failed part, then no automatic retry is made.
38. **AC-38 (BR-22, EC-17)** Given a number on an SMS hold, then no SMS goes to it (`sms_hold`) and the bot continues; given a landline, then it is never an SMS destination.
39. **AC-39 (BR-22)** Given centre X's line at its cap, then X's budgeted SMS are skipped `sms_budget_cap`, transactional SMS go as over-cap use and a key flagged `stops_at_sms_cap` sends no SMS; the line written on an attempt never changes after send.
40. **AC-40 (BR-22)** Given `sms_letters` `cyrillic` and a Cyrillic text, then the SMS is Cyrillic; otherwise the GSM-7 Latin text from the sender CFG-05 BR-20 selects.
41. **AC-41 (BR-24)** Given V1, then each message to an account, except `no_inbox` keys, is also placed in the inbox, and the inbox copy does not stop SMS fallback; given email switched on and a permanent email failure, then the address is no longer used.
42. **AC-42 (BR-25, EC-11)** Given a `temporary` SMS failure, then retries follow `notification.retry_intervals_seconds` and stop at send-by; given a `provider` failure with a second gateway, then the next gateway is used; while the only gateway is `down`, SMS waits `channel_down` without using retries.
43. **AC-43 (BR-26, EC-35)** Given 50 own-activity requests for one donor in an hour, then at most `notification.person_hourly_ceiling_count` are attempted in any rolling hour, the rest wait `flood_guard`, and administrators get one notice that day without content.
44. **AC-44 (BR-27, EC-27)** Given a compassionate closure, when SHD-04 withdraws the waiting messages of the request, then all end `suppressed` `no_longer_relevant` at once.
45. **AC-45 (BR-27)** Given a message whose bot attempt failed and whose SMS is then skipped `sms_hold` with no channel left, then it ends `undelivered`; with no attempt made, it would end `suppressed` `sms_hold`.
46. **AC-46 (BR-28, EC-14)** Given an `undelivered` message, when a late receipt arrives, then it becomes `delivered` and the owner is told again; an `unconfirmed` message is never reported as delivered.
47. **AC-47 (BR-29)** Given a gateway with a reply route, when "STOP" arrives, then it goes to NTF-02, a "wrong person" reply goes to ACC-05, and an unrecognised reply gets no answer.
48. **AC-48 (BR-30)** Given a delivered `personal` SMS, then the log keeps its body and shows the number masked; given a `health` message, then only the neutral notice is kept and its variable values are deleted once the outcome is final.
49. **AC-49 (BR-31, EC-12)** Given an `undelivered` transactional message, when support resends it, then a new linked message is checked as new; a second support resend of the same original, or a resend of a code or a budgeted message, is refused.
50. **AC-50 (BR-32)** Given a support agent opens a person's log, then a purpose is required and audited, and `health` rows show "Health notice" without key or object; centre staff see only S2 statuses of their own centre's messages.
51. **AC-51 (BR-33)** Given an account reaches `account.deleted`, then its records lose destination, account link and bodies at once; other records become aggregates after `delivery.log_retention_days`.
52. **AC-52 (BR-34)** Given a change of `notification.telegram_fallback_seconds` approved in CFG-05, then it applies only to attempts after its effective time and the change is audited.
53. **AC-53 (EC-5, EC-6, EC-7)** Given a missing locale text, then the whole message falls back; given a language change while a message waits, then the attempt renders in the new language; given a broadcast with a pinned version, then the pinned version renders.
54. **AC-54 (EC-33)** Given a guest's originating chat blocks the bot, then SMS to the proved number continues and no `telegram_link` transition occurs.
55. **AC-55 (OL-3, OL-6, DC-1, DC-2)** Given a desk computer offline, then staff-work messages still reach the staff bot; given Bedonor unavailable, then accepted requests wait, are re-checked on recovery and S2 never shows them as sent before an attempt is accepted; bot messages carry no attachments, and `health` bodies show only the neutral notice.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Should NTF-03 hold the delivery attributes of BR-3 on each key, and OPS-02 adopt the reasons BR-27 adds (`person_flag`, `role_scope`, `duplicate`, `digested`, `no_longer_relevant`, `send_by_passed`)? This answers OPS-02 OQ-1. | Yes, as written | Lead product manager with the NTF-03 author |
| OQ-2 | May keys reach destinations no account proved: the guest's originating chat (REQ-01 BR-30, BR-31; BOT-01 BR-4 and BR-5 allow unlinked chats `public` content only) and the named numbers of ACC-08, ONB-01 (its Q-8) and DRV-07 (V1)? | Yes, within BR-11's limits; [00 §5.1 MS-5] lists the exceptions and BOT-01 adds the guest chat | Lead product manager (owner of 00) with `compliance_officer` |
| OQ-3 | Should a channel the person switched off in NTF-02 carry a transactional message when no other channel delivered? | Yes, as the last resort, because transactional messages cannot be switched off [00 §2.11 Transactional message] | NTF-02 author |
| OQ-4 | Do the contracted SMS gateways offer an inbound reply route for STOP and "wrong person" replies? | Use it where offered; otherwise STOP through the bot and the web (NTF-02), keywords from V2 (BOT-06) | Product with legal [03 U6] |
| OQ-5 | Adopt the names and defaults of section 6 for [00 §7] and add them to CFG-05 BR-28's registered settings? | Yes; review the values after three months of OPS-02 data | Lead product manager with the CFG-05 author |
| OQ-6 | Who operates `health` notices and their delivery records, and are numbers in the log telecom-user data under ZRU-547 Art. 27-1? | The centre holding the record operates them and the platform delivers on its behalf; numbers are personal data hosted where account data is (ACC-01 OQ-5, OPS-02 OQ-4) | Legal |
| OQ-7 | ACC-01 names the SMS letters setting `sms_alphabet`, while LOC-01, CFG-05 and OPS-02 say `sms_letters`. | `sms_letters`, LOC-01's name; ACC-01 aligns | Lead product manager |

Rows this PRD depends on ([00 §5.5 RF-5]):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Telegram and SMS gateways as processors; operators of message data (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | CFG-05 channel switches; OQ-6 |
| `OD-09` | Basis of `health` content shown behind sign-in (section 10) | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | `health` content stays on authenticated surfaces whatever the form of consent |
| [03 U5] | Reissued and shared numbers (BR-9, BR-10) | Dormancy and foreign-number rules of [02 §10.2] | Product | `phone_verification.*` timers [02 §16.8] |
| [03 U6] | Registered senders and pre-approved texts (BR-22) | Platform sender registered before launch; texts pre-approved | Legal with product | CFG-05 senders and `gateway.requires_template_preapproval` |
| [03 U15] | Contact preferences in families (BR-19, section 11) | Bodies reveal nothing sensitive | Product | NTF-03 classes |
| [00 §6.2] PR-9 | Maker and checker for NTF-01's settings (BR-34) | Two administrators | Product, through ACC-07 | CFG-05 BR-14 |
