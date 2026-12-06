# BOT-06 — SMS and USSD low-tech access

| Field | Value |
|---|---|
| Feature ID | BOT-06 |
| Portal | Donor and Recipient Portal |
| Area | Telegram Bot and Low-tech Channels (BOT) |
| Priority | V2 |
| Status | Draft |
| Depends on | NTF-01, ACC-01 |
| Related | No feature depends on BOT-06. Calls: ACC-05, ACC-07, NTF-02, NTF-03, LOC-01, LOC-02, PRA-01, PRV-01, PRV-03, DPR-01, DPR-02, RUL-02, APT-03, APT-04, APT-07, ONB-02, ONB-05, RSP-03, RSP-05, REQ-03, LCY-01, OUT-02, SAF-03, USR-04, USR-06, CFG-03, CFG-05, CFG-06, OPS-02, OPS-03, SHD-01, SHD-02 |

## 1. Summary

BOT-06 lets people who have an Uzbek mobile number but no smartphone, no mobile data or no Telegram use Bedonor from any phone. It adds three things to the outbound SMS of NTF-01: SMS keywords sent to one platform short number (status, next possible dates, planning a walk-in visit, nearby centres, help, language, STOP and START, "not my number"); digit answers to reply-enabled SMS (confirm or cancel a visit, accept a waitlist place, offer help for a request, answer "still needed?" and the day-3 check); and a USSD menu that offers the same actions plus donor registration, confirmed in the session and followed by the welcome SMS, and the re-verification challenge of dormant numbers. Telegram is the main channel [03 §6] and most connections run on 3G or faster (research: uzbekistan-context §2.11), but elders often lack smartphones and households share phones [03 §13], [03 §5], [03 U5], [03 U15]. BOT-06 serves that minority without weakening any rule: it identifies a person only through a verified number, never carries health content or blood-group values, never creates a pledge and adds no lifecycle state. Comparable services: Damu-Sasa (Kenya) runs a USSD code with SMS reminders, LifeBank (Nigeria) takes orders by SMS and USSD, and Friends2Support runs its donor lifecycle by SMS (research: matching-platforms §2.6, §2.16); the American Red Cross runs a texting short code with STOP and HELP keywords (research: american-red-cross §2.2).

## 2. Goals and non-goals

**Goals**
- G1: six months after launch, at least 30% of active donors with no linked chat and no web or mini-app sign-in in the last 90 days have used a keyword or a USSD session (OPS-02).
- G2: the answer rate of visit and intent prompts is at least double the confirmation rate of link-only SMS for the same segment in the quarter before launch.
- G3: at least 60% of started USSD registrations end in an account, with a median under 5 minutes across both sessions.
- G4: zero SMS answers or USSD screens carrying a blood-group value, deferral wording, a result or a reaction term (CFG-05 BR-11 term check at approval; quarterly sample of sent texts).
- G5: zero actions executed for a number in `phone_verification.dormant` or `phone_verification.marked_foreign` before ACC-05's challenge passed.
- G6: unrecognised inbound texts below 15% of inbound volume after three months.

**Non-goals** (owner in brackets): outbound delivery, the notification cascade and the delivery log (NTF-01); what STOP switches off and the preference centre (NTF-02); template texts and sensitivity classes (NTF-03, CFG-05); one-time codes (ACC-01); the re-verification challenge, step-up and the PIN lock (ACC-05); pledges and the masked relay, never available by SMS or USSD (RSP-03, SAF-01); new bookings and rescheduling (APT-02, APT-03; staff-created bookings SCH-03); creating requests and the needs feed (REQ-01, BOT-05, RSP-02); identity levels (ACC-03); health content of any kind, which stays at the desk and behind sign-in (DPR-01 BR-24, LCY-02); voice calls (NTF-07); numbers outside +998, which short numbers and USSD cannot reach (ACC-01 BR-25).

## 3. Users and roles

| Actor | Personas | What they do in BOT-06 |
|---|---|---|
| `guest` (a number without an account) | Rural relatives of [00 P3]; elders in [00 P4]'s donor circle | Help, centres, the registration route, USSD registration, STOP |
| `donor` (the holder) | [00 P1] and [00 P2] when Telegram is silent; feature-phone donors in the regions | Status, dates, plans, prompt answers, settings ([00 §4.6 M05, M06, M08]; [00 §4.1] rule 9) |
| `requester` (the holder) | [00 P3], [00 P4] | "Still needed?" answers, closing as no longer needed, request status ([00 §4.6 M04], own) |
| New holder of a reissued number | — | "Not my number"; the USSD new-holder path (ACC-01 BR-11) |
| `centre_registrar`, `centre_moderator`, `centre_coordinator` | [00 P6] | See the channel of SMS and USSD plans (SCH-03) and help offers on a request's call list (OUT-02); never act through BOT-06 |
| `centre_physician` | [00 P7] | Calls a donor who answered the day-3 check with a problem (LCY-01) |
| `support_agent` | [00 P10] | Reads the inbound log in the support console ([00 §4.6 M42]); never sends a keyword or an answer for a person ([00 §4.7 SG-9]) |
| `platform_admin` | [00 P9] | Short number, USSD code, keyword catalogue, switches and settings ([00 §4.6 M51, M60]) |
| `compliance_officer` | — | The consent texts shown in USSD (PRA-01, [00 §4.6 M56]) |
| `system` | — | Parses texts, routes, answers, expires prompts |

ACC-07 serves only own-account and donor rows through SMS keywords: nothing in BOT-06 is a staff action, whatever roles the number's account holds.

## 4. User stories

1. As a donor with a push-button phone in Surxondaryo viloyati, I want to send HOLAT and learn when I can donate next.
2. As an elderly regular donor without mobile data, I want to send "1" to confirm my visit.
3. As a person typed at a market event who has no smartphone, I want to register as a donor by dialling a code.
4. As a relative without Telegram [00 P3], I want to tell Bedonor that donors are no longer needed, without a stray key closing the request.
5. As a donor alerted by SMS, I want to say I can help and learn where to go and which code to give.
6. As the new owner of a reissued SIM card, I want to stop messages meant for someone else.
7. As a donor tired of shortage appeals [00 P2], I want STOP to end them while my visit reminders continue.
8. As a registrar [00 P6], I want to see that a planned arrival came by SMS, so that I look the donor up by code instead of a QR.
9. As a platform administrator [00 P9], I want to switch the channel off at once if it is abused, without breaking STOP.

## 5. How it works

### 5.1 Entry points

- Any SMS to the short number `sms_keywords.two_way_number`, from the operators that OPS-03 has connected.
- Reply-enabled SMS variants (BR-14) sent to accounts with `sms_reply_options` on, such as "Send 1 to NNNN to confirm".
- The USSD code `ussd.service_code` and its direct strings: *CODE*1# status, *CODE*2# visits, *CODE*3# plan, *CODE*5# centres.
- Mentions in HELP, on PUB-03 centre pages and on desk slips handed to walk-ins without a smartphone (DNR-01). Staff never type anything for the person ([00 §4.7 SG-9]).

### 5.2 Main flow

Keyword:
1. The gateway delivers the text with the operator-reported number, the time and its message ID.
2. The system drops duplicates, normalises the text, matches a keyword or digit (BR-5 to BR-7) and applies the access table for the number's binding and account (BR-3).
3. The owner feature runs the action against the state at commit time ([02 §1.6] R-4).
4. The answer goes out through NTF-01 as a transactional SMS in the account's language (BR-8), and the event is audited (BR-32).

Prompt (proposed term: a reply-enabled SMS that waits for a digit answer):
1. An owner sends a message listed in BR-15 to an account with `sms_reply_options` on, and NTF-01 delivers it by SMS.
2. BOT-06 opens a prompt with free answer digits (BR-16); NTF-03 renders the reply-enabled variant.
3. The person sends a digit. BOT-06 maps it to the prompt, asks for a second identical reply where BR-18 requires it, calls the owner and acknowledges (BR-19).

USSD registration of a number without a binding (BR-23 to BR-26):
1. Dial *CODE#, choose the language, choose "1 Register as a donor".
2. An ACC-01 code (purpose `sign_in`) goes by SMS; the session ends with "Dial *CODE# again and enter the code".
3. Second session: the code; then surname, given name, date of birth (age gate), sex, region and district, one screen each with an example.
4. Consent screens, then "1 I agree".
5. The account and the complete donor profile are created; the welcome SMS follows.

