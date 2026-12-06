# ACC-01 — Phone-first registration and OTP login

| Field | Value |
|---|---|
| Feature ID | ACC-01 |
| Portal | Platform (cross-cutting) |
| Area | Accounts, Identity and Access |
| Priority | MVP |
| Status | Draft |
| Depends on | None |
| Related | ACC-02, ACC-03, ACC-04, ACC-05, ACC-06, ACC-07, ACC-08, BOT-01, BOT-04, BOT-06, CFG-03, CFG-05, CFG-06, DPR-01, DPR-02, GRW-01, LCY-05, LOC-01, NTF-01, NTF-03, ONB-01, OPS-02, PRA-01, PRV-01, PRV-03, PRV-05, PUB-03, REQ-01, REQ-04, REQ-05, SAF-01, SAF-02, SAF-03, SHD-01, TRS-03, USR-01, USR-02, USR-06 |

## 1. Summary

ACC-01 lets every donor, requester and staff member create a Bedonor account and sign in with a mobile number proved by a one-time code [00 §2.13 One-time code], sent through Telegram Gateway first, then by SMS, then, where a provider is contracted, as the last digits of a missed call. Numbers outside +998 are proved through Telegram, or by SMS for allowlisted countries. Registration asks only what the next step needs: a given name, then the date of birth and region (donor path) or an adult declaration (every other path), and the ordinary-data consent [00 §2.12 Ordinary-data consent]. ACC-01 refuses donor registration under 18, keeps one active account per number, protects new holders of reissued numbers, records each account's first acquisition source and owns the one-time code service that ACC-02, ACC-05, REQ-01 and PRV-05 reuse. It creates the account only: the donor profile belongs to DPR-01 and the bot conversation to BOT-01. There is no password, and email is never an identifier. Reference platforms: DonorSearch confirms phones by SMS code or the last four digits of an incoming call and tags registrations by source; eRaktKosh, Friends2Support and RoktoLagbe rely on code-checked phones; HK Blood, which signs in through Hong Kong's government iAMSmart, is rated 1.8 stars over login failures, so Bedonor uses OneID or MyID once (ACC-04) and phone or Telegram every day.

## 2. Goals and non-goals

- **Goals:**
  - Median time from phone entry to a created account: 90 seconds on the requester path, 3 minutes on the donor path.
  - At least 90% of code requests end in a correct code; at least 75% of correct codes on free numbers end in an account.
  - At least 95% of first codes delivered within 30 seconds; at least 60% of correct codes delivered through Telegram Gateway in the first three months.
  - Zero numbers holding two accounts; zero accounts created with a declared age under 18; zero codes visible on any staff or support screen.
  - Every account carries a consent record and a source; at least 95% of non-organic sources resolve to a known object.
- **Non-goals** (owner in brackets): linking a Telegram chat and Telegram sign-in (ACC-02); the bot conversation, start codes and unlinking (BOT-01) and mini-app launch sign-in (BOT-04); the donor profile, its setup and the regional waitlist (DPR-01); PINFL, documents and identity levels above 0 (ACC-03, ACC-04); recovery, phone change, lockout, PIN lock, the session and device list, the dormant-number challenge, step-up and the second factor (ACC-05); deletion and correction (ACC-06); roles (ACC-07) and staff onboarding (ACC-08); consent management and legal texts (PRV-01, PRA-01); throttling values, CAPTCHA, duplicate detection and blocklists (SAF-03; TRS-03 from V1); guest requests and claim links (REQ-01); SMS senders and template approval (CFG-05, NTF-03); referral crediting (GRW-01, V1); accounts for 16- and 17-year-olds (LCY-05, V2); SMS keywords and USSD (BOT-06, V2); voice codes (NTF-07, V2).

## 3. Users and roles

| Actor | What they do in ACC-01 |
|---|---|
| `guest` [00 role guest] | Enters or shares a number, receives and enters a code, registers; the role ends at registration |
| Account holder, any role | Signs in with a code and manages their own account ([00 §4.1] rule 9) |
| `donor` [00 role donor] | Not granted here: the role comes with the complete DPR-01 profile (DPR-01 BR-4); ACC-01 hands the donor path over |
| `requester` [00 role requester] | Contextual: ACC-01 creates the account that REQ-01 then uses |
| Staff invitee | Registers or signs in through ACC-01; ACC-08 adds the undertaking, the role and the second-factor set-up |
| New holder of the number | Proves the number and declares that the account on it is not theirs (BR-11) |
| `support_agent` [00 §4.6 M42] | Sees code delivery with the number masked and resends inside an open attempt; never sees a code, starts an attempt or creates an account (BR-23) |
| `platform_admin` [00 §4.6 M43, M50, M51] | Keeps the code channels and allowlist (CFG-05), the phone-code lists (CFG-03), regional enablement (CFG-06) and the seeded settings of section 6; works the identity review that BR-15 opens (USR-02) |
| `compliance_officer` [00 §4.6 M56, M57] | Owns the texts shown at registration (PRA-01); executes the closure of accounts shown to belong to minors (BR-15, ACC-06) |
| `system` | Sends codes, routes after a correct code, creates accounts |

Personas: [00 P1], [00 P2], [00 P3], [00 P10]. Foreign medical students and diaspora relatives have no persona; they are the case of BR-4 and BR-25.

## 4. User stories

1. As a first-time donor who lives in Telegram [00 P1], I want the code in Telegram and only a few taps, so that signing up is not paperwork.
2. As a relative who needs donors tonight [00 P3], I want an account from my number, my name and one agreement, so that I can post the request at once.
3. As a person without Telegram, I want the code by SMS or a missed call, so that I can still register.
4. As a foreign medical student with a home-country number, I want to register through Telegram and still receive my booking messages.
5. As the new owner of a reissued SIM card, I want to say the account on it is not mine, so that I can register once the number is free.
6. As a 17-year-old, I want to know why I cannot register yet and from which date I can.
7. As a regular donor on a new phone [00 P2], I want to sign in with a code and carry on.
8. As a person whose code does not arrive, I want another channel and a support route that never asks for my code.
9. As a support agent [00 P10], I want to see how a code was delivered without seeing it, so that I can help safely.
10. As the platform operator, I want every account tagged with its first source, so that we know which links and posters work.

## 5. How it works

### 5.1 Entry points

| Entry | Purpose it implies (BR-13) | Source (BR-19) |
|---|---|---|
| "Sign in" on the donor web portal; a mini app opened by a chat without a linked account (handed to the bot, BOT-01) | Asked on S5 | Kept source, else `organic` |
| Bot /start and start codes (BOT-01) | Asked by the bot | First start code (BOT-01 BR-29) |
| "Become a donor", or a gated donor action (booking, walk-in intent, pledge) | `donate` | Kept source |
| "Request blood for a patient" or another gated request action | `request` | Kept source |
| Request share link (REQ-04) | `donate` | `request_link` |
| Family invitation link or code (REQ-05) | `donate` | `family_invitation` |
| Guest claim link (REQ-01), number pre-filled | `request` | `guest_claim` |
| Staff invitation (ACC-08), number pre-filled | `staff_invitation` | `staff_invitation` |
| Centre or venue page, short link or poster QR (PUB-03) | `donate` | `centre_qr` |
| Promotion link or QR from the promotion-code list (section 6) | Asked on S5 | `promotion_link` |
| Sign-in pages of the Blood Center Portal and Admin Portal; "Connect your centre" (ONB-01) | `other` | Kept source |
| From V1: referral link (GRW-01) and event code (SHD-07); regional channel post (NTF-06); shift link (DRV-08) | `donate`; asked; `other` | `referral`, `event_code`; `regional_channel`; kept source |

A guest's gated action resumes after registration or sign-in; donor actions first pass DPR-01's setup (DPR-01 BR-5).

### 5.2 Main flow

Web, donor path, +998 mobile number:

1. "Sign in" opens S1, the language picker (uz-Latn default, uz-Cyrl, ru), pre-selected from the browser; skipped when a language was already chosen on this device (LOC-01).
2. S2: +998 pre-set, "Other country", the number field, the privacy line and "Continue in Telegram". The number is normalised (BR-2) and validated (BR-3, BR-4); SAF-03 may first ask for a light challenge.
3. A code goes out through the cascade (BR-6). S3 says where it went, masks the number, warns never to share the code (BR-22) and counts down to "Send again".
4. The person enters the code; the system checks it (BR-5, BR-7).
5. The correct code is routed (BR-10): a free number goes on to registration; a bound one to sign-in (A) or to S4 (BR-11).
6. S5 asks the purpose ("Donate blood", "Find donors for a patient", "Something else") unless the entry implies one (5.1).
7. S6 asks the given name, the date of birth and the region (SHD-01 picker at region level); the age gate (BR-14) runs on "Continue".
8. S7 shows summaries and full-text links of the ordinary-data consent, terms of use and privacy notice (PRA-01) and one action, "Agree and create account" (BR-16).
9. The account is created in one operation (BR-17) with its source (BR-19), a session (BR-20) and the welcome (section 9).
10. S8 hands the donor path to DPR-01's setup with the given name, date of birth and region pre-filled, or to DPR-01's waitlist when the region is not open (BR-18); other paths return to the action that started the flow or to the home (DPR-02).

