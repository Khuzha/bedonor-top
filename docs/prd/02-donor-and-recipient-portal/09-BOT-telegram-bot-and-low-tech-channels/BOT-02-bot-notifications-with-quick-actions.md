# BOT-02 — Bot notifications with quick actions

| Field | Value |
|---|---|
| Feature ID | BOT-02 |
| Portal | Donor and Recipient Portal |
| Area | Telegram Bot and Low-tech Channels (BOT) |
| Priority | MVP |
| Status | Draft |
| Depends on | BOT-01, NTF-01 |
| Related | Built on it: APT-04; BOT-05 (V1). Owners of MVP actions: APT-02, APT-03, APT-07, RSP-03, RSP-05, RSP-06, REQ-03, REQ-04, REQ-05, SHD-04, GAM-03, LCY-01, SAF-01, SAF-02, USR-02, PUB-03; named links of DPR-04, GAM-02, GAM-06, GAM-07, LCY-02, CNT-01. Rules applied: ACC-02, ACC-03, ACC-05, ACC-06, NTF-02, NTF-03, SHD-08, CFG-05, CFG-06, CFG-07, LOC-01, SAF-03, BOT-04, PRV-03, USR-06, OPS-02. From V1: BOT-03, NTF-04, DPR-09, RPT-03, GAM-04, GMA-04, GMA-07, DRV-08, SAF-04. V2: BOT-06, PUB-09 |

## 1. Summary

BOT-02 makes the messages of the official donor bot actionable: a donor confirms or moves a visit from the reminder, a matched donor answers a request alert, a donor claims an earned badge, and a relative answers "still needed?" in one tap, without opening a website. BOT-02 owns the quick-action catalogue (proposed glossary term, Q4): every button a donor-bot message may carry, its kind (an action done in the chat, a short choice, a one-message compose for the masked contact relay, a link into the mini app or a share), who may press it, how long it stays valid and what the person sees. It also owns the safety of a press: only the person the message was sent to can act; every press is checked against the current state ([02 §1.6] R-4); anything that needs a PIN, a step-up code, identity level 1 or health content continues in the mini app (BOT-04); and no button or reply reveals health information. Owner features decide what an action means and commit it (APT-04 confirmation, APT-03 rescheduling, APT-07 intents, RSP-03 pledges, RSP-05 alerts, GAM-03 claims, REQ-03 request answers, LCY-01 checks, SAF-01 relay, USR-02 merge notices); NTF-01 delivers the messages and BOT-01 owns the rest of the chat. Telegram reaches about three quarters of the Uzbek internet audience and bot messages are free while SMS is paid per segment [03 §5], [03 §6], so one-tap answers in the bot are the cheapest lever against no-shows, stale requests and alert fatigue. Reference platforms: NHS Blood and Transplant piloted a WhatsApp message 48 hours before the slot with one-tap Confirm and Reschedule (83% open rate; no-shows among Black heritage donors fell from 25% to 15%); DonorUA notifies donors through a Telegram bot; J Blood Match and Simply Blood let donors accept or decline an alert in the chat; DonorSearch asks donors to claim earned achievements, which about a fifth do.

## 2. Goals and non-goals

**Goals**
- G1: At least 50% of confirmation requests for appointments, walk-in intents and pledge visits that the bot delivers are answered with a button before the visit starts.
- G2: The confirmation is a signal centres can trust: at least 90% of appointments and intents confirmed through the bot end in arrival or a cancellation made in time (SCH-03, RPT-01).
- G3: 95% of presses get an acknowledgement within 2 seconds and their result within 5 seconds, Telegram outages excluded.
- G4: Zero operations committed for anyone other than the addressee, against a state that had moved, or on details the person was not shown; zero health content in a label or a reply.
- G5: At least 40% of request alerts delivered by the bot get a press within 24 hours; at least 25% of earned badges are claimed within 30 days (above GMA-01 G4).
- G6: At least 70% of "still needed?" nudges delivered by the bot are answered before the next nudge, and fewer than 10% of live requests carry `request.stale` [02 §3.1].

**Non-goals** (owner in brackets): message texts, timing, recipients and classes (owner features, NTF-03); delivery, fallback, retries and the delivery log (NTF-01); the chat outside a press: /start, linking, menus, start codes, the footer (BOT-01); booking or cancelling from menus (BOT-03, V1) and requests in the chat (BOT-05, V1); the mini-app screens a link opens (BOT-04 and their owners); SMS reply prompts and keywords (BOT-06, V2); the inbox (NTF-04, V1); what each operation means and its side effects (APT-02, APT-03, APT-04, APT-07, RSP-03, RSP-05, RSP-06, REQ-03, SHD-04, GAM-03, LCY-01, SAF-01, USR-02); identity gates (ACC-03); step-up and challenges (ACC-05); preferences and STOP (NTF-02); caps, quiet hours and digests (SHD-08); reason codes (CFG-07); template editing (CFG-05); kill switches (CFG-06); throttles (SAF-03); the staff bot (ONB-06); regional channel posts (NTF-06, V1).

## 3. Users and roles

| Actor | Personas | What they do in BOT-02 |
|---|---|---|
| `donor` | [00 P1], [00 P2], [00 P4] | Presses the actions of their own messages: confirms or moves visits and opens their cancellation, takes offers, answers request alerts, pauses alerts, claims badges, answers the day-3 check, writes through the relay ([00 §4.6 M05, M06, M09]) |
| `requester` | [00 P3], [00 P4] | As the acting requester: answers "still needed?", extends the search, closes the request, shares the family invitation, replies through the relay ([00 §4.6 M04, M05]) |
| `guest` | [00 P3] before the claim | Receives a guest request's messages in the originating chat with links only; must claim before answering (REQ-01 BR-31) |
| `family_proxy` (V1) | — | Acts on a dependant's messages through the `donor` column ([00 §4.6 M10]; DPR-09) |
| `support_agent` | [00 P10] | Reads one person's press records next to the delivery log in USR-06 with a recorded purpose; never presses for anyone; cancels or withdraws at the person's request only in the owner's tools ([00 §4.6 M42]; [00 §4.7 SG-9]) |
| `platform_admin` | [00 P9] | Keeps the `bot.*` settings of section 6 and enables or disables catalogue entries in CFG-05 ([00 §4.6 M51]) |
| `compliance_officer` | — | Reads the audit ([00 §4.6 M58]) |
| Centre roles | [00 P6] to [00 P8] | No BOT-02 capability: they see results (confirmed flags, pledges) in SCH-03 and MOD-03 and work in the staff bot (ONB-06) |
| `system` | — | Renders keyboards, checks presses, asks owners to commit, writes press records |

## 4. User stories

1. As a first-time donor [00 P1] who said "Kelaman" for tomorrow, I want to tap "I'm coming" on the evening reminder, so that the centre expects me.
2. As a regular donor [00 P2], I want to confirm my booking 48 hours ahead or move it to another free slot from the reminder itself.
3. As a matched donor, I want "I can donate" to open the pledge form already filled in for this request, and "Not this time" to stop messages about this request without unsubscribing me from everything.
4. As a donor leaving town for a month, I want to pause alerts from the alert.
5. As a donor who earned a badge, I want to claim it with one tap.
6. As a relative [00 P3], I want to answer "still needed?" at night with one tap, and to close the request when the hospital no longer needs donors, with a check so that I do not close it by mistake.
7. As a requester whose search ends tomorrow, I want to extend it from the reminder.
8. As a donor who pledged, I want to write to the family without showing my number.
9. As a mother [00 P4] managing her daughter's request, I want to send the family invitation to my brothers from the approval message.
10. As a donor who taps "Confirm" on an old reminder after the centre cancelled the session, I want to see what happened, not a false "Confirmed".
11. As a donor whose alert a friend forwarded to a group, I want nobody else to be able to act for me.
12. As a donor who shares a phone with family, I want buttons and replies to say nothing about my health.
13. As a donor at identity level 0 who taps "I can donate", I want to be guided through the identity step and back to my pledge.
14. As a support agent [00 P10], I want to see which button a person pressed and what happened.
15. As a platform administrator [00 P9], I want to switch off one misbehaving button at once without stopping the messages.

## 5. How it works

### 5.1 Entry points

- Buttons under a message that NTF-01 delivers through the donor bot, when the message's NTF-03 template key attaches catalogue actions (BR-1, BR-16).
- Telegram's own "reply" to a relayed message (SAF-01; BR-23).
- The follow-ups a press produces: option lists, confirmation questions and compose prompts (BR-21 to BR-23).
- Not entry points: commands and menus (BOT-01; BOT-03 from V1); SMS links, which open the same owner screens (NTF-01 BR-20); the inbox (NTF-04, V1), which offers the same actions on its copies under the same rules, sign-in replacing BR-6.

### 5.2 Main flow

A booking confirmation request [personal, T] that APT-04 sends at `appointment.confirm_request_hours_before` [02 §16.4] to a donor whose chat is linked:

1. APT-04 raises the message through NTF-01. At the bot attempt BOT-02 renders the key's actions for this donor: "Confirm", "Reschedule", "I can't come", "Directions", labelled in the donor's language (BR-16).
2. The donor taps "Confirm"; Telegram shows the acknowledgement "Confirming..." at once (BR-20).
3. BOT-02 checks, in this order: the presser and the chat (BR-6), the account state (BR-7), the number binding (BR-8), switches and enablement (BR-15), the action's window and the message's age (BR-14), and the details the message showed (BR-13).
4. BOT-02 asks APT-04 to commit `appointment: reminded → confirmed` [02 §6.1]; APT-04 checks the state at commit ([02 §1.6] R-4) and its own rules.
5. The donor gets the result reply "Confirmed: 05.11.2026, 10:30, Samarqand viloyat qon quyish stansiyasi. Bring your ID card." with the footer. The message's buttons are re-rendered: "Reschedule", "I can't come" and "Directions" stay; "Confirm" goes (BR-19).
6. APT-04's side effects follow: the final reminder at `appointment.final_reminder_hours_before`, "confirmed" on the arrival monitor (SCH-03) and, for a linked pledge visit, `pledge: pledged → confirmed` [02 §4.1].
7. BOT-02 writes the press record; APT-04 writes the audit entry with channel "donor bot" ([02 §1.6] R-2; BR-35).

