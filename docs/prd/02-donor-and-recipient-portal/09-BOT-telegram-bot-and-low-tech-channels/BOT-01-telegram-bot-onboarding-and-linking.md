# BOT-01 — Telegram bot onboarding and linking

| Field | Value |
|---|---|
| Feature ID | BOT-01 |
| Portal | Donor and Recipient Portal |
| Area | Telegram Bot and Low-tech Channels (BOT) |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-02, LOC-01 |
| Related | Built on it: BOT-02, BOT-04, ONB-06; from V1 BOT-03, BOT-05, NTF-06. Rules it applies: ACC-01, ACC-05, ACC-06, PRV-01, PRA-01, NTF-01, NTF-02, NTF-03, SAF-01, SAF-02, SAF-03, CFG-05, CFG-06, CFG-07, CNT-02, SHD-01, DPR-01, USR-06. Code owners: REQ-01, REQ-04, REQ-05, MOD-06, PUB-03; from V1 GRW-01, SHD-07. Later: LCY-05 (V2), BOT-06 (V2) |

## 1. Summary

The official Bedonor donor bot is the front door for most donors and requesters: Telegram reaches about three quarters of Uzbek internet users, and families already post "qon kerak" requests there [03 §6], [03 §12]. BOT-01 is the bot's onboarding conversation: the bot's identity rules (one official bot, the official-handle footer, private chats only); /start with a language choice; registration in the chat under ACC-01's rules (the number proved by an own contact or a one-time code, the purpose, the consent and a few questions); linking an existing account under ACC-02's rules (own contact, code or web link token); start codes from links, posters, desk slips and invitations, with the registry of code prefixes; the guest and linked menus; the restore after a block; and unlinking. ACC-01 creates the account, ACC-02 owns the link and ACC-05 owns the challenges; BOT-01 owns what the person sees and does in the chat. A linked chat becomes the default channel (NTF-01) and signs the person into the mini app (BOT-04). Comparable: J Blood Match registers donors inside a Telegram bot; DonorUA subscribes donors to its bot; DonorSearch offers Telegram sign-in, tags registrations by source and is building a Telegram web app; NHS Give Blood and the American Red Cross rely on native apps instead.

## 2. Goals and non-goals

**Goals**
- G1: 70% of chats that choose a language are linked to an account within 24 hours.
- G2: median time from Start to linked under 3 minutes for a new account (code step included) and under 1 minute for an existing one.
- G3: 80% of `account.active` accounts are `telegram_link.linked` six months after launch (shared with ACC-02 G1), so that SMS becomes the fallback (OPS-02).
- G4: no account takeover through the bot confirmed by support (USR-06).
- G5: every start code opens its owner's current rendering or the neutral reply, never an action on an ended target; every bot message carries the footer.

**Non-goals** (owner in brackets): the one-time code service, account creation, the age gate, acquisition sources and the welcome text (ACC-01); the `telegram_link` machine, the Login Widget, web settings and Telegram sessions (ACC-02); challenge content, lockout, step-up and phone change (ACC-05); deletion (ACC-06); notification buttons (BOT-02); conversational flows (BOT-03, V1); the mini app (BOT-04); requests in the chat (BOT-05, V1); SMS keywords and USSD (BOT-06, V2); the staff bot and its link (ONB-06); regional channels (NTF-06, V1); the donor profile, its setup and the regional waitlist (DPR-01); preferences and STOP for account holders (NTF-02); templates (NTF-03); the bot's Telegram profile and the footer layout (CFG-05 BR-18, BR-19); the official-handle list (owner open, Q5); consent, terms, privacy and scam-warning texts (PRA-01); bot cards (CNT-02); the content of request, venue, invitation, claim and referral previews (REQ-04, PUB-03, REQ-05, REQ-01, MOD-06, GRW-01); throttles and blocklists (SAF-03).

## 3. Users and roles

| Actor | Personas | What they do in BOT-01 |
|---|---|---|
| `guest` | [00 P1], [00 P3] | Starts the bot, chooses a language, previews public codes, registers or signs in |
| `donor`, `requester` (the holder) | [00 P1] to [00 P4] | Links the chat, opens codes, restores after a block, unlinks ([00 §4.1] rule 9) |
| `invitee` (not a role) | Relatives of [00 P3] | Opens a family invitation as a guest or donor (REQ-05) |
| New holder of a number (not a role) | — | Declares a reissued number as theirs (BR-24) |
| Centre roles (`centre_registrar` and the others) | [00 P6] to [00 P8] | No BOT-01 capability: they use the donor bot as private persons and the staff bot for work (ONB-06) |
| `support_agent` | [00 P10] | Reads link state; unlinks at the holder's verified request; never links, registers or consents for anyone ([00 §4.6 M42], [00 §4.7 SG-9]; ACC-02 BR-19) |
| `platform_admin` | [00 P9] | Keeps the `bot.*` settings, the code-prefix registry, the bot profile (CFG-05), kill switches and regional rollout (CFG-06) ([00 §4.6 M51]) |
| `platform_moderator` | [00 P10] | Handles fake-bot reports (SAF-02, TRS-01; TRS-03 from V1) ([00 §4.6 M44, M46]) |
| `compliance_officer` | — | Owns the consent, terms, privacy and scam-warning texts the bot shows (PRA-01, [00 §4.6 M56]) |
| `system` | — | Resolves codes, checks bindings, expires kept codes, answers and tokens |

## 4. User stories

1. As a first-time donor [00 P1], I want to register in my language by sharing my number and typing one code, so that I never fill in a web form.
2. As a relative who scanned a request QR code [00 P3], I want to see the request before registering, so that I know it is genuine and still open.
3. As a relative who must post a request tonight [00 P3], I want "Request blood for a patient" in the bot, so that I reach the form without searching.
4. As a web-registered donor whose Telegram runs on a second SIM [00 P2], I want to connect it with one code, so that I do not create a second account.
5. As a mother holding a desk slip [00 P4], I want to type its code, so that I can follow and manage the request.
6. As the new owner of a reissued number, I want to learn that it is taken and when it becomes free, so that I can register without seeing anything of the old account.
7. As a donor who blocked the bot by mistake, I want Start to bring my messages back after a short check, so that I do not miss reminders.
8. As a donor in a region where Bedonor has not opened yet, I want my account anyway, so that I am told when donor registration opens.
9. As a careful user, I want to check that the bot is genuine, report fakes and disconnect before handing my phone on, so that nobody misuses my account.

## 5. How it works

### 5.1 Entry points

A start code is the parameter of a bot link (`t.me/OFFICIAL_BOT?start=CODE`) or a code typed in the chat (BR-25, BR-36; proposed glossary term, Q9). Entry points: plain /start from a Telegram search or the official handle; bot links and QR codes behind "Open in Telegram" buttons, ACC-01's "Continue in Telegram", posters, print sheets, desk slips, request share links and family invitations, and from V1 event and referral links; short codes [00 §2.11 Short code] typed after "I have a code"; a link token from "Connect Telegram" on the web (ACC-02); a handoff from the mini app for a chat without an account (BOT-04; ACC-01 5.3 C); Start or any message after a block (A7); the commands /menu, /language, /help and /unlink.

### 5.2 Main flow

A new person on the donor path with a +998 mobile number:

1. Start: the bot checks that the chat is private (BR-3), keeps any start code (BR-25) and reads the chat's state: a `linked` chat goes to A6, a `broken` one to A7.
2. B1 language picker (BR-6), skipped when the chat already holds a choice or a continuation code carries one.
3. B2 intro: what Bedonor is, the official handle and the scam warning, then the guest menu; a kept public code is previewed first (A2).
4. "Register or sign in" opens B4: why the number is needed, the privacy-notice summary (BR-10), "Share my number", "Type my number instead" (A4) and "Cancel".
5. Own contact received: own-contact check (BR-8), normalisation and validation (ACC-01 BR-2, BR-3) and SAF-03's throttle. A number bound to an account goes to A1; a free number outside +998 is proved by the contact itself (BR-9).
6. A free +998 number: ACC-01 sends a `sign_in` code, through Telegram Gateway first and then SMS; B5 says where it went and the person types it in the chat (BR-9, BR-34). Every free number then passes SAF-03's blocklist check (ACC-01 BR-10, BR-12).
7. B3 purpose ("Donate blood", "Find donors for a patient", "Something else", "I already have an account with another number"), unless the start code implies one (BR-31).
8. B7 consent: the summaries of the ordinary-data consent, the terms of use and the privacy notice with "Read in full"; "I agree" or "Not now" (BR-11).
9. B8 questions (BR-12): the given name (the Telegram first name offered when valid), the date of birth (echoed for confirmation), the region (14 buttons) and the district (optional).
10. Age gate (BR-13); then ACC-01 creates the account in one operation with this chat linked (BR-14): `telegram_link: not_linked → linked`, path `bot_registration`.
11. ACC-01's welcome and B10: "Complete your donor profile" in the mini app (DPR-01 setup) or, when the region is not open, DPR-01's waitlist (BR-32); then the linked menu, a kept code opening (BR-25) and REQ-01's claim prompt when the number has unclaimed guest requests (BR-38).

### 5.3 Alternative flows

- **A1 Number already registered** (B6): "This number is already registered on Bedonor. Is that your account?" (BR-16). "Yes, it's mine" links under BR-17 to BR-19; "No, this number is new to me" runs BR-24. A link by own contact sends the account number an SMS (BR-18).
- **A2 Code before registration:** the owner's public preview with "Open" and "Register to help"; codes acting on an account wait for linking (BR-25 to BR-27).
- **A3 Connect from the web:** a link token opens B12 with the account's masked number, "Connect" and "This isn't me" (BR-21, BR-22).
- **A4 Telegram on another number:** "Type my number instead" or "I already have an account with another number": the typed number gets an ACC-01 code; after a different own contact the link waits in `telegram_link.pending_confirmation` (BR-20).
- **A5 Reissued number:** BR-24, then registration with another number through A4.
- **A6 Returning linked person:** the binding check (BR-33), then the linked menu or the kept code's target.
- **A7 Restart after a block:** any message from a `broken` chat gets only the restore: ACC-05's challenge whatever the binding state, then `telegram_link: broken → linked` (ACC-02 BR-13, BR-17); a failure keeps `broken`; no language question is asked (LOC-01 BR-7).
- **A8 Unlink:** /unlink or Settings (BR-30).
- **A9 Restricted or closed account:** what BR-19 allows in each account state.
- **A10 Re-consent:** a newer PRA-01 version is accepted before the action it gates (PRV-01; PRA-01 BR-20).
- **A11 Request and other paths:** B8 asks the given name and "I am 18 or older", no date of birth or region (BR-12, BR-13); the request path then opens REQ-01 in the mini app.
- **A12 Interrupted registration:** resumed within `bot.onboarding_resume_hours`, with the number proved again after `phone_verification.registration_window_minutes` (BR-15).
- **A13 Guest request without registering:** "Request blood for a patient" opens REQ-01 in the mini app, where the person signs in or continues as a guest (REQ-01 A); the guest request's messages may then reach this chat (BR-4).