### 5.3 Alternative flows

- **A. Sign-in.** A correct code on a `phone_verification.verified` binding signs the person in after the ACC-05 checks (BR-20), with the outcome for the account's state (BR-21). On a device that never signed in to that account (ACC-05 device list), S4 comes first (BR-11).
- **B. Telegram bot.** BOT-01 runs the chat flow (language, number, consent, questions) under BR-4 (a +998 number always needs a code), BR-13, BR-14, BR-16 and BR-17; the account is created with the chat linked (`telegram_link: not_linked → linked` [02 §10.2.2], ACC-02).
- **C. Mini app.** A chat without a linked account is handed to the bot to register (BOT-01); linked chats sign in from launch data (BOT-04).
- **D. Number outside +998 on the web.** Channels per BR-4. When nothing can reach the number, S3 offers "Continue in Telegram" and says that an Uzbek mobile number, or a walk-in visit with a document (DNR-01), works too; after registration BR-25 applies.
- **E. Requester and other paths.** S6 asks the given name and the tick "I am 18 or older" (BR-15); no date of birth or region.
- **F. Pre-filled number.** Guest claim (REQ-01) and staff invitation (ACC-08) links pre-fill the number they were sent to; family invitations (REQ-05) and share links pre-fill only the purpose. A fresh code is always required, because links get forwarded, and another number may be entered (EC-29).
- **G. Staff portals.** The Blood Center Portal and Admin Portal sign-in pages use the same code flow, then ACC-05's second factor. A free number registers with purpose `other` and lands on "No access yet", from which ONB-01 or a pending ACC-08 invitation continues.
- **H. Refusals.** Under 18 (BR-14), no adult tick (BR-15), consent declined (BR-16), blocklisted (BR-12), number not free (BR-11). A region not yet open never refuses the account (BR-18).
- **I. "Become a donor" later.** DPR-01 opens its setup pre-filled with any registration values; DPR-01 BR-2 and DPR-01 BR-3 apply, and an under-age date confirmed on an account created with the adult tick triggers BR-15.

### 5.4 States and transitions

ACC-01 owns the `account` machine with ACC-05, ACC-06, USR-04 and USR-09 [02 §2.1], defines only the creation of an account and adds no state or transition ([00 §5.5] RF-3).

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `account.active` [02 §10.1] | Created at the end of registration | Creation only here; later transitions belong to ACC-05, ACC-06, USR-02, USR-04, USR-09 | Holder at the consent step; `guest` claiming a request (REQ-01); invitee accepting a role invitation (ACC-08) | Consent records (PRV-01); source (BR-19); SAF-03 duplicate checks; Notify holder welcome [personal, T]; registration values handed to DPR-01 on the donor path |
| `phone_verification.verified` [02 §10.2.1] | First binding of the number | Created with its method. `phone_verification: verified → marked_foreign` and `phone_verification: dormant → marked_foreign` when a person answers "This number is new to me" (BR-11) | `system` after a correct code or Telegram-linked verification; new holder of the number | Method and time recorded; on a declaration, the ACC-05 side effects |
| `identity_level.level_0` [02 §8.4] | Initial level of every new account | Set at creation; raised by ACC-03 | `system` | Gated actions show the "add your PINFL" step (ACC-03) |
| `telegram_link: not_linked → linked` [02 §10.2.2] | Registration in the bot links its chat | Per ACC-02 | Holder | The bot becomes the default channel |

ACC-01 also reads `phone_verification.dormant` and `phone_verification.marked_foreign` (S4, then the ACC-05 challenge, BR-11) and `phone_verification.detached` (number free; also the result of `account.deleted`), and reads without changing them, at sign-in, `account.locked`, `account.suspended`, `account.banned`, `account.pending_deletion`, `account.merged` and `account.deceased` (V1) (BR-21). It sets the flag `account.identity_review` [02 §10.2.3] under BR-15. Wrong entries feed `account: active → locked` under ACC-05. The verification attempt and the unfinished registration are transient records, not lifecycles.

### 5.5 Screens and key UI elements

- **S1 Language.** One button per language, each in its own script; English only on staff invitations at MVP (LOC-01 BR-3).
- **S2 Phone.** Country selector (+998 default), number field with the display mask, "Continue", "Continue in Telegram" (a bot deep link carrying the language and any kept source), the privacy line. Inline errors: wrong digit count, letters or an email address, a landline, an unsupported number. "Continue" is disabled while sending, so a double tap sends one code.
- **S3 Code.** Where the code went, with an icon and words ("Open Telegram: the code comes from Telegram's own verification account, not from a person or a bot"; "Check your SMS"; "Do not answer or call back; enter the last digits of the number that called"); the masked number; one code field sized to the latest channel, with the switch "I have a code from SMS or Telegram" / "I have the last digits of a call" (BR-5); paste, the phone's autofill and auto-submit at the field's length; the countdown, then "Send again", "Send by SMS instead", "Call me instead" (when on) and "Change number"; the code warning; the "This is a shared device" tick; the support link after a failed resend. Errors: wrong code with entries left; expired; limit reached with the next allowed time; "We could not send a code". Usable with a screen reader and the numeric keypad.
- **S4 This number already has a Bedonor account** (BR-11). No detail of the account. "Continue to my account" and "This number is new to me"; the second opens a confirmation that explains the free date and offers "Tell me when it is free".
- **S5 Purpose.** Three choices and "I already have an account with another number" (sign-in with that number, or ACC-05 recovery); skipped when the entry implies a purpose.
- **S6 Basics.** Given name ("How should we address you?"). Donor path: date of birth in three fields (DD.MM.YYYY) and the region picker with SHD-01's note telling Toshkent viloyati from Toshkent shahri. Other paths: the tick "I am 18 or older", the age rendered from `eligibility.age.min_years`. An under-age date opens a confirmation dialog.
- **S7 Consent.** Summaries, full-text links, "Agree and create account", "Not now".
- **S8 Done.** "Your account is ready" and the next step: DPR-01 setup or waitlist, the action that started the flow, or "Connect Telegram" as the main action when BR-25 applies.
- **S9 Outcome pages.** Under age (the date registration opens, the knowledge base, PUB-02); no adult tick (an adult relative, the centre desk, MOD-06, the public pages); consent declined; number not free (free date); cannot register this number (neutral, support route).

Channel matrix ([00 §5.2]; ACC-01 is a PLT feature used on every donor surface):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: link, QR, button, gated action | Complete | Complete (/start, start codes, BOT-01) | Handoff → bot to register; Complete for linked chats (BOT-04) | None; keywords from V2 (BOT-06) | Handoff → bot or web (poster QR); staff never enter a number, code or consent for a person ([00 §4.7 SG-9]) |
| Identify: enter or share the number | Complete | Complete (own contact or typed number) | Handoff → bot | None | None |
| Receive and enter the code | Complete (Telegram Gateway, SMS or call; typed on S3) | Complete (typed in chat; not needed for an own contact outside +998) | Handoff → bot | Notify (the SMS code itself) | None |
| Purpose, basics, consent | Complete | Complete (chat questions, BOT-01) | Handoff → bot | None | None |
| Welcome and next step | Complete | Notify (welcome); Handoff → mini app for DPR-01 setup | Complete | Notify (welcome when no chat is linked) | None |
| Sign in later | Complete (code; Login Widget, ACC-02) | Complete (linked chat, ACC-02) | Complete (launch data, BOT-04) | Notify (code) | None |
| Recovery when a step fails | Complete (resend, switch channel, support link); Assisted by support chat or phone (USR-06), never seeing a code | Complete (restart, typed number, Help) | Handoff → bot | Notify (codes) | None: centre staff cannot send or check codes |

## 6. Business rules

