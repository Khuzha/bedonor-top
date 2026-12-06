# ACC-02 — Telegram account linking and login

| Field | Value |
|---|---|
| Feature ID | ACC-02 |
| Portal | Platform (cross-cutting) |
| Area | Accounts, Identity and Access |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01 |
| Related | BOT-01 (depends on this feature), BOT-02, BOT-04, ACC-03, ACC-05, ACC-06, ONB-06, NTF-01, NTF-03, OPS-02, USR-02, USR-06, SAF-03, LOC-01, CFG-05, CFG-06, CFG-07, PRV-01, PRV-02, PRV-03; from V1 USR-09, BOT-03, BOT-05, NTF-04 |

## 1. Summary

ACC-02 owns the Telegram link [00 §2.13 Telegram link], the `telegram_link` machine [02 §10.2.2] that ties one Telegram user's private chat with the official donor bot to one Bedonor account, and Telegram sign-in: the Login Widget on the donor web portal and the rule deciding which account a Telegram user is signed in to on the web, in the mini app (BOT-04) and in the bot. A linked chat makes the bot the default channel (NTF-01) and moves messages off paid SMS [03 §5] for the 76% of the Uzbek internet audience who use Telegram [03 §6]. The link never replaces the phone: accounts rest on one verified number (ACC-01), a Telegram account on another number links only after a one-time code to that number, and a bot that stops delivering starts ACC-05's dormant-number protection. BOT-01 runs the chat dialogue and BOT-04 the mini-app launch under these rules. Reference platforms: DonorSearch lists Telegram among its social logins and is building a Telegram web app; DonorUA subscribes donors to its bot from the donor cabinet; J Blood Match registers donors inside a Telegram bot.

## 2. Goals and non-goals

- **Goals:**
  - G1: 80% of `account.active` accounts are `telegram_link.linked` six months after launch (BOT-01 G3).
  - G2: Median web connection under 60 seconds; 85% of started connections end linked.
  - G3: Half of linked holders' donor web sign-ins use Telegram instead of a code.
  - G4: No linked chat the bot cannot write to; no takeover through a link confirmed by support (USR-06).
  - G5: 40% of `telegram_link.broken` links restored before `telegram_link.broken_clear_days`.
- **Non-goals** (owner in brackets): bot dialogue, start codes and menus (BOT-01); registration and one-time codes (ACC-01); challenge, step-up, sessions, new-device notice and phone change (ACC-05); mini-app launch (BOT-04); delivery and fallback (NTF-01); failure classes (OPS-02); the staff bot's link (ONB-06); support screens (USR-06); deletion, merge and death (ACC-06, USR-02, USR-09 from V1); sign-in confirmed in the bot (OQ-5); Telegram sign-in on staff portals (OQ-2).

## 3. Users and roles

| Actor | What they do in ACC-02 |
|---|---|
| `guest` [00 role guest] | Taps "Sign in with Telegram" and, without a linked chat, is sent to the phone route (BR-12) |
| Account holder, any role ([00 §4.1] rule 9) | Links, signs in with Telegram, sees and ends the link; personas [00 P1] to [00 P4] |
| Holders of staff-tier roles | Link the donor bot as private persons; Telegram never skips their second factor (BR-11) |
| `support_agent` [00 §4.6 M42] | Sees link state and username; unlinks under BR-19; never links ([00 §4.7 SG-9]) |
| `platform_admin` [00 §4.6 M51] | Keeps the widget switch and settings (CFG-05) |
| `system` | Records breaks, clears them, lapses confirmations, ends Telegram sessions |

## 4. User stories

1. As a first-time donor who lives in Telegram [00 P1], I want to sign in on the website with Telegram, so that I never wait for a code.
2. As a donor registered on the web [00 P2], I want to connect Telegram in two taps, so that reminders come in the bot.
3. As a relative whose Telegram runs on a second SIM [00 P3], I want to link it with one code without changing my number.
4. As a donor who blocked the bot by mistake, I want to press Start and get my messages back after a short check.
5. As a holder, I want an SMS whenever my Telegram is replaced or disconnected, and to end its sessions before I hand my phone on.
6. As a support agent [00 P10], I want to unlink a chat the holder reports lost, with a reason, and never to link one.

## 5. How it works

### 5.1 Entry points

ACC-01 S2: "Sign in with Telegram" (Telegram orqali kirish / Войти через Telegram). Settings › "Telegram" and ACC-01 S8's "Connect Telegram" (Telegramni ulash / Подключить Telegram, ACC-01 BR-25). BOT-01's bot paths: registration, contact, typed number, link token, Start after a block, /unlink. Mini-app launch (BOT-04). NTF-01 failure reports and daily timers (`system`). USR-06's "Unlink Telegram".

