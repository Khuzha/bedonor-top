# ACC-05 — Account security, recovery and dormant-number protection

| Field | Value |
|---|---|
| Feature ID | ACC-05 |
| Portal | Platform (cross-cutting) |
| Area | Accounts, Identity and Access |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01 |
| Related | ACC-08, ONB-06 and, from V1, DPR-07 depend on this feature; ACC-02, ACC-03, ACC-06, ACC-07, BOT-01, BOT-02, BOT-04, NTF-01, NTF-02, NTF-03, OPS-02, USR-01, USR-02, USR-04, USR-06, SAF-01, SAF-03, DNR-01, DNR-09, ONB-04, OUT-02, PRA-03, PRV-01, PRV-02, PRV-03, CFG-05, CFG-07, LOC-01, LOC-02, RSP-03, DPR-01, LCY-02; V1: ACC-04, NTF-04, SAF-04, USR-09, PRA-05, PRA-06, PRV-04; V2: BOT-06 |

## 1. Summary

ACC-05 keeps a Bedonor account with the person it belongs to once ACC-01 has created it. It owns the rules of the phone binding (`phone_verification` [02 §10.2.1]) and the account lock (`account.locked` [02 §10.1.1]): re-verification of a dormant number [00 §2.13 Dormant number], numbers marked foreign after a "wrong person" or STOP reply [00 §2.13 Number marked foreign], the grace period before an old number is detached, phone change with re-verification and a notice to the old number and the linked Telegram chat, and recovery when the number is lost. It also owns the lockout after failed codes and PINs [00 §2.13 Lockout], the device and session list with remote sign-out [00 §2.13 Sign-in session], new-device notices, the optional PIN lock [00 §2.13 PIN lock], step-up confirmation before sensitive actions and health screens [00 §2.13 Step-up confirmation] and the second factor that every staff-tier role must use [00 §2.13 Second factor] [00 §4.7 SG-4]. The problem is local: Uzbek mobile numbers are reissued after inactivity and households share phones [03 §5] [03 U5], so a one-time code proves only that someone holds a number today, and health data shown on a phone is special data that must stay behind a second proof (Personal Data Law ZRU-547 (2019) Art. 25; Health Law 265-I Art. 45). Reference platforms: the American Red Cross app offers "Keep me signed in" with Face or Touch ID; the Bavarian Red Cross keeps laboratory values behind two-factor authentication; the Japanese Red Cross recovers donor codes by phone number and date of birth; NHS Give Blood relies on a "forgotten details" route; HK Blood and Singapore's HSA force government sign-in again and again and are rated 1.8 and 2.9 stars. Bedonor therefore asks for a second proof only for sensitive actions, unknown devices, doubtful numbers and staff work, never at every launch.

## 2. Goals and non-goals

- **Goals:**
  - Zero `personal` or `health` messages delivered to a number whose binding was `phone_verification.dormant` or `phone_verification.marked_foreign` at send time (OPS-02 BR-19 alerts of that kind).
  - Every staff-tier session confirmed by the second factor before a staff screen opens; zero usable staff-tier assignments without an enrolled second factor.
  - Fewer than 1% of sign-ins end in a lock, and at least 95% of locks end without support.
  - At least 60% of bindings that become dormant are re-verified or replaced within 90 days of the challenge message.
  - Median time from starting a phone change to a working new number under 10 minutes on the immediate path, and at most the hold plus one hour on the protected path.
  - Zero codes, PINs or authenticator secrets visible to any staff member or written to any log.
- **Non-goals** (owner in brackets): registration, the one-time code service, code delivery, the S4 "This number already has a Bedonor account" screen and the session limits of accounts without staff roles before this PRD confirms them (ACC-01); Telegram linking, unlinking and Telegram sign-in (ACC-02, BOT-01, BOT-04); identity levels, PINFL storage and the comparison service (ACC-03); OneID and MyID (ACC-04, V1); deletion, correction and consent withdrawal (ACC-06, PRV-01); access decisions, tiers and refusal wording (ACC-07); invitations, undertakings and the `role_assignment` machine (ACC-08, PRA-03); staff bot screens (ONB-06); the support console screens (USR-06) and the user directory (USR-01); duplicate merges (USR-02); sanctions (USR-04; SAF-04 from V1); throttling, duplicate signals and blocklists (SAF-03); delivery, fallback, quiet hours and the delivery log (NTF-01, CFG-05, OPS-02); preferences and STOP as an opt-out (NTF-02); template texts (NTF-03); the health screens themselves (DPR-01, DPR-02, LCY-02; DPR-07 from V1); staff access recertification and anomaly alerts (PRA-06, V1); SMS keywords and USSD (BOT-06, V2).

## 3. Users and roles

| Actor | What they do in ACC-05 |
|---|---|
| Account holder, any role ([00 §4.1] rule 9) | Re-verifies their number, changes it, recovers the account, sees and ends sessions, sets the PIN and the PIN lock, passes step-up and the new-device check |
| `donor`, `requester` [00 role donor] [00 role requester] | As holders; their own health content opens only behind health protection (BR-28) |
| Staff-tier holders: every Blood Center Portal and Admin Portal role; from V1 `hospital_dept_user` and `regional_coordinator` (ACC-07 BR-6) | Enrol and use the second factor; staff session limits and idle lock (BR-5, BR-33) |
| Partner-tier holders, V1: `org_lead`, `event_volunteer` (ACC-07 BR-6) | Step-up per roster session; no enrolled second factor |
| New holder of the number | Declares the number theirs (ACC-01 BR-11) or replies "wrong person" (BR-18) |
| `centre_admin` [00 role centre_admin] | Confirms the second-factor re-enrolment of a staff member of the centre ([00 §4.6 M38]); suspending an assignment ends that scope's sessions (ONB-04) |
| `support_agent` [00 role support_agent] | Works BR-35's actions in USR-06 ([00 §4.6 M42]); never sees a code, PIN or secret |
| `platform_moderator` [00 role platform_moderator] | Starts a security check while deciding a sanction matter ([00 §4.6 M45]; BR-36) |
| `platform_admin`, `super_admin` | Keep the seeded settings of section 6; confirm second-factor re-enrolment of platform staff ([00 §4.6 M49]) |
| `compliance_officer` [00 role compliance_officer] | Reads the security audit ([00 §4.6 M58]); receives OPS-02 misdirection alerts |
| `system` | Counters, timers, challenge and notices |

Personas: [00 P1], [00 P2], [00 P3], [00 P4], [00 P6], [00 P8], [00 P9], [00 P10].

## 4. User stories

1. As a regular donor on a new phone [00 P2], I want to answer one question I know and carry on, so that a new SIM card does not lock me out.
2. As the new owner of a reissued number, I want to say that the account on it is not mine, so that I stop receiving a stranger's messages.
3. As a mother who shares one phone with her family [00 P4], I want a PIN on Bedonor, so that relatives cannot open my health details.
4. As a student who lost the SIM card but still has Telegram [00 P1], I want to replace my number from the mini app.
5. As a relative who lost the phone used for a request [00 P3], I want to recover the account with my new number and know when it will work.
6. As a donor back from a year abroad, I want to confirm my number, so that my reminders start again.
7. As a donor, I want to see where I am signed in and sign out a lost phone.
8. As a donor, I want to be told when someone signs in to my account on a new device, so that I can act.
9. As a desk registrar on a shared station computer [00 P6], I want my screen to lock when I step away and to open again with my PIN.
10. As a station director [00 P8], I want to confirm in person that a colleague who reset their PIN is who they say before their access returns.
11. As a support agent [00 P10], I want clear checks for unlocking and recovering accounts that never need me to see a code.
12. As a platform administrator [00 P9], I want my access protected by an authenticator app and not only by my phone number.
13. As an attacker who swapped someone's SIM card, I must not get into their account with the code alone (unhappy path).

## 5. How it works

### 5.1 Entry points