### 5.4 States and transitions

BOT-01 owns no machine and adds no state or transition ([00 §5.5] RF-3); the unfinished registration and the kept code are transient records, not lifecycles. The bot requests these transitions from their owners:

| Transition | Owner | BOT-01 step | Who triggers | Side effects |
|---|---|---|---|---|
| Account created in `account.active` with `phone_verification.verified` (method `telegram_gateway`, `sms`, `missed_call` or `telegram_contact`) and `identity_level.level_0` | ACC-01 BR-17 | BR-14 | holder | Consent records (PRV-01), source, SAF-03 duplicate checks; Notify holder welcome [personal, T] |
| `telegram_link: not_linked → linked` | ACC-02 | Registration (path `bot_registration`), own matching contact (`bot_contact`), code (`bot_code`), web token (`web_token`): BR-14, BR-17, BR-20, BR-21 | holder | "Telegram connected" [personal, T]; contact path: SMS to the number [personal, T] |
| `telegram_link: not_linked → pending_confirmation`; `pending_confirmation → linked` or `→ not_linked` | ACC-02 BR-8 | BR-20 | holder, `system` | `telegram_confirmation` code [personal, T]; lapse reply [public, T] |
| `telegram_link: linked → not_linked` | ACC-02 BR-5, BR-18 | /unlink (BR-30); the chat moved by another account's token (BR-22) | holder | Last bot message, SMS to a `verified` binding, Telegram sessions end; reasons `unlinked_by_holder`, `chat_linked_elsewhere` |
| `telegram_link: broken → linked` | ACC-02 BR-17 | A7, after the challenge | holder | A `dormant` binding becomes `verified` |
| `telegram_link: broken → not_linked` | ACC-02 BR-5 | Another chat linked to the account (BR-22) | holder | None |
| `phone_verification: dormant → verified`, `dormant → marked_foreign`, `marked_foreign → verified` | ACC-05 | Challenge passed, or failed `phone_verification.max_challenge_failures` times; holder confirms within the grace period (BR-17, BR-33, A7) | holder, `system` | ACC-05's |
| `phone_verification: verified → marked_foreign`, `dormant → marked_foreign` | ACC-01 BR-11 with ACC-05 | "No, this number is new to me" after a code (BR-24) | new holder of the number | ACC-05's notice to the holder [personal, T]; optional "number now free" request |

The bot never requests `telegram_link: linked → broken`: NTF-01 passes permanent delivery failures to ACC-02 (ACC-02 BR-16). It reads `account` [02 §10.1], `identity_level` [02 §8.4] and the states of every code target.

### 5.5 Screens and key UI elements

Every message ends with the footer (BR-2). One question per message, with an example; choices are buttons (region and district in two columns with "Back"); typing is needed only for a number, a code, the name and the date.

- **B1 Language picker:** a one-line prompt in each language in the picker order; buttons "O'zbekcha" (Latin), the Uzbek Cyrillic name and "Русский", each in its own script and without flags (LOC-01 BR-4).
- **B2 Intro and guest menu:** what Bedonor is in two sentences, the official handle and the scam warning; "Register or sign in", "Request blood for a patient" (REQ-01 in the mini app), "Look around first" (the public portal in the mini app, BOT-04), "I have a code", "Help".
- **B3 Purpose:** "Donate blood", "Find donors for a patient", "Something else", "I already have an account with another number".
- **B4 Number:** why the number is needed, the privacy-notice summary with "Read in full", "Share my number" (Raqamni yuborish / Отправить номер), "Type my number instead", "Cancel".
- **B5 Code:** where the code went in ACC-01 S3's words ("Open Telegram: the code comes from Telegram's own verification account, not from a person or a bot"; "Check your SMS"), the masked number, the warning never to share the code, a countdown, then "Send again", "Send by SMS instead", "Call me instead" (when switched on) and "Change number".
- **B6 Already registered:** the BR-16 question with "Yes, it's mine" and "No, this number is new to me", or "This account is closed" in place of the first (BR-19); never an account detail.
- **B7 Consent:** the three PRA-01 summaries, "Read in full" (mini app, else the web page), "I agree", "Not now"; a line that the account belongs to the person who owns the number.
- **B8 Questions:** the given name, with the Telegram first name as a button; the date of birth with an example and its echo in words ("15 March 2001. Is this correct?" with "Yes" and "Change"); 14 region buttons with SHD-01's note telling Toshkent viloyati from Toshkent shahri; district buttons with "Skip"; on the other paths the tick "I am 18 or older".
- **B9 Outcomes:** under age (the date registration opens and a PUB-02 link); no adult tick (an adult relative, the centre desk, the public pages); consent declined; number not yet free (the free date and "Tell me when it is free"); "This number cannot be used to create an account" with the support route; "This account is closed".
- **B10 Done:** "Your account is ready", the next step (DPR-01 setup, DPR-01 waitlist, the REQ-01 form or the menu) and the BR-23 notice where it applies.
- **B11 Linked menu:** "Open Bedonor" (DPR-02 in the mini app), "Complete profile" while DPR-01 BR-4 fields are missing, "Request blood for a patient", "I have a code", "Settings" (language, notifications in NTF-02, "Disconnect Telegram", "Delete my account" through ACC-06), "Help"; Telegram's menu button opens the mini app.
- **B12 Connect confirmation:** the account's masked number, "Connect", "This isn't me", and BR-22's move warning when this chat is linked to another account.
- **B13 Challenge:** ACC-05's challenge in the chat, with "Contact support" and "This is not my account".
- **B14 Help:** the official handles and how to check them, "Report a fake bot" (SAF-02 with the CFG-07 `report_reason` code `impersonation`), the support chat (USR-06), the rules page (SAF-01).
- **B15 Code preview:** the owner's preview with its buttons (REQ-04 BR-18, PUB-03, REQ-05, MOD-06; GRW-01 S6 from V1).
- **Errors:** invalid or expired code; throttled, with the waiting time; "This is no longer possible" with the current step; "Temporarily unavailable, your answers are saved"; "I work only in private chats".
- **Commands (MVP):** /start, /menu, /language, /help and /unlink, in lowercase Latin (LOC-01 BR-27); "STOP" and /stop are accepted (BR-35); more from V1 (BOT-03).