### 5.2 Main flow

**A. Connect Telegram from the web (signed in):**

1. The holder opens Settings › Telegram; ACC-05 runs a step-up confirmation if needed (BR-6).
2. T4 offers "Open Telegram" (bot deep link with a link token) and "Use the Telegram button" (the widget, asking permission for the bot to write) (BR-7); on phones "Open Telegram" comes first.
3. Token: BOT-01's connect screen shows the masked number and "Connect" commits. Widget: Telegram confirms the person, the data is checked (BR-9) and the link commits when Telegram accepts the bot's "Telegram connected" message.
4. `telegram_link: not_linked → linked` with its path; LOC-01 BR-7 asks once if the chat language differs; T3 shows the username and date.

**B. Sign in with Telegram:**

1. A signed-out person taps the button on S2, next to ACC-01's "This is a shared device" tick.
2. Telegram confirms the person; the data is checked (BR-9); the account holding that user's `linked` chat is found (BR-10), otherwise T2 shows (BR-12).
3. ACC-05's checks and the state outcome of BR-3 run; the session is listed as "Signed in with Telegram" (BR-14).

### 5.3 Alternative flows

- **A1 Bot links** (BOT-01 BR-16 to BR-20) under BR-4; a differing shared contact gives `pending_confirmation` (BR-8), from which the holder may adopt the Telegram number (ACC-05 phone change).
- **A2 Replace or move a chat** (BR-5).
- **A3 Mini app** (BOT-04): a user with a `linked` chat is signed in under BR-10; others are handed to the bot (ACC-01 5.3 C).
- **A4 Break, restore, clean-up** (BR-16, BR-17); **A5 Ending** (BR-18 to BR-20).

### 5.4 States and transitions

ACC-02 owns `telegram_link` [02 §10.2.2], adds no state or transition ([00 §5.5] RF-3) and reads `phone_verification` [02 §10.2.1], `account` [02 §10.1] and `identity_level` [02 §8.4].

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `telegram_link.not_linked` | No chat, or the last one ended | → `linked`: a BR-4 path. → `pending_confirmation`: BR-8 | holder | Notify chat [personal, T]; contact path: Notify number [personal, T]; BR-8 code [personal, T] |
| `telegram_link.pending_confirmation` | Waiting for the code to the account's number | → `linked`: correct code within `telegram_link.confirm_window_minutes`, or phone change done. → `not_linked`: window passed, "Cancel", newer request | holder, `system` | Lapse: bot reply [public, T]; shared phone deleted |
| `telegram_link.linked` | Default channel; Telegram sign-in works | → `broken`: BR-16. → `not_linked`: BR-18, BR-19, BR-5 move, BR-20 | holder, `support_agent`, `system` | Break: `phone_verification: verified → dormant` (reason `telegram_link_broken`). Unlink: last bot message, SMS, Telegram sessions end |
| `telegram_link.broken` | Delivery stopped without an unlink; no Telegram sign-in | → `linked`: BR-17 restore. → `not_linked`: `telegram_link.broken_clear_days` passed, or another chat linked (BR-5) | holder, `system` | Restore: ACC-05 re-verifies a dormant binding. End: Telegram sessions end |

### 5.5 Screens and key UI elements

- **T1 Telegram sign-in** (on ACC-01 S2): Telegram's button, "For accounts already connected to Telegram", the official handle (BOT-01 BR-1). Errors (Telegram did not confirm; not available now; this browser cannot open it, "Open the page in your browser") each offer the phone route.
- **T2 Not connected:** "This Telegram account is not connected to Bedonor"; "Connected before? Open the bot, press Start and try again"; phone sign-in; "Register in the Telegram bot". Nothing about any account.
- **T3 Settings › Telegram:** state ("Connected", "Waiting for your code", "Bot messages are off", "Not connected"); "@username" or "Telegram account", date and path; "Disconnect Telegram" (Telegramni uzish / Отключить Telegram); "Connect Telegram" or "Connect another Telegram"; for a broken link "Open the bot and press Start" and its automatic end date; Telegram sessions, linking to ACC-05's device list; the tip "Turn on two-step verification in Telegram".
- **T4 Connect dialog:** both routes, the token countdown, the live result, the move warning (BR-5), expiry with "Try again".
- **T5 Disconnect confirmation:** what stops (bot messages, Telegram sign-in, mini app) and what continues (SMS; inbox from V1).
- Bot screens are BOT-01's; the support console row (state, username, date, path, last permanent failure, "Unlink Telegram") is USR-06's.