| Entry | What it starts |
|---|---|
| Every sign-in: ACC-01 code (web, bot), ACC-02 Login Widget, BOT-04 mini-app launch, Blood Center Portal and Admin Portal sign-in | The ACC-05 checks (BR-1) |
| Settings › "Security" (Xavfsizlik / Безопасность) on the web and in the mini app; the bot's settings hand off to the mini app | S1, S2, the PIN and phone change |
| "Lost your number?" (Raqamingizni yo'qotdingizmi? / Потеряли номер?) on ACC-01 S2; ACC-01 S5 "I already have an account with another number"; the bot's Help › "I lost my number" | Recovery (BR-23, BR-24) |
| Links and buttons in ACC-05 notices: the re-verification challenge, "confirm or replace", the new-device notice, the change notice | Re-verification, phone change, cancel, S2 |
| A catalogue action or a health screen (BR-27, BR-28); a staff portal sign-in, idle lock or staff-bot action; ACC-08 acceptance | Step-up, health protection, the second factor and its enrolment |
| Inbound signals: SMS replies passed by NTF-01 (NTF-01 BR-31); `telegram_link: linked → broken` from ACC-02 (ACC-02 BR-16); OPS-02 bounce Tasks and DNR-09 "Wrong person" entries reaching USR-06 | Binding transitions (BR-12, BR-15, BR-18) |
| `system`: the daily dormancy run at 00:00 Asia/Tashkent; grace-period, hold and lock timers | BR-12, BR-17, BR-22, BR-3 |

### 5.2 Main flow

**A. Signing in, any route** (ACC-01 has already proved the number, or ACC-02 or BOT-04 the linked chat):

1. The account state is read as ACC-01 BR-21 sets; `account.locked` shows S7 and nothing opens (BR-3).
2. A binding in `phone_verification.dormant` or `phone_verification.marked_foreign` runs the re-verification challenge (flows C and D) before anything opens; an account with a detached binding or none opens with the "Add a phone number" prompt.
3. On the code route, a device the account does not know (BR-6) runs the new-device check (BR-8): after ACC-01's S4 "Continue to my account", S3 asks the first available item of BR-10 (the PIN, the last four PINFL digits or the date of birth). The Telegram route skips this step while the binding is `verified`.
4. A pending security check (BR-36) asks the same even on a known device.
5. On a staff portal the second factor is asked (BR-33).
6. The new-device notice goes out before the session opens (BR-9); the session opens with the limits of BR-5; the device joins S2; the binding records activity (BR-11).

**B. Changing the number, signed in** (S5):

1. The holder opens Security › "Change number" (Raqamni o'zgartirish / Изменить номер).
2. S5 asks "Do you still have +998 90 *** ** 67?". "Yes": a `phone_change` code goes to the current number (ACC-01 BR-5), plus the knowledge check when the binding is `dormant`; this is the immediate path (BR-19). "No": the PIN, or the knowledge check when no PIN is set; this is the protected path, unless the binding is already `marked_foreign` or the account has no binding, which makes it immediate.
3. The holder enters the new number; ACC-01 BR-2 to BR-4 validate it and a `phone_change` code goes to it; BR-20 checks that it is free.
4. Immediate path: in one operation the old binding becomes `detached` with reason `replaced` and the new one `verified` (BR-21); S5 shows "Your number is now +998 93 *** ** 12".
5. Protected path: S5 shows the effective time, `phone_verification.change_hold_hours` later, with "Cancel"; the old number and the linked chat are told (BR-22); at the effective time the change completes as in step 4.
6. The notices of section 9 go out; Telegram stays linked, the identity level is unchanged and staff assignments stay with the account (BR-21).

### 5.3 Alternative flows

- **C. Re-verifying a dormant number.** Code route: ACC-01 S4 "Continue to my account", then S3's knowledge check; success gives `phone_verification: dormant → verified` (BR-13). Telegram route (widget, mini app): S3 asks "Is +998 90 *** ** 67 still your number?"; "Yes" sends a `dormant_challenge` code and asks the knowledge check; "No, I no longer have it" asks the knowledge check, records the holder's report (BR-15) and opens "Add a new number". Bot: the code and the answers are typed in the chat and the bot deletes the answers; the PIN is entered only in the mini app (BR-13).
- **D. Number marked foreign.** A "wrong person" reply, STOP to the challenge, a new holder's declaration (ACC-01 BR-11), the holder's report or failed challenges mark the number foreign (BR-15). The linked chat gets "confirm or replace" with "It is still mine" (flow C within `phone_verification.detach_grace_days`, BR-16) and "Add a new number" (flow B, immediate after the knowledge check or PIN). Without an answer the number is detached at the end of the grace period (BR-17).
- **E. Recovery without the old number** (S6): a code proves the new number; the person enters the old number, the date of birth and, if added, the last four PINFL digits; a match starts a protected change and shows its effective time, and every failure shows the same wording (BR-24).
- **F. Support.** Unlock, sign-out, number reports, recovery approval, security checks and sole-administrator re-enrolment, each with the identity check of BR-35, inside USR-06; the person always proves a new number with their own code.
- **G. Step-up and health protection.** A catalogue action (BR-27) or a health screen (BR-28) asks for the PIN or a `step_up` code unless a step-up younger than `account.step_up_validity_minutes` exists on the session; code-only actions always ask for a fresh code.
- **H. PIN and PIN lock.** Set with a fresh code (BR-29); with "Ask for my PIN when Bedonor opens" on, the mini app and the web portal open behind the PIN pad (BR-30); "Forgot PIN?" resets it with a code and the knowledge check (BR-31).
- **I. Staff second factor.** Enrolment at ACC-08 acceptance; code then PIN, or code then authenticator code for the roles BR-33 lists; idle lock with the PIN; a reset blocks staff-tier assignments until a colleague confirms (BR-34).
- **J. Locked account.** Existing sessions continue; S7 shows the unlock time after a correct code; support may unlock after an identity check (BR-3, BR-4).

### 5.4 States and transitions

ACC-05 owns the phone rules of `phone_verification` [02 §10.2.1] and the lock transitions of `account` [02 §10.1]; it adds no state or transition ([00 §5.5] RF-3). Reason codes come from CFG-07's `account_access` family.

| State or transition | Meaning here | Who/what triggers | Side effects |
|---|---|---|---|
| `phone_verification.verified` (new binding) | Created by ACC-01 at registration and by a completed phone change (BR-21) | `system` after codes | Activity recorded (BR-11) |
| `phone_verification: verified → dormant` | `no_activity` after `phone_verification.dormancy_months`; `telegram_link_broken` (ACC-02 BR-16); `suspected_number_reissue` recorded by support (BR-12) | `system`, `support_agent` | Non-public content waits (NTF-01 BR-10); one challenge message [public, T]; staff see "Number not recently confirmed" |
| `phone_verification: dormant → verified` | Re-verification passed (BR-13) or confirmed by support (BR-25) | Holder, `support_agent` | Waiting messages re-checked; banner removed |
| `phone_verification: verified → marked_foreign`; `dormant → marked_foreign` | `wrong_person_reply`; `number_no_longer_holders` (new holder's declaration, holder's report); `suspected_number_reissue` after `phone_verification.max_challenge_failures` (dormant only) (BR-15) | New holder of the number, holder, `system`, `support_agent` | SMS and voice to the number suspended; Notify holder "confirm or replace" [personal, T]; grace period starts |
| `phone_verification: marked_foreign → verified` | Mistaken report undone within the grace period (BR-16) | Holder | As re-verification |
| `phone_verification: → detached` | `replaced` (BR-21); end of the grace period (BR-17), keeping the foreign reason; account endings (`account_closed`, `duplicate_merged`, [02 §15.2]) | `system`, holder | Number free (ACC-01 BR-10); "Add a number" prompt when no binding is left |
| `account: active → locked` | `account.max_failed_attempts` failed attempts within `account.failed_attempts_window_minutes` (BR-2) | `system` | Notify holder [personal, T]; SAF-03 signal |
| `account: locked → active` | Lock ended, or support unlock after an identity check (BR-4) | `system`, `support_agent` | Counter reset |

ACC-05 reads `account.suspended`, `account.banned`, `account.pending_deletion`, `account.merged`, `account.deceased` (V1) and `account.deleted` (BR-1, BR-12, BR-22); `telegram_link.linked`, `broken` and `not_linked` [02 §10.2.2] (BR-9, BR-13); `identity_level` and `identity_level.under_review` [02 §8.4] (BR-10, BR-24); and `role_assignment` [02 §10.3], whose `active → blocked` and `blocked → active` ACC-08 performs on ACC-05's second-factor events (BR-33, BR-34). Phone change requests, recovery attempts and sessions are transient records with attribute values, not lifecycles (OQ-13).

### 5.5 Screens and key UI elements

- **S1 Security** (Xavfsizlik / Безопасность). The masked number with its status: "Confirmed", "Please confirm this number", "Reported as not yours: add a new number by DATE" or "No number"; "Change number"; "I no longer have this number" (BR-15); the PIN row ("Set a PIN" (PIN-kod o'rnatish / Установить PIN-код), "Change PIN", "Remove PIN") and the switch "Ask for my PIN when Bedonor opens"; "Devices and sessions"; for staff-tier holders "Second factor" with its forms and "Reset"; the Telegram row links to ACC-02's T3. A pending change shows its banner with "Cancel".
- **S2 Devices and sessions.** One row per session: device label ("Chrome, Android", "Telegram mini app, iPhone"), route ("Code", "Signed in with Telegram", ACC-02 BR-14), portal, first sign-in, last active and approximate country; "This device"; "Sign out" per row and "Sign out all other devices" (Boshqa barcha qurilmalardan chiqish / Выйти на всех других устройствах). Sessions ended within `account.session_history_days` are greyed with how they ended. Empty state: "Only this device is signed in".
- **S3 Confirm it's you** (Bu siz ekanligingizni tasdiqlang / Подтвердите, что это вы). Why it is asked ("You are signing in on a new device", "Please confirm your number", "Confirm to continue"), one item at a time (PIN pad; "Last four digits of your PINFL"; date of birth in three fields DD.MM.YYYY), "Use another way", and on number challenges "This number is new to me". Errors: "Not correct"; before the last allowed try, "One more wrong answer will pause sign-in". When no item exists: "We cannot confirm this account here" with "Sign in with Telegram" (when linked) and the support route.
- **S4 PIN pad.** Digits only, no characters echoed, "Forgot PIN?"; biometric button from V1; nothing of the account visible behind it.
- **S5 Change number.** The question about the current number, the step-up, ACC-01's number and code screens for the new number, then the outcome: immediate ("Your number is now...") or held ("Your new number will work from DD.MM.YYYY HH:MM. We told your old number and Telegram. Cancel"). Refusals: number in use (BR-20), a change already under way, the interim limit (BR-38).
- **S6 Lost your number?** Step 1: the new number and its code (ACC-01 S2 and S3). Step 2: the old number, the date of birth and the optional "Last four digits of your PINFL, if you added it". Step 3: the result with a reference ("PC-" and 8 characters) and the support route, worded identically for every kind of failure.
- **S7 Sign-in paused** (Kirish vaqtincha to'xtatildi / Вход временно приостановлен). The unlock time, "Your open bookings and messages are not affected" and the support route; shown only after a correct code or a Telegram confirmation (ACC-01 BR-7, BR-21).
- **S8 Staff second factor** (Blood Center Portal, Admin Portal). Enrolment (set or confirm the PIN; for BR-33's roles, the authenticator QR code and its first code); the sign-in prompt; the idle lock screen with the holder's name, the PIN pad and "Sign out"; after a reset, "Waiting for your administrator to confirm it is you".
- **Banners.** "Confirm your number to keep receiving messages" (dormant); the "confirm or replace" banner (marked foreign); "Add a phone number" (none); the pending change; "Set a PIN to skip codes next time" after a step-up by code.

Channel matrix ([00 §5.2]; ACC-05 is a PLT feature used on every donor surface):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: settings, notices, "Lost your number?" | Complete | Complete (Help, notice buttons); Handoff → mini app for settings | Complete | Notify (challenge, lock and change notices) | None: staff point to support |
| Identification | Complete (code, ACC-01; widget, ACC-02) | Complete (linked chat) | Complete (launch data, BOT-04) | None | None |
| Re-verify a dormant or foreign number | Complete | Complete (code and answers typed, answers deleted); PIN → Handoff → mini app | Complete | Notify (challenge); reply "wrong person" or STOP where replies work (BR-18); keywords and USSD from V2 (BOT-06) | None (OQ-2) |
| Say "not my number" | Complete (ACC-01 S4; S1) | Complete (BOT-01 BR-24) | Complete | Partial: replies where the gateway allows (BR-18) | Assisted: "Wrong person" in the contact log opens a support ticket (DNR-09) |
| See and end sessions | Complete (S2); Assisted by support chat or phone (USR-06) | Handoff → mini app | Complete | None | None |
| PIN, PIN lock and step-up | Complete | Handoff → mini app (never a PIN in chat) | Complete | Notify (codes; PIN changed) | None |
| Change number | Complete | Handoff → mini app | Complete | Notify (codes, change notices) | None |
| Recovery when a step fails: lost number, lock | Complete (S6, S7); Assisted by support chat or phone (USR-06) | Handoff → mini app (Help › "I lost my number" opens S6) | Complete | Notify (recovery result) | None: staff never act on accounts ([00 §4.7 SG-9]) |

## 6. Business rules

**Sign-in, lock and sessions**

- **BR-1 ACC-05 checks.** At every sign-in, by an ACC-01 code, the ACC-02 widget or a BOT-04 launch, on donor surfaces and staff portals, these checks run in order before a session opens, and a failed one opens nothing: (1) the account state as ACC-01 BR-21 reads it, `account.locked` showing S7 (BR-3); (2) a `dormant` or `marked_foreign` binding: the re-verification challenge (BR-13), or on the Telegram route the choices of flows C and D; an account with a `detached` binding or none opens with the "Add a phone number" prompt (ACC-01 BR-1); (3) an unknown device: the new-device check (BR-8); (4) a pending security check (BR-36); (5) on a staff portal, the second factor (BR-33). Each check reads the state when it commits ([02 §1.6] R-4). While the binding is `dormant` or `marked_foreign`, the bot answers account actions from the linked chat with the re-verification invitation (ACC-02 BR-13).
- **BR-2 Failed attempts.** These are failed sign-in attempts of an account: wrong codes on its number (ACC-01 BR-7); wrong PINs at the PIN lock, step-up, the idle lock or the second factor; wrong authenticator codes; and wrong knowledge-check answers (BR-10) in any ACC-05 flow, recovery included (BR-24). They are counted per account over `account.failed_attempts_window_minutes`; at `account.max_failed_attempts` the account goes `account: active → locked` [02 §10.1.1]. A successful sign-in or an unlock resets the count; platform failures never count (ACC-01 BR-6).
- **BR-3 Lock.** A lock lasts `account.lockout_minutes`, doubled for each further lock within 24 hours and never longer than `account.lockout_max_hours`. While it lasts, new sign-ins by every route, step-up, PIN unlock, the second factor and recovery matches (BR-24) are refused; open sessions, commitments and messages continue ([02 §10.1.1]), but a screen already behind the PIN pad or the staff idle lock stays closed. Before a correct code nothing reveals the lock (ACC-01 BR-7); after one, S7 shows the unlock time.
- **BR-4 Unlock and lock notice.** `account: locked → active` happens when the lock time ends or when `support_agent` unlocks after the check of BR-35; a code never unlocks. On entry to `locked`, Notify holder [personal, T] once per lock on the linked chat and a `verified` number: sign-in is paused until HH:MM, bookings and messages are unaffected, "If this was not you, nobody got in; never share your codes", and the support route. Every lock and unlock goes to SAF-03 with the device and network signals of the failed attempts.
- **BR-5 Session limits.** (a) Donor surfaces (web portal, mini app), every account: a session ends after `account.session_idle_days` without use or `account.session_max_days` in all, which ACC-05 confirms as ACC-01 BR-20 proposed; when the browser or mini app closes if "This is a shared device" was ticked; for Telegram sessions when the chat goes `not_linked` (ACC-02 BR-14); on sign-out; and in the cascades of [02 §15.2]. (b) Blood Center Portal and Admin Portal: a session lasts at most `account.staff_session_max_hours` and ends when the browser closes; after `account.staff_idle_lock_minutes` without activity the screen hides its content behind the idle lock until the PIN is entered (BR-33). (c) Partner-tier roster sessions (V1) follow ACC-07 BR-6 and DRV-08.
- **BR-6 Devices.** A device is a browser or Telegram app instance that Bedonor recognises by a random marker stored on it at the first sign-in; ACC-05 does no other fingerprinting (SAF-03 owns device signals). A device is known to an account while it is listed in S2; it leaves the list when its session is signed out from S2 or by support, when its browser data is cleared, or after `account.known_device_days` without a sign-in. S2 keeps ended sessions for `account.session_history_days`; the country shown is derived from the network address and labelled approximate. Device lists never move between accounts: after a merge the survivor treats the devices as new (USR-02 BR-27).
- **BR-7 Remote sign-out.** The holder ends any session in S2, or all others with "Sign out all other devices", with one confirmation and no step-up, since it only reduces access. The sessions end at once, their devices are forgotten and anything they try to commit afterwards is refused ([02 §1.6] R-4). Telegram stays linked; the confirmation reminds the holder to disconnect Telegram (ACC-02 BR-18) if someone else uses it. For a staff-tier holder, "Sign out all other devices" also makes ONB-06 stop serving the staff bot until the second factor is confirmed again. Suspending or revoking a staff assignment ends the sessions of its scope (ONB-04, [02 §10.3.1]); support ends sessions under BR-35.
- **BR-8 New-device check.** A sign-in by code from a device the account does not know shows ACC-01 S4; "Continue to my account" then asks the knowledge check (BR-10) before the session opens. A staff-portal sign-in uses the second factor instead (BR-33). A Telegram-route sign-in from an unknown device asks nothing more while the binding is `verified`, because the linked chat identifies the holder. An account that holds no item of BR-10 passes with S4 and the notice; it holds no health data, since a donor profile needs a date of birth (DPR-01), and S1 suggests a PIN. Failures count under BR-2; when a `verified` binding collects `phone_verification.max_challenge_failures` failed new-device checks within one `account.failed_attempts_window_minutes`, a "Possible reissue" Task enters the support queue (USR-06; BR-35).
- **BR-9 New-device notice.** When a session opens on a device the account did not know, Notify holder [personal, T] before the session opens (ACC-01 AC-18): on the linked chat for a code sign-in; by SMS to a `verified` number for a Telegram-route sign-in or when no chat is linked; inbox from V1 (NTF-04). It names the device label, route, time and approximate country, links to S2 ("Not you? Sign it out") behind sign-in and gives the support route. It is not sent for the first device of a new account or for the device that completed a recovery.
- **BR-10 Knowledge check** (OQ-1). One item the holder knows, the strongest the account holds first and the others under "Use another way": (1) the PIN (BR-29); (2) the last four digits of the PINFL, at `identity_level.level_1` or above and not `identity_level.under_review` (ACC-03); (3) the date of birth held for the account (DPR-01, or ACC-01's declared value before a donor profile exists). Answers are compared without disclosure (ACC-03 BR-24 for the PINFL) and never stored or logged. In the bot the answer is typed and the bot deletes the message after reading it; the PIN is entered only on S4 in the mini app or on the web, so a chat that is not yet linked (BOT-01 BR-17, ACC-02 BR-17) is offered only the typed items. Each wrong answer counts under BR-2 and, on a `dormant` binding, under BR-14. An account holding no item gets "We cannot confirm this account here" with the Telegram route when a chat is linked and the support route (BR-25).

**Phone binding**

- **BR-11 Activity.** A binding's activity is a correct one-time code on its number for any purpose; a completed sign-in of the account by any route; use of a signed-in web or mini-app session; a button or command from the linked chat; and its creation by registration, re-verification or phone change. Delivered messages, SMS keywords and USSD sessions (BOT-06 BR-29) and staff actions on the person's record are not activity. Proposed (OQ-2): a desk check-in at which the person confirms the number to the registrar (DNR-01) counts for a `verified` binding. Only the latest activity time is kept.
- **BR-12 Becoming dormant.** (a) The daily run at 00:00 Asia/Tashkent moves `verified` bindings whose latest activity is older than `phone_verification.dormancy_months`, counted per [01 §1.4] R-DATE-03, to `dormant` with reason `no_activity`; ACC-02 BR-16 moves them with `telegram_link_broken`; `support_agent` records `suspected_number_reissue` (BR-35) ([02 §10.2.1]). (b) NTF-01 BR-10 then holds `personal` and `health` messages (reason `binding_unverified`) and budgeted messages stop; S1 and the home show the banner; DNR-09 and OUT-02's call lists show "Number not recently confirmed"; open sessions continue, but step-up by code waits for re-verification (BR-26). (c) One re-verification challenge [public, T], flagged `security_notice` (NTF-01 BR-11), goes to the number and to a `linked` chat after quiet hours end (CFG-05): "This number receives Bedonor messages. If it is yours, sign in at LINK to keep them coming." plus the BR-18 reply line; it names no person and nothing about donations. (d) The run skips accounts in `deleted`, `merged`, `archived` and, from V1, `deceased`; the message goes only to accounts in `active` or `locked`, other accounts' bindings changing silently.
- **BR-13 Re-verification.** `phone_verification: dormant → verified` happens when, in one flow, the person proves the number with a fresh code (the ACC-01 `sign_in` code that started the flow, or a `dormant_challenge` code) and passes the knowledge check. On the Telegram route the holder first answers "Is +998 90 *** ** 67 still your number?"; the knowledge check is never skipped on a `dormant` binding, because a Telegram account can pass on with a reissued number [03 U5]. Success counts as activity, releases waiting messages (NTF-01 BR-10), resets the challenge count and opens the session. "This number is new to me" on S3 or ACC-01 S4 leads to BR-15. When BOT-01 BR-17 or ACC-02 BR-17 asks for "the ACC-05 challenge" before linking or restoring a chat, it is the knowledge check, preceded by a `dormant_challenge` code when the binding is `dormant`; a pass on a `dormant` binding also re-verifies it.
- **BR-14 Challenge failures.** Each wrong knowledge-check answer on a `dormant` binding counts toward `phone_verification.max_challenge_failures`, whatever the channel (web, bot, mini app; USSD from V2, BOT-06 BR-27); at the maximum the binding goes `dormant → marked_foreign` with reason `suspected_number_reissue`. The count resets after a pass.
- **BR-15 Marked foreign.** (a) Triggers and reasons ([02 §10.2.1]): a "wrong person" reply, or STOP to the challenge (BR-18): `wrong_person_reply`; a new holder's declaration on ACC-01 S4 or in the bot (BOT-01 BR-24): `number_no_longer_holders`; the holder's own report, in S1's "I no longer have this number" (Bu raqam endi menda emas / Этот номер больше не мой) after the PIN or knowledge check, on the Telegram route of flow C, or recorded by support: `number_no_longer_holders` (the in-app report is a proposed reading, OQ-3); failed challenges (BR-14): `suspected_number_reissue`. (b) Effects: nothing goes by SMS or voice to the number (NTF-01 BR-10); Notify holder "confirm or replace" [personal, T], flagged `security_notice`, on the linked chat with the buttons "It is still mine" and "Add a new number" and as an in-app banner (inbox from V1), never on the number, stating the free date, `phone_verification.detach_grace_days` after entry; staff see "Number not recently confirmed"; OPS-02 lists the number (OPS-02 BR-18) and checks for misdirection (OPS-02 BR-19); a new holder's "Tell me when it is free" request stays with ACC-01 BR-11.
- **BR-16 Restoring a number marked foreign.** Before the free date, `phone_verification: marked_foreign → verified` happens when the holder proves the number with a fresh code and passes the knowledge check, from S1's "It is still mine", the chat button or a code sign-in through S4. A new holder's notice request then lapses (ACC-01 BR-11). After the free date the number can only be added again as a new number (BR-20).
- **BR-17 Detached.** `phone_verification: marked_foreign → detached` happens at 00:00 Asia/Tashkent on the free date, keeping the foreign reason; `→ detached` happens with `replaced` when a change completes (BR-21) and with `account_closed` or `duplicate_merged` in the cascades of [02 §15.2]. The number is then free (ACC-01 BR-10) and the new holder who asked is told (ACC-01 BR-11); staff call lists drop it. An account left without a binding keeps its state and Telegram sign-in (ACC-01 BR-1) and gets "Add a phone number" [personal, T], flagged `security_notice`, on the linked chat and in-app; without a chat it recovers only through S6 or support.
- **BR-18 SMS replies.** Where a gateway offers a reply route (NTF-01 BR-31, NTF-01 OQ-5): (a) "0" in reply to the challenge, or a seeded "wrong person" word in uz-Latn, uz-Cyrl or ru (CFG-05), from a number whose binding is `verified` or `dormant`, gives `→ marked_foreign` with `wrong_person_reply` and one answer [public, T], "Thank you. We will stop messages to this number"; (b) STOP from a `dormant` binding is the STOP reply to the challenge and does the same; STOP from a `verified` binding is only NTF-02's opt-out; (c) replies from a `marked_foreign` or `detached` binding, or after re-verification, change nothing; (d) one reply is enough at MVP, the grace period undoing a mistake (BR-16, OQ-11). Without a reply route the challenge ends "If it is not yours, ignore this message"; with one, "If it is not yours, reply 0".

**Phone change and recovery**

- **BR-19 Change paths.** (a) Immediate: the holder proves the current number with a fresh `phone_change` code, with the knowledge check when that binding is `dormant` (it is re-verified first, then replaced); or the current binding is `marked_foreign` or the account has none and the holder passes the PIN or, without a PIN, the knowledge check. (b) Protected: the current binding is `verified` or `dormant` and the holder does not prove it (PIN or knowledge check only, typically from a Telegram session); every recovery through S6 (BR-24) and every support-approved change (BR-25) is protected too, and completes `phone_verification.change_hold_hours` after the request is complete (BR-22; OQ-4). (c) In both paths the new number is proved with its own `phone_change` code (ACC-01 BR-5), and the holder enters every code personally.
- **BR-20 The new number.** It passes ACC-01 BR-2 to BR-4 (no landline, no +888 range, outside +998 only by Telegram-linked verification), differs from the current number and is free under ACC-01 BR-10, except that the number of an account merged into this one less than `account.merge_reversal_days` ago may be taken by the surviving account (USR-02 BR-28). A number bound to another account in `verified`, `dormant` or `marked_foreign` is refused after its code with three choices: "Sign in to that account", "Ask support to merge my accounts" (USR-02) and "This number is new to me" (ACC-01 BR-11), after which the change can start again on the free date. A number reserved by another account's hold is refused with that hold's end date (BR-22).
- **BR-21 Completing a change.** In one operation the old binding goes `→ detached` with reason `replaced` and the new binding is created `verified` with method `phone_change` ([02 §10.2.4] invariant 3). The Telegram link (ACC-02 BR-1), the identity level ([02 §8.4.2] invariant 7), masked relay threads (SAF-01), open commitments, sessions and role assignments are unchanged; messages waiting under NTF-01 BR-10 are re-checked. ONB-04 BR-22 tells the centre administrators of a staff-tier holder, without either number; SAF-03 receives the change with the device; USR-01 lists the old number as a former number. When ACC-02 BR-8's "Use my Telegram number for Bedonor" started the change, the waiting chat links on completion and a previously linked chat is told first. For a `banned` account the change is allowed as a correction of personal data, and SAF-03 adds the new number to the ban's blocklist entries ([02 §10.1.1]).
- **BR-22 The hold.** (a) During `phone_verification.change_hold_hours`, every signed-in session of the account shows the banner with "Cancel"; the linked chat gets the change notice with a "Cancel" button; the old number gets it only if its binding was `verified` when the request started, and never learns the new number; the new number is told the effective date and time. (b) "Cancel" from a session of the account, the chat button or support after BR-35's check ends the request, and the new number is told. A holder who still has the old number reaches "Cancel" by signing in with it (BR-1). (c) Nothing shortens a hold, and only one change can be under way: another is refused until the first ends. (d) The new number is reserved: ACC-01 refuses it for registration or another change after a correct code, naming the end date (OQ-10). (e) The request ends without effect when the account enters `pending_deletion`, `deleted`, `merged` or, from V1, `deceased`; it continues if the old binding changes state meanwhile.
- **BR-23 Recovery routes.** S6, the bot's Help and support offer, in this order: (1) "I still have my number": a code sign-in (ACC-01) with BR-1's checks; (2) "I have Telegram": a Telegram sign-in (ACC-02), then a change (BR-19); (3) "I have neither": S6 (BR-24), for accounts holding a date of birth; (4) support (BR-25) for everything else; accounts under `identity_level.under_review` go to support, which involves USR-02.
- **BR-24 Recovery without the old number.** (a) The person first proves the new number with a `recovery` code (ACC-01), then enters the old number, the date of birth and, optionally, the last four PINFL digits. (b) It matches when the old number identifies one account through a binding that is not `detached` or, for an account with no binding, its last detached binding; the account is `active`, `suspended`, `banned` or `pending_deletion`, not `locked` and not `identity_level.under_review`; the date of birth matches; and, when the account holds a PINFL, the four digits are given and match (ACC-03 BR-24). (c) S6 shows the result, which is also sent by SMS to the new number when SMS reaches it: either "Your number change is under way and takes effect on DATE" (a match, which starts a protected change, BR-22) or "We could not match these details. Contact support with reference R", worded identically for no account, a mismatch and a locked account. (d) A mismatch on an existing account counts under BR-2; SAF-03 throttles attempts per new number, device and network (BR-38), and after `phone_verification.max_challenge_failures` failed attempts from one new number S6 offers only support. (e) An account holding neither a date of birth nor a PINFL never matches; its holder uses support.
- **BR-25 Support-assisted recovery and re-verification.** Support never starts a change, proves a number or relays a code. A person whose S6 attempt or re-verification cannot succeed (BR-10, BR-24) leaves it as a request with a reference, which waits `phone_verification.recovery_request_valid_days`. `support_agent` finds it in USR-06, runs BR-35's check and approves it with a reason, which starts the hold of a change (BR-22) or performs `phone_verification: dormant → verified` for a re-verification in which the person entered a fresh code; or refuses it. The person is told on the number they proved [personal, T].

**Step-up, health protection and PIN**

- **BR-26 Step-up.** (a) Methods: the PIN; a fresh `step_up` code to a `verified` number through ACC-01's cascade; for staff-tier holders also an authenticator code. No `step_up` code goes to a binding that is not `verified`; the holder then uses the PIN or sees "Confirm your number first" (BR-13) or "Add a phone number first", except when adding or changing the number (BR-19). (b) A step-up lasts `account.step_up_validity_minutes` on the session where it was made; a sign-in by code and a PIN unlock count as step-ups at their time (ACC-02 BR-6); a Telegram-route sign-in does not. (c) Code-only actions (BR-27) need a fresh code even within the validity and even when a PIN is set. (d) While the account is `locked`, step-up is refused (BR-3). (e) A step-up asked from the bot opens S4 or a code field in the mini app; a PIN is never typed in a chat. (f) Each step-up is audited with the action it allowed.
- **BR-27 Step-up catalogue.** The seeded catalogue lists every action that asks for step-up ([00 §2.13 Step-up confirmation]; [00 §4.7 SG-4]); owner PRDs add actions by naming them here through a configuration release (section 6 settings), and actions not listed never ask.

| Action | Owner | Accepts |
|---|---|---|
| Opening own `health` content: deferral details, group and its confirmation level, results, reactions | DPR-01, DPR-02, LCY-01, LCY-02; DPR-07 (V1) | PIN or code (BR-28) |
| Pledging; revealing a contact | RSP-03, SAF-01 | PIN or code |
| Requesting deletion | ACC-06 | PIN or code |
| Changing the number; reporting "I no longer have this number" | ACC-05 | BR-19; PIN or knowledge check for the report |
| Setting a PIN; switching the PIN lock off; removing the PIN | ACC-05 | Code to set; PIN to switch off or remove |
| Connecting Telegram from the web | ACC-02 BR-6 | PIN or code (OQ-7) |
| Accepting a text with legal effect: an undertaking, the platform terms as signatory, a consent the owner records by tap | PRA-03 BR-11, ONB-01, GMA-04 | Code only |
| Restoring a hidden public list entry ("Show me again") | GMA-03, PUB-09 | PIN or code |
| Staff approvals and protective solo actions: four-eyes approvals, kill switches, outreach approval and sending, centre values, grant submissions | ACC-07 BR-21, BR-22; OUT-01; ONB-05; USR-03 | PIN, authenticator code or code |
| Partner-tier roster access, per roster session and device (V1) | ACC-07 BR-6; DRV-08 | PIN or code |

- **BR-28 Health protection.** Content that its owner classes `health` [00 §5.1] opens on donor surfaces only while the session holds a step-up younger than `account.step_up_validity_minutes`; every action on a health screen renews the window, and leaving the screen or idling past the window hides the content until the next step-up. Health content never shows behind S4, in previews or in the bot ([00 §5.1] MS-4). Staff screens rely on the staff session's second factor and idle lock instead (BR-33). This implements [00 §2.12 Health data] and the second factor that [00 §4.6 M08] requires for DPR-07 (V1).
- **BR-29 PIN.** One PIN per account, `account.pin_length` digits, entered only on S4. It is refused when all digits are equal, when it is an ascending or descending run, or when it equals the account's date of birth as DDMMYY. Setting it needs a fresh code; changing it needs the current PIN; removing it needs the current PIN and is impossible while the account holds a staff-tier assignment. It is never shown, sent, stored readably or logged, and nobody, support and administrators included, can see, set or reset it for the holder ([00 §4.7 SG-9]). Setting, changing, resetting or removing it: Notify holder [personal, T] on the linked chat and a `verified` number.
- **BR-30 PIN lock.** The switch "Ask for my PIN when Bedonor opens" (Bedonor ochilganda PIN-kod so'ralsin / Запрашивать PIN-код при открытии Bedonor), off by default, needs a PIN and applies on every device to the web portal and the mini app: S4 appears at each mini-app launch and when a web page is opened or brought back after `account.pin_lock_idle_minutes` without activity, with nothing of the account behind it. It does not cover the bot chat or message previews, whose content follows [00 §5.1] ([00 §5.2] OL-3). S1 offers the switch after a step-up by code, after a new-device sign-in and to accounts holding health data; it is never forced on donors.
- **BR-31 Forgotten PIN.** "Forgot PIN?" asks a fresh code to a `verified` number and the knowledge check without the PIN, then a new PIN. An account holding no other item resets with the code alone on a device it knows, otherwise through support. While the account is locked the reset is refused. The holder is told (BR-29). For a staff-tier holder it is a second-factor reset (BR-34).
- **BR-32 Biometric unlock (V1).** Where the browser or Telegram offers the device's fingerprint or face check and `security.biometric_unlock_enabled` is on, the holder may let one device answer the PIN lock, the staff idle lock and PIN step-ups after one PIN entry on it. Bedonor receives only the device's yes or no and never any biometric data ([03 §1]; OQ-12). It never replaces a code-only step-up, the knowledge check or the second factor at a staff sign-in.

**Staff second factor**

- **BR-33 Second factor for the staff tier** ([00 §4.1] rule 8; [02 §10.1.2] invariant 8). (a) Forms: the account PIN for every staff-tier holder, plus an authenticator app code for the roles in `security.authenticator_required_roles`. (b) Enrolment, at ACC-08 acceptance: the PIN is set, or confirmed after a fresh code, and for those roles the authenticator is added by scanning S8's code and entering its first code. Without enrolment every staff-tier assignment stays `role_assignment.blocked` ([02 §10.3.2] invariant 2) and ACC-07 refuses with `second_factor_required`. (c) Sign-in: a staff portal asks the phone code (ACC-01), then the authenticator code for those roles or the PIN for the others; it accepts no Telegram route as the first factor at MVP (ACC-02 BR-11) and never carries the second factor over the channel of the first (ACC-02 OQ-2). (d) The idle lock (BR-5) opens with the PIN. (e) The staff bot (ONB-06) serves only a chat linked from a second-factor-confirmed portal session, and actions ONB-06 marks sensitive ask the PIN on the mini app's S4 or an authenticator code within BR-26's validity (OQ-14). (f) Partner-tier holders enrol nothing (ACC-07 BR-6).
- **BR-34 Second-factor reset and re-enrolment.** (a) A staff-tier holder who forgot the PIN or lost the authenticator resets it with a fresh code and the last four PINFL digits, then sets the new form. (b) ACC-08 then moves every staff-tier assignment `role_assignment: active → blocked` (precondition lapsed, [02 §10.3.1]; reason proposed to CFG-07, OQ-8); partner-tier and donor use continue. (c) Re-enrolment completes only when another person confirms it: a `centre_admin` of a centre where the holder has an assignment, other than the holder, in ONB-04's staff screen after seeing the person or calling a number the centre holds for them; for platform roles a `platform_admin` or `super_admin` other than the holder (USR-03); when no such colleague exists, support (BR-35); the matrix notes are proposed in OQ-9. The confirmation records who confirmed and how; ACC-08 returns the assignments blocked for this reason to `active`. (d) Donor-only accounts need no confirmation (BR-31).

**Support and safeguards**

- **BR-35 Support actions.** `support_agent` acts only in USR-06 ([00 §4.6 M42]), records the request source and acts on behalf ([00 §4.7 SG-9]); checks use USR-01 BR-19, which answers "Matches", "Does not match" or "Not recorded", never the value.

| Action | When | Identity check | Effect |
|---|---|---|---|
| Unlock | The holder asks | One detail: the date of birth, or the last four PINFL digits at level 1 or above | BR-4 |
| End sessions | The holder asks, or a takeover is suspected | One detail; none when the request comes from the linked chat | BR-7 |
| Record "not the holder's number" | The holder reports it | One detail | BR-15 |
| Record "suspected reissue" | OPS-02 bounce Task (OPS-02 BR-7), DNR-09 "Wrong person" ticket, BR-8 "Possible reissue" Task | None: protective | BR-12 |
| Approve a recovery or re-verification request | A reference (BR-25) | Two details: the date of birth and, at level 1 or above, the full PINFL or document number; for an account holding neither, two facts about its own activity shown in USR-01 (for example the hospital of a request and the month it was posted) | BR-25 |
| Start a security check | A takeover is suspected | None: protective | BR-36 |
| Confirm a staff second-factor reset | No eligible colleague (BR-34) | Full PINFL and document number, and a call-back to the centre's official phone from CTR-01 | BR-34 |

Support never sees, relays or enters a code, PIN or secret and never creates a binding. Each action tells the holder [personal, T] on the linked chat and a `verified` number, except the protective records, whose effects send their own messages.

- **BR-36 Security check.** `support_agent` (BR-35), or a `platform_moderator` deciding a sanction matter (USR-04; SAF-04 from V1) ([00 §4.6 M45]), starts it when a takeover is suspected: every session ends, every device is forgotten, and the next sign-in by any route and device asks the knowledge check, plus the second factor on staff portals, before a session opens. Notify holder [personal, T]. The check clears at the first successful sign-in.
- **BR-37 Secrecy and no enumeration.** Until a correct code or a passed check, no ACC-05 screen or message reveals whether an account exists, its state, lock, binding state or knowledge items (ACC-01 BR-9), and S6 outcomes are identical (BR-24). Codes, PINs, authenticator secrets and knowledge answers are never shown, stored readably, logged or relayed; numbers appear masked (ACC-01 BR-2).
- **BR-38 Interim limits.** SAF-03 owns throttling. Until it is live: at most three phone changes completed or holding per account in 30 days, after which S5 refers to support; S6 attempts use ACC-01's interim send limits per number, device and network (ACC-01 BR-26). SAF-03 adopts or replaces these seeds.

Parameters keep their values in their home sections ([00 §5.5] RF-2). As co-owner of [02 §17 OI-11], ACC-05 confirms the `account` lock and `phone_verification` defaults of [02 §16.8] as proposed. New ones are proposed for [02 §16.8] (OQ-6); at MVP they are seeded configuration [00 §2.15 Seeded configuration] that `platform_admin` changes through a configuration release with ACC-05 sign-off, with no editor.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `account.max_failed_attempts`, `account.failed_attempts_window_minutes`, `account.lockout_minutes` [02 §16.8] | As [02 §16.8] | `platform_admin`, configuration release | BR-2, BR-3, BR-8 |
| `phone_verification.dormancy_months`, `phone_verification.max_challenge_failures`, `phone_verification.detach_grace_days` [02 §16.8] | As [02 §16.8] | `platform_admin`, configuration release | BR-8, BR-12, BR-14, BR-15, BR-24 |
| `account.merge_reversal_days` [02 §16.8] | As [02 §16.8] | USR-02 | BR-20 |
| `account.session_idle_days`, `account.session_max_days` (ACC-01, proposed) | As ACC-01, confirmed here | `platform_admin` | BR-5 |
| `phone_verification.code_validity_minutes` and the other code parameters (ACC-01, proposed) | As ACC-01 | `platform_admin` | BR-13, BR-19, BR-26 |
| `account.lockout_max_hours` (proposed) | 24 | `platform_admin` | BR-3 |
| `account.step_up_validity_minutes` (proposed) | 10 | `platform_admin` | BR-26, BR-28 |
| `account.pin_length` (proposed) | 6 | `platform_admin` | BR-29 |
| `account.pin_lock_idle_minutes` (proposed) | 5 | `platform_admin` | BR-30 |
| `account.known_device_days` (proposed) | 180 | `platform_admin` | BR-6 |
| `account.session_history_days` (proposed) | 30 | `platform_admin` | BR-6 |
| `account.staff_session_max_hours` (proposed) | 12 | `platform_admin` | BR-5 |
| `account.staff_idle_lock_minutes` (proposed) | 15 | `platform_admin` | BR-5, BR-33 |
| `phone_verification.change_hold_hours` (proposed) | 72 | `platform_admin` | BR-19, BR-22 |
| `phone_verification.recovery_request_valid_days` (proposed) | 14 | `platform_admin` | BR-25 |

| Setting (not a parameter) | MVP seed | Who can change |
|---|---|---|
| `security.authenticator_required_roles` | `super_admin`, `platform_admin`, `platform_moderator`, `support_agent`, `compliance_officer`; `platform_analyst` from V1 (OQ-5) | `super_admin`, configuration release |
| `security.biometric_unlock_enabled` | Off until V1 | `platform_admin` (CFG-05); switching on needs a second `platform_admin` |
| Step-up catalogue (BR-27) | The table of BR-27 | Configuration release with ACC-05 sign-off; adding an action applies at once, removing one needs a second `platform_admin` |
| Wrong-person reply words (BR-18) | "0" and seeded words in uz-Latn, uz-Cyrl and ru | `platform_admin` (CFG-05) |
| Interim limits (BR-38) | As BR-38 | SAF-03 (proposed seed) |
| Notice texts (section 9) | uz-Latn, uz-Cyrl and ru, with GSM-7 Latin SMS variants | NTF-03 templates, seeded until CFG-05 edits them |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Binding: number | Text, E.164 | Yes | ACC-01 BR-2 to BR-4; unique among bindings that are not `detached` | Personal. Self; support masked; centres see only that a route exists and the "Number not recently confirmed" mark (PRV-02) |
| Binding: state and reason | `phone_verification` state [02 §10.2.1]; CFG-07 `account_access` code | Yes | BR-12, BR-15, BR-17 | Self as S1 wording; support; OPS-02 lists |
| Binding: method; verified at | ACC-01's methods plus `phone_change`; date and time | Yes | — | Self; support |
| Binding: last activity at | Date and time, Asia/Tashkent | Yes | BR-11 | Support; OPS-02 aggregates |
| Binding: dormant since; marked foreign at; free date; detached at | Date and time; date | When applicable | Free date = entry + `phone_verification.detach_grace_days` | Self; support |
| Binding: challenge failures; challenge message sent at | Integer from 0 to `phone_verification.max_challenge_failures`; date and time | System | Reset on a pass; one message per dormancy | Support |
| Failed attempts; lock until; locks in the last 24 hours | Times; date and time; integer | System | BR-2, BR-3 | Self sees the lock end after a correct code; support |
| PIN | Protected one-way value | Staff tier: yes; others: no | BR-29 | Readable by nobody |
| PIN set at, changed at; PIN lock | Dates; yes or no | — | Lock off by default | Self; support sees only "PIN set" |
| Second factor | Forms enrolled (`pin`, `authenticator`); enrolled at; reset at; confirmed by (account, role, method of the check); confirmed at | Staff tier | BR-33, BR-34 | Self; status only to the `centre_admin` (ONB-04) and `platform_admin` (USR-03); support |
| Authenticator secret | Protected value | Roles in `security.authenticator_required_roles` | Shown once as a QR code at enrolment | Readable by nobody afterwards |
| Security check pending | Yes or no, start time, starter | System | BR-36 | Self through S3 wording; support |
| Session | Reference; portal (`donor_web`, `mini_app`, `blood_center_portal`, `admin_portal`); route (`code`, `telegram_widget`, `mini_app_launch`); device; started, last active and end times; shared-device flag; second factor confirmed at; last step-up at and method; end reason (`signed_out`, `signed_out_remotely`, `support`, `security_check`, `idle`, `max_age`, `browser_closed`, `chat_unlinked`, `account_cascade`) | System | BR-5 to BR-7 | Personal. Self (S2); support |
| Device | Marker reference; label; first and last sign-in; approximate country (ISO 3166-1 alpha-2) | System | BR-6 | Self; support |
| Network address | Text | System | SAF-03 signals only | Platform only; never shown |
| Phone change request (transient) | Reference "PC-" and 8 characters; old binding; new number (E.164); path (`immediate`, `protected`, `recovery`, `support`); proof of the old number (`code`, `pin`, `knowledge`, `none`); created and effective times; outcome (`holding`, `waiting_for_support`, `completed`, `cancelled`, `refused`, `expired`); who cancelled or approved, channel, reason | System | BR-19 to BR-25 | Self (banner, S5); support |
| Recovery attempt (transient) | New number; old number entered; matched or not; time | System | BR-24; answers never stored | Support sees reference and outcome only |

Reference data: CFG-07's `account_access` codes (`no_activity`, `telegram_link_broken`, `suspected_number_reissue`, `wrong_person_reply`, `number_no_longer_holders`, `replaced`) and the cascade groups of [02 §15.1] CS-7; the step-up catalogue (BR-27); the knowledge-check order (BR-10); the wrong-person reply words (CFG-05); `security.authenticator_required_roles`; the country list for approximate countries; the notice texts (NTF-03).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | Two devices sign in at the same moment | Two sessions, each with its own checks and new-device notice (BR-8, BR-9) |
| EC-2 | "Sign out all other devices" while another device is committing an action | The action is refused with "This is no longer possible" ([02 §1.6] R-4; BR-7) |
| EC-3 | The lock is reached while the holder has open sessions | Sessions continue; screens behind S4 or the idle lock stay closed; step-up refused until unlock (BR-3) |
| EC-4 | Someone enters wrong codes on another person's number to lock them out (ACC-01 EC-36) | Invisible before a correct code; open sessions continue; SAF-03 blocks the device or network; support unlocks (BR-3, BR-4) |
| EC-5 | Number reissued while the old holder's binding is still `verified` | The new holder meets S4; "Continue" fails the knowledge check and counts toward the lock; a "Possible reissue" Task follows repeated failures; "This number is new to me" marks it foreign (BR-8, BR-15) |
| EC-6 | The new holder replies "wrong person" to a reminder | `verified → marked_foreign`; OPS-02 BR-19 misdirection alert; "confirm or replace" to the chat (BR-15, BR-18) |
| EC-7 | STOP from a `verified` number; STOP from a `dormant` number | Opt-out only (NTF-02); marked foreign (BR-18) |
| EC-8 | Donor abroad or inactive for months | Dormant; challenge after quiet hours; on return, code plus knowledge check; messages past their send-by time are dropped by NTF-01 (BR-12, BR-13) |
| EC-9 | Desk-only donor who never opens the app | Dormant after `phone_verification.dormancy_months` unless OQ-2 adopts desk confirmation; the desk serves them regardless (DNR-01) (BR-11) |
| EC-10 | The holder blocks the bot | ACC-02 makes the link `broken` and the binding `dormant` (`telegram_link_broken`); the challenge goes by SMS; Start restores after BR-13 (ACC-02 BR-17) |
| EC-11 | Number outside +998 | Codes and the challenge only through Telegram (SMS only if allowlisted, ACC-01 BR-4); unreachable → support (BR-12, BR-25) |
| EC-12 | Telegram sign-in on a `dormant` binding whose Telegram account came with a reissued number | Code plus knowledge check; a failure opens nothing and counts (BR-13, BR-14) |
| EC-13 | Re-verification needed on an account with no PIN, PINFL or date of birth | "We cannot confirm this account here"; Telegram route if linked; otherwise a support request (BR-10, BR-25) |
| EC-14 | Account under `identity_level.under_review` | The knowledge check skips the PINFL; S6 never matches; support with USR-02 (BR-10, BR-23, BR-24) |
| EC-15 | A relative replies "wrong person" by mistake on a shared phone | Marked foreign; the holder taps "It is still mine" in the chat and re-verifies before the free date (BR-16) |
| EC-16 | The grace period ends with no answer | Detached; Telegram sign-in continues; "Add a phone number"; without a chat, S6 or support (BR-17) |
| EC-17 | Gateway without a reply route | No reply paths; the challenge says "ignore this message" (BR-18) |
| EC-18 | Holder still has the old SIM card and changes number | Immediate path (BR-19) |
| EC-19 | Holder lost the SIM card and signs in with Telegram | Protected path with the hold; notices to the chat and, if `verified`, the old number (BR-19, BR-22) |
| EC-20 | New number bound to another account: the holder's own second account or a previous holder's dormant binding | Refused after its code with the three choices of BR-20 |
| EC-21 | New number belonged to an account merged into this one within `account.merge_reversal_days` | Accepted for the survivor (BR-20) |
| EC-22 | New number is a landline, a +888 number, or abroad and unreachable | ACC-01 BR-3 and BR-4 refusals (BR-20) |
| EC-23 | Two changes started from two devices | The first committed wins; the second sees "A change is already under way" (BR-22) |
| EC-24 | Someone else's change sits in its hold while the real holder still has the old number | The holder signs in with it and taps "Cancel"; the new number is told (BR-22) |
| EC-25 | Someone tries to register the reserved new number during the hold | Refused after a correct code with the end date (BR-22, OQ-10) |
| EC-26 | Account `suspended` or `banned` changes number | Allowed as a correction; for a ban SAF-03 blocklists the new number too (BR-21) |
| EC-27 | Account enters `pending_deletion`, `deleted`, `merged` or `deceased` (V1) during a hold | The request ends without effect (BR-22) |
| EC-28 | S6 with an old number that has no account, or while the account is locked | The same page and the same "could not match" message (BR-24) |
| EC-29 | Repeated S6 attempts from one new number, device or network | SAF-03 limits; after `phone_verification.max_challenge_failures` failures only support (BR-24, BR-38) |
| EC-30 | A caller impersonates the holder to support | BR-35 checks; any change is protected and announced; ending sessions only reduces access (BR-25, BR-35) |
| EC-31 | Stolen phone with an open session and the PIN lock on | Content hidden; wrong PINs lock; the holder signs it out from S2 elsewhere or through support (BR-7, BR-30) |
| EC-32 | Stolen unlocked phone without the PIN lock | Non-health screens visible; health and catalogue actions need step-up, and since codes arrive on the stolen phone a PIN protects better; the holder signs it out and asks for a security check (BR-26, BR-28, BR-36) |
| EC-33 | SIM swap by a fraudster | The code works but the new-device check asks the PIN, PINFL digits or date of birth; the notice reaches the linked chat; the holder signs out, asks for a security check and later changes number (BR-8, BR-9, BR-36) |
| EC-34 | Telegram account taken over | Telegram sign-in works; the new-device notice goes by SMS; sensitive actions need a code to the number or the PIN; the holder signs in by code and disconnects Telegram (ACC-02 BR-18) (BR-9, BR-26) |
| EC-35 | A family member with the phone and the date of birth resets the PIN | Possible; the notice stays in the chat history and SMS; the PIN lock deters casual access only (BR-31; OL-3) |
| EC-36 | Step-up needed while the binding is not `verified` and no PIN is set | "Confirm your number first" or "Add a phone number first"; number changes excepted (BR-26) |
| EC-37 | Step-up asked in the bot | Mini app S4 or a code field; never a PIN in the chat (BR-26) |
| EC-38 | A health screen stays open past the window | Content hidden; step-up asked again (BR-28) |
| EC-39 | Step-up code arrives after its validity | ACC-01 code rules; the step-up attempt ends and can be asked again (BR-26) |
| EC-40 | Staff member forgets the PIN at the start of a shift | Self-reset; assignments `blocked`; a `centre_admin` confirms in person; access returns at once (BR-34) |
| EC-41 | The only `centre_admin` of a centre forgets the PIN | Support confirms with the document check and the call-back (BR-34, BR-35) |
| EC-42 | Staff phone lost | The `centre_admin` suspends the assignment, ending its sessions (ONB-04); the holder or support signs out everything; a lost authenticator is reset under BR-34 (BR-7) |
| EC-43 | On-call centre moderator locked at night | Open sessions and the staff bot continue; MOD-07 escalation runs regardless; support unlocks (BR-3, BR-4) |
| EC-44 | Shared desk computer at a station | Staff sessions end when the browser closes; idle lock; "Sign out" on the lock screen (BR-5, BR-33) |
| EC-45 | Merged account (USR-02) | Its sessions end ([02 §15.2]); the survivor treats its devices as new (BR-6) |
| EC-46 | Account `deleted`, `merged` or `deceased` (V1) | No dormancy run, challenge or notice (BR-12) |
| EC-47 | Wrong device clock or a holder in another time zone | Every timer uses platform time in Asia/Tashkent ([02 §1.6] R-5) |
| EC-48 | Language switched during a challenge | Entries kept; the next SMS follows the new language under ACC-01 BR-22 |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** Checks, changes and sign-out need a connection; an SMS code still arrives without mobile data; nobody needs an account to donate, since the desk serves walk-ins on a document (DNR-01).
- **OL-2 No smartphone.** A feature phone receives codes, the challenge and notices and can reply "0" where replies work; it cannot open S1 to S6, so recovery goes through support by phone (USR-06), and from V2 through USSD (BOT-06).
- **OL-3 Shared phone.** Message bodies follow [00 §5.1] and never carry health content; the PIN lock (BR-30) and health protection (BR-28) hide the app's content; a relative's mistaken "wrong person" is undone within the grace period (EC-15).
- **OL-4 Low literacy.** One question per screen, the numeric keypad for codes, PINs and dates, short notices with one action each, icons with words; plain-language variants from V1 (PUB-06) and voice from V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin unless the holder chose Cyrillic letters (LOC-01).
- **OL-6 Data cost and slow networks.** S1 to S7 load no images or maps; the bot path is text; a Telegram Gateway code costs the person nothing.

**Degraded connection and paper fallback** ([00 §5.3]; staff sign-in and the second factor):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Staff sign-in with the second factor | SMS codes arrive without mobile data; the PIN check may be slow and is shown as done only when confirmed ([00 §5.3] DP-1) | No new sign-in; nothing is cached on the device | The centre's paper registers for the steps the owning features name ([00 §5.3] DP-5) | Owning features back-enter (DP-6); ACC-05 has nothing to reconcile |
| Idle lock and step-up for approvals | Waits for confirmation; the staff bot on mobile data asks the PIN in its mini app ([00 §5.3] DP-4) | The screen stays locked; approvals wait | Not accepted on paper | Approved online when the connection returns |
| Lost staff phone or suspected takeover | The `centre_admin` suspends the assignment from any device (ONB-04) | Support by phone while Bedonor is up (USR-06) | The centre's written order for its personnel file | Suspension committed when back online, with the order's date |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Sign-in paused | `account: active → locked` | Holder | `personal` | T | Linked chat; SMS to a `verified` number | Once per lock; unlock time; "nobody got in"; support route (BR-4) |
| New device | Session opens on an unknown device | Holder | `personal` | T | Linked chat for code sign-ins; SMS to a `verified` number for Telegram sign-ins or without a chat; inbox from V1 | Before the session opens; device, route, time, approximate country; S2 link (BR-9) |
| Re-verification challenge | `phone_verification: verified → dormant` | The number; a `linked` chat | `public` | T | SMS; bot | `security_notice`; after quiet hours; once per dormancy; no person, no donation words (BR-12) |
| Confirm or replace | `→ phone_verification.marked_foreign` | Holder | `personal` | T | Linked chat with two buttons; in-app banner; inbox from V1; never the number | `security_notice`; free date (BR-15) |
| Add a phone number | `→ detached` leaving no binding | Holder | `personal` | T | Linked chat; in-app | `security_notice` (BR-17) |
| Wrong-person answer | BR-18 reply accepted | The replying number | `public` | T | SMS | Once; nothing about any account |
| Change under way | Protected change request complete | Holder; the new number | `personal` | T | Linked chat with "Cancel"; old number only if `verified` at the start; banner; the new number by SMS | `security_notice` for the chat and old number; the old number never sees the new one (BR-22) |
| Number changed | Change completes | Holder | `personal` | T | New number; linked chat; old number if `verified` at the start; a previously linked chat (BR-21) | `security_notice` for the old number and chats |
| Change cancelled | "Cancel" or an account ending (BR-22) | Holder; the new number | `personal` | T | Linked chat; the new number by SMS | Who cancelled is not named |
| Recovery result | S6 attempt evaluated | The new number | `personal` | T | S6 screen; SMS where it reaches the number | Identical wording for no account, mismatch and lock (BR-24) |
| Request needs support | BR-25 request created | The proved number | `personal` | T | Screen; SMS where it reaches the number | Reference and support route |
| PIN set, changed, reset or removed | BR-29, BR-31 | Holder | `personal` | T | Linked chat; SMS to a `verified` number | "If this was not you, contact support" |
| Support action; security check | BR-35, BR-36 | Holder | `personal` | T | Linked chat; SMS to a `verified` number | Names the action, never the agent |
| Second factor reset; re-enrolment confirmed | BR-34 | Holder; confirming administrators as a Task | `personal` | T | Linked chat; SMS to a `verified` number; Task in ONB-04 or USR-03 | No reason or number in the Task |

None is budgeted; the cascades of [02 §15] override them ([00 §5.1] MS-6); bot messages carry the official-handle footer [00 §2.11 Official handle] (MS-7); SMS bodies are GSM-7 Latin variants unless the holder chose Cyrillic letters (MS-4). Messages to a number not bound to the account (the new number of a change, a recovery number) are destinations proved for one object under NTF-01 BR-12 (OQ-10). Codes are ACC-01's; the staff "Sign-in number changed" notice is ONB-04's (ONB-04 BR-22); identity-review notices are ACC-03's.

- **Calls:** ACC-01 (codes `recovery`, `phone_change`, `step_up`, `dormant_challenge`; S4; masking), ACC-02 (link states, Telegram sign-in), ACC-03 (levels, comparison without disclosure), ACC-07 (tiers, refusals `second_factor_required` and `step_up_required`), ACC-08 (assignment transitions), NTF-01, NTF-03, CFG-05, CFG-07, SAF-03, USR-01, USR-06, OPS-02, PRV-03, LOC-01, LOC-02.
- **Called by:** ACC-01 (sign-in checks, lock, S4 follow-up), ACC-02 and BOT-01 (challenge before linking or restoring), BOT-04 (launch checks, PIN lock), every owner of a catalogue action (BR-27), the health screens (BR-28), ACC-08 and ONB-04 (enrolment, re-enrolment), ONB-06 (staff-bot second factor), USR-06 (support actions), USR-02 (control check by a fresh code to a `verified` number), NTF-01 (replies, `security_notice` keys), OPS-02 (bounce outcomes), DNR-09 ("Wrong person" tickets), SAF-04 (security checks, V1), DPR-07 (V1), BOT-06 (USSD knowledge check, V2).

## 10. Permissions and privacy

- **Who may do what.** Holders manage their own security ([00 §4.1] rule 9); nobody acts on another person's binding, PIN or second factor except as BR-35 allows `support_agent` ([00 §4.6 M42]) and BR-34 allows the confirming `centre_admin` ([00 §4.6 M38]), `platform_admin` or `super_admin` ([00 §4.6 M49]); a `platform_moderator` starts security checks within sanction work ([00 §4.6 M45]); `platform_admin` keeps the seeded settings and `super_admin` the authenticator setting; `compliance_officer` reads the audit ([00 §4.6 M58]). Centre staff see only "Number not recently confirmed" and never act on accounts ([00 §4.7 SG-9]).
- **Personal data.** Numbers and their history, activity times, sessions, devices, approximate countries, network addresses, lock and attempt records, PIN and authenticator secrets (protected), change requests and support records. ACC-05 stores no health data and no biometric data; it gates health content because health data is special data (ZRU-547 Art. 25) under medical secrecy (Health Law 265-I Art. 45).
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Binding, sessions, devices, PIN lock settings | Ordinary-data consent (ZRU-547 Art. 21; PRV-01) and the terms of use | Platform operator (`OD-14` default) | Telegram and SMS gateways for codes and notices (`OD-14` default) |
| Security records: attempts, locks, challenges, network signals, change requests, support actions | The terms of use and the operator's duty to protect personal data (ZRU-547 Arts. 18 and 31 per the research, (unverified), [00 §5.4] LC-6; legal names the article in the PRV-04 register) | Platform operator | None |
| PIN and authenticator secrets of staff | The staff undertaking and agreement (PRA-03) and the duty above | Platform operator | None: authenticator apps run on the person's device |
| Knowledge answers | Compared at once and never kept (ACC-03 BR-24) | Platform operator | None |
| Device biometrics (V1) | Not processed: the device keeps them and returns only yes or no | — | — |

- **Transfers abroad.** Codes and notices travel through Telegram and SMS gateways under `OD-14`; ACC-01 OQ-5 covers whether numbers are telecom-user data that ZRU-547 Art. 27-1 keeps in the country [03 §1]; no biometric data is ever received (BR-32).
- **Retention** (proposed seeds for the PRV-04 schedule, V1): ended sessions shown for `account.session_history_days`; device entries until forgotten (BR-6); network addresses and device signals 90 days; attempt counts until the window passes and locks for 24 hours; change requests and recovery attempts until they end, then audit only; binding history with the account; PIN and authenticator secrets deleted when replaced, removed or the account is deleted; after deletion only pseudonymised audit entries remain (ACC-06).
- **Audit** (PRV-03, [02 §1.6] R-2, with channel and device): every binding transition with reason; locks and unlocks; new-device sign-ins; knowledge-check outcomes (never answers); step-ups with their action; PIN and second-factor enrolment, changes, resets and confirmations with the confirmer and method; sessions ended and by whom; change requests, cancellations and completions; S6 attempts (masked numbers); every support action with its request source as acting on behalf; settings changes with the approver.

## 11. Localization and regional notes

- Every ACC-05 screen and notice exists in uz-Latn, uz-Cyrl and ru at MVP; Admin Portal screens also in en (LOC-01); Karakalpak and donor English follow LOC-04 (V1). Final strings go through LOC-03 and CFG-04; the Uzbek and Russian labels above are working terms (unverified).
- Numbers are masked as ACC-01 BR-2 sets (`+998 90 *** ** 67`) and displayed per [00 §5.6] WR-6; the old-number notice never contains the new number.
- Dates of birth are entered as DD.MM.YYYY in three numeric fields; the free date, the hold end and the unlock time are shown as DD.MM.YYYY and HH:MM on the 24-hour clock in Asia/Tashkent [03 §9], never from the device clock.
- SMS notices fit one segment in GSM-7 Latin with plain apostrophes (Russian romanised) unless the holder chose Cyrillic letters (LOC-01; [00 §5.1] MS-4); the challenge avoids words such as "donor" or "blood" so that a reissued number's new holder learns nothing [03 §5].
- The "wrong person" reply words are seeded for each language (for example BEGONA, НЕ МОЙ) with "0" working in all of them (BR-18).
- The PINFL digits are the last four of the 14-digit number [03 §4]; foreigners without a PINFL use the date of birth (BR-10).
- Messages use the given name only [03 §8]; the challenge uses none, so a relative reading a shared phone [03 §13] learns nothing personal.

## 12. Analytics and success metrics

Events: `account_locked` (cause mix, repeat), `account_unlocked` (timer, support), `new_device_sign_in` (route, check outcome), `knowledge_check` (item, outcome, flow), `session_ended` (reason), `binding_dormant` (reason), `challenge_sent`, `binding_reverified` (route, days dormant), `binding_marked_foreign` (reason, channel), `binding_detached` (reason), `phone_change` (path, outcome, hours to completion), `recovery_attempt` (matched, support needed), `step_up` (method, action, outcome), `pin_set`, `pin_lock_on`, `pin_reset`, `second_factor_enrolled`, `second_factor_reset`, `reenrolment_confirmed` (confirmer role, minutes to confirm), `security_check_started`, `support_security_action` (type).

KPIs: the targets of section 2; misdirection alerts from dormant or marked-foreign numbers (OPS-02 BR-19) at zero; share of donors with health data who set a PIN (target 40% within six months); median time from a staff second-factor reset to confirmation under 30 minutes in working hours; support tickets about access per 1,000 active accounts falling month on month; protected changes cancelled by the real holder (each one reviewed with SAF-03 as an attempted takeover).

## 13. Acceptance criteria

```
AC-1 (BR-1, EC-12) Given a binding in phone_verification.dormant, when a person signs in by code, widget or mini app, then no session opens before the re-verification challenge succeeds, and on the Telegram route S3 first asks "Is +998 90 *** ** 67 still your number?".
AC-2 (BR-1, BR-17) Given an account whose only binding is phone_verification.detached and a linked chat, when the holder opens the mini app, then a session opens with the "Add a phone number" prompt.
AC-3 (BR-2, BR-3) Given account.max_failed_attempts failed attempts mixing a wrong code, wrong PINs and a wrong date of birth within account.failed_attempts_window_minutes, then the account is account.locked for account.lockout_minutes; a second lock within 24 hours lasts twice as long; no lock exceeds account.lockout_max_hours.
AC-4 (BR-2) Given failed attempts one short of the limit followed by a successful sign-in, when one more wrong PIN follows within the window, then the account is not locked.
AC-5 (BR-3, EC-3, EC-43) Given an account.locked account with an open web session and a working staff-bot link, then both keep working, a step-up on the session is refused, and a device showing S4 stays closed.
AC-6 (BR-3, EC-4) Given a locked account, when someone enters a wrong code for its number, then S3 shows exactly what it shows for a free number; after a correct code S7 shows the unlock time.
AC-7 (BR-4) Given a locked account, when the lock time passes, then it is account.active with a zero count; when support unlocks it earlier after a matching date of birth, then it is active, the audit records acting on behalf and the holder is told; a correct code alone never unlocks it; the lock notice went once to the linked chat and the verified number and never to a dormant number.
AC-8 (BR-5, EC-44) Given a donor web session unused for account.session_idle_days, then it has ended; given a Blood Center Portal session, then it ends after account.staff_session_max_hours or when the browser closes, and after account.staff_idle_lock_minutes idle the screen hides its content until the PIN is entered.
AC-9 (BR-6, BR-7, EC-2) Given two sessions, when the holder taps "Sign out all other devices", then without any step-up the other session ends at once, its device leaves S2, an action it then tries to commit is refused with "This is no longer possible", and its next sign-in meets ACC-01 S4 and the new-device check.
AC-10 (BR-8, BR-10) Given a verified binding, an account with a PIN and an unknown device, when a correct code is entered and "Continue to my account" chosen, then S3 asks the PIN before any screen opens, and "Use another way" offers the last four PINFL digits at level 1 and the date of birth.
AC-11 (BR-8, BR-9) Given a widget sign-in from a new device on a verified binding, then no knowledge check is asked and the new-device notice goes by SMS to the number before the session opens; given a code sign-in from a new device, then the notice goes to the linked chat; given the first sign-in of a new account, then no notice is sent.
AC-12 (BR-8, EC-5) Given a verified binding, when phone_verification.max_challenge_failures wrong new-device answers arrive within account.failed_attempts_window_minutes, then a "Possible reissue" Task reaches the support queue and the binding stays verified.
AC-13 (BR-8) Given an account holding no PIN, PINFL or date of birth, when it signs in by code on a new device, then S4 and the notice suffice and S1 suggests a PIN.
AC-14 (BR-10, EC-14) Given a bot challenge, when the person types a date of birth, then the bot deletes the message after reading it; when the PIN is the item, then the bot opens S4 in the mini app; given an account in identity_level.under_review, then the PINFL digits are never offered.
AC-15 (BR-11) Given a verified binding whose holder last tapped a bot button 20 days ago and has received reminders since, then its last activity is the tap; SMS keywords and staff actions on the record never change it.
AC-16 (BR-12) Given a verified binding whose last activity is older than phone_verification.dormancy_months at the 00:00 run, then it becomes dormant with no_activity, personal and health messages wait with binding_unverified, budgeted messages stop, DNR-09 shows "Number not recently confirmed", and one public challenge goes to the number and the linked chat after quiet hours end, naming no person and no donation word.
AC-17 (BR-12, EC-46) Given an account.deleted or account.merged account, or from V1 an account.deceased one, then the run changes nothing and sends nothing; given an account.suspended account, then its binding becomes dormant without a challenge message.
AC-18 (BR-12, EC-10) Given ACC-02 records telegram_link: linked → broken on a verified binding, then the binding is dormant with telegram_link_broken and the challenge goes by SMS.
AC-19 (BR-13) Given a dormant binding, when the person enters a correct code and the right date of birth, then phone_verification: dormant → verified, waiting messages are re-checked, the challenge count is zero and the session opens without the banner.
AC-20 (BR-13, EC-12) Given a dormant binding and a linked chat, when the holder opens the mini app and answers "Yes", then the session opens only after a dormant_challenge code and the knowledge check; when they answer "No, I no longer have it" and pass the knowledge check, then the binding is marked_foreign with number_no_longer_holders and "Add a new number" opens.
AC-21 (BR-14) Given a dormant binding, when phone_verification.max_challenge_failures wrong answers arrive across the bot and the web, then the binding is marked_foreign with suspected_number_reissue and the holder's chat gets "confirm or replace".
AC-22 (BR-15) Given a verified binding, when a new holder chooses "This number is new to me" on ACC-01 S4, then the binding is marked_foreign with number_no_longer_holders, nothing goes to the number by SMS or voice, and the linked chat gets "confirm or replace" with a free date phone_verification.detach_grace_days later; OPS-02 lists the number.
AC-23 (BR-16, EC-15) Given a marked_foreign binding before its free date, when the holder taps "It is still mine", enters a correct code and passes the knowledge check, then the binding is verified and a new holder's notice request lapses.
AC-24 (BR-17, EC-16) Given a marked_foreign binding reaching its free date, then at 00:00 it is detached keeping its reason, ACC-01 treats the number as free, the person who asked is told, and the holder's chat gets "Add a phone number".
AC-25 (BR-18, EC-6, EC-7) Given a gateway with replies, when "0" arrives from a dormant number after the challenge, then the binding is marked_foreign with wrong_person_reply and the number gets one public answer; when STOP arrives from a dormant number, then the same happens; when STOP arrives from a verified number, then only NTF-02's opt-out applies.
AC-26 (BR-18, EC-17) Given no reply route, then the challenge ends "If it is not yours, ignore this message" with no reply instruction.
AC-27 (BR-19, EC-18) Given a verified binding, when the holder enters a phone_change code from the current number and one from the new number, then in one operation the old binding is detached with replaced and the new one verified with method phone_change.
AC-28 (BR-19, BR-22, EC-19) Given a holder signed in with Telegram who answers "No" to "Do you still have +998 90 *** ** 67?", enters the PIN and the new number's code, then the change takes effect phone_verification.change_hold_hours later, the chat gets the notice with "Cancel", the old number gets it only if it was verified and without the new number, and the new number is told the date.
AC-29 (BR-19) Given a marked_foreign binding and no PIN, when the holder passes the date of birth and the new number's code, then the change completes at once.
AC-30 (BR-20, EC-20, EC-22) Given a new number bound to another account in verified, dormant or marked_foreign, when its code is entered, then the change is refused with the three choices and nothing about the other account; given a landline or a +888 number, then ACC-01's refusal shows and nothing is sent.
AC-31 (BR-20, EC-21) Given the survivor of a merge less than account.merge_reversal_days ago, when it adds the merged account's number, then the change is accepted.
AC-32 (BR-21) Given a staff-tier holder completes a change, then the Telegram link, identity level, sessions and role assignments are unchanged, ONB-04 tells the centre administrators without either number, and SAF-03 and USR-01 record the change.
AC-33 (BR-21, EC-26) Given a banned account changes its number, then the change completes and SAF-03 blocklists the new number with the ban.
AC-34 (BR-22, EC-24) Given a change in its hold, when the holder signs in with the old number from a known device and taps "Cancel", then the request ends, the new number is told and the old binding is unchanged.
AC-35 (BR-22, EC-23, EC-25) Given a change in its hold, then starting a second change is refused with the end date, and the reserved new number, after a correct code, cannot register or join another account before that date.
AC-36 (BR-22, EC-27) Given a change in its hold, when the account enters account.pending_deletion, then the request ends without effect.
AC-37 (BR-23, EC-14) Given S6, then the routes appear in the order code, Telegram, S6, support, and an account in identity_level.under_review is sent to support.
AC-38 (BR-24, EC-28) Given S6 with an old number that has no account, a wrong date of birth, or an account that is locked, then the page and the message to the new number are identical in the three cases.
AC-39 (BR-24) Given S6 with the right old number and date of birth for an account holding a PINFL, when the four digits are left empty, then it does not match; with the right digits it matches and a protected change starts.
AC-40 (BR-24, EC-29) Given phone_verification.max_challenge_failures failed S6 attempts from one new number, then S6 offers only the support route; each mismatch on an existing account counted toward its lock.
AC-41 (BR-25, BR-35, EC-13) Given a dormant binding on an account holding no knowledge item, when the person enters a correct code and leaves a support request, then a support approval based on two activity facts makes the binding verified; without approval the request expires after phone_verification.recovery_request_valid_days.
AC-42 (BR-26) Given a session opened by Telegram, when the holder pledges, then a PIN or step_up code is asked; given a code sign-in less than account.step_up_validity_minutes ago, then nothing is asked.
AC-43 (BR-26, EC-36, EC-37) Given a dormant binding and no PIN, when the holder tries to pledge, then "Confirm your number first" shows and no code goes to the number; given a step-up asked in the bot, then it continues in the mini app and no PIN is typed in the chat.
AC-44 (BR-26, BR-27) Given a PIN step-up two minutes ago, when the holder accepts an undertaking, then a fresh code is required; given an action missing from the catalogue, then no step-up is asked.
AC-45 (BR-28, EC-38) Given a health screen opened after a step-up, when the holder idles past account.step_up_validity_minutes, then the content is hidden until the next step-up, and no bot or SMS body carries that content.
AC-46 (BR-29) Given "123456", "111111" or the date of birth as DDMMYY, then the PIN is refused; given a staff-tier holder, then "Remove PIN" is unavailable; given any PIN change, then the chat and the verified number are told and no screen or log shows the PIN.
AC-47 (BR-30, EC-31) Given the PIN lock on, when the mini app is launched, then S4 shows before any content; on the web S4 returns after account.pin_lock_idle_minutes idle; the bot chat is unaffected.
AC-48 (BR-31, EC-35) Given "Forgot PIN?", when a correct code and the date of birth are entered, then a new PIN is set and the holder is told; while the account is locked the reset is refused.
AC-49 (BR-32) Given V1, security.biometric_unlock_enabled on and one PIN entry on a device, when the PIN lock appears, then the device check opens it; a code-only step-up still needs a code, and Bedonor holds no biometric data.
AC-50 (BR-33) Given a staff invitee without a PIN, when they accept the invitation, then they set a PIN after a fresh code, and an invitee to support_agent also adds an authenticator; until then every staff-tier assignment is role_assignment.blocked.
AC-51 (BR-33) Given a platform_admin sign-in, then the authenticator code is asked after the phone code; given a centre_registrar sign-in, then the PIN is asked; no Telegram route opens a staff portal; a staff-bot action marked sensitive asks the PIN in the mini app.
AC-52 (BR-34, EC-40) Given a centre_registrar resets the PIN with a code and the last four PINFL digits, then ACC-08 blocks their staff-tier assignments; when a centre_admin of their centre confirms, then the assignments are active again; the holder cannot confirm their own reset.
AC-53 (BR-34, EC-41) Given the only centre_admin of a centre resets the PIN, then the confirmation Task goes to support, which confirms only after the PINFL, document and call-back checks.
AC-54 (BR-35, EC-30) Given a support agent, then no screen shows or accepts a code, PIN or secret, every action records its source as acting on behalf, and approving a recovery for an account at level 1 needs the date of birth and the full PINFL or document number.
AC-55 (BR-36, EC-32, EC-33) Given a security check started by support or a platform_moderator, then every session ends, every device is forgotten, the holder is told, and the next sign-in, even through Telegram on a formerly known device, asks the knowledge check.
AC-56 (BR-37) Given any number, before a correct code nothing on S3, S5, S6 or S7 differs between a free number and one bound in any state.
AC-57 (BR-38) Given three changes completed or holding in 30 days, when a fourth is started, then S5 refers to support.
AC-58 (EC-11) Given a number outside +998 and outside the SMS allowlist that becomes dormant, then the challenge goes only to the linked chat.
AC-59 (EC-42) Given a lost staff phone, when the centre_admin suspends the assignment, then the sessions of that scope end at once.
AC-60 (EC-47) Given a device clock set a day ahead, then the lock end, the hold end and the free date follow platform time in Asia/Tashkent.
AC-61 (EC-1) Given two devices completing a sign-in to one account at the same moment, then two sessions exist, each passed its own checks and each produced its own new-device notice.
AC-62 (BR-13, EC-8) Given a binding that became dormant while its holder was abroad and a reminder that waited past its send-by time, when the holder re-verifies, then that reminder is never sent and messages still within their send-by time are.
AC-63 (BR-11, EC-9) Given OQ-2 adopted and a verified binding, when DNR-01 records that the person confirmed the number at check-in, then its last activity is that time; given a dormant binding, then the check-in leaves it dormant.
AC-64 (BR-9, BR-26, EC-34) Given a linked chat used by someone other than the holder, when that person signs in with the widget on a new device, then the new-device notice reaches the number by SMS, and a pledge from that session asks for the PIN or a code to the number.
AC-65 (BR-26, EC-39) Given a step_up code entered after phone_verification.code_validity_minutes, then it is refused as expired, the action is not performed and a new step-up can be asked.
AC-66 (BR-6, EC-45) Given an account merged into another by USR-02, then the merged account's sessions have ended and the survivor's next sign-in on those devices meets the new-device check.
AC-67 (EC-48) Given a challenge in progress, when the person switches the language from uz-Latn to ru, then the entries stay and the next SMS of the flow is in Russian in GSM-7 Latin letters.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Which items may the knowledge check use, and what if an account holds none? | The PIN, the last four PINFL digits, the date of birth (BR-10), as BOT-01 Q2 and ACC-01 OQ-8 propose; accounts holding none use the Telegram route or support with activity facts (BR-25); never the given name, which messages already show | Lead product manager with a security review |
| OQ-2 | Does a desk check-in at which the person confirms the number count as activity (BOT-06 OQ-8)? | Yes, for `verified` bindings only, recorded by DNR-01; it never re-verifies a dormant binding | Lead product manager (owner of `02-lifecycles`) with the DNR-01 author |
| OQ-3 | May the holder's own in-app report trigger `→ marked_foreign`, where [02 §10.2.1] names support recording the holder's report? | Yes, after the PIN or knowledge check, with `number_no_longer_holders` | Lead product manager |
| OQ-4 | How long should the protected-change hold be? | `phone_verification.change_hold_hours` as seeded; reviewed after three months of cancellation data | Product with a security review |
| OQ-5 | Authenticator app for Admin Portal roles at MVP; Telegram as a staff first factor | Required for `security.authenticator_required_roles`; Telegram never a staff first factor at MVP (ACC-02 OQ-2), revisited at V1 with passkeys | Product with a security review and the platform operator |
| OQ-6 | Parameters | Add the new parameters of section 6 to [02 §16.8], including the cap `account.lockout_max_hours`, and confirm ACC-01's session parameters | Lead product manager |
| OQ-7 | Step-up list of [00 §2.13] and [00 §4.7 SG-4] | Add connecting Telegram from the web (ACC-02 OQ-3), PIN changes, code-only legal acceptances and the knowledge check as the step-up for adding a number when no code can be sent | Lead product manager |
| OQ-8 | Reason code for `role_assignment: active → blocked` after a second-factor reset | Add `second_factor_reset` (sys) to CFG-07's `account_access` family | CFG-07 author with the ACC-08 author |
| OQ-9 | Matrix notes for BR-34 to BR-36 | M38: `centre_admin` confirms a staff second-factor reset; M49: `platform_admin` and `super_admin` for platform roles; M42: support for sole administrators; M45: `platform_moderator` starts security checks | ACC-07 author with the lead product manager |
| OQ-10 | Alignment of ACC-01 and NTF-01 | ACC-01 BR-10 refuses a number reserved by a hold, naming its end date; NTF-01 BR-12 accepts a change request's new number and a recovery number as object destinations; NTF-01 BR-11's phone-change notice goes only where BR-22 says, never to a `dormant` or `marked_foreign` old number | ACC-01 and NTF-01 authors |
| OQ-11 | One "wrong person" SMS reply at MVP, or BOT-06's confirmation round? | One reply; the grace period undoes mistakes; BOT-06's double confirmation applies to its keywords from V2 | Product with the NTF-01 author |
| OQ-12 | Is a device's biometric yes or no (V1) biometric processing under ZRU-547 Art. 27-1? | No: Bedonor receives no biometric data | Legal |
| OQ-13 | Should the phone change request become a sub-lifecycle of [02 §10.2]? | No: a transient record with outcome values, like ACC-01's verification attempt | Lead product manager |
| OQ-14 | Staff-bot second factor | ONB-06 adopts BR-33 (e) and the stop of BR-7 after "Sign out all other devices" | ONB-06 author |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Telegram and SMS gateways carry codes and notices; no processor for authenticator apps or knowledge checks | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Processor list (PRV-04); CFG-05 channel switches |
| [02 §17 OI-11] | Lock, dormancy, challenge and grace timers | Section 16.8; the deletion cooling-off checked by legal against the statutory term | ACC-02, ACC-05, ACC-06 with PRA-02, LCY-05 | Parameters of section 6, confirmed as proposed |
| [03 U5] | Number reissue and shared phones, the reason for the whole feature | Reissue happens; the delay after inactivity is unknown | Product with OPS-02 monitoring | `phone_verification.dormancy_months`; BR-8's new-device check |
| [03 U6] | Registered SMS sender for the challenge and notices | Platform sender registered before launch | Legal with product | CFG-05 |
| [03 U7] | Telegram as a familiar sign-in route | Accepted; Telegram sign-ins still meet BR-13 on dormant bindings | Product | BR-8, BR-13 |
| ZRU-547 article for security records (section 10) | Legal basis of attempts, locks, signals and support records | Terms of use plus the operator's duty to protect data | Legal | PRV-04 register |