USSD for holders: status; my visits (confirm, cancel); plan a visit; my requests (when the account manages a live request); centres; settings; help (section 5.5).

### 5.3 Alternative flows

- **A1 Dormant number.** Keywords get public answers and the challenge invitation; USSD runs ACC-05's knowledge check first (BR-27).
- **A2 Number marked foreign.** No SMS answer; USSD offers the two choices of ACC-01 BR-11 (BR-3, BR-27).
- **A3 Number without an account.** Public answers only (BR-3); DONOR returns the registration route.
- **A4 Region not open.** The account is created and the person joins DPR-01's waitlist (DPR-01 BR-3); "Donor registration is open in your region" arrives later by SMS.
- **A5 Account without a complete donor profile.** USSD asks DPR-01's missing fields inline, then resumes (DPR-01 BR-5); SMS points to *CODE*1#.
- **A6 Restricted accounts.** Suspended, banned, pending deletion, locked or deceased accounts follow BR-3.
- **A7 Session as proof.** While `ussd.session_proves_number` is on (OQ-2), step 2 of the registration is skipped.
- **A8 Switch off.** STOP, START and HELP keep working; everything else answers "Not available now" (BR-30).
- **A9 KELAMAN by SMS.** Site and day prompts, then the intent (BR-12).

### 5.4 States and transitions

BOT-06 owns no machine and adds no state or transition ([00 §5.5] RF-3). It asks the owners for the transitions below; each owner applies its own rules and side effects, and each transition is audited with channel `sms` or `ussd` (BR-32).

| Transition or creation | Owner | BOT-06 trigger | Actor |
|---|---|---|---|
| `account.active`, `phone_verification.verified`, `identity_level.level_0` created [02 §10.1, §10.2.1, §8.4]; donor profile completed | ACC-01, DPR-01 | USSD registration (BR-23 to BR-26) | holder |
| `phone_verification: dormant → verified`; `phone_verification: marked_foreign → verified` [02 §10.2.1] | ACC-05 | Knowledge check passed in USSD (BR-27) | holder |
| `phone_verification: verified → marked_foreign`; `phone_verification: dormant → marked_foreign` | ACC-05 | Confirmed BEGONA; STOP from a dormant binding; failed checks (BR-27, BR-28) | new holder of the number, `system` |
| `appointment: booked → confirmed`; `appointment: reminded → confirmed` [02 §6.1] | APT-04 | Answer "confirm" | `donor` |
| `appointment: booked → cancelled_by_donor` (also from `reminded` and `confirmed`) | APT-03 | Answer "cancel" twice; USSD cancel | `donor` |
| `walk_in_intent.declared` created; flag `walk_in_intent.donor_confirmed`; `walk_in_intent: declared → cancelled` (also from `expected_today`) [02 §6.2] | APT-07, APT-04 | KELAMAN or USSD plan; answers | `donor` |
| `pledge: pledged → confirmed`; `pledge: pledged → withdrawn` (also from `confirmed`); `pledge: waitlisted → pledged`; `pledge: waitlisted → withdrawn` [02 §4.1] | RSP-03 | Answers | `donor` |
| `request: active → closed` (also from `partially_covered` and `covered`), reason `no_longer_needed` [02 §3.3] | REQ-03 | "No longer needed" twice | `requester` |

BOT-06's own records carry values, not lifecycle states: a prompt is `open`, `awaiting_confirmation`, `answered`, `closed` or `expired`; a help offer (proposed term, BR-20) is `open`, `handled` or `closed`; a registration draft is kept or deleted.

### 5.5 Screens and key UI elements

**Keyword catalogue.** Working words; final words pass LOC-03 and CFG-04 with native-speaker review (OQ-7). Uzbek Cyrillic forms are derived by LOC-02 and accepted too, including spellings with х for ҳ and у for ў.

| Function | uz-Latn | ru | Also accepted | Answer |
|---|---|---|---|---|
| Status | HOLAT | СТАТУС | STATUS | BR-9 |
| Next dates | SANA | ДАТА | NEXT | BR-10 |
| Plan a visit | KELAMAN [DD.MM] | ПРИДУ [DD.MM] | PLAN | BR-12 |
| Centres | MARKAZ [region] | ЦЕНТР [region] | CENTRE, CENTER | BR-11 |
| Register | DONOR | ДОНОР | — | BR-11 |
| Language | TIL | ЯЗЫК | LANG | BR-11 |
| Help | YORDAM | ПОМОЩЬ | HELP, ? | BR-11 |
| Stop; start | STOP, TO'XTAT; START | СТОП; СТАРТ | — | BR-28 |
| Not my number | BEGONA | ЧУЖОЙ | WRONG | BR-27 |
| Answers | Digits 1 to 9; HA, YO'Q | ДА, НЕТ | YES, NO | BR-16, BR-17 |

**USSD screens**, each within `ussd.max_screen_characters`, with "0 Back" on every screen but the root:
- **U1 Root for a holder:** "1 My status", "2 My visits", "3 Plan a visit (Kelaman)", "4 My requests" (only with a live request the account manages), "5 Centres", "6 Settings", "0 Help". Without a complete donor profile, "1 Become a donor" replaces items 1 to 3.
- **U2 Root for a number without an account:** a language screen first ("1 O'zbekcha (lotin)", "2 O'zbekcha (kirill)", "3 Russkiy"), then "1 Register as a donor", "5 Centres", "0 Help".
- **U3 Registration:** code entry with "9 Send the code again"; one question per screen with an example ("Date of birth, for example 15031990"); the consent screens (BR-25); "Done. Send HOLAT to NNNN or dial *CODE#".
- **U4 Status:** the BR-9 text and "1 Send by SMS".
- **U5 My visits:** up to three plans (date, time, short site name, intent code). A plan shows "1 Confirm" while unconfirmed and "2 Cancel" with a confirmation screen that warns when the cancellation falls inside the centre's notice (APT-03).
- **U6 Plan:** site list, day list, "Plan: SITE, DD.MM. 1 Save", then the saved screen; APT-07's confirmation follows by SMS.
- **U7 My requests:** up to three live requests with the state's display name [02 §3.1], "N of M donors", the search-until date and the family code (REQ-05); "1 Still needed", "2 No longer needed" (two steps, BR-18).
- **U8 Centres:** region and district pickers for numbers without an account; up to three sites; details with landmark, hours this week, phone and the walk-in policy hint; "1 Send by SMS", once per session.
- **U9 Settings:** "1 Messages: stop or start", "2 Language", "3 Letters in SMS" (only where LOC-01 BR-3 allows), "4 Answer options in SMS: on or off", "5 This is not my number".
- **U10 Challenge:** "Confirm it is you: enter your date of birth (DDMMYYYY)" and "2 This is not my number".
- **Errors:** "Not available now" (switch off), "Too many attempts today" (limit), "Service busy, try later" (platform failure). An operator time-out ends the session; BR-24 keeps registration answers.

**SMS answers** stay within one segment where possible. Status example: "Bedonor: Jasur, next possible date 12.12.2026 (whole blood). Plan: 14.12, Samarqand viloyat qon quyish stansiyasi, code K7Q2. Help: YORDAM to NNNN". Prompt example: "Bedonor: visit 14.12 10:30, Samarqand viloyat qon quyish stansiyasi. Send 1 to NNNN to confirm, 2 to cancel. To change: +998 66 233 45 67".