Channel matrix ([00 §5.2]):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry | Complete (T1, T3) | Complete (BOT-01) | Handoff → bot without a linked chat | None | None |
| Identification | Complete (code, ACC-01; widget for linked holders) | Complete (linked chat) | Complete (launch data, BOT-04) | None | None: staff never link or unlink |
| Link a chat | Complete (token or widget) | Complete (contact, code, token) | Handoff → bot | Notify (codes, link notices) | None |
| Confirm a different Telegram number | Partial: state shown | Complete (code) | Handoff → bot | Notify (the code) | None |
| Sign in from Telegram | Complete (widget) | Complete (chat acts as the account) | Complete | None | None |
| See and end the link | Complete (T3, T5) | Complete (/unlink) | Complete (settings) | Notify (unlink notice) | Assisted by support only (USR-06) |
| Recovery: broken, lapsed, refused | Complete (state, "Connect another Telegram") | Complete (Start, challenge) | Handoff → bot | Notify (ACC-05 challenge) | None |

## 6. Business rules

- **BR-1 What a link is.** A link ties one Telegram user's private chat with the official donor bot (BOT-01 BR-1) to one account: a delivery channel and a sign-in route, never proof of the number. It creates no account (ACC-01 BR-1) and never changes the verified number; a differing Telegram phone replaces it only through ACC-05's phone change ([02 §10.2.4] invariant 4). A `phone_verification.detached` binding does not stop Telegram sign-in.
- **BR-2 One to one.** A Telegram user is `linked` or `broken` on at most one account, an account has at most one such chat, and a chat at most one `pending_confirmation`; of concurrent attempts the first committed wins and the other sees the current state ([02 §1.6] R-4). The staff bot keeps its own link outside this machine (ONB-06, OQ-1).
- **BR-3 Account states** at commit ([02 §10.1]): `active` and `pending_deletion` link and sign in; `suspended` and `banned` reach only the restricted screens; `locked` waits, showing the unlock time; `merged` and `deceased` (V1) never link or sign in, and the reply reveals no state (BOT-01 BR-19, ACC-01 BR-21).
- **BR-4 Proof per path.**

| Path | Proof of the account's number | ACC-05 challenge first when | SMS to the number |
|---|---|---|---|
| Registration in the bot (ACC-01 5.3 B) | As ACC-01 sets (ACC-01 OQ-2) | — | No |
| Bot, existing account, own contact (BOT-01 BR-16, BR-17) | A contact Telegram marks as the sender's own, matching the verified number | The account is not at `identity_level.level_0`, the binding is not `phone_verification.verified`, or another Telegram user's chat is `linked` or `broken` on it | Yes [personal, T] (BOT-01 BR-18) |
| Bot, existing account, code (typed number, or BR-8) | ACC-01 `sign_in` or `telegram_confirmation` code | As above | No |
| Web, signed in (token or widget) | The session with step-up freshness (BR-6) | Another Telegram user's chat is `linked` or `broken` on the account | Only on replacement (BR-5) |