**Channel matrix (MVP)**

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: bot link, QR, printed or typed code, "Continue in Telegram" | Complete (short-link pages, PUB-03, REQ-04); Handoff → bot ("Open in Telegram", "Continue in Telegram") | Complete | Handoff → bot for a chat without an account (BOT-04) | Notify (links in claim and approval messages, REQ-01, REQ-04) | Assisted (slips and sheets carrying the code as text and QR, MOD-06, PUB-03) |
| Identification | Complete (code, ACC-01; Login Widget for linked holders, ACC-02) | Complete (own contact, code or linked chat) | Complete (launch data of a linked chat, BOT-04) | None | Assisted (document or QR card, DNR-01) |
| Choose or change language | Complete (LOC-01 switcher) | Complete (B1, /language) | Complete | None: SMS follow the account language (LOC-01 BR-12) | None |
| Prove the number | Complete (ACC-01 S3) | Complete (code typed in the chat; own contact outside +998) | Handoff → bot | Notify (the SMS code itself) | None: staff never send or check codes |
| Purpose, consent and questions | Complete (ACC-01) | Complete | Handoff → bot | None; USSD from V2 (BOT-06) | None: a centre record instead (DNR-01); staff never consent for a person ([00 §4.7 SG-9]) |
| Link Telegram to an existing account | Complete (token to the bot, or the widget, ACC-02) | Complete (own contact, code, token) | Handoff → bot | Notify (link notices) | None |
| "This number is new to me" | Complete (ACC-01 S4) | Complete (BR-24) | Handoff → bot | Notify ("number now free" for a web request) | Assisted (support, USR-06) |
| Open a coded request, invitation, claim or venue (referral and event codes from V1) | Complete | Partial: preview only; Handoff → mini app | Complete | Notify | Assisted (staff read the code) |
| Restore after a block | Partial: state and "Open the bot and press Start" (ACC-02 T3) | Complete (Start, challenge) | Handoff → bot | Notify (ACC-05's challenge to a dormant number) | None |
| Unlink Telegram | Complete (ACC-02 T5) | Complete (/unlink, Settings) | Complete (settings) | Notify (unlink notice) | None; Assisted by support (USR-06) |
| Check the official handle, report a fake bot | Complete (PUB-01 handles, SAF-02) | Complete (B14) | Complete | None | Assisted (support, USR-06) |
| Recovery when a step fails | Complete (sign-in by code, ACC-01) | Complete (resume, typed number, Help, support chat) | Handoff → bot | Notify (codes) | Assisted (support, USR-06) |

## 6. Business rules

BR-1 to BR-30 keep the numbers other PRDs cite; rules added in this version start at BR-31.

**Bot identity and content**
- **BR-1 One official donor bot.** The donor bot is the only bot for donors and requesters; the staff bot is ONB-06's. The bot reads the official-handle list (owner open, Q5) and shows it in B2, B14 and the footer; it never edits the list. Its Telegram profile (name, description, short description) is CFG-05 BR-18's; its command menu is BOT-01's, with LOC-01 labels. Joining groups is switched off in the bot's Telegram settings.
- **BR-2 Footer.** Every bot message, from any feature, ends with the footer in the message's language and in CFG-05 BR-19's fixed layout: the official handle and PRA-01's short scam warning (`warning.scam`: Bedonor never asks for money or card details; one-time codes are never shared) ([00 §5.1 MS-7]; SAF-01). A message whose footer cannot be rendered is not sent (NTF-01 BR-23). B1 carries the footer in the first language of its order.
- **BR-3 Private chats only.** Added to a group anyway, the bot posts one `public` line pointing to the private chat and leaves; added to a channel, it leaves without posting. It processes nothing from either.
- **BR-4 Writing only when asked.** The bot writes only to chats that pressed Start or granted write access through the Login Widget (ACC-02 BR-7). A chat without a linked account receives only replies to its own messages, ACC-02's lapse reply, the BR-24 notice and, while a guest request submitted from the mini app in this chat is unclaimed, that request's guest messages (REQ-01 BR-30, BR-31; NTF-01); never a reminder about an abandoned registration (Q7) or a budgeted message.
- **BR-5 Content in the chat.** Replies inside a conversation the person started are BOT-01's, not NTF-01 sends (NTF-01 BR-1), and follow the classes of [00 §5.1]: a reply may echo what the person typed in the current dialogue; anything else about an account needs a `telegram_link.linked` chat with a `phone_verification.verified` binding (BR-33), and a guest request's messages go only to the chat that submitted it (BR-4). `health` content never appears in the bot, only the neutral notice with a deep link ([02 §10.2.4] invariant 1). Photos, documents, voice notes and locations are not stored (BR-35).

**Language**
- **BR-6 Picker.** The first Start of a chat without a language choice shows B1 (uz-Latn, uz-Cyrl and ru under LOC-01; Karakalpak and donor English from V1, LOC-04), ordered by Telegram's language through `loc.detection_map`: "uz" puts Uzbek Latin first, "ru" Russian, and any other code keeps the default order uz-Latn, uz-Cyrl, ru. Script is never guessed from the region or the number [03 §8]. B1 is skipped while the chat holds a choice (`loc.unlinked_chat_choice_days`, LOC-01 BR-6) or when a continuation code carries a language.
- **BR-7 One language per account.** A new account takes the chat language as `interface_language` (LOC-01 BR-8). Linking a chat whose language differs from the account's asks once which to keep (LOC-01 BR-7), never on a restore (A7). /language changes `interface_language` for every donor surface from the next message; SMS letters follow `sms_letters`, which LOC-01 BR-3 resets with a notice when the new language allows no Cyrillic SMS. A message missing a text in its language falls back whole (LOC-01 BR-11).

**Proving the number**
- **BR-8 Own contact only.** A contact counts only when Telegram marks it as the sender's own (the contact's Telegram user is the sender); forwarded contacts and other people's contacts get "Please share your own number with the button". Anonymous +888 numbers and +998 landlines are refused before anything is sent, because codes and SMS cannot reach them (ACC-01 BR-3, BR-4).
- **BR-9 What proves the number.** For a free number outside +998, an own contact is Telegram-linked verification (method `telegram_contact`, ACC-01 BR-4). A free +998 number always needs an ACC-01 `sign_in` code, even when shared as an own contact (ACC-01 BR-4 and OQ-2; [02 §10.2.1]), delivered through ACC-01's cascade (BR-34). An own contact that matches an account's verified number links that account without a code ([02 §10.2.2]; ACC-02 BR-4) under BR-17's checks. A number taken from an own contact skips ACC-01 BR-3's "Please check the number" confirmation, and an operator code on neither list is still reported ([03 U5]).
- **BR-10 Before the number.** B4 says why the number is needed and shows PRA-01's `notice.privacy` summary with "Read in full"; "Cancel" stores nothing.

**Registration**
- **BR-11 Consent.** The account is created only after "I agree" on B7, which shows the current summaries of `consent.ordinary_data`, `terms.user` and `notice.privacy` with "Read in full", opening the mini app or, when it cannot open, the web page (PRA-01 BR-16, E-7); nothing is pre-selected. The acceptance is held with the unfinished registration and recorded by PRV-01 with PRA-01 BR-22's evidence fields (channel "donor bot", method tap, variant summary, the versions shown) only when the account is created (ACC-01 BR-16); "Not now" discards the number proof and every answer. The bot asks consent before the questions of BR-12, which ACC-01 BR-16 allows, so a refusal after consent leaves no consent record. No health question and no health-data consent is asked (`OD-09`; PRA-01 BR-16); DPR-01 completes the profile in the mini app.
- **BR-12 Questions and answers.** Per purpose (ACC-01 BR-13): the given name always; the date of birth, the region and, optionally, the district on the donor path; the tick "I am 18 or older" on the request and other paths. Given name: 2 to 50 characters with at least two letters, Latin or Cyrillic letters, spaces, hyphens and any apostrophe form, no digits, links or emoji (ACC-01 section 7); the Telegram first name is offered as a button only when it passes. Date of birth: day first as DD.MM.YYYY with ".", "/", "-" or a space, or YYYY-MM-DD; a two-digit year is asked again and month-first is never assumed (LOC-01 BR-19); a real date, not in the future, with an age of at most 120; echoed in words for "Yes" or "Change". Region: the 14 SHD-01 first-level units in [03 §3] order. District: SHD-01 units in force under the region, with "Skip". An invalid answer is asked again with an example; after `bot.max_input_retries` failures in one step the bot also offers web registration (ACC-01) and keeps the earlier answers.
- **BR-13 Age and adult gates.** On the donor path the age is computed from the confirmed date for the current Asia/Tashkent date, a 29 February birthday counting from 1 March ([01 §1.4] R-DATE-01, R-DATE-04). Below `eligibility.age.min_years` [01 §4.1], a legal hard stop ([01 §1.5] L1) under Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9 and Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 6: nothing is created; the number proof, the held consent and every answer are discarded; only ACC-01's anonymous count is kept; and B9 names the date from which registration opens, with a PUB-02 link ([02 §10.1.2] invariant 9; ACC-01 BR-14). From V2, ages in LCY-05's band are also offered "Apply as a pre-member" (LCY-05 BR-2). On the other paths no account is created without the adult tick (ACC-01 BR-15).
- **BR-14 Creation.** ACC-01 creates the account as its BR-17 defines, in one operation with this chat linked (path `bot_registration`), the chat language, the acquisition channel `telegram_bot` and the BR-29 source; ACC-01's welcome follows. Of simultaneous attempts for one number or one chat the first committed wins ([02 §1.6] R-4); the other side sees "This number already has an account" and A1.
- **BR-15 Resuming.** Unfinished answers are kept for `bot.onboarding_resume_hours` after the last answer, and Start or any message resumes at the first unanswered step. When more than `phone_verification.registration_window_minutes` have passed since the number was proved, it is proved again under BR-9 before the account is created (ACC-01 BR-17). Answers are deleted at expiry, on "Cancel" or "Not now", on a refusal and at creation.

**Linking an existing account**
- **BR-16 Bound number.** A proved number bound to an account that this chat is not linked to brings B6, the bot's form of ACC-01 S4. No account detail (name, state, level, activity) shows before linking. A number detached by a merge less than `account.merge_reversal_days` ago instead gets ACC-01 BR-10's page naming the surviving account's masked number and the support route.
- **BR-17 Link at once or challenge first.** "Yes, it's mine" links at once only if the binding is `phone_verification.verified`, the account is in `identity_level.level_0` (not `identity_level.under_review`) and no other Telegram user's chat is `telegram_link.linked` or `telegram_link.broken` on it (ACC-02 BR-4). Otherwise ACC-05's re-verification challenge comes first (B13); a failure links nothing, counts as ACC-05 defines (toward `phone_verification.max_challenge_failures` on a `dormant` binding) and offers support (Q2).
- **BR-18 Link notices.** A link to an existing account by own contact sends the account number an SMS with a support route [personal, T]; a link by code sends none (ACC-02 BR-4). A chat being replaced is told before it is unlinked [personal, T] (ACC-02 BR-5).
- **BR-19 Account states**, read at commit ([02 §10.1]; ACC-02 BR-3; ACC-01 BR-21). `active` links. `pending_deletion` links and shows the execution date with "Cancel deletion" (ACC-06). `suspended` and `banned` link and show only the sanction notice, the person's data rights and the route to appeal against the decision (USR-04). `locked` does not link and shows the unlock time and the support route. `merged` gets BR-16's page. `deceased` (V1) shows "This account is closed" in place of "Yes, it's mine"; "No, this number is new to me" still works and nothing about the holder shows. `deleted` and `archived` accounts hold no binding, so their number is free. The flags `identity_review` (with the neutral "We need to check your details"), `restricted` and `merge_proposed` do not stop linking. A linked chat follows the same rules when its account changes state; while the account is `locked`, messages continue and /language, /help and /unlink work.
- **BR-20 Typed number.** The bot normalises the number (ACC-01 BR-2, BR-3), asks ACC-01 for a code and replies identically for every number until a correct code (ACC-01 BR-9). ACC-01 BR-10 then routes it: a free number continues registration (BR-31); a bound one goes to B6, where "Yes, it's mine" links with path `bot_code` under BR-17's checks. When this chat earlier shared an own contact that differs from the typed number of an existing account, the link waits instead in `telegram_link.pending_confirmation` with ACC-02 BR-8's `telegram_confirmation` code: "Cancel", a newer request or the end of `telegram_link.confirm_window_minutes` returns `not_linked` with ACC-02's lapse reply, and "Use my Telegram number for Bedonor" runs ACC-05's phone change. The account number never changes otherwise ([02 §10.2.4] invariant 4). Wrong entries count under ACC-01 BR-7, on a bound number toward `account.max_failed_attempts`.
- **BR-21 Web link token.** A token comes from a signed-in web session with step-up freshness (ACC-02 BR-6, BR-7), is single use, bound to the account and the issuing session, valid for `bot.link_token_valid_minutes`, and voids any earlier token. B12 shows the account's masked number (ACC-01 BR-2). "Connect" links without a contact (path `web_token`); when another Telegram user's chat is `linked` or `broken` on the account, ACC-05's challenge comes first (ACC-02 BR-4). "This isn't me" voids the token. A used, voided or expired token gets "This link has expired" and how to get a new one on the web.
- **BR-22 One chat per account, one account per chat** ([02 §10.2.2]; ACC-02 BR-2, BR-5). A new chat replaces the account's `linked` or `broken` chat after BR-17's challenge, the old chat being told first. A chat linked to account A moves to account B only through B's web link token, since B has proved its own number ([02 §10.2.4] invariant 5): B12 warns "This Telegram is connected to another Bedonor account; connecting it here disconnects it there"; on "Connect", A's link ends with reason `chat_linked_elsewhere`, A gets an SMS if its binding is `verified`, A's Telegram sessions end and SAF-03 receives the pair as a possible duplicate. A linked chat is never offered "Register or sign in", and a `broken` chat cannot be linked to another account until its link has ended (Q11).
- **BR-23 Numbers outside +998.** After registering or linking an account whose number is outside +998, B10 says that messages come by Telegram (and through the inbox from V1, NTF-04), since SMS reach only the countries on `channel.sms_international_allowlist` (ACC-01 BR-25).
- **BR-24 "No, this number is new to me."** After an own +998 contact, the bot first asks ACC-01 for a code, because only a person who passed a code on the number may declare it theirs ([02 §10.2.1]; ACC-01 BR-11; Q3); an own contact outside +998 already counts as that proof. The declaration records the person as the new holder: `phone_verification: verified → marked_foreign` or `dormant → marked_foreign`, a binding already `marked_foreign` staying as it is, with ACC-05's side effects. The bot says nothing about the account, shows the free date (`phone_verification.detach_grace_days` after the binding became `marked_foreign`) and offers "Tell me when it is free" (one `public` notice in this chat when the binding becomes `phone_verification.detached`, after which the request is deleted; it lapses if the binding returns to `verified`) and registration with another number (A4). The number can register only once it is `detached` ([02 §10.2.4] invariant 2).