### 5.3 Alternative flows

- **A1 Link actions** ("I can donate", "I can't come", "Something is bothering me", "Details", "Report", "Open" and the named links): the owner's screen opens in the mini app, signed in from Telegram launch data (BOT-04), with the object preselected; the screen applies the identity gate, step-up and its own checks (BR-9). A client that cannot open the mini app gets the web page with sign-in.
- **A2 Choice actions** ("Reschedule", "Change date", "Extend the search", "Close request", "Pause alerts", "This is not right"): a reply lists up to `bot.choice_options_count` options that the owner computes, "Other options" where the owner has a screen, and "Keep as it is"; the pick commits after a fresh check (BR-21).
- **A3 Confirmation step:** consequential actions ask one neutral question first (BR-22).
- **A4 Compose:** "Write to the requester" or "Reply" opens a window for one relayed text message (BR-23).
- **A5 Refusals:** no longer possible, already done, details changed, too old: BR-11 to BR-14 replies with the current status and "Open".
- **A6 Not the addressee:** forwarded copies and presses from another chat act for nobody (BR-6).
- **A7 Account and binding conditions:** restricted, locked or deletion-pending accounts (BR-7); ACC-05's step first for a dormant or foreign number, after which the press runs as new (BR-8); a `broken` chat gets BOT-01's restore first (ACC-02 BR-13), after which the press runs as new.
- **A8 Switched off:** a kill switch, regional enablement or a disabled entry (BR-15).
- **A9 Unavailable:** "Temporarily unavailable. Nothing was changed." (BR-25).
- **A10 Guest chat:** a guest request's originating chat gets the claim link and "Open" only (BR-6).
- **A11 Free text:** BOT-01's menu reply, plus an owner hint during an open day-3 check (BR-24).
- **A12 Proxy (V1):** presses on a dependant's messages act as `family_proxy` (BR-10).

### 5.4 States and transitions

BOT-02 owns no machine and adds no state or transition ([00 §5.5] RF-3); its option lists, confirmation questions and compose windows are transient records. It asks owners for these transitions and operations:

| Action | Transition or operation | Owner | Who triggers | Side effects (owner's) |
|---|---|---|---|---|
| "Confirm" (appointment) | `appointment: booked → confirmed`, `reminded → confirmed` | APT-04 with APT-02 | `donor` | Final reminder; arrival monitor; linked pledge visit `pledged → confirmed` |
| "Reschedule" pick | `appointment: booked, reminded, confirmed → rescheduled`; successor in `booked`, or `confirmed` inside the confirmation window | APT-03 | `donor` | Old slot released; reminders re-planned; pledge visit and event code move [02 §6.1]; Notify donor [personal, T] |
| "I'm coming" | Flag `walk_in_intent.donor_confirmed` on a `declared` or `expected_today` intent [02 §6.2] | APT-04 with APT-07 | `donor` | Planned-arrivals order (SCH-03) |
| "Change date" (intent) | The intent's date change | APT-07 | `donor` | As APT-07 sets |
| "Confirm" (pledge visit with no appointment or intent) | `pledge: pledged → confirmed` | APT-04 with RSP-03 | `donor` | Final reminder; requester digest [personal, T] |
| "Change date" (pledge visit) | The visit's date change | RSP-03 | `donor` | Requester digest |
| "Accept" (waitlist offer) | `pledge: waitlisted → pledged` | RSP-03 | `donor` | Relay thread opens (SAF-01); requester digest |
| "Not this time" (offer) | Offer passed to the next place at once; the pledge stays `waitlisted` (proposed to RSP-03, Q5) | RSP-03 | `donor` | Next place offered |
| "Take this slot" | New appointment in `booked` from a freed slot offered to a waitlisted donor [02 §6.1] | APT-03 with APT-04 | `donor` | Booking confirmation [personal, T] |
| "Not this time" (alert) | Decline recorded on the request alert; no state change | RSP-05 | `donor` | Nothing more about that request to the donor (proposed to RSP-05, Q5) |
| "Pause alerts" pick | Availability off until a date | RSP-06 | `donor` | Not matched until then |
| "Claim" | `badge_award: earned → claimed` [02 §12.1.1] | GAM-03 | `donor` | Pin option; badge feed when public |
| "Still needed" | Answer recorded; the run of unanswered nudges ends; flag `request.stale` cleared | REQ-03 with SHD-04 | `requester` | Fan-out resumes where `stale` paused it [02 §3.1] |
| "Extend the search" pick | Later search-until inside the limits | REQ-03 | `requester` | Card and timers updated |
| "Close request" pick, confirmed | `request: active, partially_covered, covered → closed` with a `request_end` code | REQ-03 with SHD-04 | `requester` | Open pledge visits and waitlist → `pledge.released`; pledged donors told per [02 §3.3]; Feed |
| "All good" | LCY-01's answer `answered_fine` | LCY-01 | `donor` | None |
| "Stop messages", confirmed | SAF-01 thread closed for both sides | SAF-01 | `donor`, `requester` | Both told (SAF-01) |
| "Confirm", "This is not right" (merge notice) | Acknowledgement; a dispute clears `merge_proposed` | USR-02 | holder | Every account told [personal, T] (USR-02 BR-19) |

### 5.5 Screens and key UI elements

- **K1 Keyboard:** up to `bot.max_buttons_per_message` buttons under the message, the primary answer first, two per row, a label over 18 characters on a row of its own; each label is words, optionally after one catalogue symbol, never a symbol alone; link buttons carry Telegram's "opens" mark.
- **K2 Acknowledgement:** Telegram's short notice at the top of the chat with one catalogue word ("Confirming...", "Claimed", "Noted", "Opening Bedonor"); never data.
- **K3 Result reply:** one or two lines with what was done and the next step, for example "Claimed: First donation. See it in My badges." or "Noted. We will not write to you about this request again." with "Pause alerts"; footer (BOT-01 BR-2).
- **K4 Option list:** the question ("Choose a new time"), up to `bot.choice_options_count` options such as "Thu 05.11, 10:30", then "Other options" and "Keep as it is"; empty: "No free times in the next days" with "Other options".
- **K5 Confirmation question:** one neutral sentence naming the consequence, with the action's verb ("Yes, close") and "No".
- **K6 Compose prompt:** "Type one message to the requester. Text only; phone numbers and links are not passed on." with "Cancel"; then SAF-01's outcome wording (SAF-01 S3).
- **K7 Refusals:** "This is no longer possible" with the current status and "Open"; "Already done"; "The details have changed" with the current details and the actions valid now; "This message is too old" with "Open"; "Not available here now"; "Temporarily unavailable. Nothing was changed. Try again in a few minutes."; "This button works only for the person this message was sent to"; "This button no longer works in this chat"; "Only the person managing this request can answer"; the restricted, locked and deletion notices of BR-7.

**Channel matrix (MVP)**

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: a message that asks for an answer | Partial: the owner's screen offers the same actions; inbox from V1 (NTF-04) | Complete (K1) | Partial: link targets; inbox from V1 | Notify (link to the owner's screen, NTF-01 BR-20); reply prompts from V2 (BOT-06) | None |
| Identification | Complete (sign-in, ACC-01, ACC-02) | Complete (the linked chat acts as the account, ACC-02 BR-13) | Complete (launch data, BOT-04) | None: the link asks for sign-in | Assisted (document or QR card, DNR-01) |
| Confirm an appointment, intent or pledge visit | Complete (APT-04 screens) | Complete | Complete | Notify; prompts from V2 (BOT-06 BR-15) | None: arrival is recorded at check-in (DNR-01) |
| Reschedule or change the date | Complete (APT-03, APT-07, RSP-03) | Complete for the offered options; Handoff → mini app for others | Complete | Notify; not offered by BOT-06 | Assisted (staff-created booking, SCH-03) |
| Cancel a visit or withdraw a pledge | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | Notify; prompts from V2 | Assisted (support or the desk at the person's request) |
| Accept a waitlist place or a freed slot; pass an offer | Complete | Complete | Complete | Notify; prompts from V2 | None |
| Answer a request alert: pledge | Complete (RSP-03) | Handoff → mini app (identity level, step-up) | Complete | Notify; help offer from V2 (BOT-06 BR-20) | Assisted (donate giving the request code, MOD-03) |
| Answer a request alert: not this time, pause alerts | Complete (RSP-05, RSP-06) | Complete | Complete | Notify; prompts from V2 | None |
| Claim a badge | Complete (GAM-03) | Complete | Complete | Notify (link) only where GAM-03's key has an SMS text | None |
| "Still needed?": answer, extend, close | Complete (REQ-03) | Complete; other reasons: Handoff → mini app | Complete | Notify; prompts from V2 (BOT-06 BR-21) | Assisted (the centre by phone, SHD-04) |
| Day-3 check | Complete (LCY-01) | Complete ("All good"); Handoff → mini app ("Something is bothering me") | Complete | Notify; prompts from V2 (BOT-06 BR-22) | Assisted (phone, DNR-09) |
| Write through the masked relay | Complete (SAF-01 S1) | Complete (compose, "Reply") | Complete | Notify (relay notice without the text) | None |
| Report from a message | Complete (SAF-02) | Handoff → mini app | Complete | None | Assisted (support, USR-06) |
| Recovery: no longer possible, changed, too old, unavailable | Complete (current status) | Complete (K7 with "Open") | Complete | Notify | Assisted (support resends one transactional message, NTF-01 BR-31) |

## 6. Business rules

**The quick-action catalogue**

- **BR-1 Catalogue.** BOT-02 keeps the catalogue of quick actions, and a donor-bot message carries catalogue actions only. An entry holds: the action key; the owner feature; the kind (BR-2); the operation it asks the owner for; the objects, states and time window in which it is valid (BR-14); the message classes it may appear on (BR-18); whether it needs a confirmation step (BR-22); the label key (LOC-01 BR-22) and an optional symbol; an optional owner hint (BR-24); and the release. Owners add or change entries by configuration release with BOT-02's agreement (BR-36). NTF-03 attaches entries to template keys in order, and CFG-05 shows the attachments read-only (CFG-05 BR-1, BR-10). No other feature defines donor-bot buttons.
- **BR-2 Kinds.** In-chat: one tap asks the owner to commit one operation and the chat shows the result. Choice: one tap lists options the owner computes at that moment (BR-21); a pick commits one. Compose: one tap opens a window for one relayed text message (BR-23). Link: opens one screen of the donor portal in the mini app (BOT-04), signed in from Telegram launch data, or a public page. Share: opens Telegram's share sheet with a public link and the owner's text.
- **BR-3 What may happen in the chat.** An operation is offered in the chat only when it is not in ACC-05's step-up catalogue (ACC-05 BR-27), so pledging and revealing a contact never are; needs no identity level beyond what the role already requires (ACC-03 BR-22); needs no input other than a pick among owner options, the relayed text or a CFG-07 code without a note; and shows no `health` content ([00 §5.1]). Every other operation is a link to its owner's screen, where step-up runs (a PIN is never typed in a chat, ACC-05 BR-26 (e)). Every in-chat operation also exists on the owner's web and mini-app screens, so that an SMS link or the inbox reaches the same result.
- **BR-4 Seeded MVP catalogue.** Labels are working English with working Uzbek Latin and Russian terms; LOC-01 holds the final strings ([00 §1.4]).

| Action key | Label | Kind | Owner and operation | Valid while | Confirmation |
|---|---|---|---|---|---|
| `visit_confirm` | "Confirm" (Tasdiqlash / Подтвердить) | In-chat | APT-04: `appointment: booked → confirmed`, `reminded → confirmed` | `booked` or `reminded`, until the slot start | No |
| `visit_reschedule` | "Reschedule" (Vaqtini o'zgartirish / Перенести) | Choice | APT-03: `→ rescheduled` with a successor [02 §6.1] | `booked`, `reminded` or `confirmed`, until the slot start | No |
| `intent_coming` | "I'm coming" (Kelaman / Приду) | In-chat | APT-04 with APT-07: flag `walk_in_intent.donor_confirmed` | `declared` or `expected_today`, until the site's closing time on the planned date (ONB-02 hours) | No |
| `intent_change_date` | "Change date" (Sanani o'zgartirish / Изменить дату) | Choice | APT-07: date change, within `walk_in_intent.planning_horizon_days` [02 §16.4] | As `intent_coming` | No |
| `pledge_confirm` | "Confirm" | In-chat | APT-04 with RSP-03: `pledge: pledged → confirmed` | A visit with no appointment or intent, `pledged`, until 23:59 of the planned date | No |
| `pledge_change_date` | "Change date" | Choice | RSP-03: date change, up to the request's search-until | `pledged` or `confirmed`, as above | No |
| `visit_cannot_come` | "I can't come" (Kela olmayman / Не смогу прийти) | Link | APT-03, APT-07 or RSP-03 cancellation or withdrawal screen | As the visit's other actions | On the owner's screen |
| `visit_directions` | "Directions" (Yo'nalish / Как добраться) | Link | PUB-03 venue page with "open in" map links [03 §7] | Always | — |
| `offer_accept` | "Accept" (Qabul qilaman / Принимаю) | In-chat | RSP-03: `pledge: waitlisted → pledged` | Open offer, within `pledge.waitlist_offer_accept_hours` [02 §16.2] | No |
| `offer_pass` | "Not this time" (Bu safar emas / Не в этот раз) | In-chat | RSP-03: offer passed to the next place | As `offer_accept` | No |
| `slot_take` | "Take this slot" (Shu vaqtni olaman / Беру это время) | In-chat | APT-03 with APT-04: new `appointment.booked` | While APT-04's offer is open | No |
| `alert_pledge` | "I can donate" (Topshira olaman / Могу сдать кровь) | Link | RSP-03 pledge screen for the request | `active`, `partially_covered` or `covered` | On the owner's screen |
| `alert_decline` | "Not this time" | In-chat | RSP-05: decline recorded on the alert | As `alert_pledge` | No |
| `alert_pause` | "Pause alerts" (Vaqtincha to'xtatish / Пауза оповещений) | Choice | RSP-06: availability off until a date | Always | No |
| `request_details` | "Details" (Batafsil / Подробнее) | Link | REQ-04 request page in its current state | Always | — |
| `badge_claim` | "Claim" (Olish / Получить) | In-chat | GAM-03: `badge_award: earned → claimed` | `earned` | No |
| `request_still_needed` | "Still needed" (Hali kerak / Ещё нужно) | In-chat | REQ-03: answer to the nudge | Live states | No |
| `request_extend` | "Extend the search" (Qidiruvni uzaytirish / Продлить поиск) | Choice | REQ-03: later search-until within `request.search_until_max_days` and `request.max_extensions` [02 §16.1] | Live states, while an extension remains | No |
| `request_close` | "Close request" (So'rovni yopish / Закрыть запрос) | Choice | REQ-03 with SHD-04: `→ closed` with a `request_end` code | Live states | Yes |
| `request_share` | "Share with family" (Yaqinlarga yuborish / Отправить родным) | Share | REQ-05 family invitation link and text | While REQ-05 accepts invitations for the request | — |
| `check_fine` | "All good" (Hammasi yaxshi / Всё хорошо) | In-chat | LCY-01: `answered_fine` | Open check, LCY-01 BR-17 window | No |
| `check_problem` | "Something is bothering me" (Meni nimadir bezovta qilyapti / Меня что-то беспокоит) | Link | LCY-01 S3 | As `check_fine` | — |
| `relay_write` | "Write to the requester" | Compose | SAF-01 relayed message | SAF-01 thread open | — |
| `relay_reply` | "Reply" | Compose | SAF-01 relayed message | Thread open | — |
| `relay_stop` | "Stop messages" | In-chat | SAF-01: thread closed for both sides | Thread open | Yes |
| `merge_confirm` | "Confirm" | In-chat | USR-02: acknowledgement (USR-02 BR-18) | `merge_proposed`, inside the window | No |
| `merge_dispute` | "This is not right" | Choice | USR-02: dispute with a reason (USR-02 BR-19) | As `merge_confirm` | Yes |
| `message_report` | "Report" (Shikoyat qilish / Пожаловаться) | Link | SAF-02 report form with the message's object as subject | Always | On the owner's screen |
| `item_open` and named links | "Open" (Ochish / Открыть); "My badges", "My donations", "Aftercare advice", "Plan a visit", "Open my tier", "Open my path", "Answer" | Link | The owner's screen for the message's object (GAM-03, DPR-04, CNT-01, APT-07 or APT-02, GAM-02, GAM-06, REQ-03) | Always | — |

- **BR-5 Later entries.** Owners register later actions under BR-1 and BR-3 at their release. From V1: RPT-03's "I will attend" and "I cannot attend" (in-chat); GAM-04's delivery choices; GMA-04's nomination consent (a link, since a consent with legal effect needs a code, ACC-05 BR-27); GMA-07's "Choose" (link); DRV-08's shift answers; SAF-04's stale-request grace message, which reuses `request_still_needed` and `request_close`, and its "Details" and "Appeal against a decision" links; BOT-03's and BOT-05's conversational entries. From V2, answering PUB-09 OQ-15: "Don't list me" in the chat, since it only reduces exposure, and "How I appear" as a link; restoring a hidden entry stays a link because it needs step-up (ACC-05 BR-27).

**Who may press**

- **BR-6 Addressee only.** An action runs only when, at the press: (a) it comes from the Telegram user whose chat the message was delivered to; (b) that chat is still `telegram_link.linked` [02 §10.2.2] to the account the message was addressed to; and (c) the message reference is one NTF-01 delivered through the donor bot (NTF-01 BR-20). Otherwise the reply is "This button works only for the person this message was sent to" (a) or "This button no longer works in this chat" (b, c), and nothing else: no account detail, no status, no change. A forwarded copy therefore acts for nobody, and its link buttons open screens that ask the presser's own sign-in. Messages in a chat without a linked account (a guest request's originating chat, BOT-01 BR-4) carry link and share buttons only, and answering needs the claim (REQ-01 BR-31).
- **BR-7 Account state**, read at commit (ACC-02 BR-3, BR-13; [02 §10.1]):

| Account state | Presses |
|---|---|
| `account.active` | Every action |
| `account.pending_deletion` | Every action except those creating a new commitment (accepting an offer, taking a slot, a reschedule or date-change pick), which get the deletion date and "Cancel deletion" (ACC-06; [02 §15.2], proposed reading); "I can donate" opens RSP-03, which refuses new pledges |
| `account.locked` | None: "Your account is locked until HH:MM" (ACC-05 BR-3; BOT-01 BR-19) |
| `account.suspended`, `account.banned` | Only the links of keys flagged `rights_and_sanctions` (NTF-01 BR-7); other presses get the restricted notice, "You can still donate as a walk-in" ([02 §15.1] CS-6) and the route to an appeal against a decision |
| `account.merged`, `account.deceased` (V1), `account.deleted`, `account.archived` | None, whatever the link state: the press gets BR-6's neutral "This button no longer works in this chat" and reveals nothing about the account ([02 §15.2]) |

- **BR-8 Number binding** ([02 §10.2.1]; BOT-01 BR-33). `verified`: as the action allows. `dormant`: ACC-05's challenge (BOT-01 B13) first; after a pass the press runs as new, checked again. `marked_foreign`: ACC-05's "confirm or replace your number" first, then as for `dormant`. `detached`: the action runs, but the reply holds only the result word ("Confirmed") without dates or places, followed by ACC-05's prompt to add a number (BOT-01 BR-5). A press counts as activity for dormancy [02 §10.2.1].
- **BR-9 Gates stay with owners.** A link action opens the owner's screen with the object preselected, and that screen applies the identity gate (ACC-03 BR-22: a level-0 donor meets S1 and the pledge resumes, ACC-03 EC-52; `identity_level.under_review` meets S8), the step-up (ACC-05 BR-26, BR-27; a step-up younger than `account.step_up_validity_minutes` on the mini-app session is reused) and its own checks. BOT-02 never asks for a PIN, a step-up code, a PINFL or a document number in the chat.
- **BR-10 Requests and dependants.** `request_*` actions work only for the acting requester ([02 §3.4] invariant 10; [00 §4.6 M04]); the original author after a delegation, or a former delegate, gets "Only the person managing this request can answer" with "Open". From V1 a proxy's presses on a dependant's messages act on the dependant's object as `family_proxy` and are recorded as such (DPR-09).

**Validity of a press**

- **BR-11 Current state, first commit.** Each press asks the owner to commit against the state at that moment ([02 §1.6] R-4). When the state, a flag or the owner's rule no longer allows the operation, the reply is "This is no longer possible" with the object's current status as its [02] display name in the person's language, and "Open". The status never carries a reason flagged health-related or internal-only (CFG-07 BR-8, BR-10): an appointment cancelled with `not_eligible_on_date` shows only "Cancelled by the centre". Request messages use REQ-04's renderings ("This request is not available", "This request is no longer active", "This request has ended"; BOT-01 BR-27). Of two presses, or a press and a web action, the first committed wins.
- **BR-12 Repeat presses.** A press whose result is already in force (a second "Confirm", "Claim" or "Still needed") answers "Already done" with the current status and changes nothing.
- **BR-13 Changed details.** For actions that commit to a visit (`visit_confirm`, `intent_coming`, `pledge_confirm`, `offer_accept`, `slot_take`), BOT-02 keeps the details the message showed: site, date, time, donation type and, for a pledge, the responsible centre. When any differs at the press (the centre moved the slot, the request was transferred and the pledge needs re-confirmation [02 §3.4] invariant 2, the date was changed on the web), nothing commits and the reply shows "The details have changed", the current details and the actions valid now. Nobody confirms details they were not shown.
- **BR-14 Windows and age.** An action works only inside its BR-4 window, in Asia/Tashkent time ([02 §1.6] R-5; device time ignored); later presses get BR-11's reply. Action, choice and compose buttons of a message older than `bot.action_max_age_days` answer "This message is too old" with "Open"; link and share buttons keep working because their targets render the current state.
- **BR-15 Switches and enablement.** A CFG-06 kill switch or regional enablement covering the operation (for example pledging) makes the press answer "Not available here now" and moves nothing ([02 §1.6] R-7; [00 §4.7 SG-7]). Each catalogue entry also has an enablement setting (BR-36): while it is off, new messages omit the button and old buttons answer "Not available here now" with "Open", so that one misbehaving action stops without stopping messages.

**Keyboards and replies**

- **BR-16 Rendering at send.** At each bot attempt (NTF-01 BR-17) BOT-02 renders the key's attached actions in their order for that addressee, dropping any that BR-6 to BR-15 would refuse at that moment, within K1's layout and `bot.max_buttons_per_message`. Labels come from LOC-01 in the message's language (LOC-01 BR-11); a missing label makes the whole message fall back. If no keyboard can be rendered, the message goes without buttons but with its deep link (NTF-01 BR-20): a keyboard never blocks a message. SMS attempts carry no buttons, only the link.
- **BR-17 One decision per message.** A message's in-chat and choice actions answer one question ([00 §5.2] OL-4); link and share buttons may accompany them. A digest that bundles several notices (SHD-08) carries only "Open", because one tap must never act on several objects. NTF-03 and CFG-05 refuse a key that attaches more than `bot.max_buttons_per_message` actions or actions of two decisions (proposed, Q7).
- **BR-18 Content and class.** Labels are the same for every addressee of a key; only option buttons carry values (weekday and DD.MM, times, site names, extension dates, CFG-07 reason texts). No label or reply names a blood group, a deferral, a result, a reaction or a patient, or implies a medical status ([00 §5.1]; Health Law 265-I Art. 45). A `health` message carries only "Open" (CFG-05 BR-6). Replies are BOT-02 dialogue, not NTF-01 sends (NTF-01 BR-1): at most the class of the message pressed, given name only [03 §8], never budgeted or held by quiet hours, always with the footer (BOT-01 BR-2), and stopped by the cascades ([00 §5.1] MS-6).
- **BR-19 After a press.** The text of a delivered message is never edited or deleted (NTF-01 BR-21). After a press that commits, or that finds the object ended, BOT-02 re-renders only that message's buttons for the new state: actions whose result is in force or that are no longer valid disappear, and when none remains the buttons are removed. Other messages about the object are not touched; their buttons answer under BR-11 and BR-12 (proposed reading of NTF-01 BR-21, Q1). LCY-01 BR-14's "the message becomes 'Thank you for your answer.' without buttons" is met by removing the buttons and replying with that text.
- **BR-20 Acknowledgement and result.** Every press gets K2's acknowledgement. A press that changed something or needs a next step also gets one K3 result reply restating only details the message already showed. A press that commits nothing gets only its refusal reply (K7).
- **BR-21 Options.** A choice action asks the owner for up to `bot.choice_options_count` options at the press: for "Reschedule", the nearest free slots of the same site and donation type within the centre's booking window (APT-03, ONB-05); for "Change date", the next days the site takes walk-ins (APT-07) or that fit the request (RSP-03); for "Extend the search", the allowed new dates (REQ-03); for "Close request" and "This is not right", the CFG-07 codes the person may choose, `other` last as a link; for "Pause alerts", the presets of `bot.alert_pause_presets_days` and "Choose a date" (link to RSP-06). The list ends with "Other options" where the owner has a screen, and "Keep as it is". It is valid for `bot.confirmation_valid_minutes`; the pick is checked again (BR-11); an option taken meanwhile answers "Just taken" with a fresh list, once; an empty list says "No free times in the next days" with "Other options". Options never include a date the owner would refuse, and the chat never explains a missing date: a date excluded by a centre-recorded deferral is simply absent (LCY-02 explains it behind step-up).
- **BR-22 Confirmation step.** Actions marked "Yes" in BR-4, and every CFG-07 code flagged (k) (CFG-07 BR-10), first ask one question naming the consequence in neutral words, for example "Close the request? Donors who planned to come will be thanked and told they are not needed." with "Yes, close" and "No". "No", or no answer within `bot.confirmation_valid_minutes`, changes nothing.
- **BR-23 Compose.** "Write to the requester", "Reply" or Telegram's reply to a relayed message opens one compose window of `bot.compose_window_minutes` for that SAF-01 thread, with K6's prompt. The next text message goes to SAF-01, which checks and delivers it (SAF-01 BR-13, BR-15), and the bot replies with SAF-01's outcome; the window then ends. Photos, voice, files and stickers get SAF-01's "Only text can be passed on" and keep the window open; a command or another button ends it. BOT-02 stores no relayed text.
- **BR-24 Stray input.** Outside a compose window, text and media follow BOT-01 BR-35. While the newest message in the chat with live actions belongs to an owner that defines a hint, the hint is added: during an open day-3 check, LCY-01 BR-15's "Press 'Something is bothering me' or call PHONE; if very unwell, call EMERGENCY". Nothing is stored.
- **BR-25 Throttling and failures.** Presses beyond `bot.press_limit_per_minute` from one chat are not processed and SAF-03 shows the waiting time. When an owner cannot commit (outage, timeout), the reply is "Temporarily unavailable. Nothing was changed. Try again in a few minutes." and the keyboard stays; a press is never reported done before the owner commits. When the commit succeeded but the reply could not be sent, the next press gets "Already done".

**Actions at MVP**

- **BR-26 Visits.** "Confirm", "I'm coming", "Reschedule" and "Change date" act on the appointment, intent or pledge visit the message names. A pledge visit served by an appointment or intent is confirmed or moved through it, and its owner moves the visit ([02 §4.1]; [02 §6.1] rescheduled row). "I can't come" opens the owner's cancellation or withdrawal screen, which says whether the change is late (`appointment.cancellation_notice_hours`, `pledge.late_withdrawal_hours`) and, from V1, its reliability effect (SAF-04); cancelling inside the chat arrives with BOT-03 (V1, Q2). Rescheduling inside the notice period is not a late cancellation ([02 §6.1]).
- **BR-27 Offers.** "Accept" commits the waitlist offer as RSP-03 defines, without step-up because the pledge passed step-up when it was made (Q3); "Not this time" passes the offer at once while the donor keeps their place; "Take this slot" books the freed slot as APT-04 offers it. When several donors press for one place or slot, the first committed wins and the others get "This place has been taken" with "Open".
- **BR-28 Request alerts.** "I can donate" opens RSP-03's pledge screen for the request, where the identity gate, step-up, date choice and, for a `covered` request, the waitlist apply (BR-9). "Not this time" records RSP-05's decline with the message reference, which RSP-05 may attribute within `broadcast.response_window_days` (NTF-01 BR-20; [02 §14.3.2] invariant 8), asks no reason, changes no preference, cap or availability, leaves "I can donate" and "Details" on the message, and offers "Pause alerts" in its reply; RSP-05 then sends the donor nothing more about that request (Q5). A donor who already pledged gets "You have already pledged for this request" with "Open". Alerts are `personal` and name only the groups and component needed ([00 §5.1]).
- **BR-29 Badges.** "Claim" commits the claim; the reply names the badge exactly as the message did and offers "My badges", where pins are managed (DPR-08). After the claim deadline or a revocation, BR-11's reply carries GAM-03's neutral status ("Not claimed in time", "No longer valid").
- **BR-30 "Still needed?".** "Still needed" records REQ-03's answer, which ends the run of unanswered nudges and clears `request.stale` where set ([02 §3.1], [02 §3.5]; SAF-04 A3). On the nudge sent `request.still_needed_before_end_hours` before the search-until date, "Extend the search" comes first and "Still needed" alone answers that the request ends on its date. "Close request" lists the `request_end` codes the requester may choose ([02 §3.3]; CFG-07 family `request_end`): `covered_from_stock`, `no_longer_needed`, `patient_discharged_or_transferred` and `patient_died`, in CFG-07's wording (Q6), then BR-22's confirmation; SHD-04's messaging rule applies, and the (k) code stops every nudge, alert and reminder about the request at once [00 §2.2 Compassionate closure]. The bot never re-opens a request: only the responsible centre re-opens one closed in error within `request.reopen_window_hours` ([02 §3.1]), and the confirmation says so.
- **BR-31 Day-3 check.** "All good" stores LCY-01's answer; "Something is bothering me" opens LCY-01's S3 in the mini app. After either, BOT-02 removes the check's buttons and replies "Thank you for your answer." with the window end and the centre's phone (LCY-01 BR-14).
- **BR-32 Relay buttons.** "Write to the requester" appears on the donor's pledge messages while the SAF-01 thread is open; relayed messages carry "Reply", "Report" and "Stop messages" (SAF-01 S2). "Stop messages" needs BR-22's confirmation because it cannot be undone for that pledge (SAF-01 BR-18).
- **BR-33 Sharing.** "Share with family" opens Telegram's share sheet with REQ-05's invitation link and text, which show the anonymised card only (PRV-05); BOT-02 adds nothing.
- **BR-34 Merge notices.** "Confirm" records USR-02's acknowledgement and never shortens the window (USR-02 BR-18). "This is not right" lists the `merge_dispute_reason` codes (Q11), `other` as a link to USR-02's S7 for the note, and commits the dispute after BR-22's confirmation, also after an earlier "Confirm" (USR-02 BR-19). Replies name the other account only by its masked number.

**Records and configuration**

- **BR-35 Press records.** BOT-02 records every press with the fields of section 7. The owner audits the operation it commits, with channel "donor bot" and the press reference ([02 §1.6] R-2). Records follow the delivery log: kept for `delivery.log_retention_days` (OPS-02), then reduced to daily counts; erased with the account at `account.deleted` (NTF-01 BR-33). Presses on `health` messages show to operators as "Health notice", without key or object (NTF-01 BR-32). Option lists, confirmation questions and compose windows are deleted when they end.
- **BR-36 Configuration.** The `bot.*` values below and each entry's enablement are settings registered in CFG-05 (CFG-05 BR-28). `platform_admin` changes the values under maker and checker (CFG-05 BR-14); one administrator may switch an entry off with immediate effect, and switching it back on needs a second administrator. Every change is audited. Catalogue entries change by configuration release with the owner's and BOT-02's agreement. Seeded at launch [00 §2.15 Seeded configuration]: the BR-4 catalogue, its labels in uz-Latn, uz-Cyrl and ru through LOC-01's file route until CFG-04 (V1), and these defaults.

| Parameter or setting | Default | Who can change | Used in |
|---|---|---|---|
| `bot.max_buttons_per_message` | 4 | `platform_admin` in CFG-05 (registered setting, CFG-05 BR-28) | BR-16, BR-17 |
| `bot.button_label_max_chars` | 36 in every locale | `platform_admin`, with LOC-01's review | BR-16; LOC-01 BR-27 |
| `bot.choice_options_count` | 3 | `platform_admin` in CFG-05 | BR-21 |
| `bot.confirmation_valid_minutes` | 10 | `platform_admin` in CFG-05 | BR-21, BR-22 |
| `bot.compose_window_minutes` | 10 | `platform_admin` in CFG-05 | BR-23 |
| `bot.action_max_age_days` | 30 | `platform_admin` in CFG-05 | BR-14 |
| `bot.alert_pause_presets_days` | 7 and 30 | `platform_admin` with RSP-06's agreement | BR-21 |
| `bot.press_limit_per_minute` | 20 per chat | `platform_admin` in SAF-03's settings | BR-25 |
| Entry enablement (`bot.action_enabled.<action key>`) | On for every BR-4 entry | `platform_admin`; off at once, on with a second approver | BR-15 |
| Read only: `appointment.confirm_request_hours_before`, `appointment.second_nudge_hours_before`, `appointment.final_reminder_hours_before`, `appointment.cancellation_notice_hours`, `walk_in_intent.eve_reminder_time`, `walk_in_intent.morning_reminder_time`, `walk_in_intent.planning_horizon_days`, `pledge.confirm_request_hours_before`, `pledge.waitlist_offer_accept_hours`, `pledge.late_withdrawal_hours`, `request.still_needed_interval_hours`, `request.still_needed_before_end_hours`, `request.search_until_max_days`, `request.max_extensions`, `request.reopen_window_hours`, `badge_award.claim_reminder_days`, `badge_award.deadline_reminder_days`, `broadcast.response_window_days` | As [02 §16.1], [02 §16.2], [02 §16.4], [02 §16.10], [02 §16.12] | Owners of [02 §16] | BR-4, BR-14, BR-21, BR-26, BR-28, BR-30; section 9 |
| Read only: `account.step_up_validity_minutes` (ACC-05), `delivery.log_retention_days` (OPS-02) | Their owners' values | ACC-05, OPS-02 | BR-9, BR-35 |

These are feature settings, not rule-profile parameters or lifecycle timers ([00 §5.5] RF-2), as BOT-01's `bot.*` settings are.

## 7. Data

**Catalogue entry**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Action key | Text, snake_case `family_verb` | Yes | Unique; never reused; never a machine, state or parameter name | Platform |
| Owner feature | Feature ID | Yes | An inventory ID | — |
| Kind | `in_chat`, `choice`, `compose`, `link`, `share` | Yes | BR-2, BR-3 | — |
| Operation | Owner operation or [02] transition | Yes, except links and shares | BR-4 | — |
| Valid objects, states, window | Machine, [02] states, window rule | Yes | Existing states only (RF-3) | — |
| Allowed classes | `public`, `personal`; `health` only for "Open" | Yes | BR-18 | — |
| Confirmation step | Yes or no | Yes | BR-22 | — |
| Label key; symbol | LOC-01 key; one symbol from the list | Yes; no | At most `bot.button_label_max_chars` in every locale | LOC-01 BR-22 |
| Owner hint key | LOC-01 key | No | BR-24 | — |
| Release; enablement | MVP, V1, V2; on or off | Yes | BR-36 | — |

**Rendered keyboard** (per delivered bot message)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Message reference | NTF-01 reference | Yes | Opaque | No personal data |
| Chat; account | Telegram chat; account | Yes | BR-6 | Personal |
| Object and details shown | Machine and reference; site, date, time, donation type, responsible centre | For BR-13 actions | — | Personal; deleted with the press records |
| Actions rendered | Ordered action keys | Yes | At most `bot.max_buttons_per_message` | — |
| Language; rendered and re-rendered times | Locale; date-time, Asia/Tashkent | Yes | — | — |

**Press record**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Press reference; message reference; action key | Opaque; reference; key | Yes | — | — |
| Presser's Telegram user ID | Integer | Yes | — | Personal; never displayed; refused presses by non-addressees go to SAF-03 as a signal |
| Time; latency to acknowledgement and to result | Date-time; milliseconds | Yes | Asia/Tashkent | — |
| Outcome | `done`, `already_done`, `opened`, `options_shown`, `option_picked`, `kept`, `confirmation_asked`, `confirmed`, `not_confirmed`, `lapsed`, `compose_opened`, `compose_sent`, `compose_refused`, `compose_cancelled`, `refused` | Yes | One per press | Support (USR-06), aggregates |
| Refusal reason | `not_addressee`, `chat_not_linked`, `account_state`, `binding_check`, `switched_off`, `entry_disabled`, `too_old`, `outside_window`, `no_longer_possible`, `details_changed`, `not_acting_requester`, `throttled`, `unavailable` | When refused | BR-6 to BR-15, BR-25 | — |
| Option chosen | Owner value (slot, date, code) | When picked | — | Personal |
| Owner result | Transition or operation reference | When done | — | — |
| Health flag | Yes or no | Yes | From the key's class | Health rows hidden from operators (BR-35) |

**Transient records:** option list (press, options, expiry, outcome); confirmation question (press, action, expiry, answer); compose window (chat, SAF-01 thread, opened, expiry, outcome; never the text).

**Reference data:** the catalogue (BR-4); LOC-01 labels, hints and [02] state display names; NTF-03 key attachments; CFG-07 families `request_end` and, once created, `merge_dispute_reason`; ACC-05's step-up catalogue; CFG-06 switches; ONB-02 site names and hours.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Double tap; the same button on a phone and a desktop | First commit wins; the other press gets "Already done" (BR-11, BR-12) |
| 2 | A press in the bot and a cancellation on the web at once | First commit wins; the other gets "This is no longer possible" with the status (BR-11) |
| 3 | Confirming the 48-hour reminder after confirming the 24-hour one | "Already done" (BR-12) |
| 4 | An option taken between the list and the pick | "Just taken" with a fresh list, once (BR-21) |
| 5 | Owner unavailable; commit succeeded but the reply failed | "Temporarily unavailable. Nothing was changed."; the next press after a silent commit gets "Already done" (BR-25) |
| 6 | Press after the slot start, the site's closing time, the offer window or the check window | BR-11's reply with the current status (BR-14) |
| 7 | Press around midnight; wrong device clock; donor abroad | Asia/Tashkent time; device time ignored; times unlabelled (BR-14; LOC-01 BR-15) |
| 8 | Message older than `bot.action_max_age_days` | "This message is too old" with "Open"; links still work (BR-14) |
| 9 | The centre cancelled the session (SCH-04) before the press | "This is no longer possible", status "Cancelled by the centre", "Open"; the owner's notice with alternatives went separately (BR-11) |
| 10 | Appointment cancelled with `not_eligible_on_date` after a deferral | Status "Cancelled by the centre" only; the reason never appears in the chat (BR-11, BR-18) |
| 11 | Request transferred while a pledge confirmation waits | "The details have changed" with the new centre and site and a fresh "Confirm" (BR-13) |
| 12 | Slot moved by the centre (`rescheduled` with a successor) | Old buttons: "This is no longer possible" with the successor's date and time and its actions (BR-11, BR-13) |
| 13 | Request `covered` before "I can donate" | RSP-03's screen offers the waitlist (BR-28) |
| 14 | Request ended before a press | REQ-04's rendering; in-chat actions removed after the press (BR-11, BR-19) |
| 15 | Compassionate closure while nudges and alerts sit in chats | Presses answer "This request is no longer active"; nothing names the reason; no thanks beyond SHD-04's (BR-11; PRV-05) |
| 16 | Claim deadline passed; badge revoked | GAM-03's neutral status (BR-29) |
| 17 | Two donors press "Take this slot" for one freed slot | First committed books it; the other gets "This place has been taken" (BR-27) |
| 18 | Level-0 donor presses "I can donate"; account under identity review | ACC-03 S1 in the mini app and the pledge resumes; S8 under review (BR-9) |
| 19 | Account `locked` | Unlock time; nothing committed (BR-7) |
| 20 | Account `suspended` or `banned` | Restricted notice, walk-in line, route to an appeal against a decision; sanction links work (BR-7) |
| 21 | Account `pending_deletion`: "Accept", "Take this slot" or a reschedule pick | Deletion date and "Cancel deletion"; "Confirm" works (BR-7) |
| 22 | Binding `dormant` or `marked_foreign` | ACC-05's step first, then the press runs as new (BR-8) |
| 23 | Binding `detached` | The action runs; the reply holds only the result word and the add-number prompt (BR-8) |
| 24 | Chat unlinked, moved to another account, or the account merged | "This button no longer works in this chat"; nothing for either account (BR-6) |
| 25 | A `broken` chat presses an old button | BOT-01's restore with ACC-05's challenge first, then the press runs as new (ACC-02 BR-13) |
| 26 | A message forwarded to a group or a friend who presses | "This button works only for the person this message was sent to"; links ask the presser's own sign-in (BR-6) |
| 27 | Someone else holds the donor's unlocked phone | In-chat actions are possible, as on any open screen; pledging, contact reveal and health content need step-up in the mini app (BR-3, BR-9); the donor disconnects Telegram before lending the phone (BOT-01 BR-30) |
| 28 | Scripted or frantic presses | Not processed beyond `bot.press_limit_per_minute`; waiting time shown (BR-25) |
| 29 | "Not this time" on every alert | Each decline recorded; RSP-05 and SHD-08 decide frequency; the reply offers "Pause alerts" (BR-28) |
| 30 | Relay text with a phone number, a link or a request for money | SAF-01's refusal or hold, in SAF-01's words (BR-23) |
| 31 | A photo, voice note or command during a compose window | "Only text can be passed on" and the window stays; a command ends it (BR-23) |
| 32 | Text typed after the compose window lapsed | BOT-01's menu reply; nothing relayed (BR-23, BR-24) |
| 33 | Free text during an open day-3 check | Menu reply plus LCY-01's hint; nothing stored (BR-24) |
| 34 | The original author presses "Still needed" after a delegation | "Only the person managing this request can answer" (BR-10) |
| 35 | Guest request messages in the originating chat | Claim link and "Open" only (BR-6; REQ-01 BR-31) |
| 36 | "Close request" pressed by mistake | Confirmation first; "No" changes nothing; afterwards only the centre re-opens a request closed in error (BR-22, BR-30) |
| 37 | Someone who took over the requester's Telegram closes the request | The confirmation step showed first; the centre re-opens within `request.reopen_window_hours`; the holder recovers access (ACC-05) and reports the takeover (USR-06) |
| 38 | Message delivered by SMS after the bot failed | No buttons; the link opens the same owner screen; prompts from V2 (BR-16; BOT-06) |
| 39 | Language changed after delivery | Old buttons answer in the new language; re-rendered buttons use it (LOC-01 BR-8) |
| 40 | A label missing in the message's language | The whole message falls back (BR-16; LOC-01 BR-11) |
| 41 | A `health` message | Only "Open" (BR-18) |
| 42 | A digest of several pledges or needs | Only "Open" (BR-17) |
| 43 | Pledging switched off (CFG-06), or the region not yet enabled | "I can donate" answers "Not available here now"; "Not this time" still records (BR-15) |
| 44 | An action misbehaves after a release | `platform_admin` switches its entry off; new messages omit it; old buttons answer "Not available here now" with "Open" (BR-15, BR-36) |
| 45 | A client that cannot open the mini app | The web page opens with Telegram or code sign-in (ACC-02; BOT-04) |
| 46 | Telegram outage or flood limit on replies | Presses do not arrive, or replies wait Telegram's stated time; nothing commits twice (BR-25) |
| 47 | The site or centre closed after a booking | Owners cancel plans (reason group `centre_unavailable`); buttons answer under BR-11; "Reschedule" offers nothing at that site and "Other options" opens the venue finder (APT-01) |
| 48 | Donor ineligible on every nearby date | "No free times in the next days" with "Other options"; never a reason (BR-21) |
| 49 | Pledge visit served by an appointment | The reminder carries the appointment's actions; "Confirm" confirms the appointment and APT-04 moves the visit (BR-26) |
| 50 | Proxy acting for a dependant (V1) | Recorded as `family_proxy` on the dependant's object (BR-10) |
| 51 | Bot muted, chat history cleared | Nothing changes; later messages carry buttons as usual (BR-16) |
| 52 | A look-alike bot copies Bedonor's buttons | Its buttons cannot reach Bedonor; the footer names the official handle and BOT-01's Help reports fakes (BOT-01 BR-1, BR-2) |
| 53 | Merge notice: "Confirm" on one account, then "This is not right" on the other | The dispute still stops the proposal (BR-34; USR-02 BR-19) |

**Offline and low-literacy**
- **OL-1 No connection:** the reminder text itself carries date, time, site and documents; nothing must be pressed to donate; the QR card and printed codes work at the desk (DPR-03, DNR-01); a press made later still works while the state allows it.
- **OL-2 No smartphone:** SMS carries the same messages with links (NTF-01); the desk serves everyone; reply prompts from V2 (BOT-06); proxies from V1 (DPR-09).
- **OL-3 Shared phone:** labels and replies carry no health content (BR-18); consequential actions need step-up in the mini app (BR-3) or a confirmation (BR-22); the PIN lock covers the mini app, not the chat (ACC-05 BR-30) [03 U5].
- **OL-4 Low literacy:** one decision per message (BR-17); short verb labels, at most one symbol, two to four buttons; the result restated in words (BR-20); plain-language variants from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script:** labels in uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04), in the account's language; old buttons answer in the current one (LOC-01 BR-8).
- **OL-6 Data cost:** in-chat actions and option lists are text and cost almost no data; only link buttons load the mini app.

## 9. Notifications and integrations

BOT-02 sends no NTF-01 messages of its own. Its replies answer the person's own press:

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Acknowledgement | Any press | Presser | `public` | T | Bot (short notice) | Catalogue word only (BR-20) |
| Result reply | Committed in-chat action or pick | Addressee | `personal` | T | Bot | Details already shown; footer (BR-20) |
| Option list | Choice action | Addressee | `personal` | T | Bot | Owner-computed options (BR-21) |
| Confirmation question | BR-22 | Addressee | `personal` | T | Bot | Neutral consequence |
| Compose prompt; outcome | BR-23 | Addressee | `public`; `personal` | T | Bot | Outcome in SAF-01's words |
| Refusals (BR-11 to BR-15, BR-25) | Refused press | Addressee | `personal` | T | Bot | Status display name only; never a health or internal reason |
| Not for you; no longer works here | BR-6 | Presser | `public` | T | Bot | No account detail |
| Restricted, locked, deletion pending | BR-7 | Addressee | `personal` | T | Bot | Sanction route; unlock time; "Cancel deletion" |

None is budgeted or held by quiet hours (SHD-08); all carry the footer; the [02 §15] cascades stop them ([00 §5.1] MS-6).

Messages that carry MVP actions. Class and type are the owners'; the table repeats what [02] states, and the owner PRD is authoritative:

| Message (owner) | Trigger | Recipient | Class | T or B | Actions |
|---|---|---|---|---|---|
| Confirmation request and second nudge (APT-04) | `appointment.confirm_request_hours_before`, `appointment.second_nudge_hours_before` | Donor | `personal` | T | Confirm, Reschedule, I can't come, Directions |
| Intent reminders (APT-04) | `walk_in_intent.eve_reminder_time`, `walk_in_intent.morning_reminder_time` | Donor | `personal` | T | I'm coming, Change date, I can't come, Directions |
| Pledge visit confirmation (APT-04 with RSP-03) | `pledge.confirm_request_hours_before` | Donor | `personal` | T | Confirm, Change date, I can't come, Directions |
| Pledge registered (RSP-03) | `→ pledge.pledged` | Donor | `personal` | T | Write to the requester, Directions, Open |
| Waitlist offer (RSP-03); freed slot (APT-04) | Offer made | Donor | `personal` | T | Accept or Take this slot, Not this time, Open |
| Request alert (RSP-05) | Fan-out stage | Matched donor | `personal` | B (urgent request alerts) | I can donate, Not this time, Details, Report |
| Badge earned; claim reminders (GAM-03) | `→ badge_award.earned`; `badge_award.claim_reminder_days`, `badge_award.deadline_reminder_days` | Donor | `personal` | B | Claim, My badges |
| "Still needed?" nudge (REQ-03) | `request.still_needed_interval_hours`; `request.still_needed_before_end_hours` | Acting requester | `personal` | T | Still needed or Extend the search, Close request, Open |
| Request approved (SHD-04) | `request: pending_moderation → active` | Requester | `personal` | T | Share with family, Open |
| Day-3 check (LCY-01) | LCY-01 BR-11 | Donor | `personal` | T | All good, Something is bothering me |
| Relayed message (SAF-01) | A clean message | Other participant | `personal` | T | Reply, Report, Stop messages |
| Merge proposal (USR-02) | USR-02 BR-18 | Each account | `personal` | T | Confirm, This is not right, Open |
| Health notices (DEF-01, LCY-02 and others) | Owners | Donor | `health` | T | Open |

- **Calls:** NTF-01 (message references, bot attempts, outcomes), NTF-03 (key attachments), LOC-01 (labels, hints, language), ACC-02 (link state; the chat acting as the account), ACC-03 (gates, through owner screens), ACC-05 (challenge; step-up through the mini app), ACC-06 (deletion route), BOT-01 (dialogue, footer, restore, menu), BOT-04 (mini-app handoff), CFG-05 (settings), CFG-06 (switches), CFG-07 (codes), SAF-03 (throttle, signals), PRV-03 (audit); the owners APT-02, APT-03, APT-04, APT-07, RSP-03, RSP-05, RSP-06, REQ-03, REQ-04, REQ-05, SHD-04, GAM-03, LCY-01, SAF-01, SAF-02, USR-02, PUB-03; links into DPR-04, GAM-02, GAM-06, GAM-07, LCY-02, CNT-01.
- **Called by:** NTF-01 (keyboard at each bot attempt), CFG-05 (read-only attachments), USR-06 (press records), OPS-02 (press metrics beside delivery), and every owner above; from V1 NTF-04, BOT-03, BOT-05, DPR-09, RPT-03, GAM-04, GMA-04, GMA-07, DRV-08, SAF-04, GRW-01, GRW-06, DPR-06, LCY-04; from V2 PUB-09, BOT-06.

## 10. Permissions and privacy

- **Who may do what.** Only the addressee acts on a message (BR-6), within the rows that give the action: `donor` own in [00 §4.6 M05, M06, M09], acting `requester` own in M04 and M05, and from V1 `family_proxy` through M10. `support_agent` reads press records in USR-06 with a recorded purpose (M42) and never presses or acts for a person in the bot; cancellations and withdrawals at the person's request run in the owner's support tools ([00 §4.7 SG-9]). `platform_admin` keeps settings and enablement (M51); `compliance_officer` reads the audit (M58); centre roles have no access to press records.
- **Data classes.** Press records, rendered keyboards and option lists are personal data linked to an account and a chat; a press on a `health` message is treated as health data and hidden from operators like NTF-01 BR-32 (BR-35). No PIN, code, PINFL, document number, diagnosis or result is ever entered or shown in the chat (BR-3, BR-18). Relayed text is SAF-01's.
- **Consent.** In-chat actions rest on the ordinary-data consent (PRV-01) and the owner's basis; BOT-02 asks no new consent. Health content opens only behind sign-in under the health-data consent of `OD-09`'s default.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Press records, keyboards, option lists, confirmations, compose windows | Ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01) | Platform operator (`OD-14` default) | Telegram (`OD-14` default) |
| Operations committed through a press (visits, pledges, alert answers, claims, request answers, checks) | The owner's basis | As `OD-14` assigns: platform for accounts, requests, pledges and recognition | Telegram |
| Presses on `health` messages; the LCY-01 problem route | Health-data consent (ZRU-547 Arts. 21, 25; `OD-09` default) under medical secrecy (Health Law 265-I Art. 45); the content stays on authenticated surfaces | The centre holding the record (`OD-14` default), the platform delivering | Telegram for the press only, never the content |
| Relayed text | SAF-01's basis | Platform operator | Telegram |

- **Transfers.** Telegram processes presses and identifiers outside Uzbekistan. ZRU-547 Art. 27-1 as amended keeps only biometric, genetic and telecom-user data in the country [03 §1]; whether Telegram identifiers count as telecom-user data is for legal under `OD-14` (unverified), as in BOT-01.
- **Retention.** BR-35: with the delivery log for `delivery.log_retention_days`, then daily counts; erased at `account.deleted`; transient records deleted when they end; a legal hold postpones from V1 (PRV-04).
- **Audit** (PRV-03; [02 §1.6] R-2; [00 §4.7 SG-13]). Owners audit every committed operation with channel "donor bot" and the press reference; CFG-05 audits setting and enablement changes; USR-06 audits every opening of a person's press records; refused presses by non-addressees are counted per message and passed to SAF-03 without content.

## 11. Localization and regional notes

- Labels come from LOC-01's catalogue in uz-Latn (default), uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); BR-4's Uzbek and Russian labels are working terms until LOC-03 and CFG-04 review ([00 §6.1] UV-1).
- `bot.button_label_max_chars` leaves room for LOC-01 BR-27's 40% longer texts; bot labels use the official characters oʻ and gʻ [03 §8]; labels are verbs in sentence case with "Siz" and "вы" forms.
- Option buttons show the weekday abbreviation in the message's language with DD.MM and 24-hour times, Asia/Tashkent, never converted or labelled for people abroad (LOC-01 BR-15; [03 §9]); weeks start on Monday.
- Site and venue names render in the chat's script (LOC-02 derives the second script); "Directions" offers Yandex, Google and 2GIS links [03 §7].
- Reason options use CFG-07's four-language texts; (k) wordings are reviewed for tone ([00 §5.6] WR-10).
- No flags, no symbol-only buttons, no emotive wording; replies use the given name only [03 §8].

## 12. Analytics and success metrics

Events, never with names, numbers, Telegram user IDs, request codes or health keys outside platform aggregates: `bot_keyboard_rendered` (key, actions shown, actions dropped with reason), `bot_press` (action key, outcome, refusal reason, latency band), `bot_options` (action, options shown, pick position, "other", "keep"), `bot_confirmation` (action, yes, no, lapsed), `bot_handoff` (action, target, completed by the owner within one hour), `bot_compose` (sent, refused, held, cancelled, lapsed).

KPIs: G1 to G6; press rate per key and per action; median time from delivery to press; the "no longer possible" share per key, which flags reminders sent too late; "details changed" count; "not for you" presses per 1,000 messages, which shows forwarding; handoff completion (pledges after "I can donate", cancellations after "I can't come"); decline share per request; claim rate; "still needed?" answer rate and stale share; arrival rate by confirmation status (G2); presses refused for `binding_check`, which signals dormant numbers.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-16)** Given a key attaching "Confirm", "Reschedule", "I can't come" and "Directions", when NTF-01 delivers it by bot to a uz-Cyrl donor, then the four buttons appear in that order with uz-Cyrl labels; an action missing from the catalogue cannot be attached.
2. **AC-2 (BR-2, BR-3, BR-9, edge 18)** Given a level-0 donor, when "I can donate" is pressed, then RSP-03's pledge screen opens in the mini app at ACC-03 S1 for that request and the pledge resumes after level 1; nothing is asked in the chat; under `identity_level.under_review`, S8 shows.
3. **AC-3 (main flow, BR-4)** Given `appointment.reminded`, when "Confirm" is pressed before the slot, then the appointment is `confirmed`, the reply restates date, time and site, "Reschedule", "I can't come" and "Directions" remain, and APT-04's audit entry has channel "donor bot".
4. **AC-4 (BR-5)** Given V2 and PUB-09's entries, then "Don't list me" works in the chat and "Show me again" opens the mini app with step-up.
5. **AC-5 (BR-6, edge 26)** Given an alert forwarded to a group, when another Telegram user presses "Not this time", then the reply is "This button works only for the person this message was sent to", nothing is recorded for the donor, and "Details" asks that user's own sign-in.
6. **AC-6 (BR-6, edge 24)** Given a chat unlinked from account A and linked to account B, when an old message of A's is pressed, then "This button no longer works in this chat" and nothing changes for A or B.
7. **AC-7 (BR-6, edge 35)** Given a guest request's originating chat, then its messages carry only the claim link and "Open".
8. **AC-8 (BR-7, edges 19 to 21)** Given `account.locked`, then nothing commits and the unlock time shows; given `suspended`, then the restricted notice with the walk-in line and the route to an appeal against a decision; given `pending_deletion`, then "Confirm" commits while "Accept" shows the deletion date and "Cancel deletion".
9. **AC-9 (BR-8, edges 22, 23)** Given a `dormant` binding, when "Claim" is pressed, then ACC-05's challenge comes first and, after a pass, the claim commits if the badge is still `earned`; given `detached`, then "Confirm" commits and the reply is only "Confirmed" with the add-number prompt.
10. **AC-10 (BR-10, edge 34)** Given a delegated request, when the original author presses "Still needed", then "Only the person managing this request can answer" and nothing is recorded.
11. **AC-11 (BR-11, edges 2, 9, 12)** Given the centre cancelled a booked slot, when "Confirm" is pressed on the earlier reminder, then "This is no longer possible", status "Cancelled by the centre" and "Open"; the appointment stays `cancelled_by_centre`. Given the centre moved the slot (`appointment.rescheduled` with a successor), then the old "Confirm" shows the successor's date and time with the successor's actions.
12. **AC-12 (BR-11, BR-18, edge 10)** Given a cancellation with `not_eligible_on_date`, then the reply shows "Cancelled by the centre" and no reason.
13. **AC-13 (BR-12, edges 1, 3)** Given two presses of "Confirm" within one second from two devices, then one transition commits and the other press gets "Already done".
14. **AC-14 (BR-13, edge 11)** Given a pledge confirmation shown for centre X, when the request is transferred to centre Y and "Confirm" is pressed, then nothing commits, the reply shows Y's site with a fresh "Confirm", and pressing that commits for Y.
15. **AC-15 (BR-14, edges 6 to 8)** Given an intent for today, when "I'm coming" is pressed after the site's closing time, then BR-11's reply; given a press at 16:55 Asia/Tashkent time before a 17:00 closing from a phone set to another time zone, then it commits, the window being judged on Tashkent time; given a 31-day-old message and `bot.action_max_age_days` 30, then "This message is too old" with "Open", while "Directions" still opens.
16. **AC-16 (BR-15, edges 43, 44)** Given pledging switched off, then "I can donate" answers "Not available here now" and "Not this time" still records; given `badge_claim` disabled, then new badge messages lack "Claim", old ones answer "Not available here now", and enabling needs a second `platform_admin`.
17. **AC-17 (BR-16, edges 38, 40)** Given an SMS fallback, then it has no buttons and its link opens the same owner screen; given a missing uz-Cyrl label, then the whole message falls back; given a keyboard that cannot render, then the message still goes with its deep link.
18. **AC-18 (BR-17, edge 42)** Given a digest of three pledge notices, then it carries only "Open"; given a key attaching five actions with `bot.max_buttons_per_message` 4, then the key is refused.
19. **AC-19 (BR-18, edge 41)** Given a `health` notice, then its only button is "Open"; given any key, then no label names a group, deferral, result or patient, and every reply ends with the footer.
20. **AC-20 (BR-19)** Given "Claim" pressed, then the message text is unchanged, "Claim" disappears and "My badges" stays; given the object ended, then every action button is removed; other messages about the object keep their buttons.
21. **AC-21 (BR-20, G3)** Given presses over a day, then 95% show an acknowledgement within 2 seconds and no acknowledgement carries data; a refused press gets only its refusal.
22. **AC-22 (BR-21, edge 4)** Given "Reschedule", then up to `bot.choice_options_count` free slots of the same site and type show with "Other options" and "Keep as it is"; a slot taken meanwhile gives "Just taken" and one fresh list; none free gives "No free times in the next days".
23. **AC-23 (BR-21, edge 48)** Given a centre-recorded deferral covering the next two weeks, when "Change date" is pressed, then those dates are absent and no reason is given.
24. **AC-24 (BR-22, BR-30, edge 36)** Given "Close request" and `no_longer_needed`, then the confirmation comes first; "No" or `bot.confirmation_valid_minutes` without an answer changes nothing; "Yes, close" gives `request.closed` with that code, and the confirmation and the reply both state that only the responsible centre can re-open a request closed in error.
25. **AC-25 (BR-23, edges 30 to 32)** Given "Write to the requester", when one text is typed, then SAF-01 receives exactly it and the reply is SAF-01's outcome; a photo gets "Only text can be passed on" and the window stays; /menu ends the window; text after `bot.compose_window_minutes` is not relayed.
26. **AC-26 (BR-24, edge 33)** Given an open day-3 check, when free text arrives, then BOT-01's menu reply plus LCY-01's hint shows and nothing is stored.
27. **AC-27 (BR-25, edges 5, 28, 46)** Given the owner unavailable, then "Temporarily unavailable. Nothing was changed." and the keyboard stays; given a silent commit, then the next press gets "Already done"; beyond `bot.press_limit_per_minute`, presses are not processed and the waiting time shows; given Telegram's flood limit on a reply, then the reply waits the stated time and the operation is committed once.
28. **AC-28 (BR-26, edge 49)** Given a pledge visit served by an appointment, then "Confirm" confirms the appointment and APT-04 moves the visit to `pledge.confirmed`; "I can't come" opens the mini-app cancellation screen with the late notice inside `appointment.cancellation_notice_hours`.
29. **AC-29 (BR-27, edge 17)** Given a freed slot offered to two donors, when both press "Take this slot", then the first committed is `booked` and the other gets "This place has been taken"; given "Not this time" on a waitlist offer, then the next place is offered at once and the presser stays `waitlisted`.
30. **AC-30 (BR-28, edges 13, 29)** Given a `covered` request, then "I can donate" offers the waitlist; given "Not this time", then RSP-05 records the decline with the message reference, no reason is asked, no preference changes and the reply offers "Pause alerts", again on every later decline; a donor who already pledged gets "You have already pledged for this request".
31. **AC-31 (BR-21, BR-28)** Given "Pause alerts", then the presets of `bot.alert_pause_presets_days` and "Choose a date" show, and the 7-day pick sets RSP-06's availability off until that date.
32. **AC-32 (BR-29, edge 16)** Given `badge_award.earned`, when "Claim" is pressed, then `claimed` and the reply names the badge as the message did; past the claim deadline, "Not claimed in time"; after revocation, "No longer valid".
33. **AC-33 (BR-30)** Given `request.stale`, when the acting requester presses "Still needed", then REQ-03 records the answer and the flag clears; on the before-end nudge "Extend the search" lists dates within `request.search_until_max_days` and is absent once `request.max_extensions` is reached.
34. **AC-34 (BR-30, BR-22, edge 15)** Given `patient_died` chosen and confirmed, then every nudge, alert and reminder about the request stops at once, pledged donors get SHD-04's neutral thanks without the reason, and later presses answer "This request is no longer active".
35. **AC-35 (BR-31)** Given an open check, when "All good" is pressed, then LCY-01 stores `answered_fine`, the buttons are removed and the reply is "Thank you for your answer."; "Something is bothering me" opens S3; after LCY-01 BR-17's window both answer "This is no longer possible" with the centre phone.
36. **AC-36 (BR-32)** Given a relayed message, then it carries "Reply", "Report" and "Stop messages"; "Stop messages" asks for confirmation and on "Yes" SAF-01 closes the thread for both; "Report" opens SAF-02 in the mini app.
37. **AC-37 (BR-33)** Given an approved request, when the requester presses "Share with family", then Telegram's share sheet opens with REQ-05's link and text only.
38. **AC-38 (BR-34, edge 53)** Given a merge proposal, when "Confirm" is pressed, then USR-02 records it and the window keeps its end; a later confirmed "This is not right" with a reason still stops the proposal.
39. **AC-39 (BR-35)** Given presses on a `health` message, then support sees "Health notice" without key or object; after `delivery.log_retention_days` only daily counts remain; at `account.deleted` the account's press records are erased.
40. **AC-40 (BR-36)** Given a change of `bot.choice_options_count`, then it needs maker and checker in CFG-05, is audited and applies to later presses only.
41. **AC-41 (edge 25)** Given a `broken` chat, when an old button is pressed, then BOT-01's restore with ACC-05's challenge comes first and the press then runs as new.
42. **AC-42 (edge 39)** Given the language changed from uz-Latn to ru after delivery, when an old button is pressed, then the reply and the re-rendered buttons are in ru.
43. **AC-43 (edge 45)** Given a client that cannot open the mini app, when "Details" is pressed, then the web page opens and asks for sign-in.
44. **AC-44 (edge 47)** Given the booked site closed by its centre, when "Reschedule" is pressed, then no option at that site shows and "Other options" opens the venue finder.
45. **AC-45 (edge 37)** Given a request closed from a taken-over Telegram account after the confirmation, then the responsible centre can re-open it within `request.reopen_window_hours`.
46. **AC-46 (BR-3, OL-3, edge 27)** Given a shared phone without the PIN lock, when someone else presses "I can donate", then the pledge still needs ACC-05's step-up in the mini app.
47. **AC-47 (BR-11, BR-19, edge 14)** Given a request that reached `request.expired`, when "Not this time" or "Still needed" is pressed on its messages, then "This request is no longer active" shows, nothing is recorded and that message's action buttons are removed while "Details" stays.
48. **AC-48 (BR-10, edge 50)** Given V1 and a dependant's reminder delivered to the proxy, when the proxy presses "Confirm", then the dependant's appointment is `confirmed` and the press and APT-04's audit entry record the actor as `family_proxy`.
49. **AC-49 (edges 51, 52)** Given a chat whose history was cleared, then the next reminder carries its buttons as usual; given a look-alike bot's copy of a reminder, then its buttons change nothing in Bedonor, and the official bot's footer and BOT-01's Help name the official handle with "Report a fake bot".

## 14. Open questions

**Foundation items relied on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Telegram as processor of presses; operators of the data flows in section 10 | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Processor list (PRV-04); the section 10 table |
| `OD-09` | Health content only behind sign-in; `health` messages carry only "Open" | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | BR-18; owners' screens |
| [00 §6.2] PR-1 | "I can donate" is a link because pledging needs level 1 | Level 1 to pledge, confirmed by ACC-03 BR-22 | ACC-03, ACC-07 | The entry's kind (BR-4) |
| [03 U5] | Shared and reissued phones (BR-6, BR-8, OL-3) | Reissue happens; phones are shared | Product | ACC-05 binding states |
| [03 U7] | Buttons in a bot are a familiar local pattern | Accepted | Product | Every action also on web screens and SMS links (BR-3) |
| [03 U15] | Family contact preferences | Labels and replies reveal nothing sensitive | Product | BR-18 |

**Questions**

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q1 | NTF-01 BR-21 says delivered messages are never edited; may BOT-02 re-render the buttons of a pressed message (BR-19)? | Yes, buttons only, never the text; NTF-01 BR-21 to say so; LCY-01 BR-14 is met by removing the buttons and replying | Lead product manager with the NTF-01 and LCY-01 authors |
| Q2 | Should "I can't come" complete in the chat at MVP? | No: a link, as [00 §5.2]'s example and SAF-04's matrix say; in the chat with a two-step confirmation from V1 (BOT-03), like BOT-06 BR-18; BOT-06's cell "Confirm or cancel a plan: Complete (BOT-02)" to read "confirm BOT-02, cancel BOT-03 (V1)" | Lead product manager with the BOT-03 and BOT-06 authors |
| Q3 | Does accepting a waitlist offer need step-up? | No: the pledge passed step-up when made; ACC-05's "Pledging" row covers new pledges only | ACC-05 with RSP-03 |
| Q4 | Add "Quick action" and "Quick-action catalogue" to [00 §2.11]? | Yes, under [00 §1.5] | Lead product manager |
| Q5 | Does "Not this time" stop further messages about that request, and may a waitlist offer be passed at once? | Yes to both | RSP-05; RSP-03 |
| Q6 | Is `patient_died` offered in the bot's close list? | Yes, in CFG-07's wording with the confirmation and the immediate stop, so that a grieving family needs no other screen; tone reviewed with `compliance_officer` | REQ-03 with CFG-07 |
| Q7 | Must NTF-03 and CFG-05 refuse keys with more than `bot.max_buttons_per_message` actions or two decisions (BR-17)? | Yes | NTF-03 and CFG-05 authors |
| Q8 | Do digests carry only "Open" (BR-17)? | Yes | SHD-08 author |
| Q9 | Which details make a confirmation stale (BR-13)? | Site, date, time, donation type and responsible centre; owners may add | APT-04 and RSP-03 authors |
| Q10 | PUB-09 OQ-15: "Don't list me" in the chat and "How I appear" as a link at V2? | Yes, as BR-5 | PUB-09 author |
| Q11 | `merge_dispute_reason`, requested by USR-02 BR-19, is not among CFG-07's seeded families | Until it exists, "This is not right" is a link to USR-02's S7 | CFG-07 with USR-02 |
| Q12 | Is 30 days right for `bot.action_max_age_days`? | Keep; review after three months of press data | Product |