- **BR-5 Replacing and moving.** Replacing the account's `linked` or `broken` chat needs BR-4's challenge; the old chat is told first [personal, T] and the number gets an SMS [personal, T]. A chat linked to account A moves to account B only when B proves its own number under BR-4 ([02 §10.2.4] invariant 5): A's link ends with reason `chat_linked_elsewhere` (CFG-07), A gets an SMS if its binding is `verified`, A's Telegram sessions end and SAF-03 receives the pair as a possible duplicate. T4 warns before a move: "This Telegram is connected to another Bedonor account; connecting it here disconnects it there".
- **BR-6 Web step-up.** Connecting from the web needs a code or PIN inside ACC-05's step-up validity [00 §2.13 Step-up confirmation]; a session opened by a code inside it asks nothing (proposed addition to ACC-05's list, OQ-3).
- **BR-7 Token and reachability.** "Open Telegram" issues a single-use token bound to the account and session, valid `bot.link_token_valid_minutes`, voiding any earlier one (BOT-01 BR-21); the bot's connect screen shows the masked number (ACC-01 BR-2), so a forwarded link can be refused with "This isn't me". A widget link asks Telegram for the bot's permission to write and commits only when Telegram accepts the bot's "Telegram connected" message; otherwise nothing is linked and T4 offers "Open Telegram".
- **BR-8 Different Telegram number.** When a chat whose shared contact differs from an account's verified number asks to link it, the link becomes `pending_confirmation` and ACC-01 sends a `telegram_confirmation` code to the verified number. A correct code within `telegram_link.confirm_window_minutes` links, BR-4's challenge still applying; wrong entries count under ACC-01 BR-7; "Cancel", a newer request or the window's end returns `not_linked`; "Use my Telegram number for Bedonor" runs ACC-05's phone change and links on completion. The shared phone is kept only while pending; the window must exceed `phone_verification.code_validity_minutes`.
- **BR-9 Telegram data.** Widget data counts only with a valid Telegram signature and an authorisation no older than `telegram_login.max_auth_age_seconds` (BOT-04 checks launch data alike); otherwise nobody is signed in, T1 shows its error and a security audit entry is written. Only the Telegram user ID and username are kept, and no phone number is ever taken from the widget.
- **BR-10 Who is signed in.** A Telegram user signs in only the account holding that user's `linked` chat. ACC-05's checks then run as for a code sign-in (lock, challenge for a `dormant` or `marked_foreign` binding, second factor for staff-tier roles, new-device notice), then BR-3, with ACC-01 BR-20's session limits.
- **BR-11 Staff.** The widget appears on donor surfaces only; staff portals keep ACC-01's code route (OQ-2), and no Telegram session reaches a staff screen without the second factor ([00 §4.7 SG-4]).
- **BR-12 No usable link.** A Telegram user without a `linked` chat gets T2, worded identically whether they never had an account, had a deleted one, or are pending or broken; nothing is stored or created.
- **BR-13 The chat acts as the account** in BOT-02 actions (from V1 BOT-03 and BOT-05) under BR-3, BOT-01 BR-5 and ACC-05's step-up; a `broken` chat that writes gets only BR-17's restore.
- **BR-14 Telegram sessions.** Widget and mini-app sessions record their chat, show as "Signed in with Telegram" in ACC-05's device list and end when that chat goes `not_linked`; code sessions are unaffected.
- **BR-15 Default channel.** While `linked`, NTF-01 sends through the bot first with SMS as the fallback; otherwise by SMS and, from V1, the inbox (NTF-04); content per [00 §5.1] and BOT-01 BR-5.
- **BR-16 Break.** A Telegram failure that OPS-02 BR-6 classes `destination_permanent` (bot blocked, chat not found, account deleted) makes `linked → broken` at once; other classes never do. A `verified` binding then becomes `dormant` with reason `telegram_link_broken` [02 §10.2.2]; other binding states are unchanged.
- **BR-17 Restore and clean-up.** Start or a re-link by the same Telegram user restores `broken → linked` only after ACC-05's challenge, whatever the binding state, since a Telegram account can pass on with a reissued number [03 U5]; success also re-verifies a dormant binding, and failure counts toward `phone_verification.max_challenge_failures`. Another chat linked under BR-5 ends the broken link; otherwise it ends after `telegram_link.broken_clear_days` with reason `telegram_link_broken`.
- **BR-18 Unlink by the holder.** T5 (one confirmation, no step-up, since it reduces access) or /unlink (BOT-01 BR-30) gives `linked → not_linked` with reason `unlinked_by_holder`, a last bot message, an SMS to a `verified` binding [personal, T] and the end of Telegram sessions.
- **BR-19 Unlink by support.** `support_agent` unlinks only at the holder's request from the verified number, the linked chat or an authenticated ticket, or on a report that the Telegram account is lost or taken over; a reason (`unlinked_by_holder`, `suspected_number_reissue`, `access_anomaly_investigation`) and the request source are required, the action is recorded as acting on behalf ([00 §4.7 SG-9]) and BR-18's effects follow. Nobody links a chat for someone else.
- **BR-20 Account endings.** `account.deleted` and `account.merged` end the link (reason groups `account_closed`, `duplicate_merged`, [02 §15.2]); suspension and ban leave it unchanged; for `account.deceased` (V1) it stays, delivering nothing and signing in nobody, until `account.archived` ends it (OQ-4).
- **BR-21 Visibility.** The holder sees state, username, date and path; `support_agent` also the last permanent failure; centres and other users never see Telegram identifiers (PRV-02); no screen shows the Telegram account's phone.
- **BR-22 Switch.** `channel.telegram_login_widget_enabled` switched off hides the widget at once; switching it on needs a second `platform_admin` (CFG-05 BR-14, BR-21); links, delivery, token links and the mini app are unaffected.

Parameters keep their values in their home sections ([00 §5.5] RF-2); as co-owner of [02 §17 OI-11], ACC-02 confirms the two `telegram_link` defaults as proposed. New items are feature settings registered in CFG-05 (CFG-05 BR-28).