**Channel matrix at V2** ([00 §5.2]; the SMS column covers keywords and USSD):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: find the service | Complete (help page) | Notify (Help names the number and code) | Complete | Complete (any text; *CODE#) | Assisted (slip with the number and code) |
| Identification | Sign-in (ACC-01) | Linked chat (BOT-01) | Launch data (BOT-04) | Operator-reported number on a `verified` binding (BR-2) | Document or QR (DNR-01) |
| Register as a donor | Complete (ACC-01, DPR-01) | Complete (BOT-01); Handoff → mini app for DPR-01 | Handoff → bot | Complete in USSD (BR-23); DONOR: Handoff → USSD | None: centre record (DNR-01) |
| Status and next dates | Complete (DPR-02) | Complete (BOT-03, V1) | Complete | Partial: no health or group content (BR-9, BR-10) | Assisted (DNR-09) |
| Plan a walk-in visit | Complete (APT-07) | Complete (BOT-03) | Complete | Complete at intent sites (BR-12); bookings None | Assisted (SCH-03) |
| Confirm or cancel a plan | Complete | Complete (BOT-02) | Complete | Complete (prompts, U5); rescheduling None | Assisted |
| Answer a request alert | Complete (pledge, RSP-03) | Complete (BOT-02) | Complete | Partial: help offer and desk code, no pledge (BR-20) | Assisted (credit by request code, MOD-03) |
| Confirm or withdraw a pledge visit; waitlist offer | Complete | Complete | Complete | Complete (prompts) | Assisted |
| "Still needed?" and closing | Complete (REQ-03) | Complete (BOT-02) | Complete | Partial: the answer, and closing as no longer needed only (BR-21) | Assisted (the centre by phone) |
| Day-3 check | Complete (LCY-01) | Complete | Complete | Partial: both answers; a problem becomes a call (BR-22) | Assisted (phone) |
| Stop, start, language, letters | Complete (NTF-02, LOC-01) | Complete | Complete | Complete (BR-28, U9) | None |
| Not my number | Complete (ACC-01 S4) | Complete (BOT-01 BR-24) | Handoff → bot | Complete (BEGONA, U9; BR-27) | Assisted (support, USR-06) |
| Recovery when a step fails | Complete | Complete ([02 R-4]) | Complete | Complete ("no longer possible" with the current status, HELP, centre phone) | Assisted |

## 6. Business rules

**Channel and identification**

- **BR-1 One number, one code.** One platform short number (`sms_keywords.two_way_number`) and one USSD code (`ussd.service_code`) serve the whole country on every operator connection that OPS-03 has enabled; nothing is per centre. They reach only +998 numbers on Uzbek networks. HELP, PUB-03 pages and desk slips list the operators where they work; a person's operator is never inferred from the number [03 §5]. Texting the number and dialling the code cost the person nothing or a standard SMS, never a premium rate (OQ-1).
- **BR-2 Identification.** The person is the operator-reported number of the SMS or USSD session, normalised to E.164 (ACC-01 BR-2). It identifies an account only through a binding in `phone_verification.verified` [02 §10.2.1]. It shows who holds the SIM card now, not who the holder is: it is never step-up confirmation [00 §2.13 Step-up confirmation] and never proof for a new binding unless OQ-2 is decided so.
- **BR-3 Access table.** The binding and the account state decide what is answered ([02 §10.1], [02 §10.2]):

| Condition | SMS | USSD |
|---|---|---|
| No binding, or `phone_verification.detached` | Public answers: HELP, DONOR, MARKAZ (BR-11), STOP and START (number level, NTF-02); any other text: "This number is not registered on Bedonor" with the registration route | U2 |
| `verified`; account `active` or `locked` | Everything | Everything (a lock blocks only sign-in and step-up [02 §10.1]) |
| `verified`; `account.pending_deletion` | Information and answers about open commitments; new plans refused with the execution date and the support route | Same |
| `verified`; `account.suspended` or `account.banned` | STOP and START processed; every other text gets USR-04's sanction notice | Sanction notice and Help only |
| `verified`; `account.deceased` (V1) | Nothing is sent ([00 §5.1] MS-6); the text is logged | As ACC-01 BR-21: "This account is closed" with "This number is new to me" only |
| `phone_verification.dormant` | Public answers plus the challenge invitation [public, T]; STOP per BR-27 | U10 first |
| `phone_verification.marked_foreign` | Nothing is sent (SMS delivery suspended [02 §10.2.1]) | As ACC-01 BR-11: "1 It is my account" (U10) or "2 This number is new to me" (free date and notice request) |

- **BR-4 Never a staff action.** A number whose account holds staff roles acts only on that person's own donor and requester objects (ACC-07 channel table).

**Parsing**

- **BR-5 Normalisation.** Case, extra spaces and punctuation other than date separators are ignored; Cyrillic look-alikes and apostrophe forms are read as BOT-01 BR-28 and [03 §8] set; every form in the catalogue is accepted in any language, with or without the apostrophe. The first word decides; an argument may follow: a date as DD.MM or DD.MM.YYYY with ".", "/" or "-", or a region name in any SHD-01 language or script.
- **BR-6 Unrecognised text.** It gets the HELP answer and is never acted on or forwarded to anyone. A text of exactly `phone_verification.code_length` digits that answers no open prompt gets PRA-01's warning that Bedonor never asks for codes, and its content is not stored.
- **BR-7 Duplicates, order and limits.** A gateway message ID is processed once; one number's texts are processed one at a time in gateway receipt order. Until SAF-03 sets its own values, the seeds of section 6 apply: beyond `sms_keywords.daily_limit_count` informational texts per number per day, one "Too many messages today" answer and then silence until 00:00; beyond `ussd.daily_session_limit_count` sessions, "Too many attempts today". Prompt answers, STOP and START are always processed.
- **BR-8 Answer language.** The account's `interface_language` (LOC-01 BR-11); for a number without an account, the language of the keyword received, and uz-Latn for digits or STOP. Letters follow LOC-01 BR-12: GSM-7 Latin, and Cyrillic SMS only when `sms_letters` is `cyrillic`; USSD screens use GSM-7 Latin while `ussd.cyrillic_enabled` is off. ACC-01 and PRA-01 call this field `sms_alphabet`; BOT-06 uses LOC-01's name `sms_letters` (OQ-9).

**Information**

- **BR-9 HOLAT.** Built from DPR-02's headline at that moment [02 §8.1]. `donor_status.eligible` and `donor_status.prospective`: "You can donate" with the main willing type. `donor_status.waiting_period`: the next possible date of the main willing type, with "checked at the centre" when the flag `soft_dates` applies. Every other headline gets one neutral answer, identical for all of them: "Your status cannot be shown here. Ask your centre: PHONE", where PHONE is the public phone of the site of the last attendance, else of the nearest site (BR-11). The next open plan follows (appointment, intent or pledge visit: date, time, short site name, intent code). A class C deferral not yet discussed with the donor keeps the previous headline, exactly as DPR-02 does ([02 §8.1.2] invariant 5). No answer carries a blood group, Rh or Kell value, a deferral reason or end date, a result or recognition detail (DPR-01 BR-24; [00 §5.1] MS-4). An account without a complete donor profile gets the route to complete it (U1). The answer ends with "Not your number? Send BEGONA to NNNN".
- **BR-10 SANA.** Up to three willing types with their next-eligible dates (RUL-02). A type whose date is held by a deferral is left out without comment; when no type remains, or BR-9 cannot show the headline, the neutral answer.
- **BR-11 MARKAZ, DONOR, YORDAM.** MARKAZ: up to three sites of `centre.active` centres [02 §9.1] open to donors, nearest first to the account's current or home location (RSP-06, SHD-02) or inside the region named, each with its short name, today's hours or "closed today" (ONB-05, CFG-03 holidays), public phone (ONB-02) and walk-in policy hint. MARKAZ without a region from a number without an account asks for one ("Send MARKAZ and your region, for example MARKAZ SAMARQAND"). DONOR from a number without an account: the USSD code, the web address and "or ask at any centre"; from an account: BR-9. YORDAM: the keywords, the USSD code with the operators where it works (BR-1), the web address, the support contact (USR-06), the official handle of the bot, PRA-01's short scam warning and "Not your number? Send BEGONA to NNNN". These answers are `public`. TIL opens a choice prompt with the donor languages of LOC-01 BR-1; the answer changes `interface_language` for every channel (LOC-01 BR-3).

**Plans**

- **BR-12 KELAMAN.** For holders with a complete donor profile (DPR-01 BR-4, BR-5) and sites on `intent_and_walk_in` (ONB-05 BR-9):
  1. Site: the site of the last attendance when it takes intents, lies in the region of the donor's current location (RSP-06) and the donor status does not carry the flag `lapsed` ([02 §8.1]; `eligibility.lapsed_after_months` [01 §4.1]); otherwise a prompt with up to three such sites nearest to that location. A single candidate skips the question.
  2. Day: the date given, otherwise a prompt with the next three dates within `walk_in_intent.planning_horizon_days` [02 §16.4] on which the site is open, is below `walk_in_intent.daily_cap_count` (ONB-05 BR-14) and is not before the hard next date of the type.
  3. APT-07 creates the intent for the main willing type (whole blood when none is set) and sends its confirmation; in SMS the intent code replaces the QR, and the site, hours and documents follow ONB-05 BR-17.

  APT-07's refusals are given in plain words: a date before the hard date names the earliest date; a soft date proceeds with "verify at desk" and says "checked at the centre"; a second intent on one date names the existing plan; a headline that BR-9 cannot show gives only "Please contact your centre: PHONE" ([02 §8.1.2] invariant 5). A `slots` site answers "This centre works by appointment: call PHONE"; a `walk_in_only` site answers "No plan needed: come during hours". A cooling-off never blocks an intent (SAF-04 BR-18).
- **BR-13 Plans in USSD.** U5 and U6 offer the same actions under the same rules. Booking and rescheduling are not offered (OQ-6).

**Prompts**

- **BR-14 Reply-enabled variants.** When NTF-01 delivers by SMS to an account with `sms_reply_options` on, NTF-03 uses the key's reply-enabled variant where one exists: a prompt (BR-15) or a keyword pointer ("send KELAMAN to NNNN", "dial *CODE*2#") in place of a link. The variant never changes the owner's class, T or B type, budget class, quiet hours, budget line or cap (SHD-08; CFG-05 BR-22 to BR-26). `sms_reply_options` turns on when an account is created through USSD, or when its holder sends a keyword or opens a USSD session while no chat is `telegram_link.linked`; the holder turns it on or off in U9 or in NTF-02's preference centre.
- **BR-15 Prompt catalogue.**

| Prompt | Owner and trigger | Answers | Window ends | Two steps for |
|---|---|---|---|---|
| Visit confirmation | APT-04 at `appointment.confirm_request_hours_before` and its second nudge | Confirm; cancel | Slot start | Cancel |
| Intent check | APT-04 at `walk_in_intent.eve_reminder_time` | Coming; not coming | 23:59 of the planned date | — |
| Pledge visit confirmation (visit without an appointment or intent) | RSP-03 at `pledge.confirm_request_hours_before` | Confirm; cannot come | End of the planned date | Cannot come |
| Waitlist offer | RSP-03 | Accept; leave the waitlist | `pledge.waitlist_offer_accept_hours` | — |
| Request alert | RSP-05 | I can help; not this time | The request leaves its live states, or `sms_keywords.prompt_window_hours`, whichever comes first | — |
| "Still needed?" | REQ-03 at `request.still_needed_interval_hours` | Still needed; no longer needed | The next nudge or the request's end | No longer needed |
| Day-3 check | LCY-01 BR-11 | All good; something is bothering me | LCY-01 BR-17 | — |
| KELAMAN site or day | BR-12 | Up to three choices | `sms_keywords.plan_dialogue_minutes` | — |
| Language choice | BR-11 (TIL) | Up to three languages | `sms_keywords.plan_dialogue_minutes` | — |

  The dormancy challenge is ACC-05's message; BR-27 sets how STOP and BEGONA answer it.
- **BR-16 Answer digits.** Digits are unique among a number's open prompts: a new prompt takes the lowest free digits (two for a yes-or-no prompt, up to three for a choice); a later prompt for the same object or dialogue replaces the earlier one and keeps its digits. When digits 1 to 9 do not suffice, the message goes without answers and with the USSD pointer. A digit matching no open prompt gets HELP.
- **BR-17 Word answers.** HA, ДА and YES answer the first digit, YO'Q, НЕТ and NO the second, only while exactly one yes-or-no prompt is open; otherwise the person is asked for the digit.
- **BR-18 Two-step answers.** For the answers marked in BR-15 and for BEGONA, the first reply sets the prompt to `awaiting_confirmation` and asks for the same digit again, for example "Send 2 again within N minutes to cancel your visit on DD.MM", naming any reliability consequence the owner states (cancellation inside `appointment.cancellation_notice_hours`, withdrawal inside `pledge.late_withdrawal_hours`; SAF-04). A second identical reply within `sms_keywords.confirm_minutes` executes; any other reply or the time-out returns the prompt to `open`.
- **BR-19 Late answers and acknowledgements.** An answer after the window, or after the object has moved, gets "This is no longer possible" with the current status ([02 §1.6] R-4). Each executed answer gets one acknowledgement [personal, T]; where the owner requires one wording for both answers (LCY-01 BR-14), both get it. Open prompts close when their account enters `suspended`, `banned`, `pending_deletion` (budgeted prompts only), `deleted`, `deceased` or `merged`, or when the number leaves `verified` ([00 §5.1] MS-6).
- **BR-20 "I can help".** No pledge is created, because pledging needs identity level 1 and step-up ([00 §4.6] note M05; [02 §10.2.4] invariant 3). The system re-checks the request's live state and the donor's eligibility within the request's window (RUL-02), then (a) sends the responsible centre's site, landmark, hours, documents and the request's short code to give at the desk, which credits the donation to the request without a pledge ([02 §3.2]); and (b) adds a help offer to the request's call list in OUT-02, which staff call through the dialler ([00 §4.7 SG-8]; proposed to OUT-02, OQ-4). Coverage does not change. An ended request or an ineligible donor gets "Thank you, this request does not need your help now", without a reason. "Not this time" is RSP-05's decline.
- **BR-21 "Still needed?".** "Still needed" answers the nudge as REQ-03 defines. "No longer needed", once confirmed, closes the request with reason `no_longer_needed` [02 §3.3]. Other closing reasons, re-opening and edits stay on the other channels or with the centre by phone.
- **BR-22 Day-3 check.** "All good" stores LCY-01's `answered_fine`. "Something is bothering me" cannot open LCY-01's form, so it becomes a physician Task at the collecting centre, due as LCY-01 BR-22 sets, exactly as a phone report does (DNR-09 BR-28; proposed to LCY-01, OQ-5). Both answers get the same acknowledgement with the centre phone and the emergency number (LCY-01 BR-14, BR-15).

**Registration in USSD**

- **BR-23 Scope.** Only numbers without a binding (or `phone_verification.detached`), only ACC-01's donor path (ACC-01 BR-13); never a PINFL, a document, a blood group or a health question. CFG-06 must have enabled BOT-06 in the region chosen (BR-30).
- **BR-24 Proof and questions.** Unless `ussd.session_proves_number` is on, the first session sends an ACC-01 code, purpose `sign_in`, because a +998 number always needs a code (ACC-01 BR-4), and the second session takes it within `phone_verification.code_validity_minutes`, under ACC-01 BR-7's limits. Then come surname and given name in Latin letters as on the document (DPR-01 BR-6, BR-7; LOC-02 derives the Cyrillic form), date of birth (ACC-01 BR-14: under `eligibility.age.min_years` [01 §4.1] nothing is kept and the opening date is shown), sex, region and district (SHD-01). Invalid input is asked again with an example; after `bot.max_input_retries` failures U3 gives the centre and web routes. Answers survive a dropped session for `phone_verification.registration_window_minutes` after the code and resume at the first unanswered step.
- **BR-25 Consent.** At most two screens show PRA-01's SMS variants of `consent.ordinary_data`, `terms.user` and `notice.privacy`, marked "Summary; the full text applies", with where to read them in full and "2 Send me the texts by SMS". Nothing is preselected and "1 I agree" is the only way on. PRV-01 records key, version, locale, variant `sms`, channel `ussd` and method keypress (PRA-01 BR-22; proposed values, OQ-3). No health-data consent is taken (`OD-09`).
- **BR-26 Creation.** "I agree" creates in one operation, as ACC-01 BR-17 and DPR-01 define: `account.active`; `phone_verification.verified` with method `sms` (or `ussd_session` under OQ-2); `identity_level.level_0`; the consents; `interface_language` as chosen; `sms_letters` set to `latin`; `sms_reply_options` on; acquisition channel `ussd` (proposed to ACC-01, OQ-11); and the complete donor profile, or DPR-01's waitlist where donor registration is closed in the region (DPR-01 BR-3). Of two concurrent creations the first committed wins. The welcome follows by SMS (ACC-01).

**Number protection, STOP and settings**

- **BR-27 Dormant and foreign numbers.** U10 is ACC-05's knowledge check (date of birth by default, ACC-01 OQ-8). A pass gives `phone_verification: dormant → verified`, or `phone_verification: marked_foreign → verified` within `phone_verification.detach_grace_days`; failures count toward `phone_verification.max_challenge_failures` [02 §16.8]. STOP from a `dormant` binding is the STOP reply to the challenge and gives `phone_verification: dormant → marked_foreign` [02 §10.2.1]; the answer says the number can be kept by dialling *CODE# within the grace period. A confirmed BEGONA gives `phone_verification: verified → marked_foreign` (the "wrong person" reply) or `dormant → marked_foreign`. Answers reveal nothing about the account; ACC-05 tells the holder through any other verified channel.
- **BR-28 STOP and START.** NTF-02 applies them to the number's account or, for a number without an account, to its number-level suppression. Until NTF-02 states otherwise, BOT-06 assumes that STOP switches off every budgeted purpose on SMS while transactional messages continue, and that START restores what STOP switched off; the answer says so. Both work whatever switch or limit is in force, except BR-27's case.
- **BR-29 Activity.** Keywords and USSD sessions do not count as activity for `phone_verification.dormancy_months` [02 §10.2.5], because a reissued SIM card would keep the binding alive; a passed knowledge check counts as a successful challenge (proposed to ACC-05, OQ-8). From `ussd.dormancy_check_invite_days_before` days before the dormancy date, an account with `sms_reply_options` on gets one SMS inviting the holder to dial *CODE# [personal, T], and U1 opens with U10, which the holder may skip.

**Content, cost and switches**

- **BR-30 Switches and rollout.** `channel.sms_keywords_enabled` and `channel.ussd_enabled` follow CFG-05 BR-21: off at once, on only with a second approver. CFG-06 enables BOT-06 by the account's home region or the region chosen at registration. When a switch is off, STOP, START and HELP still work and other texts get "Not available now". Owners' kill switches apply here as in every channel ([02 §1.6] R-7).
- **BR-31 Content, length and budget lines.** No SMS or USSD screen carries health content, a patient's name or a diagnosis; USSD texts pass the same term checks as SMS bodies (CFG-05 BR-11), and `health`-class templates keep NTF-03's fixed neutral notice (CFG-05 BR-6). Answers fit `sms.max_segments.transactional_gsm7_count` (CFG-05 BR-9) and USSD screens `ussd.max_screen_characters`. Keyword answers count on the platform line; answers acting on a centre's object count on that centre's line and still go out over its cap (CFG-05 BR-25, BR-26).
- **BR-32 Audit.** Every executed action and every refusal records channel `sms` or `ussd` (values proposed for [02 §1.6] R-2, OQ-11), the masked number, the keyword or prompt type and the outcome (PRV-03).

**Parameters and settings.** The `sms_keywords.*` and `ussd.*` settings and the switches `channel.sms_keywords_enabled` and `channel.ussd_enabled` are proposed feature settings registered in CFG-05 (CFG-05 BR-21, BR-28), not rule-profile or lifecycle parameters ([00 §5.5] RF-2).

| Parameter or setting | Default | Who can change |
|---|---|---|
| `sms_keywords.two_way_number`, `ussd.service_code` | Assigned by the operator contracts (OQ-1) | `platform_admin` (CFG-05, OPS-03) |
| `channel.sms_keywords_enabled`, `channel.ussd_enabled` | Off until OQ-1 is settled, then on | `platform_admin` with a second approver (CFG-05 BR-21) |
| `ussd.session_proves_number` | Off (OQ-2) | `platform_admin`, after the owner of [02 §10.2.1] decides |
| `ussd.cyrillic_enabled` | Off (OQ-10) | `platform_admin`, per operator connection |
| `ussd.max_screen_characters` | 160 | `platform_admin`, per operator connection (OPS-03) |
| `sms_keywords.prompt_window_hours` | 24 | `platform_admin` (CFG-05 BR-14) |
| `sms_keywords.plan_dialogue_minutes` | 30 | `platform_admin` (CFG-05 BR-14) |
| `sms_keywords.confirm_minutes` | 15 | `platform_admin` (CFG-05 BR-14) |
| `sms_keywords.daily_limit_count` | 20 informational texts per number per day | SAF-03 (interim seed) |
| `ussd.daily_session_limit_count` | 30 sessions per number per day | SAF-03 (interim seed) |
| `ussd.dormancy_check_invite_days_before` | 14 | `platform_admin` (CFG-05 BR-14), with the ACC-05 author |
| `sms_keywords.text_retention_days` | 30 | `compliance_officer`, with PRV-04 (V1) |
| `ussd.session_log_retention_days` | 90 | `compliance_officer`, with PRV-04 (V1) |
| Keyword catalogue | Section 5.5 | `platform_admin` (CFG-05 BR-14), wording reviewed through CFG-04 |
| Read from their owners | `phone_verification.code_length`, `phone_verification.code_validity_minutes`, `phone_verification.registration_window_minutes` (ACC-01); `bot.max_input_retries` (BOT-01); `phone_verification.dormancy_months`, `phone_verification.max_challenge_failures`, `phone_verification.detach_grace_days` [02 §16.8]; `eligibility.age.min_years`, `eligibility.lapsed_after_months` [01 §4.1]; `appointment.confirm_request_hours_before`, `appointment.cancellation_notice_hours`, `walk_in_intent.eve_reminder_time`, `walk_in_intent.planning_horizon_days` [02 §16.4]; `pledge.confirm_request_hours_before`, `pledge.late_withdrawal_hours`, `pledge.waitlist_offer_accept_hours` [02 §16.2]; `request.still_needed_interval_hours` [02 §16.1]; `walk_in_intent.daily_cap_count` (ONB-05); `sms.max_segments.transactional_gsm7_count` (CFG-05) | Their owners |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Inbound number | E.164 | Yes | Operator-reported; +998 only | Personal; masked for support |
| Gateway message ID, received at, operator connection | Text; date-time (Asia/Tashkent); reference | Yes | ID unique per gateway | Platform |
| Inbound text | Text, up to 1,000 characters | Yes | Code-like texts are not stored (BR-6) | Personal; the `support_agent` helping the person ([00 §4.6 M42]); deleted after `sms_keywords.text_retention_days` |
| Parsed keyword, argument, outcome | Enumeration; text; `executed`, `refused_state`, `refused_rule`, `no_longer_possible`, `unrecognised`, `limited`, `suppressed` | Yes | BR-5 to BR-7 | Kept with the audit entry |
| Prompt | Type (BR-15), object reference, account, digits, sent at, window end, value (`open`, `awaiting_confirmation`, `answered`, `closed`, `expired`), answer, answered at | Yes | BR-15 to BR-19 | Personal; support |
| USSD session | Operator session ID, number, operator connection, start and end, entry string, screens visited, outcome | Yes | Typed values are never logged | Platform; support; deleted after `ussd.session_log_retention_days` |
| Registration draft | Language, code status, surname, given name, date of birth, sex, region, district, consent acceptances held | Transient | BR-23 to BR-26 | Personal; deleted at creation, at refusal or when `phone_verification.registration_window_minutes` ends |
| `sms_reply_options` | Boolean | Yes; default off | BR-14 | Self, `support_agent`; read by NTF-01 and NTF-03; shown in NTF-02 |
| Help offer | Request, donor account, created at, value (`open`, `handled`, `closed`) | Yes | Closed when the request ends or staff mark it handled | Staff of the responsible centre in OUT-02 (masked number, dialler only) |

Reference data: the keyword catalogue; SHD-01 region and district names in every language and script; sites, hours, public phones and walk-in policies (ONB-02, ONB-03, ONB-05); the CFG-03 holiday calendar; PRA-01's SMS variants and scam warning; NTF-03's reply-enabled variants; OPS-03's operator connections. NTF-01 is assumed to receive inbound SMS from the gateways for NTF-02's STOP at MVP; if it does not, BOT-06's two-way number becomes that intake.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | The gateway delivers the same SMS twice | Processed once (BR-7) |
| 2 | "2" then "1" sent quickly for one visit prompt | Receipt order: "2" asks for confirmation, "1" confirms the visit and the cancellation is dropped |
| 3 | Answer after the slot started, the request ended or the waitlist offer lapsed | "This is no longer possible" with the current status (BR-19) |
| 4 | Compassionate closure while an alert or "still needed?" prompt is open | Prompts close silently; a later answer gets only "no longer active" [02 §3.3] |
| 5 | Two yes-or-no prompts open; the person sends "HA" | Asked for the digit (BR-17) |
| 6 | Not enough free digits | Message sent without answers, with the USSD pointer (BR-16) |
| 7 | USSD time-out during registration | Answers kept; the next dial resumes (BR-24) |
| 8 | Session drops after "I agree" | Creation is one operation; the next dial shows U1 and the welcome SMS has gone |
| 9 | Code SMS late or missing | ACC-01 resend and limits; U3 offers "9 Send the code again" |
| 10 | Date of birth gives an age under 18 | Nothing kept; the opening date shown (BR-24) |
| 11 | Region not open | Account plus DPR-01 waitlist (A4) |
| 12 | Dual-SIM phone texts from the unregistered SIM | Answered as a number without an account; HELP says to use the registered number |
| 13 | Number reissued but the binding still `verified` | The new holder could read the old holder's status, as with any SMS to that number; HOLAT and HELP end with "Not your number? Send BEGONA"; dormancy limits the exposure ([03 U5]; BR-29) |
| 14 | Shared family phone | Personal answers visible to whoever holds it; never health content (BR-31); two steps for destructive answers (BR-18) |
| 15 | Class C deferral not yet discussed; HOLAT or KELAMAN | Previous headline; KELAMAN gets only "Please contact your centre" (BR-9, BR-12) |
| 16 | Chosen day inside a waiting period | Earliest possible date named; soft dates proceed as "checked at the centre" (BR-12) |
| 17 | Site closed that day, holiday, daily intent cap reached, centre suspended or closed | Not offered; on the cap ONB-05 BR-14's "This day is fully planned: choose another day, or just come" |
| 18 | Existing intent that day, or a conflicting appointment or pledge visit | APT-07's refusal naming the existing plan |
| 19 | Incomplete donor profile | USSD asks the missing fields; SMS points to *CODE*1# (A5) |
| 20 | Keyword in a language other than the account's | Recognised; answered in the account language (BR-8); TIL changes it |
| 21 | Free text with a story, a request for blood or a complaint | HELP, which names the request route (REQ-01, centres) and support; never forwarded; deleted at retention end (BR-6) |
| 22 | Someone forwards a one-time code to the number | Scam warning; content not stored (BR-6) |
| 23 | Flood of texts or sessions from one number | BR-7 limits; OPS-02 alerts; SAF-03 review |
| 24 | Gateway or USSD aggregator down | Inbound texts queued by the gateway are answered late with R-4 checks; USSD shows the operator's error; OPS-02 alerts; HELP keeps working by SMS when only USSD is down |
| 25 | Action committed but the acknowledgement SMS fails | The action stands; NTF-01 retries; the delivery log shows it |
| 26 | Centre SMS cap reached | Transactional answers go as over-cap use (BR-31) |
| 27 | "I can help" from a donor now ineligible for the request's window | Neutral "does not need your help now" (BR-20) |
| 28 | Phone changed after a prompt went to the old number | The prompt closes with the old binding (BR-19); the old number gets the answers for a number without an account |
| 29 | Number roaming abroad | Short numbers and USSD may not work (unverified); HELP names the web and the bot |
| 30 | Staff member sends KELAMAN | A plan for that person only (BR-4) |
| 31 | Quiet hours, Ramadan, public holidays | Answers are transactional and never held (CFG-05 BR-23); budgeted prompts wait as their owners set; day options skip holidays (CFG-03) |
| 32 | SMS-only donor reaches the dormancy date | The BR-29 invitation; without the check the binding goes `dormant` and personal SMS stop until U10 is passed |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):
- **OL-1 No connection.** SMS and USSD need only GSM coverage, no data; the intent code works at the desk (DNR-01); without coverage the person simply walks in, which is always accepted [02 §6].
- **OL-2 No smartphone.** This feature; the desk (DNR-01); dependant profiles managed by a relative from V1 (DPR-09).
- **OL-3 Shared phone.** Whoever holds the SIM card can read personal answers and act on prompts, as with the SMS inbox; health content never travels (BR-31); destructive answers need two steps (BR-18); HELP points people who share a phone to a dependant profile (V1) or the desk.
- **OL-4 Low literacy.** Digits for answers, one question per screen with an example, HA and YO'Q accepted, the centre phone in every refusal; voice calls from V2 (NTF-07).
- **OL-5 Language and script.** Keywords in uz-Latn, uz-Cyrl, ru and en forms; answers in the account language, in GSM-7 Latin with Russian romanised (CFG-05 BR-8); Cyrillic SMS by choice; Karakalpak once LOC-04 defines its GSM-7 variant.
- **OL-6 Data cost.** No mobile data used; answers kept to one segment; texting the number and dialling the code free or at the standard rate (OQ-1).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing / notes |
|---|---|---|---|---|---|---|
| Status, dates, next plan | HOLAT, SANA, U4 "Send by SMS" | Holder | `personal` | T | SMS | Immediate (BR-9, BR-10) |
| Status cannot be shown | A headline BR-9 cannot show | Holder | `personal` | T | SMS | One wording for every such state |
| Help, registration route, centres, not registered | YORDAM, DONOR, MARKAZ, U8, unrecognised text | Sender's number | `public` | T | SMS | Scam warning in HELP |
| Code warning | BR-6 | Sender's number | `public` | T | SMS | Content not stored |
| Challenge invitation | Keyword from a `dormant` binding | Sender's number | `public` | T | SMS | ACC-05 owns the challenge |
| Sanction notice | Text from a `suspended` or `banned` account | Holder | `personal` | T | SMS | USR-04's text |
| Prompt variants | Owner triggers (BR-15) | Holder with `sms_reply_options` on | Owner's class | Owner's T or B | SMS | Answer lines only (BR-14); budgeted ones wait in quiet hours |
| Confirmation request | First destructive answer (BR-18) | Holder | `personal` | T | SMS | Names any late consequence |
| Acknowledgement; no longer possible | Answer executed or late (BR-19) | Holder | `personal` | T | SMS | One wording for both day-3 answers |
| Plan saved | KELAMAN or U6 (BR-12) | Holder | `personal` | T | SMS | APT-07's confirmation with the intent code |
| Where to help | "I can help" (BR-20) | Donor | `personal` | T | SMS | Site, landmark, hours, documents, request code |
| STOP or START done | BR-28 | Number | `public` | T | SMS | NTF-02's text |
| Language choice; language changed | TIL, U9 | Holder | `personal` | T | SMS | LOC-01 |
| Site or day choice | KELAMAN (BR-12) | Holder | `personal` | T | SMS | Up to three choices |
| Limit reached | BR-7 | Number | `public` | T | SMS | Once a day |
| Dormancy check invitation | BR-29 | Holder | `personal` | T | SMS | Once per dormancy period, outside quiet hours |
| One-time code; welcome | USSD registration | Number; new holder | `personal` | T | SMS | ACC-01 BR-22; ACC-01's welcome |
| Legal texts | U3 "Send me the texts by SMS" | Number | `public` | T | SMS | PRA-01's SMS variants |