**Start codes**
- **BR-25 Format and keeping.** A start code is at most 64 characters of Latin letters, digits, "_" and "-" (Telegram's limit), carries a family prefix from BR-36 and no personal data. A chat keeps one code at a time: a code received before linking waits for `bot.pending_code_hours` and opens right after linking; a newer code replaces it (the source stays with the first, BR-29); codes acting on an account work only after linking. A kept code that expired gets "This link has expired" and the menu.
- **BR-26 Routing.** The bot routes each family as below; the content of every preview and target belongs to its owner.

| Code | Owner | Before linking | After linking |
|---|---|---|---|
| Continuation code ("Continue in Telegram") | ACC-01 | Sets the chat language and carries the web's kept source; opens B4 | Menu, saying this Telegram is already connected to an account |
| Web link token | ACC-02 | B12 (BR-21) | B12 with BR-22 |
| Request code | REQ-04 | REQ-04 BR-18 preview with "Open" and "Register to help" | REQ-04 page in the mini app |
| Family invitation code | REQ-05 | Invitee preview, also in `request.pending_moderation` and `request.needs_changes` ([02 §3.4] invariant 1) | REQ-05 invitation page: plan or pledge |
| Desk request code | MOD-06 | Preview; the claim waits | MOD-06 claim or invitation screen |
| Guest claim link | REQ-01 | Waits; nothing is claimed | REQ-01 claim screen (REQ-01 BR-30) |
| Venue code | PUB-03 | Venue preview with "Open" | The code's current page in the mini app (PUB-03 BR-21) |
| Promotion code | ACC-01 | Sets the source (BR-29) | Menu |
| Mini-app handoff | BOT-04 | B4 | Menu |
| Referral code (V1) | GRW-01 | GRW-01 S6 preview; "Join without the invitation" clears the kept code | Menu |
| Event code (V1) | SHD-07 | Preview | Event page (GRW-05) |

- **BR-27 Current state only.** Every code resolves against its target's state at the moment of use ([02 §1.6] R-4), and the bot shows the owner's rendering for that state. Request codes: REQ-04's (a never-approved, rejected or unknown request gets the same "This request is not available"; an expired, closed, cancelled or hidden request "This request is no longer active"; an archived one "This request has ended"; an unhidden fulfilled request its fixed thanks; a hidden request still previews to its requester and to invitees recognised by their linked accounts; REQ-04 BR-18, BR-21, BR-26). Venue codes: PUB-03's current page, final page or redirect. Referral codes: GRW-01 BR-4's status. A target under a CFG-06 kill switch gets "Not available here now" ([02 §1.6] R-7). Ended targets never show actions ([02 §3.4] invariant 9).
- **BR-28 Typed codes.** The bot ignores case, spaces, hyphens and other separators; reads Cyrillic look-alikes in either case as Latin (А→A, В→B, Е→E, З→3, К→K, М→M, Н→H, О→O, Р→P, С→C, Т→T, Х→X); and reads a pasted bot link as its start code. Unknown codes, codes of an unknown family and codes over 64 characters get one neutral reply ("We could not find this code. Check it and try again."), the same reply as codes whose target is not public. Beyond `bot.invalid_code_limit_per_hour` invalid codes in a rolling hour, SAF-03 throttles the chat and the bot shows the waiting time. Other free text outside a step gets the menu.
- **BR-29 Source.** The first source-bearing code opened in the chat within `registration.source_keep_hours` before the account is created sets the acquisition source and reference that ACC-01 BR-19 assigns to the code's family (for example `request_link` for a request code, `centre_qr` for a venue code, `promotion_link` for a promotion code; from V1 `referral` and `event_code`); a continuation code carries the web's kept source; an invalid or expired code records `unknown_code`, and no code `organic`. Later codes never overwrite the source; the channel is `telegram_bot`.

**Unlinking**
- **BR-30 Unlink.** /unlink or Settings › "Disconnect Telegram" asks one confirmation saying what stops (bot messages, Telegram sign-in, the mini app) and what continues (SMS to a verified +998 number; the inbox from V1); for an account with no SMS route (BR-23) it first warns that no messages will reach the account until Telegram is connected again. No step-up is asked. Then `telegram_link: linked → not_linked` with reason `unlinked_by_holder` (ACC-02 BR-18): a last bot message, an SMS to a `verified` binding [personal, T], the end of Telegram sessions (ACC-02 BR-14) and the guest menu, the chat keeping its language as an unlinked-chat choice.

**Paths, gates and chat behaviour**
- **BR-31 Purpose.** For a free proved number the bot asks B3 unless the entry implies a purpose (ACC-01 5.1: request, invitation and venue codes imply `donate`, a guest claim `request`; plain /start, promotion codes and the mini-app handoff ask). "I already have an account with another number" leads to A4. The purpose decides the questions (BR-12) and the next step; going "Back" to B3 drops the answers the new purpose does not ask (ACC-01 BR-13).
- **BR-32 Regional rollout.** No account is refused because of its region, and the request and other paths are never gated (ACC-01 BR-18). On the donor path, when CFG-06 has not opened donor registration in the chosen region [00 §2.15 Regional rollout], the account is still created and B10 offers DPR-01's waitlist ("Tell me when it opens", DPR-01 A4) instead of the setup (DPR-01 BR-3); the rest of the menu stays available.
- **BR-33 Linked chat with an unverified binding.** Whenever a linked chat writes or opens a menu, the bot reads the binding ([02 §10.2.1]): `dormant` runs ACC-05's challenge (B13) before any reply that shows account data, failures counting toward `phone_verification.max_challenge_failures`; `marked_foreign` runs ACC-05's "confirm or replace your number" step first; `detached` keeps the menu and shows ACC-05's prompt to add a number (Telegram sign-in keeps working, ACC-02 BR-1). /language, /help and /unlink work in every case. Meanwhile NTF-01 sends the chat only `public` messages and ACC-05's security notices (NTF-01 BR-10, BR-11).
- **BR-34 Code step.** When ACC-01 sends a code for a bot flow, B5 shows where it went, the masked number and ACC-01 BR-22's warning, and offers the resend buttons after `phone_verification.resend_cooldown_seconds` (ACC-01 BR-8). The person types the code; the bot reads its digits, ignoring spaces and dashes and reading other digit forms as 0-9, then deletes the person's message carrying it from the chat, so that a shared phone keeps no code in view. Codes are bound to the purpose and the chat that asked for them; expiry, wrong entries and send limits follow ACC-01 BR-5, BR-7 and BR-26; until a correct code every number gets the same replies (ACC-01 BR-9). The bot never shows a code.
- **BR-35 Input outside the step.** The bot acts only on new messages and button presses: edited messages are ignored; a button from an earlier step or another device gets "This is no longer possible" with the current step ([02 §1.6] R-4); a contact, code or answer that does not fit the current step gets one hint naming what is expected; photos, documents, voice notes, videos, stickers and locations are dropped unstored with "I only need buttons and short answers". In a chat without an account, "STOP" or /stop deletes the kept code, the unfinished answers and any new-holder notice request and confirms that the bot only answers when written to; with an account, both go to NTF-02.
- **BR-36 Code families and prefix registry.** BOT-01 keeps the registry of start-code families; a family is added only here and a prefix is never reused. Short codes, which people type, read aloud or scan, are a one-letter prefix plus six characters of PUB-03 BR-21's alphabet (3, 4, 6, 7, 9, A, C, E, H, K, M, P, T, X), displayed with a hyphen after the prefix ("K-3T9A4C"); GRW-01 adds a check character. Tokens are opaque, single-purpose, never shown for typing and carried only in links.

| Family | Owner | Form | Prefix | From |
|---|---|---|---|---|
| Request code | REQ-04 | Short code | K | MVP |
| Venue code | PUB-03 | Short code | M | MVP |
| Family invitation code | REQ-05 | Short code | H (proposed, Q8) | MVP |
| Desk request code | MOD-06 | Short code | C (proposed, Q8) | MVP |
| Promotion code | ACC-01 (promotion-code list) | Code of up to 64 characters | P (proposed, Q8) | MVP |
| Continuation code, web link token, guest claim link, mini-app handoff | ACC-01, ACC-02, REQ-01, BOT-04 | Token | Each owner's token marker, outside the short-code alphabet | MVP |
| Referral code | GRW-01 | Short code with a check character | T | V1 |
| Event code | SHD-07 | Short code | E (proposed, Q8) | V1 |
| Reserved | — | — | A, X | — |

- **BR-37 Announcement cards.** Only after the bot's reply to /start, /menu or /help may CNT-02 append one bot card (CNT-02 BR-12); no card follows any other reply, a registration step, a code preview or a challenge.
- **BR-38 Claim prompt.** After a registration or a link, when the verified number has unclaimed guest requests, the bot shows REQ-01's claim prompt; the claim itself follows REQ-01 BR-30, including its fresh code.
- **BR-39 Chat records without an account.** For a chat without a linked account the bot keeps only: the language choice (`loc.unlinked_chat_choice_days` after the last activity), one kept code (`bot.pending_code_hours`), the unfinished registration (`bot.onboarding_resume_hours`), a new-holder notice request (until sent or lapsed) and the invalid-code count (a rolling hour). Each is deleted at its own end, and the Telegram user ID with the last of them, unless SAF-03 keeps it as a device or blocklist signal under its own rules.

**Configurable parameters**

| Parameter or setting | Default | Who can change | Used in |
|---|---|---|---|
| `bot.link_token_valid_minutes` | 10 | `platform_admin` in CFG-05 (registered setting, CFG-05 BR-28) | BR-21 |
| `bot.pending_code_hours` | 24, equal to `registration.source_keep_hours` | `platform_admin` in CFG-05 (CFG-05 BR-28) | BR-25 |
| `bot.onboarding_resume_hours` | 24 | `platform_admin` in CFG-05 (CFG-05 BR-28) | BR-15 |
| `bot.max_input_retries` | 3 | `platform_admin` in CFG-05 (CFG-05 BR-28) | BR-12 |
| `bot.invalid_code_limit_per_hour` | 10 | `platform_admin` in SAF-03's settings | BR-28 |
| Code-prefix registry | K and M at MVP, T at V1; proposals as BR-36 | `platform_admin`, by configuration release after the owner feature agrees | BR-36 |
| Read only: `telegram_link.confirm_window_minutes`, `telegram_link.broken_clear_days`, `phone_verification.max_challenge_failures`, `phone_verification.detach_grace_days`, `account.max_failed_attempts`, `account.merge_reversal_days` | As [02 §16.8] | ACC-02, ACC-05, USR-02 | BR-16, BR-17, BR-20, BR-24, A7 |
| Read only: `phone_verification.registration_window_minutes`, `phone_verification.resend_cooldown_seconds`, `registration.source_keep_hours`, `channel.sms_international_allowlist` | As ACC-01 | ACC-01, CFG-05 | BR-15, BR-23, BR-29, BR-34 |
| Read only: `loc.detection_map`, `loc.unlinked_chat_choice_days` | As LOC-01 | LOC-01 | BR-6, BR-39 |
| Read only: `eligibility.age.min_years` | As [01 §4.1] | Rule profile only (RUL-01; CFG-01 from V1), never below the legal floor ([01 §1.5] R-OVR-01) | BR-13 |
| Official handles; footer layout; short scam warning | Seeded at launch | List: `platform_admin` in the list's owner (Q5); layout: CFG-05 BR-19; text: `compliance_officer` (PRA-01) | BR-1, BR-2 |

The `bot.*` values are feature settings registered in CFG-05 and edited under its change control (CFG-05 BR-14, BR-28), not rule-profile or lifecycle parameters ([00 §5.5] RF-2).

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Telegram user ID | Integer from Telegram | For every chat that wrote | From the update | Personal. Never displayed; support search (USR-01) and audit; never to centres (PRV-02); kept with the link (ACC-02) or under BR-39 |
| Telegram username | Text, 5-32 characters | No | Refreshed on every use | Personal. Self, support |
| Telegram first name; Telegram language code | Text; IETF tag | No | Read from the update | Offered once (BR-12) or used to order B1 (BR-6); not stored |
| Chat language | Locale: `uz-Latn`, `uz-Cyrl`, `ru`; `kaa`, `en` from V1 | Once chosen | LOC-01 BR-6 | Personal, with the chat ID; becomes `interface_language` at registration, asked about once at linking (BR-7); deleted under BR-39 |
| Phone number | Text, E.164 | To register or link | BR-8, BR-9, BR-20; ACC-01 BR-2 to BR-4 | Personal. Shown masked in the chat (+998 90 *** ** 67); held by ACC-01 on the binding |
| Verification method | Enum: `telegram_gateway`, `sms`, `missed_call`, `telegram_contact` | At creation | ACC-01 | Self (security settings), support |
| Code entry | Digits | Transient | ACC-01 BR-5 | Never stored readably or shown; the message carrying it is deleted (BR-34) |
| Registration purpose | Enum: `donate`, `request`, `other` | Yes | BR-31 | Platform aggregates |
| Consent acceptance (held) | Keys, versions, locale, variant "summary", channel "donor bot", method tap, time | To create the account | BR-11; PRA-01 BR-22 | Held with the unfinished registration, then recorded by PRV-01 at creation; self, `compliance_officer` |
| Given name | Text, 2-50 characters | Yes | BR-12 | Personal. Self, support, centres where the person visits (DNR-09); second script by LOC-02 |
| Declared date of birth | Date | Donor path | BR-12, BR-13 | Personal, not health data. Pre-fills DPR-01 |
| Adult declaration | Yes, with its time | Request and other paths | Must be yes | Evidence for ACC-01 BR-15 |
| Region; district | ISO 3166-2 code; SHD-01 district code | Region on the donor path; district optional | SHD-01 units in force | Personal. Pre-fill DPR-01 |
| Acquisition source and reference | ACC-01 enum; code of up to 64 characters | Yes | BR-29 | Platform only; never shown per person |
| Link path | Enum: `bot_registration`, `bot_contact`, `bot_code`, `web_token` | When linked | ACC-02 | Self, support, analytics |
| Kept start code | Text, up to 64 characters | No | BR-25, BR-36 | Deleted when used, replaced or expired |
| Unfinished registration | Step, answers, time the number was proved, held consent | No | BR-15 | Personal. Deleted under BR-15 |
| New-holder notice request | Chat, number, language | No | BR-24 | Personal. Deleted after the notice or when it lapses |
| Invalid-code count | Count per chat in a rolling hour | System | BR-28 | No content; read by SAF-03 |
| Under-age refusal count | Day, channel, purpose | System | BR-13 | Anonymous (ACC-01) |

Reference data: SHD-01 geography; the official-handle list; CFG-05's bot profile and footer layout; PRA-01's keys `consent.ordinary_data`, `terms.user`, `notice.privacy` and `warning.scam`; LOC-01 catalogue keys for bot dialogue, buttons and command descriptions; the BR-36 registry and the BR-28 look-alike table; CFG-07's `report_reason` and `account_access` codes; ACC-01's promotion-code list; CFG-06 regional enablement. Seeded at launch [00 §2.15 Seeded configuration]: bot dialogue in uz-Latn, uz-Cyrl and ru through LOC-01's file route until CFG-04 (V1); prefixes K and M; bot credentials set at deployment until OPS-03 (V1).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Double tap; Telegram open on a phone and a desktop at once; the same number registered on the web during the bot dialogue | The first committed action wins; the other side sees "This number already has an account" and A1 (BR-14) |
| 2 | A button from an earlier step or another device; an edited message | "This is no longer possible" with the current step; edits ignored (BR-35) |
| 3 | Registration resumed after `phone_verification.registration_window_minutes`, or after `bot.onboarding_resume_hours` | The number is proved again before creation; after the resume period, a fresh start (BR-15) |
| 4 | 18th birthday today; a 29 February birthday; a device clock or time zone elsewhere | Asia/Tashkent date, open from 00:00; 1 March in other years; device time ignored (BR-13) |
| 5 | The consent version changes while the person reads | The version shown is recorded; PRV-01 asks for the newer one before the next gated action (BR-11, A10) |
| 6 | The kept code expires before linking; a second code arrives before linking | "This link has expired" and the menu; the newer code replaces the kept one and the source stays (BR-25, BR-29) |
| 7 | Forwarded or someone else's contact; an anonymous +888 number | Refused with "Please share your own number with the button" (BR-8) |
| 8 | A client that cannot share contacts; a contact without "+" or with spaces | "Type my number instead" (BR-20); normalised to E.164 (ACC-01 BR-2) |
| 9 | A +998 landline, typed or shared | Refused before any send, because codes go only to mobile numbers (BR-8; ACC-01 BR-3) |
| 10 | A +998 operator code on neither list | From an own contact: accepted without confirmation and reported; typed: one confirmation, then sent (BR-9; ACC-01 BR-3; [03 U5]) |
| 11 | The Telegram code goes to someone else's Telegram (shared or reissued number) | "Send by SMS instead", or SMS after ACC-01's fallback time; the unused code opens nothing (BR-34; ACC-01 BR-6) |
| 12 | Code not arriving or expired; wrong entries; send limits | ACC-01 BR-6 to BR-8 and BR-26: the next channel, a new code after the cooldown, the same limit wording for every number, the support route (BR-34) |
| 13 | A number outside +998 (a foreign student, a relative abroad) | The own contact proves it (`telegram_contact`) at identity level 0; BR-23 notice; BR-30 warning on unlinking |
| 14 | A reissued number still bound (`verified` or `dormant`) or already `marked_foreign` | B6: "Yes, it's mine" meets the challenge (BR-17); "No, this number is new to me" after a code (BR-24), with the free date |
| 15 | A number detached by a merge within `account.merge_reversal_days` | ACC-01 BR-10's page with the surviving account's masked number (BR-16) |
| 16 | A blocklisted number or device; the Telegram user of a banned account registering again | The neutral "This number cannot be used to create an account" with the support route (ACC-01 BR-12; SAF-03; ACC-02 EC-14) |
| 17 | A name with digits, emoji or one letter; a Telegram first name that fails the rule | Asked again with an example; the Telegram name is not offered (BR-12) |
| 18 | "15.03.01", "03/15/2001", "31.02.2001", a future date, an age over 120 | Asked again with an example; "2001-03-15" accepted; every accepted date echoed in words (BR-12) |
| 19 | An under-age date, or a typo giving one | The echo comes first; then B9 and nothing kept (BR-13); the desk checks the document anyway (DNR-01) |
| 20 | Request path without the adult tick | No account; pointers to an adult relative, the desk and the public pages (BR-13) |
| 21 | Toshkent viloyati confused with Toshkent shahri; a district renamed or created | SHD-01's note on B8; only units in force; the district can be skipped (BR-12) |
| 22 | Region not open for donor registration | Account created; DPR-01 waitlist offered (BR-32) |
| 23 | Language changed mid-registration | The next message uses it; answers and timers are kept (LOC-01 BR-9) |
| 24 | Account `locked`, `suspended`, `banned`, `pending_deletion`, `merged` or `deceased`; flags `identity_review`, `restricted`, `merge_proposed` | BR-19 |
| 25 | A linked chat whose binding became `dormant`, `marked_foreign` or `detached` | BR-33; meanwhile NTF-01 sends only `public` messages and ACC-05's security notices |
| 26 | Bot blocked, later Start; Telegram account deleted | A7 with the challenge first; otherwise `not_linked` after `telegram_link.broken_clear_days` (ACC-02 BR-17) |
| 27 | Flood limit, timeout or outage; chat history deleted; bot muted | The link stays `linked`; NTF-01 retries, then SMS (ACC-02 BR-16) |
| 28 | A household shares one Telegram account | One account per chat (BR-22); the others use the web or SMS; dependant profiles from V1 (DPR-09) |
| 29 | A second Telegram account for the same Bedonor account; one Telegram account wanted for a second Bedonor account | Replacement after the challenge, with notices (BR-17, BR-18, BR-22); a move only through the other account's token, SAF-03 told (BR-22) |
| 30 | A link token forwarded to a relative | Masked number on B12; "This isn't me" voids it; the web shows who is connected (BR-21; ACC-02 T3) |
| 31 | A centre staff member links the donor bot | Donor menus only; staff work stays in the staff bot (ONB-06); Telegram never replaces their second factor (ACC-02 BR-11) |
| 32 | Unclaimed guest request on the number | Claim prompt after linking (BR-38) |
| 33 | A web registrant starts again in the bot with another number | "I already have an account with another number" (BR-31); otherwise SAF-03 duplicate detection and a USR-02 merge |
| 34 | Code of a never-approved, rejected, ended, hidden or kill-switched request | REQ-04's rendering for that state (BR-27) |
| 35 | A code typed in lowercase, with spaces, on a Cyrillic keyboard or with "З" for 3; a bot link pasted as text | Resolved (BR-28) |
| 36 | Guessed codes; a start code over 64 characters; an unknown prefix or another bot's code | One neutral reply; throttled past `bot.invalid_code_limit_per_hour` (BR-28) |
| 37 | A family invitation for a request in `request.pending_moderation` or `request.needs_changes` | Invitee preview; pledging as REQ-05 allows ([02 §3.4] invariant 1) |
| 38 | A guest claim link opened by another Telegram user | It waits until that chat links; the claim needs a fresh code to the request's verified number, so another number cannot claim (REQ-01 BR-30) |
| 39 | A look-alike bot or a fake QR code | Footer and B14 name the handle; "Report a fake bot" (SAF-02, `impersonation`); TRS-03 from V1; printed material shows the handle as text (REQ-04 BR-13) |
| 40 | A passport photo, voice note, sticker or location sent | Dropped unstored, with one hint (BR-5, BR-35) |
| 41 | The bot added to a group or a channel | One line, then it leaves; or it leaves silently (BR-3) |
| 42 | Message flooding; scripted registrations | SAF-03 throttles per chat, device and network, with its light challenge where it asks for one |
| 43 | A relative registers an elderly parent on the parent's phone | Only the holder's own number and consent count ([00 §4.7 SG-9]); B7 says the account belongs to the person who owns the number; proxies from V1 (DPR-09) |
| 44 | Platform down mid-way; Telegram down | "Temporarily unavailable, your answers are saved" (BR-15); web registration (ACC-01); status notices from V1 (OPS-05) |
| 45 | Telegram language not mapped (kk, tg, tr) | B1 in the default order (BR-6) |
| 46 | An unlinked chat silent beyond `loc.unlinked_chat_choice_days` | B1 at the next Start; the chat records are gone (BR-39) |
| 47 | The bot username changed after launch | The handle list, footer and B14 show the new handle from the next message; printed short links keep working; old bot links fail (Q6) |
| 48 | Unlinking an account outside +998 without an SMS route | A warning before the confirmation (BR-30) |
| 49 | "STOP" typed in a chat without an account | Kept code, answers and notice request deleted, with a confirmation (BR-35) |
| 50 | A person who is not the holder writes from a `broken` chat (a Telegram account passed on with a reissued number) | B13's "This is not my account": nothing changes, the wait of `telegram_link.broken_clear_days` is explained and web registration is offered (Q11) |

**Offline and low-literacy**
- **OL-1 No connection:** the bot needs a connection; slips and sheets carry the code as text and QR for the desk (MOD-06, DNR-01) or for typing later, when it resolves against the current state (BR-27).
- **OL-2 No smartphone:** web registration with an SMS code (ACC-01), the desk without any phone (DNR-01), proxies from V1 (DPR-09), USSD from V2 (BOT-06).
- **OL-3 Shared phone:** anyone opening Telegram sees the chat; the bot shows no health content (BR-5), shows account data only on a verified binding (BR-33) and deletes typed codes (BR-34); the PIN lock covers only the mini app (ACC-05); the person disconnects before passing the phone on (BR-30).
- **OL-4 Low literacy:** buttons for every choice; typing only for the number, a code, the name and the date; one question per message with an example; dates echoed in words; help at the desk and from support by phone (USR-06); voice from V2 (NTF-07); plain-language variants from V1 (PUB-06).
- **OL-5 Language and script:** three languages at MVP, Karakalpak and donor English from V1 (LOC-04); names in either script; codes typed on a Cyrillic keyboard work (BR-28).
- **OL-6 Data cost:** text and buttons only; the mini app loads only on tap; a Telegram Gateway code costs the person nothing.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes (owner, timing) |
|---|---|---|---|---|---|---|
| Dialogue replies (B1 to B15, errors) | The person's own message or button | That chat | `public`; echoes only what the person typed | T | Bot | BOT-01 replies, not NTF-01 sends (NTF-01 BR-1); at once |
| Group notice | Bot added to a group | That group | `public` | T | Bot | Once, then the bot leaves (BR-3) |
| Code preview | A code opened or typed | That chat | `public` | T | Bot | Content by the owner (REQ-04 BR-18, PUB-03, REQ-05, MOD-06; GRW-01 S6 from V1); throttled (BR-28) |
| One-time code | BR-9, BR-15, BR-20, BR-24 | The number being verified ([00 §5.1] MS-5) | `personal` | T | ACC-01 cascade: Telegram Gateway, SMS, missed call | ACC-01 sends and words it (ACC-01 BR-22); at once |
| Telegram confirmation code | BR-20 | The account's verified number | `personal` | T | ACC-01 cascade | ACC-02 BR-8; [02 §10.2.2] writes `public`, the stricter class applies ([00 §5.1] MS-1) |
| Welcome | Account created in the bot | Holder | `personal` | T | Bot | ACC-01 text; at once, once |
| Telegram connected | Any `→ telegram_link.linked` | Holder | `personal` | T | Bot | ACC-02 text, with how to disconnect |
| New Telegram connected | Own-contact link (BR-18); replacement (BR-22) | The account's number | `personal` | T | SMS | ACC-02; no Telegram name or username; support route |
| Chat being disconnected | Replacement or move (BR-22) | The chat leaving | `personal` | T | Bot | ACC-02; before the commit |
| Telegram moved to another account | Move (BR-22) | The first account | `personal` | T | SMS to a `verified` binding | ACC-02 |
| Confirmation lapsed | `pending_confirmation → not_linked` by time | That chat | `public` | T | Bot | ACC-02: "Start again from the menu" |
| Re-verification challenge | BR-17, BR-21, BR-33, A7 | Holder | `public` | T | Bot, inside the dialogue | ACC-05 content [02 §10.2.1] |
| Confirm or replace your number | BR-33 on a `marked_foreign` binding | Holder | `personal` | T | Linked bot | ACC-05; security notice (NTF-01 BR-11) |
| Telegram disconnected | BR-30 | Holder | `personal` | T | Last bot message; SMS to a `verified` binding | ACC-02 |
| Number now free | Binding `detached` after a BR-24 request | The person who asked | `public` | T | The chat that asked | ACC-01 text; once |
| Bot card | Reply to /start, /menu or /help | That chat | `public` | T | Bot | CNT-02 BR-12; at most one (BR-37) |

None is budgeted, so caps and quiet hours never hold them (SHD-08); the [02 §15] cascades override them ([00 §5.1] MS-6); each carries the footer (BR-2).

- **Calls:** ACC-01 (codes, routing, creation, sources, the welcome), ACC-02 (link transitions, tokens), ACC-05 (challenges, phone change), ACC-06 (deletion entry), PRV-01, PRA-01, NTF-01, NTF-02, NTF-03, LOC-01, LOC-02, LOC-03, SHD-01, SAF-01, SAF-02, SAF-03, CFG-05, CFG-06, CFG-07, CNT-02, DPR-01, BOT-04, USR-06, PRV-03 and the code owners REQ-01, REQ-04, REQ-05, MOD-06, PUB-03; from V1 GRW-01, SHD-07.
- **Called by:** ACC-01 (bot path, continuation code), ACC-02 (bot link paths), BOT-02, BOT-04 (handoff of chats without an account), NTF-01 (footer and write rule), REQ-01, REQ-04, PUB-03 (codes and previews), CNT-02 (bot cards), ONB-06 (reuses the dialogue patterns under its own rules), USR-01, USR-06, OPS-02; from V1 BOT-03, BOT-05, GRW-01, NTF-06; from V2 BOT-06, LCY-05.

## 10. Permissions and privacy

- **Who may do what.** As section 3: holders act on their own registration and link ([00 §4.1] rule 9), and nobody registers, links or consents for another person ([00 §4.7 SG-9]). In addition, `support_agent` resends a code only inside an attempt the person opened and never sees one (ACC-01 BR-23); `compliance_officer` reads the audit ([00 §4.6 M58]); centre roles see no Telegram data (PRV-02; ACC-02 BR-21).
- **Data classes.** Every section 7 field is personal or anonymous; none is health data, and no diagnosis, deferral or result ever appears in the bot (BR-5; Health Law 265-I Art. 45).
- **Consent.** The ordinary-data consent, terms of use and privacy notice are accepted on B7 and recorded at account creation (BR-11); the bot asks no health-data consent (`OD-09`) and no opt-in (ACC-01 BR-16); a newer PRA-01 version is re-accepted before the action it gates (A10).
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Chat data before an account: Telegram user ID, language choice, kept code, unfinished answers, the number before consent, new-holder notice requests | Steps taken at the person's own request (Personal Data Law ZRU-547 (2019) Art. 18 per the research, (unverified), [00 §5.4] LC-6; legal names it in the PRV-04 register) | Platform operator (`OD-14` default) | Telegram; SMS gateways for codes (`OD-14` default) |
| Account data created in the bot: number, given name, date of birth or adult declaration, region, district, language, purpose, source, link | Ordinary-data consent (ZRU-547 Art. 21; PRV-01) | Platform operator | Telegram, SMS gateways |
| Security records: throttles, invalid-code counts, blocklist checks, refusals, audit | Terms of use and the operator's duty to protect accounts, as in ACC-01 (article (unverified)) | Platform operator | None |
| Under-age refusals | None needed: only an anonymous count is kept | — | — |

- **Transfers abroad.** Telegram processes chat content and identifiers outside Uzbekistan. ZRU-547 Art. 27-1 as amended keeps only biometric, genetic and telecom-user data in the country [03 §1]; whether phone numbers or Telegram user IDs count as telecom-user data is for legal to decide under `OD-14` (ACC-01 OQ-5; ACC-02 reads "no" for Telegram user IDs) (unverified).
- **Minors.** No personal data or consent of a person below `eligibility.age.min_years` is kept (BR-13), since minors' data needs parental consent (ZRU-547 Art. 21); pre-member accounts arrive with LCY-05 (V2).
- **Retention.** Chat records without an account: BR-39. Unfinished registrations: BR-15. Tokens and pending confirmations: as ACC-02 sets. The link record lives with the account and ends with its deletion or merge (ACC-02 BR-20); link history and audit follow PRV-04 (V1). Under-age refusals leave an anonymous count only.
- **Audit** (PRV-03, [02 §1.6] R-2, channel "donor bot"): account creation (method, purpose, source); the consent records PRV-01 writes; every link transition with its path, actor and reason; challenge outcomes; new-holder declarations and notice requests; token use, voiding and expiry (ACC-02); unlinks; group leaves; throttling. Code look-ups are counted without personal data; under-age refusals write no personal entry.

## 11. Localization and regional notes

- uz-Latn is the default, with uz-Cyrl and ru at MVP and Karakalpak and donor English from V1 (LOC-04); B1 labels are written in their own scripts, without flags (LOC-01 BR-4).
- Telegram's "uz" maps to uz-Latn, and Telegram has no code for Uzbek Cyrillic or Karakalpak, so B1 always asks at the first Start; before Start, Telegram shows CFG-05 BR-18's "uz", "ru" or default profile [03 §8]. People in Karakalpakstan (Nukus station) choose among the three languages until LOC-04 [03 §3].
- Names are accepted in either script, in the 1995 and 2026 Latin spellings and with any apostrophe form, stored as LOC-01 BR-20 sets; LOC-02 derives the second script [03 §8], [03 U9].
- Numbers display as +998 90 123 45 67, appear masked as +998 90 *** ** 67 in the chat (ACC-01 BR-2) and are stored in E.164; landlines never receive codes ([00 §5.6] WR-6; [03 §5]).
- Dates are DD.MM.YYYY and echoed in long form; times and "today" are Asia/Tashkent, and bot messages never convert or label times (LOC-01 BR-15; [00 §5.6] WR-7).
- Region buttons follow the [03 §3] order, with names in the chat's script; B8 tells Toshkent viloyati from Toshkent shahri.
- SMS triggered here use GSM-7 Latin unless `sms_letters` is `cyrillic` (LOC-01 BR-12); codes follow ACC-01 BR-22, and Telegram words its own Gateway messages.
- Copy uses "Siz" and "вы" and lowercase Latin commands (LOC-01 BR-27), stays non-emotive ([00 §5.6] WR-10), names the operator only as PRA-01's texts do, because its legal name and form are unsettled ([00 §6.1] UV-4), and never presents Bedonor as a government service.

## 12. Analytics and success metrics

Events (never numbers, names, codes or Telegram user IDs): `bot_started` (entry type, Telegram language), `bot_language_chosen` (locale, position in B1), `bot_contact` (own, refused as another person's, refused as a landline or +888, typed instead), `bot_code_sent` (channel), `bot_code_result` (correct, wrong, expired, limit), `bot_purpose` (donate, request, other; implied or asked), `bot_consent` (agreed, declined), `bot_answer_retry` (step), `bot_registered` (purpose; region open or waitlisted), `bot_refused` (under age, no adult tick, blocklist), `bot_linked` (path), `bot_link_failed` (reason), `bot_challenge` (passed, failed, not my account), `bot_new_holder`, `bot_unlinked`, `bot_restored`, `bot_code` (family, result), `bot_handoff` (target), `bot_resumed` (with or without a new proof), `bot_group_left`.

KPIs: G1 to G5; drop-off at B1, B4, B5, B7 and B8; code success rate by channel; challenge pass rate; registrations per source and per region, with the waitlisted share; SMS spend per active donor (OPS-02); bot registrations later merged as duplicates, under 1% (USR-02); support tickets per 1,000 links; fake-bot reports per month.

## 13. Acceptance criteria

1. **AC-1 (BR-6, BR-7, edge 45)** Given a first Start from Telegram set to Russian, then B1 lists Russian first; set to "kk", then uz-Latn, uz-Cyrl, ru. Given a ru account linked from a uz-Latn chat, then one question settles the language for every donor surface; a restore from `broken` asks nothing.
2. **AC-2 (BR-1, BR-2, edge 47)** Given any bot message, then it ends with CFG-05 BR-19's footer carrying the current official handle and PRA-01's short scam warning in the message's language. When the handle list changes, then the next message carries the new handle. When the footer cannot render, then nothing is sent.
3. **AC-3 (BR-3, BR-4, edge 41)** Given the bot is added to a group, then it posts one line pointing to the private chat and leaves; added to a channel, it leaves without posting. Given a chat without an account that stopped mid-registration, then it receives nothing it did not ask for; given a guest request submitted from the mini app in that chat, then the request's guest messages reach it.
4. **AC-4 (BR-5, BR-33, edge 25)** Given a linked chat whose binding is `dormant`, when the person opens /menu, then ACC-05's challenge comes before any account data and /language still works; given `marked_foreign`, then the confirm-or-replace step comes first; given `detached`, then the menu works with the add-a-number prompt. No reply ever carries `health` content.
5. **AC-5 (BR-8, edges 7, 9)** Given a forwarded contact, another person's contact or a +888 number, then it is refused with the own-number hint; given a +998 landline, then no code is sent and the person is told that codes go only to mobile numbers.
6. **AC-6 (main flow, BR-9, BR-14)** Given an own contact of a free +998 number, a correct code, consent and the valid answers of a 19-year-old in an open region, then one `account.active` exists at `identity_level.level_0` with a `verified` binding, the chat is `linked` with path `bot_registration`, the welcome is sent and B10 offers DPR-01's setup; without the code, registration does not continue.
7. **AC-7 (BR-9, BR-23, edge 13)** Given an own contact of a free number outside +998 in a country off the allowlist, then no code is asked, the binding is created with method `telegram_contact` and B10 says that messages come by Telegram.
8. **AC-8 (BR-10, BR-11, edge 5)** Given "Cancel" on B4 or "Not now" on B7, then nothing is kept. Given "I agree", then no consent record exists until the account is created, when PRV-01 holds the three keys with the versions shown, channel "donor bot", method tap, variant summary and the time.
9. **AC-9 (BR-12, edges 17, 18)** Given "31.02.2001", "15.03.01" or "03/15/2001", then the question repeats with an example; "2001-03-15" is echoed as a long date for confirmation; after `bot.max_input_retries` failures in one step, web registration is offered and earlier answers are kept; a Telegram first name containing emoji is not offered.
10. **AC-10 (BR-13, edges 4, 19)** Given the Tashkent date 14.03.2027 on the donor path, then a confirmed birth date 15.03.2009 creates nothing, names 15.03.2027 and leaves no consent record, while 14.03.2009 continues; given the date 28.02.2026, then 29.02.2008 names 01.03.2026.
11. **AC-11 (BR-12, BR-13, edge 20)** Given the purpose "Find donors for a patient", then B8 asks only the given name and "I am 18 or older"; without the tick no account is created and B9 points to an adult relative, the desk and the public pages.
12. **AC-12 (BR-14, BR-29, edge 1)** Given two simultaneous final answers for one number, then one account exists and the other side sees A1. Given a venue code and then a request code before registration, then the account records `centre_qr` with the venue code; given only an invalid code, `unknown_code`; given none, `organic`; the channel is `telegram_bot`.
13. **AC-13 (BR-15, edges 3, 44)** Given registration stopped after the name, then a message within `bot.onboarding_resume_hours` resumes at the date of birth, and the number is proved again before creation once `phone_verification.registration_window_minutes` have passed since it was proved; after the resume period the registration starts empty; during an outage the reply says the answers are saved.
14. **AC-14 (BR-16, BR-17)** Given an own contact bound to a level-0 account with a `verified` binding and no chat, when "Yes, it's mine" is tapped, then the chat links with path `bot_contact`, without a challenge and without any account detail shown before.
15. **AC-15 (BR-17, edge 14)** Given a level-1 or `under_review` account, or another Telegram user's `linked` or `broken` chat on it, then the challenge comes first and a failure leaves no link; on a `dormant` binding, `phone_verification.max_challenge_failures` failures make it `marked_foreign`.
16. **AC-16 (BR-18, BR-22)** Given a link by own contact, then the account's number gets the SMS; given a link by code, then no SMS goes out; given a chat replaced after the challenge, then the old chat is told before it is unlinked.
17. **AC-17 (BR-19, edge 24)** Given `locked`, then no link and the unlock time. Given `suspended` or `banned`, then a link showing only the sanction notice, data rights and the route to appeal against the decision. Given `pending_deletion`, then a link with the execution date and "Cancel deletion". Given `merged`, then BR-16's page. Given `deceased` (V1), then "This account is closed", "No, this number is new to me" available and nothing about the holder. Given the flag `identity_review`, then a link and the neutral notice.
18. **AC-18 (BR-20, edge 8)** Given a typed number, then every reply before the code is identical for free and bound numbers. Given a chat that shared +998 90 000 11 22 and typed the registered +998 90 000 33 44, then a correct `telegram_confirmation` code within `telegram_link.confirm_window_minutes` gives `pending_confirmation → linked` with the account number unchanged; no code in time gives `not_linked` and the lapse reply; "Use my Telegram number for Bedonor" starts ACC-05's phone change.
19. **AC-19 (BR-21, edge 30)** Given a fresh token, then B12 shows the masked number and "Connect" links with path `web_token`; a reused token, an older token after a newer one, or a token older than `bot.link_token_valid_minutes` gets "This link has expired"; "This isn't me" voids it; when another Telegram user's chat is linked on the account, the challenge comes first.
20. **AC-20 (BR-22, edge 29)** Given chat C linked to account A, when account B's token is opened in C, then B12 shows the move warning; on "Connect", A's link ends with `chat_linked_elsewhere`, A gets an SMS only if its binding is `verified`, A's Telegram sessions end and SAF-03 receives the pair. A linked chat is never offered "Register or sign in".
21. **AC-21 (BR-24, edge 14)** Given an own +998 contact of a `verified` binding, when "No, this number is new to me" is tapped, then a code is asked first; after it the binding is `marked_foreign` and B9 shows the free date and nothing about the account; with "Tell me when it is free", one notice reaches this chat when the binding becomes `detached`, and none if it returns to `verified`.
22. **AC-22 (BR-25, BR-26, edges 6, 38)** Given a guest who opens a request code and registers within `bot.pending_code_hours`, then the request page opens after linking; after that period, "This link has expired"; a newer code replaces the kept one. Given a guest claim link, then nothing is claimed before linking, and after linking REQ-01's claim needs a fresh code to the request's number.
23. **AC-23 (BR-26, BR-31)** Given ACC-01's continuation code with ru and a kept promotion source, then B1 is skipped, B3 is asked and the source is `promotion_link`. Given a venue code, then B3 is skipped with purpose `donate` and, after linking, the code's current PUB-03 page opens. Given a mini-app handoff, then B4 opens directly.
24. **AC-24 (BR-27, edges 34, 37)** Given the codes of a `request.rejected` request, a `request.pending_moderation` request and an unknown code, then all three get "This request is not available"; a `request.closed` request gets "This request is no longer active" without actions; a hidden request previews only to its requester's or a recognised invitee's linked chat; under the board kill switch, "Not available here now"; a family invitation for a `request.needs_changes` request shows the invitee preview.
25. **AC-25 (BR-28, edges 35, 36)** Given the issued code "K-3T9A4C", then "к 3т9а4с", "К-ЗТ9А4С" and a pasted bot link carrying it all resolve; a 65-character start code and an unknown prefix get the neutral reply; past `bot.invalid_code_limit_per_hour` invalid codes in an hour, the chat is throttled with the waiting time shown.
26. **AC-26 (BR-30, edge 48)** Given a confirmed "Disconnect Telegram", then no step-up is asked, the link is `not_linked` with `unlinked_by_holder`, a last message goes out, an SMS goes only to a `verified` binding, Telegram sessions end and the guest menu shows in the same language; for an account outside +998 off the allowlist, the confirmation warns first.
27. **AC-27 (A7, edges 26, 27, 50)** Given a `broken` chat with a `verified` binding, when the person presses Start, then ACC-05's challenge comes first; success gives `broken → linked` without a language question; failure keeps `broken`; "This is not my account" changes nothing and explains the wait. A flood limit, deleted history or a muted bot never makes a link `broken`.
28. **AC-28 (BR-31)** Given a free proved number after a plain /start, then B3 is asked; "I already have an account with another number" opens A4; changing the purpose from donate to request with "Back" drops the date of birth and region.
29. **AC-29 (BR-32, edge 22)** Given donor registration not yet open in Xorazm viloyati, when a person on the donor path picks it, then the account is created and B10 offers the DPR-01 waitlist; the request path is never gated.
30. **AC-30 (BR-34, edges 11, 12)** Given a code sent, then B5 says where it went and the resend buttons appear only after `phone_verification.resend_cooldown_seconds`; "123 456" is accepted and the message carrying it is deleted; when the Telegram code does not arrive, "Send by SMS instead" sends one by SMS; ACC-01's wrong-entry and send limits show the same wording for free and bound numbers.
31. **AC-31 (BR-35, edges 2, 40, 49)** Given a button from an earlier step, then "This is no longer possible" with the current step; an edited answer changes nothing; a photo is dropped with one hint; "STOP" in a chat without an account deletes the kept code and answers and confirms.
32. **AC-32 (BR-36)** Given the registry, then a new family requesting prefix K is refused; K and M codes resolve at MVP; T codes get the neutral reply until V1.
33. **AC-33 (BR-37)** Given /menu, then at most one CNT-02 card follows the reply; given a code preview, a registration step or a challenge, then no card follows.
34. **AC-34 (BR-38, edge 32)** Given a number with an unclaimed guest request, when the chat links, then REQ-01's claim prompt shows and claiming asks for a fresh code.
35. **AC-35 (BR-39, edge 46)** Given a chat without an account silent beyond `loc.unlinked_chat_choice_days`, then B1 shows at the next Start and no chat record remains apart from SAF-03's signals.
36. **AC-36 (BR-9, edge 10)** Given the own contact "998201234567" (operator code 20, on neither list), then it is accepted as +998201234567 without the confirmation question, a code is sent and the operator code is reported to `platform_admin`.
37. **AC-37 (edges 15, 16)** Given a number detached by a merge within `account.merge_reversal_days`, then the page names the surviving account's masked number and the support route; given a blocklisted number, then "This number cannot be used to create an account" whatever the reason.
38. **AC-38 (edges 21, 23)** Given B8's region step, then the note telling Toshkent viloyati from Toshkent shahri shows and only districts in force are offered, with "Skip"; given /language during registration, then the next question is in the new language and every answer is kept.
39. **AC-39 (edges 28, 31, 33, 43)** Given an account holding `centre_registrar`, then the bot shows donor menus only; given B3, then "I already have an account with another number" is offered; given B7, then it states that the account belongs to the person who owns the number.
40. **AC-40 (BR-1, edge 39)** Given B14, then it lists the official handles from the list and "Report a fake bot" opens SAF-02 with `impersonation`.
41. **AC-41 (edge 42)** Given more messages from one chat than SAF-03 allows, then replies pause with the waiting time and nothing is created.

## 14. Open questions

**Foundation items relied on**

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Telegram and SMS gateways as processors of chat and account data | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Processor list (PRV-04); the section 10 legal-basis table |
| `OD-09` | No health-data consent in the bot | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | BR-11; PRA-01 BR-16's method rules |
| [02 §17] OI-11 | Link, phone and account timers | "Section 16.8; the deletion cooling-off checked by legal against the statutory term" | ACC-02, ACC-05, ACC-06 with PRA-02, LCY-05 | Parameters |
| ACC-01 OQ-2 | Whether an own +998 contact proves the number at registration | A code (ACC-01's recommendation) | Lead product manager (owner of `02-lifecycles`) | BR-9 alone changes; B5 is skipped for own contacts |
| [03 U7] | Contact sharing and bot sign-in as familiar local patterns | Accepted | Product | The typed number and the web routes always remain |
| [03 U5] | Number reissue, shared phones, incomplete operator codes | Reissue happens; the list is incomplete | Product | BR-17, BR-24, BR-33; unlisted codes reported |
| [03 U9] | The revised Latin alphabet | Both spellings accepted | LOC-01 | Name and code input rules |

**Questions**

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q1 | Should an own +998 contact prove the number at registration, as the previous draft of BR-9 read? | No: follow ACC-01 BR-4 (a code) until the owner of [02 §10.2.1] decides; BOT-06 OQ-2 relied on the old reading and should be revisited | Lead product manager with the ACC-01 and BOT-06 authors |
| Q2 | Which challenge applies to links and restores (BR-17, BR-33, A7)? | The date of birth at level 0 and the last four PINFL digits at level 1 and above; a code to a `dormant` number never suffices alone, since it may reach a new holder | ACC-05 |
| Q3 | Must the new-holder declaration follow a code even after an own +998 contact (BR-24)? | Yes, as [02 §10.2.1] and ACC-01 BR-11 word it | ACC-05 with ACC-01 |
| Q4 | Is the staff bot's link separate? | Yes: `telegram_link` covers the donor bot only (ACC-02 OQ-1) | ONB-06 with ACC-02 |
| Q5 | Who owns the official-handle list: CFG-05 (CNT-02 OQ-5) or CNT-02 (CFG-05 OQ-7)? | CFG-05, beside the footer and bot profile it already keeps; BOT-01 only reads the list | Lead product manager |
| Q6 | Telegram's verification mark, look-alike usernames and the bot username | Seek the mark and reserve look-alike usernames before launch; never change the username after launch; printed material uses web short links (PUB-03, REQ-04) | Platform operator with product |
| Q7 | May an abandoned registration get one reminder? | No: no account or consent exists yet, and BR-4 limits the bot to replies | Legal |
| Q8 | Prefixes for REQ-05, MOD-06, ACC-01 promotion codes and SHD-07 events; ACC-01's source value for desk request codes | H, C, P and E as BR-36 proposes; `guest_claim` for desk request codes, since the slip claims a request | Lead product manager with the owner features |
| Q9 | Add "Start code" (and PUB-03's "Venue code") to [00 §2.11]? | Yes, under [00 §1.5] | Lead product manager |
| Q10 | Does a tap on the bot summary prove ordinary-data consent under ZRU-547 Art. 21 (PRA-01 question 3)? | Yes for ordinary data, never for health data | Legal |
| Q11 | How does a person who is not the holder free a `broken` chat (ACC-02 OQ-4 (c))? | Add "holder or support ends it" to `broken → not_linked`; until then B13 explains the wait of `telegram_link.broken_clear_days` and offers web registration | Lead product manager with ACC-02 |

Settled since the previous draft: the district is an optional donor-path question (ACC-01 OQ-9); the `bot.*` settings are registered in CFG-05 (CFG-05 BR-28).