| Parameter or setting | Default | Who can change | Used in |
|---|---|---|---|
| `telegram_link.confirm_window_minutes`, `telegram_link.broken_clear_days` [02 §16.8] | As [02 §16.8] | `platform_admin`, configuration release with ACC-02 sign-off | BR-8, BR-17 |
| `phone_verification.max_challenge_failures`, `account.max_failed_attempts`, `account.failed_attempts_window_minutes` [02 §16.8] | As [02 §16.8] | ACC-05 | BR-8, BR-17 |
| `phone_verification.code_validity_minutes` (ACC-01, proposed) | As ACC-01 | `platform_admin` | BR-8 |
| `bot.link_token_valid_minutes` (BOT-01 setting) | As BOT-01 | `platform_admin` (CFG-05) | BR-7 |
| `channel.telegram_login_widget_enabled` (proposed setting) | On | `platform_admin` (CFG-05); on needs a second approver | BR-22 |
| `telegram_login.max_auth_age_seconds` (proposed setting) | 300 | `platform_admin` (CFG-05) | BR-9 |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Telegram user ID | Integer from Telegram | Unless `not_linked` | From a bot update, widget or launch data; BR-2 uniqueness | Personal. Never displayed; support search (USR-01), audit; never to centres |
| Telegram username | Text, 5-32 characters | No | Refreshed on every use | Personal. Self (T3), support |
| Link state | Enum: `not_linked`, `pending_confirmation`, `linked`, `broken` | Yes | [02 §10.2.2] | Self, support |
| Link path | Enum: `bot_registration`, `bot_contact`, `bot_code`, `web_token`, `web_widget` | When linked | BR-4 | Self, support, analytics |
| Linked at; state changed at | Date and time, Asia/Tashkent | Yes | System | Self, support |
| End reason | CFG-07 `account_access` code or cascade reason group | When ended | BR-17 to BR-20 | Self in plain words; support |
| Last permanent failure | OPS-02 class, provider code, time | No | BR-16 | Support, OPS-02 |
| Pending confirmation | Chat, account, shared Telegram phone (E.164), start time | While pending | BR-8 | Personal; deleted on leaving the state |
| Link token | Opaque value, account, issuing session, expiry | While live | BR-7 | Deleted when used, voided or expired |
| Session origin | Enum: `telegram_widget`, `mini_app`, with the chat | Telegram sessions | BR-14 | Self (ACC-05 device list) |

Reference data: the official bot handle (CFG-05, CNT-02) and the donor portal domain registered with Telegram for the widget (deployment setting until OPS-03, V1); CFG-07's `account_access` codes; OPS-02's bounce catalogue.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | Widget for a user without a `linked` chat; forged, replayed or stale widget data | T2, nothing stored (BR-12); bad data refused and audited (BR-9) |
| EC-2 | Widget cannot open (in-app browser, blocked pop-ups), Telegram is down, or the bot may not write | Phone route; the token link still works (BR-7) |
| EC-3 | Link token forwarded to a relative | Masked number on the connect screen; "This isn't me"; T3 shows who is connected (BR-7) |
| EC-4 | One chat linked from two accounts at once; a token used twice | First committed wins (BR-2) |
| EC-5 | A household shares one Telegram account; a holder connects a second one | One account per chat; replacement or move with notices (BR-5) |
| EC-6 | Telegram on a second SIM, possibly another account's number | `pending_confirmation` and a code to the account's number (BR-8); the chat moves only if linked elsewhere (BR-5) |
| EC-7 | The account's number no longer receives codes | ACC-05 recovery or phone change, or support (USR-06); nothing links meanwhile |
| EC-8 | Bot blocked, chat not found, Telegram account deleted | `broken`; SMS fallback; a verified binding becomes `dormant` (BR-16) |
| EC-9 | Flood limits, timeouts, an outage; chat history deleted or bot muted | Link stays `linked` (BR-16) |
| EC-10 | Broken link of an account outside +998 with no SMS route | Unreachable until Start: home banner and T3; OPS-02 counts it (ACC-01 BR-25) |
| EC-11 | The Telegram account passed on with a reissued number | Restore and sign-in on a dormant binding need the challenge (BR-17, BR-10); holder or support unlinks; T3 advises two-step verification ([03 U5]) |
| EC-12 | Account `locked`, `suspended`, `banned`, `pending_deletion`, `merged`, `deceased`; a staff-role holder | BR-3; second factor first, no widget on staff portals (BR-11) |
| EC-13 | Phone change through ACC-05; binding `detached` | Link unchanged; Telegram sign-in works (BR-1) |
| EC-14 | The Telegram user of a banned account links a new account | SAF-03 decides under the blocklist (TRS-03 from V1); refusal in ACC-01 BR-12's neutral words |
| EC-15 | A newer request during `pending_confirmation` | Replaces it (BR-8) |
| EC-16 | Chat language differs; username changed or removed | LOC-01 BR-7 asks once, never on restore; username refreshed on use, "Telegram account" when none |
| EC-17 | Region not open for donor registration | Linking and Telegram sign-in unaffected; CFG-06 gates registration only (ACC-01 BR-18) |
| EC-18 | Signed in to account A, the widget confirms a Telegram user linked to B | T4's move warning, then BR-5 |
| EC-19 | Holder passes the phone on | Unlinking ends Telegram sessions (BR-14); PIN lock (ACC-05) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** Linking needs a connection; the BR-8 code arrives by SMS without mobile data; the desk never depends on the link (DNR-01).
- **OL-2 No smartphone.** No Telegram, no link: SMS stays the channel (ACC-01); proxies from V1 (DPR-09).
- **OL-3 Shared phone.** Whoever holds the phone sees the bot chat, whose content stays within BOT-01 BR-5; one account per chat (BR-2); disconnecting ends Telegram sessions.
- **OL-4 Low literacy.** One button per step, Telegram's own confirmation, only the BR-8 code typed; support by phone (USR-06).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP; Telegram's screens follow the Telegram app's language.
- **OL-6 Data cost.** Only T1 and T4 load Telegram's widget; short bot texts replace SMS.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Telegram connected | Any `→ telegram_link.linked` | Holder, in the chat | `personal` | T | Bot | At once; how to disconnect; commits a widget link (BR-7) |
| New Telegram connected | Contact link (BR-4); replacement (BR-5) | Account's number | `personal` | T | SMS | At once; no Telegram name or username; support route |
| Chat being disconnected | Replacement or move (BR-5) | The chat leaving | `personal` | T | Bot | Before the commit |
| Telegram moved to another account | Move (BR-5) | Account A | `personal` | T | SMS to a `verified` binding | At once |
| Confirmation code | BR-8 | Account's verified number | `personal` | T | ACC-01 cascade | [02 §10.2.2] writes `public`; the stricter class applies ([00 §5.1] MS-1, OQ-4) |
| Confirmation lapsed | Window passed (BR-8) | The chat | `public` | T | Bot | "Start again from the menu" |
| Telegram disconnected | BR-18, BR-19 | Holder | `personal` | T | Bot last message; SMS to a `verified` binding | At once; support route |