No BOT-06 message is budgeted, and every one yields to the cascades of [02 §15] ([00 §5.1] MS-6). The help offer (OUT-02) and the physician Task (LCY-01) are staff work items, not messages.

- **Calls:** NTF-01 (outbound SMS, delivery log, inbound intake), NTF-02, NTF-03, ACC-01, ACC-05, ACC-07, LOC-01, LOC-02, PRA-01, PRV-01, PRV-03, DPR-01, DPR-02, RUL-02, APT-03, APT-04, APT-07, ONB-02, ONB-05, RSP-03, RSP-05, REQ-03, LCY-01, OUT-02, SAF-03, USR-04, SHD-01, SHD-02, CFG-03, CFG-05, CFG-06; the two-way SMS gateway and the USSD aggregator or operators, configured in OPS-03.
- **Called by:** NTF-01 (reply-enabled variants), OPS-02 (inbound volumes, failures and costs per operator), USR-06 (console view of the inbound log).

## 10. Permissions and privacy

- **Rights.** Holders act only on their own account, plans, pledges and requests ([00 §4.6 M04, M05, M06, M08]; [00 §4.1] rule 9); a number without an account gets public content only. Staff, support and administrators never send keywords or answers for anyone ([00 §4.7 SG-9]; ACC-07). Centre staff see the channel of a plan and help offers, never inbound texts; `support_agent` sees the inbound log of the person it helps, with the number masked; `platform_admin` sees aggregates and settings only ([00 §4.6 M42, M51, M60]).
- **Data classes.** Inbound texts, prompts and sessions are personal data. The day-3 answer "something is bothering me" relates to health: only the collecting centre's physician handles it (Health Law 265-I Art. 45), and BOT-06 keeps only the digit and the prompt. No health content goes out (BR-31).
- **Legal basis and operator ([00 §5.4] LC-8).** Account holders: the ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01). Numbers without an account: answering the person's own message and keeping a STOP (ZRU-547 Art. 18 per the research, (unverified), [00 §5.4] LC-6). USSD registration: the ordinary-data consent given by keypress, whose form legal must confirm (OQ-3); health-data consent is never taken here (`OD-09`). Operator: the platform operator. Processors: SMS gateways and mobile operators under the `OD-14` default, and the USSD aggregator, which `OD-14` does not yet name (OQ-1). Traffic stays on Uzbek networks, which suits ZRU-547 Art. 27-1 for telecom-user data [03 §1].
- **Retention.** Inbound texts for `sms_keywords.text_retention_days`, then keyword and outcome only; USSD logs for `ussd.session_log_retention_days`; drafts as section 7; prompts and help offers with their objects under PRV-04 (V1).
- **Audit** (PRV-03, BR-32): executed answers and refusals, registrations and consents, challenge results, BEGONA, STOP and START, changes of `sms_reply_options`, limit hits and switch changes.