- **BR-1 Phone is the identifier.** Accounts are created and signed in with a mobile number: there are no passwords or usernames, and email never signs a person in, recovers an account, proves a number or identifies a duplicate. PINFL and documents identify a person (ACC-03, SAF-03) but are never a sign-in route. Telegram (ACC-02) and mini-app launch data (BOT-04) sign in only accounts created with a verified number; an account whose binding later becomes `phone_verification.detached` keeps Telegram sign-in while a chat is linked, otherwise it is recovered through support (USR-06) ([02 §10.2.1]; [02 §10.2.4] invariant 6).
- **BR-2 Input and format.** Accepted: digits with spaces, dashes, dots or brackets; with or without +998, 998 or 00998; or the nine national digits. Invisible characters and non-breaking spaces are removed and other digit forms (Arabic-Indic, full-width) read as 0-9 before checking. Another code after + or 00 makes a number outside +998. Numbers are stored in E.164, displayed per [00 §5.6] WR-6 and masked on screens and in messages as `+998 90 *** ** 67` (operator code and last two digits). Letters, an email address or a wrong digit count give an inline error and send nothing.
- **BR-3 +998 validation.** Nine national digits and a code on the active mobile list seeded from [03 §5] (CFG-03 BR-26). Landline area codes are refused before sending, whatever the channel, because landlines never receive codes and are never account numbers [03 §5]. A code on neither list, or a retired one, gets one "Please check the number" confirmation, then proceeds, and OPS-02 reports it to `platform_admin` ([03 U5]); a number taken from a shared Telegram contact skips the confirmation but is still reported. The operator is never inferred for routing or price.
- **BR-4 Numbers outside +998.** Like every new account, they start at identity level 0 ([00 §4.2]). They are proved by Telegram-linked verification ([02 §10.2.1]), meaning a Telegram Gateway code or, in the bot, a shared contact that Telegram marks as the sender's own (method `telegram_contact`, BOT-01 BR-8), or by an SMS code when the country is on `channel.sms_international_allowlist` (empty at launch, OQ-1). Missed calls go only to +998 mobiles. Ranges that no operator serves by SMS or call, such as the anonymous +888 numbers, are refused on S2. A +998 number always needs a code, even when shared as a contact in the bot (OQ-2).
- **BR-5 One-time code service.** Codes are random and numeric, `phone_verification.code_length` digits (a missed call: the last `phone_verification.missed_call_digits` digits of the calling number), valid for `phone_verification.code_validity_minutes`, single-use and bound to one number, one purpose and the requesting browser, mini-app or chat session. Purposes: `sign_in` (registration and sign-in, ACC-01); `guest_request` (REQ-01); `patient_consent` (PRV-05); `telegram_confirmation` (ACC-02); `recovery`, `phone_change`, `step_up` (also covering code-confirmed acceptances such as ONB-01's signatory acceptance) and `dormant_challenge` (ACC-05). A feature asks for a code only under a listed purpose (OQ-6). An attempt is the set of codes sent for one number, purpose and session: any unexpired code of the attempt is accepted, since an SMS can arrive after a resend, and a correct entry ends the attempt. When an attempt holds codes of both lengths, S3's field follows the latest channel and its switch accepts the other length; nothing is auto-submitted at the wrong length. Nobody, support and administrators included, can see a code, and codes are never stored readably.
- **BR-6 Delivery cascade.** (1) Telegram Gateway when Telegram confirms the number can receive codes; it reaches the Telegram account on the number even if the person never started the Bedonor bot (to confirm at integration, OQ-5). (2) SMS from the platform sender (CFG-05 BR-20): at once when Telegram cannot deliver, automatically after `phone_verification.telegram_fallback_seconds` without a Telegram delivery report, or on "Send by SMS instead". (3) A missed call, for +998 mobiles only, offered at a resend after an SMS was sent or failed. A switched-off or failing channel, including SMS without a usable sender, is skipped for the rest of the attempt. Platform-side failures never count as wrong entries or toward the person's limits; when nothing can deliver, S3 shows "We could not send a code" with a retry and OPS-02 raises the failure.
- **BR-7 Wrong entries and limits.** After `phone_verification.max_wrong_entries` wrong entries the attempt ends and its codes are void. On a number bound to an account the entries also count toward `account.max_failed_attempts` within `account.failed_attempts_window_minutes`, which locks the account under ACC-05 ([02 §10.1.3]); S3 never says that an account exists or is locked, and the lock shows only after a correct code (BR-21). Send limits per number, device and network are SAF-03's (interim seeds, BR-26); when a limit refuses, nothing is sent and S3 shows when a new code is possible and the support route, in the same words for every number.
- **BR-8 Resend.** "Send again", "Send by SMS instead" and "Call me instead" open `phone_verification.resend_cooldown_seconds` after the last send; "Send again" uses the channel that last delivered, or the next one in the cascade if it failed. Earlier unexpired codes stay valid. "Change number" abandons the attempt and voids its codes.
- **BR-9 No enumeration.** Until a correct code is entered, screens, wording and sending are identical for every number: free, bound in any state, marked foreign or blocklisted. Codes go out in all these cases unless a limit refuses. They are addressed to the number being verified, not to any account ([00 §5.1] MS-5), so the delivery limits for dormant and marked-foreign numbers ([02 §10.2.4] invariant 1) do not apply to them; a code opens nothing by itself.
- **BR-10 One active account per number; routing.** After a correct code the system decides in this order: (1) a binding in `phone_verification.verified`, `dormant` or `marked_foreign` leads to sign-in or S4 (BR-11), never to a second account ([02 §10.2.4] invariant 2; [02 §10.1.2] invariant 1); (2) a binding detached by a merge less than `account.merge_reversal_days` ago leads to a page naming the surviving account's number, masked, and the support route ([02 §10.1] `merged`); (3) otherwise the number is free: the blocklist check (BR-12), then registration. The code proves only that the person holds the number now; for a `dormant` or `marked_foreign` binding the ACC-05 challenge decides access (OQ-8).
- **BR-11 Possible new holder of the number.** S4 appears after a correct code on a `verified` binding from a device that never signed in to the account, and on every `dormant` or `marked_foreign` binding. "Continue to my account" goes to the ACC-05 checks, including the challenge for `dormant` and `marked_foreign`. "This number is new to me" records the person as the new holder: `phone_verification: verified → marked_foreign` or `phone_verification: dormant → marked_foreign` [02 §10.2.1] with the ACC-05 side effects; a binding already `marked_foreign` stays as it is. No account is created and the person sees the free date, `phone_verification.detach_grace_days` after the binding became `marked_foreign`. "Tell me when it is free" keeps the number for one `public` notice when the binding becomes `phone_verification.detached`, then deletes it; the request lapses if the binding returns to `verified`.
- **BR-12 Blocklist.** For a free number, SAF-03 (TRS-03 from V1) decides whether the number and the device may register. A number or device blocklisted after a ban ([02 §15.2]) creates no account and sees the neutral "This number cannot be used to create an account" with the support route (USR-06), never the reason; the refusal is the same whatever triggered it. A person who shows support that a blocklisted number was reissued to them (for example with the operator contract) is referred to the blocklist owner, which may lift the number entry; device entries stay. The banned holder's own bound number follows BR-21.
- **BR-13 What registration asks.** Per purpose: the given name for everyone; the date of birth and region for `donate`; the adult tick for `request`, `staff_invitation` and `other`; then the consents. Never a PINFL, document, sex, blood group, email, password or health question: those come when needed (ACC-03, DPR-01, PRV-01), as [00 P1] asks. Every channel asks the same items for the same purpose; the bot may add the district on the donor path, which ACC-01 passes to DPR-01 with the region (OQ-9). Changing the purpose with "Back" drops answers the new purpose does not ask.
- **BR-14 Age gate.** Age is computed from the declared date of birth for today in Asia/Tashkent ([01 §1.4] R-DATE-01), years counted per R-DATE-04, so a 29 February birthday falls on 1 March. Below `eligibility.age.min_years` [01 §4.1], a legal hard stop ([01 §1.5] L1) under Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9 and Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 6, the person confirms the date once; then nothing is created, the entries and the proof of the number are discarded, only an anonymous count is kept, and S9 names the date from which registration opens. No consent of an under-18 person is recorded, whatever order the channel uses (BR-16). Profiles created later follow DPR-01 BR-2. At the desk the identity document decides (Regulation 2556 Art. 12; [02 §8.4.2] invariant 6). Upper age limits never block registration; they act through donor status ([02 §8.1], DPR-02).
- **BR-15 Adult accounts only.** All accounts are adult accounts at MVP ([02 §10.1.2] invariant 9), since minors' data needs parental consent (Personal Data Law ZRU-547 (2019) Art. 21). Paths without a date of birth need the tick "I am 18 or older", stored with its time; without it no account is created and S9 points to an adult relative, the centre desk (MOD-06) and the public pages. When a holder is later shown to be under `eligibility.age.min_years` (a date confirmed in DPR-01's setup, which DPR-01 BR-2 refuses; a desk document recorded through DNR-01; OneID from V1): (1) the account gets `account.identity_review` [02 §10.2.3] and a Task in the USR-02 queue; (2) donor actions (booking, walk-in intents, pledges, matching and alerts) are refused, the donor profile is read-only, and open appointments, intents and pledge visits are cancelled or released with reason `not_eligible_on_date`, while requests keep running; (3) the holder is told [personal, T]; (4) `platform_admin` checks a document: an adult's flag is cleared and the date corrected (ACC-06); a confirmed minor is passed to the `compliance_officer`, who closes the account through ACC-06 (`account: active → pending_deletion`, then the deletion cascade of [02 §15.2]) (OQ-3).
- **BR-16 Consent.** The account is created only by "Agree and create account", or the bot's equivalent (BOT-01 BR-11), on a screen showing the current ordinary-data consent, terms of use and privacy notice (PRA-01), nothing pre-ticked. PRV-01 records each version with channel and time when the account is created [00 §2.12 Consent]; an acceptance given earlier in a channel's flow is held with the unfinished registration and discarded with it. The version shown is the version recorded; if PRA-01 published a newer one meanwhile, PRV-01's re-consent asks for it before the next gated action. Registration takes no health data, no health-data consent (`OD-09`) and no opt-ins (PRV-01, DPR-08). Declining discards everything entered.
- **BR-17 Account creation.** "Agree and create account" creates in one operation: the account (`account.active`); the binding (`phone_verification.verified` with method and time); `identity_level.level_0`; the consent records; the purpose and source; `interface_language` and `sms_alphabet` = `latin` (LOC-01 BR-3); the given name; on the donor path the declared date of birth and region, which DPR-01 pre-fills; in the bot, the chat link (ACC-02); and a session. SAF-03 then runs its duplicate checks ([02 §10.1]). Creation must happen within `phone_verification.registration_window_minutes` of the correct code: inside the window the same browser or chat resumes where it stopped; after it, answers may be kept (BOT-01 BR-15) but the number is proved again before creation. Of two concurrent creations for one number the first committed wins and the other sees "This number already has an account. Sign in" ([02 §1.6] R-4). Nobody creates an account for someone else: desk staff create centre records (DNR-01), support cannot create accounts, and nobody records a consent for another person ([00 §4.7 SG-9]).
- **BR-18 Regional gate.** ACC-01 never refuses an account because of the region and never gates the requester or other paths. On the donor path, when CFG-06 has not opened donor registration in the chosen region ([02 §9.1.2] invariant 2; [00 §2.15 Regional rollout]), S8 opens DPR-01's waitlist with the region pre-filled (DPR-01 BR-3, A4) instead of the setup. The waitlist entry and the "registration is open" notice are DPR-01's; ACC-01 sends none.
- **BR-19 Acquisition source.** Each account records its channel and its first-touch source: the first source-bearing link, QR or start code opened in the browser or chat within `registration.source_keep_hours` before the account is created. "Continue in Telegram" carries a kept web source into the bot, where BOT-01 BR-29 keeps the first start code. The source is checked against the object it names (request, invitation, claim, staff invitation, venue code, promotion code); an invalid or expired code is stored as `unknown_code`, no source as `organic`. Promotion codes come from the seeded promotion-code list (section 6) and follow BOT-01 BR-25 (at most 64 Latin letters, digits, `_` or `-`, with ACC-01's type prefix). The source is written once, never changed and never shown per person to users or centres; GRW-01 (V1) reads referrals, ANA-02 (V1) the aggregates.
- **BR-20 Sessions.** A session opens only after the ACC-05 checks: lock, dormant challenge, the second factor for any centre, hospital, regional or platform role ([00 §4.7 SG-4]) and the new-device notice. For accounts without such roles a session ends after `account.session_idle_days` without use or `account.session_max_days` in all, or when the browser or mini app closes if "This is a shared device" was ticked; ACC-05 sets the staff limits and may replace these (OQ-7).
- **BR-21 Sign-in by account state** ([02 §10.1]), read when the code is accepted ([02 §1.6] R-4). `active`: signed in. `locked`: the unlock time and the support route. `suspended` and `banned`: the restricted screens only. `pending_deletion`: signed in, with the execution date and a cancel option (ACC-06). `merged`: the page of BR-10. `deceased` (V1): S4 shows "This account is closed" in place of "Continue to my account"; "This number is new to me" works as in BR-11 and nothing about the holder is shown.
- **BR-22 Code message content.** The purpose, the code, "Bedonor never asks for this code; do not share it", "If you did not ask for it, ignore this message", the official handle [00 §2.11 Official handle] (SAF-01) and nothing else; where it fits, the SMS closes with the line that lets phones offer the code for autofill only on the Bedonor site. Each SMS is one segment in the person's language, in GSM-7 Latin with plain apostrophes and 1995 spellings (Russian romanised) before an account exists and for holders whose `sms_alphabet` is `latin`; Cyrillic only for holders who set `sms_alphabet` to `cyrillic` (LOC-01 BR-3; [00 §5.1] MS-4; CFG-05 BR-8 and CFG-05 BR-9). Code texts are fixed-wording keys (CFG-05 BR-7). Codes are paid by the platform, never from a centre's SMS budget (SHD-08). Telegram words its own Gateway messages (CFG-05 BR-10).
- **BR-23 Support limits.** `support_agent` sees per attempt the masked number, channels, statuses and times (USR-06, OPS-02) and may resend only inside an attempt the person opened that has not ended, on a channel the cascade allows; the resend is audited and counts toward the person's limits. Support cannot see codes, start an attempt, verify a number, create an account or unlock outside ACC-05's rules.
- **BR-24 Channel control.** `platform_admin` switches each code channel (`channel.code_telegram_gateway_enabled`, `channel.code_sms_enabled`, `channel.code_missed_call_enabled`) and edits `channel.sms_international_allowlist` in CFG-05. Switching off is protective and immediate; switching on and allowlist changes take effect after a second `platform_admin` approves (CFG-05 BR-14 and CFG-05 BR-21). A switched-off channel is skipped at once. SMS codes cannot be switched off while missed-call codes are off, because SMS is then the only route to +998 numbers that Telegram cannot reach.
- **BR-25 Reachable after registration.** An account whose number is outside +998 and not on `channel.sms_international_allowlist`, with no linked chat, has no dependable message route at MVP (BOT-01 BR-23; inbox from V1, NTF-04). S8 therefore makes "Connect Telegram" (BOT-01 A3, ACC-02) the main action; until a chat is linked, the home shows a banner and actions that promise a message (booking, walk-in intent, pledge, request) warn "You will not receive messages until you connect Telegram" before confirming. OPS-02 counts such accounts.
- **BR-26 Interim send limits.** SAF-03 owns throttling. Until SAF-03 is live, ACC-01 applies the seeded limits of section 6 across all purposes, and SAF-03 adopts or replaces them (OQ-10); past the per-network limit S2 asks for the light challenge instead of refusing.

Parameters. Existing parameters keep their values in their home sections ([00 §5.5] RF-2). The new ones are proposed for [02 §16.8] as limits of `phone_verification` and `account` (OQ-6); at MVP they are seeded configuration ([00 §2.15 Seeded configuration]) that `platform_admin` changes through a configuration release, with no editor.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `eligibility.age.min_years` [01 §4.1] | As [01 §4.1] (legal, L1) | Rule profile only (RUL-01; editor CFG-01 at V1) after medical sign-off; never below the legal floor ([01 §1.5] R-OVR-01) | BR-14, BR-15 |
| `account.max_failed_attempts`, `account.failed_attempts_window_minutes`, `account.lockout_minutes` [02 §16.8] | As [02 §16.8] | ACC-05 | BR-7 |
| `phone_verification.detach_grace_days` [02 §16.8] | As [02 §16.8] | ACC-05 | BR-11 |
| `account.merge_reversal_days` [02 §16.8] | As [02 §16.8] | USR-02 | BR-10 |
| `phone_verification.code_length` (proposed) | 6 | `platform_admin` | BR-5 |
| `phone_verification.missed_call_digits` (proposed) | 4, as the provider sets | `platform_admin` | BR-5 |
| `phone_verification.code_validity_minutes` (proposed) | 10 | `platform_admin` | BR-5 |
| `phone_verification.max_wrong_entries` (proposed) | 3 per attempt | `platform_admin` | BR-7 |
| `phone_verification.resend_cooldown_seconds` (proposed) | 60 | `platform_admin` | BR-8 |
| `phone_verification.telegram_fallback_seconds` (proposed) | 30 | `platform_admin` | BR-6 |
| `phone_verification.registration_window_minutes` (proposed) | 30 | `platform_admin` | BR-17 |
| `account.session_idle_days` (proposed) | 30 | `platform_admin` until ACC-05 sets it | BR-20 |
| `account.session_max_days` (proposed) | 180 | `platform_admin` until ACC-05 sets it | BR-20 |

| Setting (not a parameter) | MVP seed | Who can change |
|---|---|---|
| `channel.code_telegram_gateway_enabled`, `channel.code_sms_enabled`, `channel.code_missed_call_enabled` | On, on, off until a provider is contracted (OQ-4) | `platform_admin` (CFG-05; BR-24) |
| `channel.sms_international_allowlist` | Empty (OQ-1) | `platform_admin` (CFG-05; BR-24) |
| +998 mobile and landline code lists | Mobile codes of [03 §5]; landline area codes from the national numbering plan (unverified, [03 U5]) | `platform_admin` (CFG-03) |
| Donor registration per region | Closed until CFG-06 opens a region, Tashkent and one or two regions first ([00 §2.15 Regional rollout]) | `platform_admin` (CFG-06) |
| `registration.source_keep_hours` (proposed feature setting) | 24, matching `bot.pending_code_hours` (BOT-01) | `platform_admin`, configuration release |
| Promotion-code list: code, label, owner, valid from and to | Empty; codes added for national campaigns such as Donor Week | `platform_admin`, configuration release (no editor at MVP) |
| Interim send limits (BR-26), all purposes together | Per number: 5 sends in a rolling hour, 10 in 24 hours; per device: 5 different numbers in 24 hours; per network address: 30 sends in an hour, then the light challenge | SAF-03 (proposed seed) |
| Code texts | uz-Latn, uz-Cyrl and ru; GSM-7 Latin SMS for each, Cyrillic SMS for uz-Cyrl and ru | Seeded fixed-wording keys; changed in CFG-05 with compliance review (CFG-05 BR-7) |
| Welcome text | uz-Latn, uz-Cyrl and ru | NTF-03 template, seeded until CFG-05 edits it |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Phone number | Text, E.164 | Yes | BR-2 to BR-4; unique among bindings that are not `detached` | Personal. Self; support masked; centres see only that a contact route exists (PRV-02) |
| Phone country | ISO 3166-1 alpha-2 | Yes | Derived from the number | Platform |
| Verification method | Enum: `telegram_gateway`, `sms`, `missed_call`, `telegram_contact` | Yes | Set on the binding | Self (security settings, ACC-05); support |
| Verified at | Date and time, Asia/Tashkent | Yes | System | As above |
| Given name | Text, 2-50 characters | Yes | Letters of the Latin and Cyrillic scripts, including Uzbek (1995 and 2026 forms), Karakalpak and other diacritic letters; space, hyphen, any apostrophe form stored as the official character [03 §8]; at least two letters; no digits, links or emoji | Personal. Self; support (USR-01); centres where the person visits (DNR-09); used in messages; DPR-01 holds the names as on the document |
| `interface_language` | Enum: `uz-Latn` (default), `uz-Cyrl`, `ru`; `en` only on staff invitations at MVP | Yes | LOC-01 BR-3 | Self; later changes in LOC-01 and NTF-02 |
| `sms_alphabet` | Enum: `latin`, `cyrillic` | Yes | `latin` at creation (LOC-01 BR-3) | Self; read by NTF-01 |
| Registration purpose | Enum: `donate`, `request`, `staff_invitation`, `other` | Yes | From the entry (5.1) or S5 | Platform aggregates |
| Declared date of birth | Date | Donor path | Real calendar date, not in the future, age at most 120; BR-14 | Personal. Kept on the account for DPR-01's pre-fill and BR-15; once DPR-01 holds a date of birth, DPR-01's value is used. Self, support, centres per PRV-02 |
| Adult declaration | Yes, with time | Other paths | Must be yes | Platform; evidence for BR-15 |
| Registration region | ISO 3166-2 code (SHD-01) | Donor path | One of the 14 first-level units [03 §3]; region only (SHD-01 BR-10) | Personal. Pre-fills DPR-01; aggregates |
| Acquisition channel | Enum: `web`, `telegram_bot`, `mini_app` | Yes | `web` covers every web portal | Platform only |
| Acquisition source | Enum: `organic`, `request_link`, `family_invitation`, `guest_claim`, `staff_invitation`, `centre_qr`, `promotion_link`, `unknown_code`; from V1 `referral`, `event_code`, `regional_channel` | Yes | BR-19 | Platform only; never shown per person to users or centres |
| Acquisition reference | Text, up to 64 characters | No | The request, invitation, claim, venue, promotion, event or referral code it names | Platform; GRW-01 reads referrals |
| Consent records | References to PRV-01 log entries (ordinary-data consent, terms, privacy notice: version, channel, time) | Yes | — | Self; `compliance_officer` |
| Shared-device flag | Yes/no per session | No | — | Self |
| Message reachability | Derived, not stored: whether a linked chat or SMS can reach the account | System | BR-25 | Self (banner); OPS-02 counts |
| Verification attempt (transient) | Number, purpose, requesting session, channels with send time and delivery status, wrong entries, outcome (`verified`, `expired`, `entries_exhausted`, `abandoned`, `refused`, `send_failed`) | System | Code values never stored readably | Support sees the masked number, channels and statuses; deleted when the attempt ends, leaving the delivery-log entry |
| New-holder notice request | Number, binding reference, language | No | BR-11 | Deleted after the notice or when the binding returns to `verified` |
| Under-age refusal count | Day, channel, purpose | System | No personal data | Platform aggregates |

Reference data: the +998 mobile and landline code lists (CFG-03, seeded from [03 §5]); country calling codes with the international SMS allowlist (CFG-05); regions (SHD-01, [03 §3]); consent, terms, privacy and scam-warning texts (PRA-01); languages (LOC-01); regional enablement (CFG-06); the promotion-code list and the code and welcome texts (section 6).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | Number typed with spaces, brackets, 998, 00998 or nine digits only | Normalised to E.164 (BR-2) |
| EC-2 | Landline number, typed or shared as a contact | Refused before sending (BR-3) |
| EC-3 | Operator code on neither list, or retired | One confirmation, then sent; reported to `platform_admin`; no confirmation for a shared contact (BR-3) |
| EC-4 | Email address, Telegram username or letters typed | Inline error; nothing sent (BR-1, BR-2) |
| EC-5 | The Telegram account on the number belongs to someone else (a previous holder, a relative), so the person never sees the Telegram code | SMS after the fallback timer or on "Send by SMS instead"; the Telegram code expires unused and opens nothing (BR-6, BR-9) |
| EC-6 | SMS arrives after a resend | Any unexpired code of the attempt is accepted (BR-5) |
| EC-7 | Code expired, or too many wrong entries | Attempt ends; new code after the cooldown; on an account the entries count toward the lock (BR-7) |
| EC-8 | A limit refuses more codes for the number, device or network | Nothing sent; next allowed time and support route, the same for every number (BR-7, BR-26) |
| EC-9 | One gateway fails, the platform SMS sender is suspended, or every channel fails | Next channel; if none, "We could not send a code" with a retry, not counted against the person; OPS-02 alert (BR-6) |
| EC-10 | Holder signs in on a new phone, or someone uses a swapped SIM or stolen phone | S4, then the ACC-05 checks, the new-device notice to the linked chat, remote sign-out and step-up for sensitive actions (BR-11, BR-20) |
| EC-11 | Reissued number whose previous holder's binding is still `verified` | "This number is new to me" → `phone_verification.marked_foreign`, free date, optional notice; no access to the old account (BR-11) |
| EC-12 | Binding `dormant` | S4; "Continue to my account" → ACC-05 challenge; "new to me", or a failed challenge, → `marked_foreign` and the free date (BR-10, BR-11) |
| EC-13 | Binding already `marked_foreign` | S4; "new to me" shows the free date; "Continue" → ACC-05 challenge, which can return it to `verified` within the grace period (BR-11) |
| EC-14 | Two family members share one number | One account per number; the other uses their own number, a dependant profile from V1 (DPR-09) or the desk (DNR-01) (BR-10) |
| EC-15 | One person registers two numbers | Two level-0 accounts are possible; SAF-03 records device signals; when a PINFL shows the duplicate, USR-02 merges ([02 §10.1]) |
| EC-16 | Number or device blocklisted after a ban | Neutral refusal with the support route (BR-12) |
| EC-17 | Account `locked`, `suspended`, `banned` or `pending_deletion`; number of a merged account | BR-21; a merged account's number leads to the page of BR-10 |
| EC-18 | Account deleted earlier, or the person has only a centre record (DNR-01) or a legacy import (DNR-07) | The number is free; a new account is created with no link to the deleted one; centre records are claimed later by PINFL (ACC-03, DNR-07) |
| EC-19 | Under 18; 18th birthday today; born on 29 February; wrong device clock | BR-14 on platform time in Asia/Tashkent |
| EC-20 | Date of birth in the future or giving an age above 120 | Field error; nothing created |
| EC-21 | Declared adult, later shown under 18 | BR-15 |
| EC-22 | Donor path in a region where donor registration is not open; a student away from home | Account created; S8 opens the DPR-01 waitlist (BR-18); the person may pick the region where they live or study now (DPR-01 E-3) |
| EC-23 | Consent declined, tab closed, or registration window passed | Nothing kept on decline; resume inside the window; the number is proved again after it (BR-16, BR-17) |
| EC-24 | Two devices finish registration for one number at once | First committed wins (BR-17) |
| EC-25 | Someone registers a relative's number while the relative reads out the code | Forbidden by the terms and undetectable at level 0; the holder reports through support (USR-06, SAF-02); the desk document decides identity (DNR-01) |
| EC-26 | A caller or look-alike bot asks for the code | Warnings in every code message and on S3; purpose and session binding (BR-5); ACC-05 new-device notice; reports through SAF-02 |
| EC-27 | Missed call answered or called back | S3 says not to; the digits are read from the call log either way |
| EC-28 | The person blocks the bot before the welcome | `telegram_link.broken` (ACC-02); the welcome falls back to SMS, or shows on screen only for an account under BR-25 |
| EC-29 | Staff invitation opened with another number | ACC-01 verifies the number actually entered and grants no role; ACC-08 decides on the invitation |
| EC-30 | Language switched mid-flow | Entries kept; texts change; the next SMS uses the new language in GSM-7 Latin (BR-22) |
| EC-31 | Number outside +998 and outside the allowlist registered on the web without a linked chat | Account created; "Connect Telegram" is the main action; banner and warnings until linked (BR-25) |
| EC-32 | +888 anonymous number or another range no operator serves | Refused on S2 (BR-4) |
| EC-33 | Number or code pasted with invisible characters, other digit forms, or inside a whole SMS text | Characters cleaned and digits read (BR-2); from a pasted SMS only the code is taken |
| EC-34 | Missed-call digits requested, then the earlier SMS arrives | The field switch accepts the six-digit code; nothing is auto-submitted at the wrong length (BR-5) |
| EC-35 | "Change number" during an attempt | Attempt abandoned, codes void (BR-8); the new number starts a new attempt within the limits |
| EC-36 | Someone enters wrong codes for another person's number to lock them out | The ACC-05 lock is never shown before a correct code (BR-7); existing sessions, commitments and messages continue while new sign-ins, Telegram included, wait for the lock to end or for support (USR-06); the holder gets ACC-05's lock notice; limits slow repeats (BR-26) |
| EC-37 | Free number whose earlier account still exists without a number (detached after a disputed new-holder declaration) | Registration proceeds; S5's "I already have an account with another number" leads to ACC-05 recovery; a duplicate found later is merged (USR-02) |
| EC-38 | Number used earlier for a guest request (REQ-01) | Registration proceeds; REQ-01 offers the claim after sign-in |
| EC-39 | Reissued number of a banned holder | Neutral refusal; support refers proof of the reissue to the blocklist owner, which may lift the number entry (BR-12) |
| EC-40 | Number of a deceased holder (V1), now used by a relative | S4 with "This account is closed"; "new to me" frees the number after the grace period; nothing about the holder is shown (BR-21) |
| EC-41 | Date of birth above the upper donation age | Account created; DPR-01 and DPR-02 apply `donor_status.age_limit_reached` or the age-approval flag; never refused at registration (BR-14) |
| EC-42 | Consent text changes while S7 is open | The version shown is recorded; re-consent before the next gated action (BR-16) |
| EC-43 | Refused under-age person retries with an older date | Treated as a new registration, since nothing was kept; the false declaration breaches the terms; the desk document decides (DNR-01) and BR-15 applies |
| EC-44 | SMS pumping or scripted mass registration | Interim limits and the light challenge (BR-26); empty international allowlist (OQ-1); OPS-02 cost alert; `platform_admin` may switch a channel off (BR-24) |
| EC-45 | Bot registration resumed after the registration window | The bot asks for the number proof again before creating the account (BR-17) |
| EC-46 | Purpose changed with "Back" after basics | The new purpose's questions are asked; other answers are dropped; nothing is created (BR-13) |
| EC-47 | A person with a dependant profile (V1) registers their own number | Normal account; the profile is claimed through DPR-09 |
| EC-48 | The account changes state between the code request and the correct code | The state at acceptance decides (BR-21) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** Registration and sign-in need a connection, but an SMS code arrives without mobile data. Nobody needs an account to donate: a walk-in with a document is served at the desk (DNR-01).
- **OL-2 No smartphone.** A feature phone receives SMS codes and missed calls but cannot open the portal; the person is served at the desk (DNR-01), through a relative's dependant profile from V1 (DPR-09) and through SMS keywords and USSD from V2 (BOT-06).
- **OL-3 Shared phone.** One number holds one account (BR-10); code messages carry only the code and the warnings; "This is a shared device" ends the session when the browser closes; the PIN lock is ACC-05's.
- **OL-4 Low literacy.** One question per screen, channel icons with words, a numeric keypad, paste and autofill, no free text except the given name; voice codes from V2 (NTF-07), plain-language variants from V1 (PUB-06).
- **OL-5 Language and script.** The language picker comes first; uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin unless the holder chose Cyrillic letters.
- **OL-6 Data cost.** The registration screens load no images or maps; the bot path is chat only; receiving a Telegram code costs the person nothing.

**Staff sign-in on a degraded connection** ([00 §5.3]): SMS codes reach staff without mobile data and a session on a known device continues (BR-20); the staff bot keeps working on mobile data ([00 §5.3] DP-4, ONB-06); when nobody at a site can sign in, the owning BCP features fall back to the centre's paper registers ([00 §5.3] DP-3, DP-5).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| One-time code | Code requested for any purpose (BR-5) | The number being verified ([00 §5.1] MS-5) | `personal` | T | Telegram Gateway; SMS; missed call (BR-6) | Immediate; limits BR-7, BR-26; content BR-22 |
| Welcome | `account.active` created | New holder | `personal` | T | Linked bot; otherwise SMS (+998 or allowlisted numbers); inbox from V1 (NTF-04); on screen only under BR-25 | Immediate, once; given name, official handle, next step, bot link when not linked |
| Number now free | `phone_verification: marked_foreign → detached` on a binding with a notice request (BR-11) | The person who asked | `public` | T | SMS to that number, or the bot chat that asked (BOT-01 BR-24) | Once; "This number can now be used to register on Bedonor", nothing about any account |
| Date of birth under review | `account.identity_review` set under BR-15 | Holder | `personal` | T | NTF-01 cascade | Immediate; no medical wording; donor actions paused; how to show a document |
| For traceability, sent by ACC-05: number declared by a new holder | `phone_verification: → marked_foreign` | Holder, on any other verified channel | `personal` | T | Linked bot; inbox from V1 | ACC-05 owns text and timing |

ACC-01 delivers codes itself through Telegram Gateway, the SMS gateways [03 §5] and a missed-call provider, writing each send to the delivery log that NTF-01, OPS-02 and USR-06 read; every other message goes through NTF-01 with NTF-03 templates and yields to the cascades of [02 §15] ([00 §5.1] MS-6). None is budgeted. Lock, new-device and challenge messages are ACC-05's, the "registration is open" notice DPR-01's, closure notices ACC-06's.

- **Calls:** PRV-01, PRA-01, SAF-03, ACC-02, ACC-05, ACC-06, BOT-01, BOT-04, DPR-01, SHD-01, CFG-03, CFG-05, CFG-06, LOC-01, NTF-01, NTF-03, OPS-02, PRV-03, USR-02.
- **Called by:** REQ-01 (guest code and claim), PRV-05 (patient consent code), ACC-02 (confirming a different Telegram number), ACC-05 (recovery, phone change, step-up, challenge), ACC-08 (invitee account), ONB-01 (signatory acceptance as step-up), REQ-04 and REQ-05 (share and invitation entries), PUB-03 (`centre_qr` source), USR-06 (resend); from V1 GRW-01, DRV-07, DRV-08; from V2 LCY-05 and BOT-06.

## 10. Permissions and privacy

- **Who may do what.** Guests use every step of registration; holders sign in and manage their own account ([00 §4.1] rule 9); `support_agent` acts as BR-23 sets [00 §4.6 M42]; `platform_admin` keeps the settings of section 6 [00 §4.6 M50, M51] and works the BR-15 identity review [00 §4.6 M43]; `compliance_officer` owns the texts [00 §4.6 M56] and executes BR-15 closures [00 §4.6 M57]. Centre staff have no ACC-01 capability; desk records belong to DNR-01 [00 §4.6 M14].
- **Personal data.** Number, given name, date of birth, region, adult declaration, language settings, purpose, acquisition source, the device and network signals SAF-03 uses, and session records; no health data (BR-13); visibility per section 7.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Number and unfinished entries before an account exists; new-holder notice requests | Steps taken at the person's own request, under the privacy line of S2 (ZRU-547 Art. 18 per the research, (unverified), [00 §5.4] LC-6; legal names it in the PRV-04 register) | Platform operator (`OD-14` default) | Telegram, SMS gateways (`OD-14` default); the missed-call provider once listed (OQ-4) |
| Account data: number, given name, date of birth, region, adult declaration, language, purpose | Ordinary-data consent (ZRU-547 Art. 21; PRV-01) | Platform operator | As above, for messages |
| Acquisition source | The same consent, purposes service and analytics (PRV-01) | Platform operator | None |
| Security records: attempts, wrong entries, limits, device signals, blocklist | The terms of use accepted at registration and the operator's duty to protect accounts (ZRU-547 Art. 18 per the research, (unverified)) | Platform operator | None |

- **Transfers abroad.** Sending numbers to Telegram and to foreign SMS routes follows `OD-14`; whether numbers count as telecom-user data that must stay in Uzbekistan (ZRU-547 Art. 27-1, [03 §1]) is for legal to confirm (OQ-5).
- **Minors.** A refused under-age registration leaves no personal data and no consent record (BR-14, BR-16); accounts found to belong to minors follow BR-15.
- **Retention.** Unfinished registrations are deleted on decline, on refusal or when the registration window ends (bot answers after `bot.onboarding_resume_hours`, BOT-01 BR-15); verification attempts are deleted when they end, leaving delivery-log entries (number shown masked, channel, status, cost) for 90 days (proposed seed for the PRV-04 schedule, V1); new-holder notice requests as section 7; account data until deletion (ACC-06); blocklist entries as SAF-03 and TRS-03 set.
- **Audit** (PRV-03, [02 §1.6] R-2): account created (channel, method, purpose, source); binding created; new-holder declaration; blocklist refusal (masked number); support resend; changes to channels, the allowlist, the code lists and the promotion list; BR-15 flags, reviews and closures. Under-age refusals write no personal entry, only the anonymous count.

## 11. Localization and regional notes

- The language picker comes first, pre-selected from an earlier choice, the browser or Telegram, where "uz" maps to uz-Latn; script is a personal choice, never inferred from the region [03 §8].
- Given names are accepted in Latin (1995 and 2026 spellings, [03 U9]), Cyrillic and Karakalpak letters; straight, curly and backtick apostrophes are accepted and stored as the official characters [03 §8]; the name is shown back as typed, and LOC-02 transliterates it for search.
- Phone numbers follow [00 §5.6] WR-6; masking keeps the operator code and the last two digits.
- Dates are DD.MM.YYYY; age and code expiry use platform time in Asia/Tashkent [03 §9], never the device clock.
- Region names come from SHD-01 in the chosen script [03 §3], with the Toshkent viloyati and Toshkent shahri note.
- SMS follows BR-22: the platform's registered sender [03 U6]; GSM-7 Latin with plain apostrophes and Russian romanised until the holder chooses Cyrillic letters. Telegram Gateway messages use Telegram's own wording and the Telegram app's language (unverified; confirmed at integration, OQ-5).
- Only the given name is asked and used in messages [03 §8]; no sex, photo or family details are collected, which respects people who prefer contact through family [03 §13].

## 12. Analytics and success metrics

Events: `code_requested` (purpose, country, channel, fallback reason), `code_delivered` (channel, seconds), `code_verified` (channel, wrong entries, seconds), `code_attempt_failed` (expired, entries exhausted, refused by a limit, delivery failed, abandoned), `registration_step` (step reached, abandoned), `registration_refused` (under age, no adult tick, consent declined, blocklisted, number not free), `account_created` (purpose, channel, method, source, region), `donor_handoff` (setup or waitlist), `new_holder_declared`, `sign_in` (outcome, account state, new device), `unreachable_account` (linked later or not).

KPIs: the targets of section 2; cost per verified number by channel (OPS-02); unknown operator codes per week (zero after the first month); sign-ins ending in a lock below 1%; at least 80% of accounts under BR-25 linked within 7 days.

## 13. Acceptance criteria

```
AC-1 (BR-2, EC-1) Given "(90) 123-45-67", then the number is stored as +998901234567, displayed as +998 90 123 45 67 and masked as +998 90 *** ** 67 on S3.
AC-2 (BR-1, BR-2, EC-4) Given an email address or a Telegram username in the number field, then nothing is sent and S2 says Bedonor signs in with a phone number.
AC-3 (BR-3, EC-2) Given a +998 landline number, typed on S2 or shared as a contact in the bot, then no code is sent and the person is told that codes go only to mobile numbers.
AC-4 (BR-3, EC-3) Given a typed +998 number whose code is on neither list or retired, when the person confirms it, then a code is sent and OPS-02 records the code; given the same number from a shared contact, then no confirmation is asked and OPS-02 still records it.
AC-5 (BR-6) Given Telegram confirms the number can receive codes, then the code goes through Telegram Gateway only and S3 says to open Telegram.
AC-6 (BR-6) Given Telegram reports it cannot deliver, then an SMS code is sent at once.
AC-7 (BR-6, EC-5) Given no Telegram delivery report after phone_verification.telegram_fallback_seconds, then an SMS code is sent and either code is accepted.
AC-8 (BR-6, BR-24) Given channel.code_missed_call_enabled on and an SMS sent to a +998 mobile, when the person taps "Call me instead" after the cooldown, then one call is placed and S3 asks for the last phone_verification.missed_call_digits digits; with the channel off, the option is absent.
AC-9 (BR-6, EC-9) Given every enabled channel fails, or the platform SMS sender is suspended and Telegram cannot reach the number, then S3 shows "We could not send a code" with a retry, nothing counts as a wrong entry or toward a limit, and OPS-02 records the failure.
AC-10 (BR-4) Given a number outside +998 that Telegram cannot reach and a country not on channel.sms_international_allowlist, then no SMS or call is made and S3 offers "Continue in Telegram" and the desk explanation; once the country is on the allowlist, an SMS code is sent.
AC-11 (BR-4) Given a contact outside +998 shared in the bot that Telegram marks as the sender's own, then the number is verified with method telegram_contact and no code; given a +998 contact, then a code must be entered.
AC-12 (BR-5, EC-26) Given a sign_in code requested in browser session A, when it is entered in session B or offered for a phone_change, then it is refused.
AC-13 (BR-5, EC-6) Given two unexpired codes in one attempt, when the first is entered, then it is accepted and the attempt ends; an expired code is refused with "Send again".
AC-14 (BR-7, EC-7, EC-36) Given phone_verification.max_wrong_entries wrong entries, then every code of the attempt is void; on a number bound to an account the entries also count toward account.max_failed_attempts and the account becomes account.locked at that limit within its window, while S3 shows exactly what it shows for a free number.
AC-15 (BR-7, EC-8) Given a limit refuses another code, when "Send again" is tapped, then nothing is sent and S3 shows the next allowed time and the support link, worded identically for free and bound numbers.
AC-16 (BR-8) Given the last send less than phone_verification.resend_cooldown_seconds ago, then "Send again" is disabled with a countdown; afterwards it resends on the channel that last delivered, and SMS and, when on, a missed call can be chosen.
AC-17 (BR-9) Given a free number and a number bound to a banned account, then screens, wording and sending are identical for both until a code is entered.
AC-18 (BR-10, BR-20, EC-10, EC-14) Given a verified binding and a device that signed in to that account before, when the correct code is entered, then the person is signed in without S4 and no registration step is offered; from a new device, S4 shows first and ACC-05's new-device notice goes out before the session opens.
AC-19 (BR-11, EC-11) Given a verified binding and a new device, when the person chooses "This number is new to me" and "Tell me when it is free", then the binding becomes phone_verification.marked_foreign, no account is created, the free date shown is phone_verification.detach_grace_days later, and when the binding becomes phone_verification.detached one public-class message reaches the number and the request is deleted.
AC-20 (BR-10, BR-11, EC-12, EC-13) Given a dormant binding, when the correct code is entered, then S4 shows; "Continue to my account" starts the ACC-05 challenge before anything opens and "This number is new to me" makes the binding marked_foreign and shows the free date; given a marked_foreign binding, "This number is new to me" changes nothing and shows the free date.
AC-21 (BR-12, EC-16) Given a free number or a device blocklisted after a ban, when the correct code is entered, then no account is created and the neutral refusal with the support route is shown.
AC-22 (BR-13, EC-46) Given the donor path on the web, then the only inputs before consent are purpose, given name, date of birth and region; on the requester path, the given name and the adult tick; on a family invitation, S5 is skipped and the donor path runs; going back from the requester path to "Donate blood" asks the date of birth and region and keeps no adult tick.
AC-23 (BR-14, EC-19) Given eligibility.age.min_years at its seed, today 13.10.2026 and a confirmed date of birth 14.10.2008, then no account exists, only the anonymous count rises and S9 says registration opens on 14.10.2026.
AC-24 (BR-14, EC-19) Given the same seed, a date of birth 13.10.2008 entered on 13.10.2026 proceeds; 29.02.2008 proceeds from 01.03.2026 and not before.
AC-25 (BR-14, EC-20) Given a date of birth in the future or giving an age above 120, then S6 shows a field error and nothing is created.
AC-26 (BR-15) Given the requester path without the adult tick, then "Agree and create account" is unavailable and S9 points to an adult relative, the desk and the public pages.
AC-27 (BR-15, EC-21) Given an account created with the adult tick, when its holder confirms in DPR-01's setup a date of birth below eligibility.age.min_years, then account.identity_review is set, a Task reaches the USR-02 queue, donor actions are refused, open appointments, intents and pledge visits are cancelled or released with reason not_eligible_on_date and the holder is told; an adult's document clears the flag; a confirmed minor's account moves to account.pending_deletion through the compliance_officer's ACC-06 closure.
AC-28 (BR-16, EC-23) Given S7, when the person taps "Not now", then no account exists and the entries are gone; when they agree, PRV-01 holds the version of each of the three texts with channel and time; in the bot, a consent accepted before an under-age date leaves no consent record.
AC-29 (BR-17, BR-18) Given all donor-path steps done in a region CFG-06 has opened, then the account is account.active, the binding phone_verification.verified with its method, the level identity_level.level_0, interface_language is set with sms_alphabet latin, a session is open, the welcome is sent and DPR-01's setup opens with the given name, date of birth and region pre-filled; no donor profile or donor role exists until DPR-01 creates them.
AC-30 (BR-17, EC-23, EC-45) Given a correct code older than phone_verification.registration_window_minutes, when S7 is submitted, then a new code is required; a tab reopened inside the window in the same browser resumes at the step reached; a bot registration resumed after the window asks for the number proof again before the account is created.
AC-31 (BR-17, EC-24) Given two sessions completing registration for one number at the same moment, then exactly one account exists and the other session shows "This number already has an account. Sign in".
AC-32 (BR-18, EC-22) Given the donor path in a region CFG-06 has not opened, then the account exists without a donor profile, S8 opens DPR-01's waitlist with that region, and ACC-01 sends nothing when the region opens.
AC-33 (BR-19) Given a family invitation link opened first and a promotion link an hour later in the same browser, when the person registers, then the source is family_invitation with that code; given a source opened more than registration.source_keep_hours before registration and none since, then the source is organic; an invalid code gives unknown_code; later visits change nothing.
AC-34 (BR-20) Given "This is a shared device" ticked, when the browser closes, then the session ends; given an account holding a centre role, then the ACC-05 second factor is required before a session opens.
AC-35 (BR-21, EC-17, EC-48) Given a suspended account, when its holder enters a correct code, then only the restricted screens of [02 §10.1] open, also when the suspension began after the code was requested; for a pending_deletion account the execution date and the cancel option are shown.
AC-36 (BR-10, EC-17) Given a number detached by a merge less than account.merge_reversal_days ago, when the correct code is entered, then no account is created and the page shows the surviving account's masked number and the support route.
AC-37 (BR-22, EC-26) Given a person who chose ru before registering, then the SMS code is Russian in GSM-7 Latin letters, fits one segment, states the purpose, warns not to share it, says to ignore an unrequested code and names the official handle; given a holder whose sms_alphabet is cyrillic, then a later SMS code is in Cyrillic.
AC-38 (BR-23) Given a support agent opening an attempt in the delivery log, then the masked number, channels and statuses are shown but no code; a resend is possible only while the person's attempt is open, is audited and counts toward the limits; support cannot start an attempt for any number.
AC-39 (BR-24) Given platform_admin switches channel.code_telegram_gateway_enabled off, then the next code goes by SMS at once; switching it on takes effect only after a second platform_admin approves; channel.code_sms_enabled cannot be switched off while channel.code_missed_call_enabled is off.
AC-40 (EC-27) Given a missed-call code, then S3 tells the person not to answer or call back.
AC-41 (EC-28) Given a bot registration with a +998 number in which the person blocks the bot before the welcome, then the welcome is sent by SMS.
AC-42 (EC-15) Given a person with an account on one number, when they register with a second number, then a second account at identity_level.level_0 is created, SAF-03 receives the number and device signals, and ACC-01 merges nothing.
AC-43 (EC-18) Given a number whose binding became phone_verification.detached when its account was deleted, when the correct code is entered, then registration starts and the new account has no link to the deleted one.
AC-44 (EC-25) Given S7, then the terms state that an account belongs to the person who holds the number, and no screen offers to register someone else.
AC-45 (EC-29) Given a staff invitation for one number, when the invitee verifies a different number, then ACC-01 hands ACC-08 the number actually verified and grants no role.
AC-46 (EC-30) Given entries on S6, when the person switches the language from uz-Latn to ru, then the entries stay and the next SMS code is Russian in GSM-7 Latin letters.
AC-47 (BR-1) Given an account whose only binding became phone_verification.detached and a linked Telegram chat, when the holder opens the mini app or uses the Login Widget, then they are signed in.
AC-48 (EC-37) Given a free number whose earlier account still exists without a number, when the correct code is entered, then registration starts and S5 offers "I already have an account with another number", which leads to sign-in with another number or to ACC-05 recovery.
AC-49 (BR-4, EC-32) Given a +888 number, then S2 refuses it and nothing is sent.
AC-50 (BR-5, EC-34) Given an attempt with an unexpired SMS code and a later missed call, when the person switches the field to "I have a code from SMS or Telegram" and enters the SMS code, then it is accepted and no wrong entry was counted while typing.
AC-51 (BR-8, EC-35) Given an open attempt, when "Change number" is tapped, then the attempt's codes are refused if entered later.
AC-52 (BR-12, EC-39) Given a free number blocklisted after its previous holder's ban, then the neutral refusal shows; after the blocklist owner lifts the number entry, the same number registers while the device entries stay.
AC-53 (BR-21, EC-40) Given (V1) the number of a deceased account, when the correct code is entered, then S4 shows "This account is closed" without "Continue to my account" and nothing about the holder; "This number is new to me" makes the binding marked_foreign.
AC-54 (BR-25, EC-31) Given a number outside +998 and outside the allowlist registered on the web without a linked chat, then S8 shows "Connect Telegram" as the main action, the welcome is shown on screen only, and the warning appears before a booking is confirmed until a chat is linked.
AC-55 (BR-26, EC-44) Given SAF-03 not yet live and five sends to one number in the last hour, when a sixth code is requested, then nothing is sent and S3 shows the next allowed time; given 30 sends from one network address in an hour, then S2 asks for the light challenge.
AC-56 (BR-2, EC-33) Given "+998 ٩٠ 123 45 67" containing a zero-width space, then the number normalises to +998901234567; given a whole SMS text pasted into S3, then only the code is taken.
AC-57 (EC-38) Given a number that submitted a guest request, when it registers, then the account is created and REQ-01's claim prompt shows after sign-in.
AC-58 (BR-14, EC-41) Given a donor-path date of birth that makes the person 70 today, then the account is created and DPR-01's setup opens; ACC-01 refuses nothing.
AC-59 (BR-16, EC-42) Given S7 open when PRA-01 publishes a new privacy notice, when the person agrees, then PRV-01 records the version shown and the new version is asked before the next gated action.
AC-60 (BR-14, EC-43) Given a refused under-age registration, when the same number registers again with an older date, then registration proceeds as a new one and nothing from the refused attempt exists.
AC-61 (5.3 G) Given the Blood Center Portal sign-in page and a free number, when the person registers, then the purpose is other without S5 and "No access yet" opens.
AC-62 (EC-47) Given (V1) the person of a dependant profile registering their own number, then a normal account is created, ACC-01 links nothing to the profile and DPR-09 offers the claim.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Which countries receive SMS codes at launch? | None: Telegram-linked verification only; revisit with OPS-02 cost data | Product with finance |
| OQ-2 | Should a +998 contact shared in the bot count as verified without a code? | No: a code through the cascade, since [02 §10.2.1] lists Telegram-linked verification for numbers outside +998 only. BOT-01 BR-9 (its Q1) reads it the other way and must follow the decision | Lead product manager (owner of `02-lifecycles`) |
| OQ-3 | What happens to an account shown to belong to a person under 18? | BR-15: review, then closure through ACC-06, without the holder's cancel option during the cooling-off; DPR-01 E-1 (profile removed, account kept) to align; LCY-05 (V2) may offer a pre-member account instead | Legal with the `compliance_officer` |
| OQ-4 | Is a missed-call provider available and affordable for all +998 operators, and is it a processor under `OD-14`? | Channel off until contracted and listed | Product with legal |
| OQ-5 | Telegram Gateway: reach for all +998 operators, processor terms, and whether numbers sent to it are telecom-user data under ZRU-547 Art. 27-1 | First channel under the `OD-14` default, which names Telegram a processor; if legal rules that the numbers must stay in the country, `channel.code_telegram_gateway_enabled` is switched off and SMS becomes first | Legal |
| OQ-6 | Add the proposed parameters of section 6 to [02 §16.8] and the code purposes of BR-5 to [00 §2.13]? | Adopt as proposed | Lead product manager |
| OQ-7 | Session lifetimes for accounts without staff roles | As proposed, with the shared-device option, until ACC-05 sets them | Product with the ACC-05 author |
| OQ-8 | Should the ACC-05 challenge that follows an ACC-01 code on a `dormant` or `marked_foreign` binding need a knowledge check (date of birth or PINFL) rather than another code to the same number? | Yes: a code proves only that the person holds the number now, and the new holder of a reissued number would receive it too | ACC-05 author with the lead product manager |
| OQ-9 | BOT-01 asks the date of birth, region and district on every path | BOT-01 follows BR-13: date of birth and region on the donor path only, the district as an optional extra for DPR-01, and the number proved again after the registration window (BR-17) | Lead product manager |
| OQ-10 | Interim send limits until SAF-03 is live | The section 6 seeds; SAF-03 adopts or replaces them | SAF-03 author with product |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | No health data and no health-data consent at registration | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Registration asks only ordinary data (BR-13, BR-16); PRV-01 owns any change |
| `OD-14` | Platform as operator of account data; Telegram and SMS gateways as processors; Telegram Gateway as first channel | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Channel switches and allowlist (BR-24); OQ-4, OQ-5 |
| [02 §17 OI-11] | Lock and foreign-number timers read by BR-7 and BR-11 | Section 16.8; the deletion cooling-off checked by legal against the statutory term | ACC-02, ACC-05, ACC-06 with PRA-02, LCY-05 | Parameters |
| [02 §17 OI-09] | Merge reversal window read by BR-10 | `account.merge_reversal_days` (section 16.8) | USR-02 | Parameter |
| [00 §6.2] PR-1 | New accounts stay at level 0 and cannot pledge or receive documents until ACC-03 raises them | Level 1 gates | ACC-03, ACC-07 | ACC-01 only ever creates `identity_level.level_0` |
| [03 U5] | Operator-code completeness and number reissue | Unknown-code confirmation (BR-3); new-holder flow (BR-11) | Product, with OPS-02 monitoring | CFG-03 lists; ACC-05 timers |
| [03 U6] | Sender-name registration and template approval for code SMS | Platform sender registered before launch | Legal with product | CFG-05 |
| [03 U7] | Bot share-contact as a familiar local pattern | Bot path of 5.3 B | Product | BOT-01 |
| [03 U9] | Given names in the 2026 and older Latin spellings | Both accepted | LOC-01 and LOC-02 owners | LOC-01 character rules |