None is budgeted; [02 §15] cascades override them ([00 §5.1] MS-6); every bot message carries BOT-01's footer. ACC-05 sends the challenge and new-device messages that BR-10, BR-16 and BR-17 trigger.

- **Calls:** ACC-01 (codes `sign_in`, `telegram_confirmation`; masking), ACC-05, BOT-01, BOT-04, NTF-01, NTF-03, LOC-01, SAF-03, PRV-01, PRV-03, CFG-05, CFG-07.
- **Called by:** BOT-01, BOT-02, BOT-04 (who is signed in), NTF-01 (failures, default channel), OPS-02 (link states), USR-06, ACC-06 and USR-02 (cascades), CFG-05 (test sends), ONB-06 (reuses BR-4 to BR-8 for the staff bot); from V1 USR-09, BOT-03, BOT-05.

## 10. Permissions and privacy

- **Who may do what.** Holders act on their own link ([00 §4.1] rule 9); `support_agent` unlinks under BR-19 [00 §4.6 M42]; `platform_admin` keeps the switch and settings [00 §4.6 M51]; `compliance_officer` reads the audit [00 §4.6 M58]. Centre roles have no ACC-02 capability; nobody links for another person ([00 §4.7 SG-9]).
- **Personal data.** Telegram user ID, username, link history, the pending Telegram phone and Telegram session records; no health data.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Link data: Telegram user ID, username, state, history | Ordinary-data consent, Personal Data Law ZRU-547 (2019) Art. 21 (PRV-01) | Platform operator (`OD-14` default) | Telegram (`OD-14` default) |
| Widget data without a link; the pending Telegram phone | Steps taken at the person's own request (ZRU-547 Art. 18 per the research, (unverified), [00 §5.4] LC-6) | Platform operator | Telegram |
| Security records: refused data, failures, audit | Terms of use and the operator's duty to protect accounts, as in ACC-01 (article (unverified)) | Platform operator | None |

- **Transfers abroad.** Telegram processes data outside Uzbekistan; ZRU-547 Art. 27-1 keeps only biometric, genetic and telecom-user data in the country [03 §1]; whether a Telegram user ID is telecom-user data is for legal under `OD-14` (unverified; default reading: no), with ACC-01 OQ-5 on numbers.
- **Retention.** The link record lives with the account; pending phones and tokens go when their state ends; link history follows the audit under PRV-04 (V1); deletion and merge end the link (BR-20).
- **Audit** (PRV-03, [02 §1.6] R-2, with the channel): every transition with path, actor and reason; token issue, use, voiding and expiry; Telegram sign-ins and refusals with the reason; moves naming both accounts; support unlinks with the request source; sessions ended by an unlink; switch changes with the approver.

## 11. Localization and regional notes