## 11. Localization and regional notes

- Keywords are accepted in every language and script form, apostrophes optional, Cyrillic look-alikes read as Latin (BR-5); region names in all SHD-01 forms.
- Answers use the account language in GSM-7 Latin: Uzbek with plain apostrophes and 1995 spellings, Russian romanised (CFG-05 BR-8; LOC-01 BR-12); old and 2026 Latin spellings are both accepted in input [03 U9].
- Names are typed in Latin letters as on the document; LOC-02 derives the Cyrillic form (DPR-01 BR-6).
- Dates are shown DD.MM.YYYY and typed as DDMMYYYY or with separators; times use the 24-hour clock; "today", windows and limits run in Asia/Tashkent ([00 §5.6] WR-7).
- Phone numbers show as +998 90 123 45 67 and are masked as +998 90 *** ** 67 in logs ([00 §5.6] WR-6).
- Working labels: Status (holat / статус); Plan a visit ("Kelaman" rejasi / намерение прийти); Not my number (begona raqam / чужой номер).
- Wording stays non-emotive ([00 §5.6] WR-10), and no SMS presents a donation as going to a named patient.

## 12. Analytics and success metrics

Events (no numbers, names or texts): `lowtech_inbound` (channel, keyword group, BR-3 condition, outcome); `lowtech_prompt_sent` (type); `lowtech_prompt_answered` (type, answer, minutes to answer); `lowtech_prompt_closed` (expired, replaced, object changed); `lowtech_two_step` (confirmed, abandoned); `ussd_session` (entry string, depth, outcome, operator, time-out); `ussd_registration` (last step, outcome: created, waitlisted, refused_age, abandoned); `lowtech_plan` (result); `lowtech_help_offer` (created, handled, credited by code); `lowtech_stop`; `lowtech_start`; `lowtech_begona`; `lowtech_limit`.