- Bedonor's texts are uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); Telegram words its own widget screens in the app's language (unverified until integration).
- Telegram's "uz" maps to uz-Latn and script is never inferred from region [03 §8]; LOC-01 BR-7 settles a differing chat language once.
- Numbers are masked per ACC-01 BR-2 and [00 §5.6] WR-6; SMS notices use GSM-7 Latin unless the holder chose Cyrillic (LOC-01 BR-12, [00 §5.1] MS-4).
- Windows run in Asia/Tashkent and dates are DD.MM.YYYY ([00 §5.6] WR-7); screens leading to Telegram name the official handle against look-alike bots [03 §6].

## 12. Analytics and success metrics

Events, without Telegram IDs, usernames or numbers: `tg_connect_started` (surface, route), `tg_linked` (path, seconds), `tg_link_refused` (token expired, write refused, account state, challenge failed, code failed), `tg_pending_ended` (confirmed, lapsed, cancelled, phone changed), `tg_broken` (failure kind), `tg_restored` (days broken), `tg_cleared`, `tg_unlinked` (holder web, holder bot, support, moved, account ended), `tg_signin` (widget or mini app, outcome, new device, challenge), `tg_signin_no_link`.

KPIs: G1 to G5; SMS per active donor (OPS-02); refused widget data near zero outside attacks; support tickets about Telegram links per 1,000 links.

## 13. Acceptance criteria

```
AC-1 (BR-1, BR-8, EC-6) Given a chat whose shared contact differs from the account's number, when it asks to link the account, then the link is pending_confirmation and a telegram_confirmation code goes to the account's number; the correct code links it and the account number is unchanged.
AC-2 (BR-2, EC-4) Given two accounts linking one chat at once, then one link exists and the other flow sees the current state.
AC-3 (BR-3, EC-12) Given a locked account, then nothing links or signs in and the unlock time shows; given a suspended one, then the chat links and only the restricted screens open; given a merged or (V1) deceased one, then nothing links and no state is revealed.
AC-4 (BR-4) Given a level-0 account, a verified binding and no other chat, then its own matching contact links without a challenge and the number gets an SMS; given level 1, a dormant binding or another user's linked or broken chat, then the ACC-05 challenge comes first and a failure links nothing.
AC-5 (BR-5, EC-5) Given chat C1 linked, when C2 links after the challenge, then C1 is told first, the number gets an SMS and C1's Telegram sessions end.
AC-6 (BR-5, EC-18) Given chat C linked to account A, when account B links C after a code to B's number, then A's link ends with chat_linked_elsewhere, A gets an SMS when verified and SAF-03 receives the pair; on the web the move warning shows first.
AC-7 (BR-6) Given no code or PIN inside ACC-05's step-up validity, when "Connect Telegram" is chosen, then step-up runs first; a session just opened by a code asks nothing.
AC-8 (BR-7, EC-3) Given a token reused, older than bot.link_token_valid_minutes or replaced by a newer one, then nothing links and the expiry message shows; the connect screen shows the masked number; "This isn't me" voids the token.
AC-9 (BR-7, EC-2) Given the widget confirms the person but Telegram refuses the bot's first message, then nothing links and "Open Telegram" is offered; when Telegram accepts it, then the link is linked with path web_widget.
AC-10 (BR-8, EC-7, EC-15) Given pending_confirmation, then the end of telegram_link.confirm_window_minutes gives not_linked and the lapse reply; wrong codes count toward account.max_failed_attempts; a newer request replaces it; a completed phone change to the Telegram number links.
AC-11 (BR-9, EC-1) Given widget data with a bad signature or older than telegram_login.max_auth_age_seconds, then nobody is signed in, T1 shows its error and a security audit entry exists; a successful flow stores only the user ID and username.
AC-12 (BR-10) Given a linked chat, then a widget sign-in on a new device sends ACC-05's new-device notice and the session is listed as "Signed in with Telegram"; with a dormant binding the challenge comes first.
AC-13 (BR-10, BR-12, EC-1) Given a chat pending_confirmation or broken, or once linked to a since deleted account, then neither the widget nor the mini app signs in; the widget shows T2 worded as for a stranger and the mini app hands over to the bot.
AC-14 (BR-11, EC-12) Given an account holding centre_registrar, then a Telegram sign-in asks the second factor first; staff sign-in pages show no Telegram button.
AC-15 (BR-13) Given a linked chat, then BOT-02 actions run as the account under its state; given a broken chat that writes, then only the BR-17 restore answers.
AC-16 (BR-14, BR-18, EC-19) Given two Telegram sessions and one code session, when "Disconnect Telegram" is confirmed, then no step-up is asked, the link is not_linked with unlinked_by_holder, a last bot message and an SMS go out, both Telegram sessions end, the code session continues and the mini app no longer signs in.
AC-17 (BR-15, BR-16, EC-8, EC-9) Given a linked chat, then reminders go by bot; when Telegram reports the bot blocked, then the link is broken, a verified binding becomes dormant with telegram_link_broken and reminders go by SMS; a flood limit, timeout, deleted history or muted bot changes nothing; marked_foreign and detached bindings stay as they are.
AC-18 (BR-17, EC-11) Given a broken link, when the same user presses Start, then the ACC-05 challenge comes first even with a verified binding; success links and verifies the binding; phone_verification.max_challenge_failures failures make a dormant binding marked_foreign while the link stays broken.
AC-19 (BR-17) Given a link broken for telegram_link.broken_clear_days, then not_linked with telegram_link_broken; another chat linked under BR-5 ends it at once.
AC-20 (BR-19) Given a support agent, then unlinking needs a BR-19 reason and the request source, is recorded as acting on behalf, sends the SMS and ends Telegram sessions; the console has no way to link.
AC-21 (BR-20) Given account: pending_deletion → deleted or the duplicate side of a merge, then the link is not_linked; a suspension changes nothing; given account.deceased (V1), then nothing reaches the chat and Telegram sign-in is refused until account.archived.
AC-22 (BR-21, EC-16) Given a user without a username, then T3 shows "Telegram account", date and path and never a Telegram phone; staff donor records show no Telegram data.
AC-23 (BR-22, EC-2) Given channel.telegram_login_widget_enabled switched off, then the widget disappears at once while bot messages, token links and the mini app continue; switching on needs a second platform_admin; a browser that cannot open the widget gets the phone route.
AC-24 (EC-10) Given an account outside +998 and the SMS allowlist whose link breaks, then the home shows "Open the bot and press Start" and OPS-02 counts the account as unreachable.
AC-25 (EC-13, EC-14, EC-16, EC-17) Given a phone change, then the link stays; given a detached binding, then the widget still signs in; given a SAF-03 blocklist refusal, then nothing links and ACC-01 BR-12's wording shows; given a uz-Cyrl account linking from a ru chat, then LOC-01 asks once; given a region closed to donor registration, then existing accounts link and sign in with Telegram.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Is the staff bot's link separate from `telegram_link` (BOT-01 Q4), and may one Telegram user serve two accounts across the two bots? | Separate, owned by ONB-06, reusing BR-4 to BR-8; one Telegram user serves one Bedonor account in both bots | ONB-06 author with the lead product manager (owner of `02-lifecycles`) |
| OQ-2 | Should staff portals offer Telegram as the first sign-in factor? | Not at MVP; revisit at V1 once ACC-05 fixes second-factor forms, never with a second factor sent to the same Telegram account | ACC-05 author with a security review |
| OQ-3 | Add "connecting Telegram from the web" to the step-up actions of [00 §2.13] and [00 §4.7 SG-4]? | Yes (BR-6) | ACC-05 author with the lead product manager |
| OQ-4 | Align [02 §10.2.2]: (a) it ends the link at `account.deceased`, [02 §15.2] keeps it until archiving; (b) it classes the confirmation code `public`, ACC-01 `personal`; (c) only clean-up or a new chat can end a `broken` link | (a) [02 §15.2], as BR-20, keeping a reversal clean; (b) `personal` ([00 §5.1] MS-1); (c) add "holder or support ends it" as a trigger of `broken → not_linked`; until then T3 shows the automatic end date | Lead product manager with the USR-09 author |
| OQ-5 | Should the web offer sign-in confirmed in the bot? | Not at MVP: a forwarded confirmation could sign a stranger's browser in; revisit at V1 with number matching and the device shown | Product with a security review |
| OQ-6 | Alignment of other PRDs | CFG-07 adds `broken → not_linked` (`telegram_link_broken`) to its `account_access` family; BOT-01 adopts the masked number (BR-7), the restore-only reply (BR-13), the challenge before every restore (BR-17) and BR-14's session ends; CFG-05 registers the two settings of section 6 | CFG-07, BOT-01 and CFG-05 authors |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Telegram as processor of link and widget data | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Processor list (PRV-04); widget switch (BR-22) |
| [02 §17 OI-11] | Confirmation window and broken-link clean-up | Section 16.8; the deletion cooling-off checked by legal against the statutory term | ACC-02, ACC-05, ACC-06 with PRA-02, LCY-05 | Parameters, confirmed as proposed |
| ACC-01 OQ-2 | Whether an own +998 contact proves the number at bot registration | A code (ACC-01's recommendation) | Lead product manager | BR-4 follows either answer; linking an existing account by a matching contact follows [02 §10.2.2] regardless |
| [03 U7] | Login Widget and contact sharing as familiar local sign-in | Accepted | Product | Widget switch (BR-22); the phone route always remains |
| [03 U5] | Number reissue and shared phones | Reissue happens | Product | BR-4 challenge conditions, BR-17, EC-11 |