KPIs: G1 to G6; the arrival rate of SMS and USSD intents against other channels; help offers ending in a donation credited by code; SMS cost per active low-tech donor; USSD time-outs per operator; support tickets about SMS answers per 1,000 active low-tech donors.

## 13. Acceptance criteria

1. **AC-1 (BR-2, BR-3)** Given an `account.active` account with a `verified` binding, when HOLAT arrives from its number, then the BR-9 answer goes in the account language. Given a number without a binding, when HOLAT arrives, then "This number is not registered on Bedonor" and the route are sent.
2. **AC-2 (BR-3)** Given an `account.suspended` account, when HOLAT arrives, then only USR-04's sanction notice is sent, and a STOP is processed. Given an `account.deceased` account, when any text arrives, then nothing is sent and the text is logged.
3. **AC-3 (BR-3, BR-27)** Given a `dormant` binding, when HOLAT arrives, then only a public answer with the challenge invitation is sent. When U10 is passed, then `phone_verification: dormant → verified`. After `phone_verification.max_challenge_failures` failed checks, then `phone_verification: dormant → marked_foreign`.
4. **AC-4 (BR-3, BR-27)** Given a `marked_foreign` binding, when any SMS arrives, then nothing is sent; when the number dials the code, then "It is my account" and "This number is new to me" show without any account detail.
5. **AC-5 (BR-4; edge 30)** Given a registrar's own number, when KELAMAN arrives, then the intent is the registrar's own and no staff object changes.
6. **AC-6 (BR-5)** Given "holat", "Холат", "HOLAT!" or " СТАТУС ", then each is read as the status keyword; given "TOXTAT" or "TO'XTAT", then STOP.
7. **AC-7 (BR-6; edges 21, 22)** Given "please help my father", then HELP is sent and nothing is acted on or forwarded. Given "482913" with no open prompt, then the code warning is sent and the text is not stored.
8. **AC-8 (BR-7; edges 1, 23)** Given the same gateway message ID twice, then one answer is sent. Given the 21st informational text of the day with `sms_keywords.daily_limit_count` at 20, then one "Too many messages today" is sent and nothing more until 00:00, while a STOP is still processed.
9. **AC-9 (BR-8, BR-11; edge 20)** Given an ru account with `sms_letters` `latin`, when SANA arrives, then the answer is Russian in GSM-7 Latin; with `cyrillic`, then in Cyrillic. Given a number without an account that sends "ЦЕНТР Самарканд", then the answer is Russian. Given TIL and then the digit for Russian, then `interface_language` is ru for the bot, the web and SMS.
10. **AC-10 (BR-9; edge 14)** Given `donor_status.waiting_period` with `soft_dates`, then HOLAT gives the date with "checked at the centre" and the next plan with its intent code. Given `donor_status.temporarily_deferred`, `donor_status.self_deferred` or `donor_status.age_limit_reached`, then the same neutral answer is sent for all three. No answer ever contains a blood-group value.
11. **AC-11 (BR-9, BR-12; edge 15)** Given a class C deferral not yet discussed while DPR-02 shows `donor_status.eligible`, then HOLAT says "You can donate" as DPR-02 does, and KELAMAN gets only "Please contact your centre: PHONE".
12. **AC-12 (BR-10)** Given whole blood in a waiting period and plasma held by a deferral, then SANA lists only the whole-blood date.
13. **AC-13 (BR-11)** Given a number without an account that sends "MARKAZ Samarqand", then up to three active sites in Samarqand viloyati arrive with today's hours and phone, and no site of a `centre.suspended` centre is listed; given "MARKAZ" alone, then the answer asks for the region.
14. **AC-14 (BR-12)** Given a complete profile, a last attendance at an `intent_and_walk_in` site and "KELAMAN 15.12" for an open date under the cap after the hard date, then `walk_in_intent.declared` exists for 15.12 at that site and the SMS carries the intent code, hours and documents.
15. **AC-15 (BR-12, BR-16; edge 16)** Given KELAMAN without a date, then a prompt offers the next three valid dates; when the second date's digit arrives, then the intent is for that date. Given a date before the hard date, then the earliest possible date is named and nothing is created.
16. **AC-16 (BR-12)** Given the only candidate site on `slots`, then the appointment answer with the phone is sent; on `walk_in_only`, then "No plan needed" with the hours.
17. **AC-17 (BR-14)** Given an account created through USSD, then `sms_reply_options` is on. Given an account with a linked chat that sends HOLAT, then it stays off. Given it is on, when APT-04 sends a visit confirmation by SMS, then the reply-enabled variant goes with the same class, budget class and line as the standard variant.
18. **AC-18 (BR-15, BR-16; edge 6)** Given an open visit prompt on digits 1 and 2, when a waitlist offer arrives, then it uses 3 and 4; when "3" arrives, then `pledge: waitlisted → pledged`. Given digits 1 to 9 all in use, then a new prompt's message goes without answers and with the USSD pointer.
19. **AC-19 (BR-17; edge 5)** Given exactly one yes-or-no prompt open, when "HA" arrives, then it acts as that prompt's first digit; given two, then the person is asked for the digit.
20. **AC-20 (BR-18; edges 2, 14)** Given a visit prompt inside the centre's cancellation notice, when "2" arrives, then the confirmation request names the late cancellation; when "2" arrives again within `sms_keywords.confirm_minutes`, then `appointment: reminded → cancelled_by_donor`; when it arrives later, then nothing changes and the prompt is `open`. Given "2" and then "1" within `sms_keywords.confirm_minutes`, then the visit is confirmed and nothing is cancelled.
21. **AC-21 (BR-19; edge 3)** Given a visit prompt whose slot has started, when "1" arrives, then "This is no longer possible" with the current status is sent. Given the account becomes `account.suspended`, then its open prompts are `closed`.
22. **AC-22 (BR-20)** Given a request alert prompt and an eligible donor, when "1" arrives, then no pledge exists, coverage is unchanged, the donor receives the site, hours, documents and request code, and the request's OUT-02 list shows an open help offer; when the donor gives the code at the desk and donates, then the donation is credited to the request.
23. **AC-23 (BR-20; edge 27)** Given the request became `request.fulfilled` before the answer, or the donor's next possible date now falls after the request's search-until date, then the neutral "does not need your help now" is sent without a reason; given "2", then RSP-05 records a decline.
24. **AC-24 (BR-21)** Given a "still needed?" prompt, when "1" arrives, then the nudge is answered; when "2" arrives twice within `sms_keywords.confirm_minutes`, then `request: partially_covered → closed` with reason `no_longer_needed` and pledged donors get REQ-03's neutral notice.
25. **AC-25 (BR-22)** Given a day-3 prompt, when "1" arrives, then `answered_fine` is stored; when "2" arrives, then a physician Task exists at the collecting centre. Both acknowledgements are identical and carry the centre phone and the emergency number.
26. **AC-26 (BR-23, BR-24; edge 9)** Given a number without a binding, when "Register" is chosen, then an ACC-01 code is sent and the session ends; when the code is entered in a second session within `phone_verification.code_validity_minutes`, then the questions start; a wrong code counts under ACC-01 BR-7. Given no code arrived, when "9 Send the code again" is chosen, then ACC-01 resends it under its resend and send limits (ACC-01 BR-7, BR-8).
27. **AC-27 (BR-24; edges 7, 10)** Given a date of birth that makes the person 17 on the Asia/Tashkent date, then nothing is kept and the date registration opens is shown. Given a session dropped after the region, when the number dials again within `phone_verification.registration_window_minutes`, then the district question shows.
28. **AC-28 (BR-25, BR-26; edges 8, 11)** Given "1 I agree" in a region where CFG-06 has opened donor registration, then one operation creates `account.active`, `phone_verification.verified`, `identity_level.level_0`, consent records with channel `ussd`, `sms_letters` `latin`, `sms_reply_options` on and a complete donor profile, and the welcome SMS goes. Given a closed region, then the account and a DPR-01 waitlist entry exist. Given "2 Send me the texts by SMS", then PRA-01's SMS variants are sent and the answers are kept; nothing is created before "1 I agree". Given the session drops right after "1 I agree", then the next dial shows U1.
29. **AC-29 (BR-24, BR-26)** Given `ussd.session_proves_number` on, then no code is sent and the binding records method `ussd_session`.
30. **AC-30 (BR-27, BR-18)** Given a `verified` binding, when BEGONA arrives twice within `sms_keywords.confirm_minutes`, then `phone_verification: verified → marked_foreign`, the answer names no account detail and ACC-05 tells the holder on another verified channel. Given a `dormant` binding, when STOP arrives, then `phone_verification: dormant → marked_foreign` and the answer names the way to keep the number.
31. **AC-31 (BR-28, BR-30)** Given a `verified` account, when STOP arrives, then budgeted SMS stop while an appointment reminder still arrives; START restores them. Given `channel.sms_keywords_enabled` off, then STOP still works and HOLAT gets "Not available now".
32. **AC-32 (BR-29)** Given a `verified` binding one day before its dormancy date, when HOLAT arrives, then the dormancy date does not move; when U10 is passed, then the date moves as after a successful challenge.
33. **AC-33 (BR-30)** Given `channel.ussd_enabled` off, then the code shows "Not available now"; switching it on takes effect only after a second `platform_admin` approves.
34. **AC-34 (BR-31; edge 26)** Given any BOT-06 template, then CFG-05's term check passes and the text fits `sms.max_segments.transactional_gsm7_count`. Given a centre at its SMS cap, then a visit acknowledgement still goes as over-cap use.
35. **AC-35 (BR-32)** Given any executed answer or refusal, then its audit entry shows channel `sms` or `ussd`, the masked number, the keyword or prompt type and the outcome.
36. **AC-36 (BR-1, BR-9, BR-11; edges 12, 13, 29)** Given YORDAM, then the answer names the operators where the number and code work; given YORDAM or HOLAT, then the answer ends with "Not your number? Send BEGONA to NNNN". Given a text from a second, unregistered SIM card, then the answer for a number without an account is sent. YORDAM names the web address and the bot for people whose number or code does not work, for example while roaming.
37. **AC-37 (BR-13)** Given an intent shown in U5, when "2 Cancel" is confirmed, then `walk_in_intent: declared → cancelled`; U5 and U6 offer no booking and no rescheduling.
38. **AC-38 (BR-19; edges 4, 28)** Given a request closed with reason `patient_died` while an alert prompt is open, then the prompt closes without any message and a later "1" gets only "no longer active". Given a phone change after a prompt was sent, then the prompt closes and the old number gets the answer for a number without an account.
39. **AC-39 (BR-12; edges 17 to 19)** Given a site at `walk_in_intent.daily_cap_count` on a date, then that date is not offered and "KELAMAN DD.MM" for it gets ONB-05 BR-14's answer. Given an open intent on the date, then APT-07's refusal names it. Given a donor profile without a district, then SMS points to *CODE*1# and U1 asks the district before the plan.
40. **AC-40 (BR-19, BR-29; edges 24, 25, 31, 32)** Given a request alert answered at 23:30, then the acknowledgement goes at once despite quiet hours; given the acknowledgement fails, then the action stands and NTF-01 retries; given the gateway delivers a queued "1" after the slot started, then "This is no longer possible". Given an account with `sms_reply_options` on reaching `ussd.dormancy_check_invite_days_before` days before its dormancy date, then one invitation SMS goes and U1 opens with U10.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Can one short number and one USSD code be obtained on all six operators of [03 §5], free or at the standard rate for the person, and through which aggregator? Is the aggregator a processor under `OD-14`? | Launch only with one number and code on operators covering at least 95% of +998 mobiles; never a premium rate; the aggregator listed as a processor | Product with finance, legal and the operators ([03 U5], [03 U6]; unverified) |
| OQ-2 | May the operator-reported number of a USSD session prove possession for a new binding (method `ussd_session`)? | Yes for +998 numbers, as BOT-01 BR-9 reads Telegram contacts; `ussd.session_proves_number` stays off until the owner of [02 §10.2.1] and the ACC-01 author agree | Lead product manager with the ACC-01 author |
| OQ-3 | Is a keypress after a two-screen summary valid ordinary-data consent under ZRU-547, and should PRA-01 and PRV-01 add channel `ussd`? | Yes for ordinary data only, with the SMS variant and the full-text route; never for health data | Legal with the `compliance_officer` |
| OQ-4 | Should "I can help" create a help offer on OUT-02's call list instead of a pledge? | Yes until a step-up exists for SMS and USSD; OUT-02 shows offers whatever the coverage | RSP-03 and OUT-02 authors |
| OQ-5 | Should "something is bothering me" by SMS create a physician Task without LCY-01's form? | Yes, handled like a phone report (DNR-09 BR-28) | LCY-01 author with RBTC |
| OQ-6 | Should USSD offer slot booking and rescheduling? | No at V2; staff-created bookings by phone (SCH-03); review after six months of usage data | Product |
| OQ-7 | Final keyword words in each language | Section 5.5's working words, reviewed by native speakers | LOC-03 and CFG-04 owners |
| OQ-8 | What counts as activity for `phone_verification.dormancy_months` for SMS-only donors? | A passed USSD knowledge check, and a desk check-in that confirms the number (DNR-01); keywords alone never | ACC-05 author |
| OQ-9 | ACC-01 and PRA-01 name the SMS letters field `sms_alphabet`; LOC-01 owns `sms_letters` | Use `sms_letters` everywhere | Lead product manager |
| OQ-10 | Cyrillic on USSD screens, which needs UCS-2 support per operator | Off; GSM-7 Latin for every language | Product with the operators |
| OQ-11 | Add `sms` and `ussd` to the audit channels of [02 §1.6] R-2 and `ussd` to ACC-01's acquisition channels | Add both | Lead product manager |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | SMS gateways, mobile operators and the USSD aggregator as processors | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Processor list (PRV-04); OQ-1 |
| `OD-09` | No health-data consent by SMS or USSD | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | BR-25 |
| [00 §6.2] PR-1 | Identity level 1 to pledge, hence no pledge by SMS or USSD | Level 1 gates pledging | ACC-03, ACC-07 | BR-20; OQ-4 |
| [03 U5] | Number reissue, shared phones, operator codes | Dormancy, BEGONA and the access table (BR-3, BR-27, BR-29) | Product with OPS-02 | Parameters of [02 §16.8] |
| [03 U6] | Registration of the two-way number and gateway approval of texts | Gateway preapproval as CFG-05 BR-16 | Product | OQ-1 |
