# LCY-01 — Post-visit thank-you, aftercare and reaction check

| Field | Value |
|---|---|
| Feature ID | LCY-01 |
| Portal | Donor and Recipient Portal |
| Area | Donor Lifecycle and Retention (LCY) |
| Priority | MVP |
| Status | Draft |
| Depends on | DNR-04, NTF-03 |
| Related | LCY-03, USR-08 (V1, build on it); DNR-09, CNT-01, CFG-05, CFG-07, ONB-02, RUL-02, DPR-04, LCY-02, DEF-01, BOT-02; V1: ELG-04, DNR-05, DEF-07, LCY-04 |

## 1. Summary

LCY-01 closes every visit at which blood was collected. When staff record `attendance.completed` or `attendance.under_collected` [02 §7.1.1], the donor receives a thank-you with first-day aftercare [01 §15], what happens to the blood next and the next-eligible date. On day `aftercare.reaction_check_day` [01 §14.4] it asks "How are you after your donation?"; a problem answer becomes a physician Task and a medical contact-log entry at the collecting centre (DNR-09), as [02 §7.4] prescribes until DNR-05 arrives (V1). It serves first-time donors [00 P1], who name silence after donating as a pain point, regular donors [00 P2] and physicians [00 P7], who need illness reported while components can still be held. NHS Give Blood, SNBTS, the American Red Cross and DRK wait for donors to call about illness; Bedonor asks, as individual support retains first-time donors best (Bagot 2016, gamification research §4.3).

## 2. Goals and non-goals

**Goals**

- G1: ≥95% of qualifying attendances of reachable donors thanked within 30 minutes of the due time (BR-4).
- G2: check answered for ≥40% of bot and ≥15% of SMS deliveries; reviewed after a quarter.
- G3: ≥90% of report Tasks completed on time (BR-22).
- G4: zero health terms in bot, SMS or email bodies; zero messages after non-qualifying outcomes.

**Non-goals** (owner): reminders (APT-04); deferral and re-eligibility notices (DEF-01, LCY-02); reaction records, self-reports and look-back (DNR-05, ELG-04, DEF-07, V1); the group reveal (DPR-05); history and documents (DPR-04, DNR-06); recognition (GAM-02, GAM-03); impact messages, surveys and the second-donation journey (LCY-04, USR-08, LCY-03, V1); template keys and delivery (NTF-03, NTF-01).

## 3. Users and roles

| Role | In LCY-01 |
|---|---|
| `donor` [00 P1, P2] | Receives messages; S1, answers and reports for own attendances ([00 §4.6 M08]); identity level 0 suffices |
| `centre_physician` [00 P7] | Report Tasks and medical entries for sites in scope ([00 §4.6 M15, M16]); decisions in DEF-01 ([00 §4.7 SG-1]) |
| `centre_nurse`, `centre_registrar` [00 P6] | Record the outcome ([00 §4.6 M19]); never see reports |
| `centre_admin` [00 P8] | Overdue counts without content |
| `platform_admin` [00 P9]; `compliance_officer` | Templates, blocks, settings ([00 §4.6 M51, M55]); class reviews, audit ([00 §4.6 M58]) |
| `support_agent` [00 P10] | Delivery metadata ([00 §4.6 M42]) |
| `requester`, `org_lead`, `guest`, other centres | Nothing ([02 R-12]); `family_proxy` from V1 per DPR-09 |

## 4. User stories

1. As a first-time donor [00 P1], I want plain advice as I leave, so that I know what is normal tonight.
2. As a donor who falls ill days later, I want to tell the centre in two taps, so that a physician calls and my blood is not used if it should not be.
3. As a donor sharing a phone [03 U5], I want messages that reveal nothing medical.
4. As a centre physician [00 P7], I want flagged Tasks, so that I call urgent cases first.
5. As a donor deferred at screening, I want no "thank you for your donation"; after an incomplete collection, no blame.

## 5. How it works

### 5.1 Entry points

Bot buttons and SMS links (BOT-02); the visit in history (DPR-04) and a home card until the check closes (proposed to DPR-02); deep links into the mini app (BOT-04) or the web after sign-in (ACC-01); at the desk, verbal advice and the public aftercare article (PUB-02).

### 5.2 Main flow

1. Staff record a qualifying outcome (DNR-04, or the staff bot, ONB-06); LCY-01 schedules the thank-you (BR-4) and the check (BR-11).
2. Messages are re-checked and sent through NTF-01 (BR-10, BR-27); "Aftercare advice" opens S1 (BR-8).
3. On the check date "All good" is stored (BR-14); "Something is bothering me" opens S3.
4. "Send" writes the entry and the physician Task; S3 shows the call-by date (BR-21, BR-22).
5. The physician calls, completes the Task and records decisions in DEF-01 (BR-23, BR-24).

### 5.3 Alternative flows

Variants cover under-collected and late recordings (BR-7, BR-5); SMS and staff-logged phone reports serve donors without smartphones (DNR-09 BR-28); from V1 ELG-04, DNR-05 and DEF-07 take the reports (BR-25).

### 5.4 States and transitions

LCY-01 owns no machine ([00 §5.5] RF-3). It reacts to `attendance.completed` and `attendance.under_collected` (Notify donor [personal, T]), ignores other outcomes (BR-1), cancels unsent messages after a correction or `donation: verified → reversed`, cancels the check after a class C or permanent `deferral` (BR-13) and from V1 feeds `adverse_reaction.reported` (BR-25). Record values, not states: thank-you `scheduled`, `sent`, `undelivered`, `cancelled`; check `scheduled`, `sent`, `card_only`, `answered_fine`, `answered_problem`, `closed_unanswered`, `cancelled`; Task `open`, `overdue`, `completed`.

### 5.5 Screens and key UI elements

- **S1 After your donation** (Donatsiyadan keyin / После донации), signed in: visit line, "Today and tomorrow", "What happens next", next date, S2, phone, emergency number, links to DPR-04 and DPR-05; never empty ("Could not load. Try again").
- **S2 Check card:** "How are you after your donation?" with "All good" (Hammasi yaxshi / Всё хорошо) and "Something is bothering me" (Meni nimadir bezovta qilyapti / Меня что-то беспокоит); then "Thank you for your answer. If anything changes before DATE, tell us here or call PHONE".
- **S3 Report form:** emergency line, section 7 fields, "Sent. A physician of CENTRE will call you by DATE"; failed sends keep the answers.
- **S4 Staff Task:** flags, answers, due time, "Call" (OUT-02 dialler), outcome; opens the DNR-09 record.

Channel matrix at MVP [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry | Complete | Notify | Complete | Notify (link) | Assisted (verbal, PUB-02 printout) |
| Identification | Sign-in (ACC-01) | Linked chat (BOT-01) | Launch data (BOT-04) | Verified number ([00 §5.1] MS-5) | Document or QR (DNR-01) |
| Thank-you and advice | Complete | Partial: short text; Handoff → mini app for full advice | Complete | Partial: one line, link, phone | Assisted |
| Answer "All good" | Complete | Complete | Complete | Handoff → web; keywords from V2 (BOT-06) | None |
| Report a problem | Complete | Handoff → mini app; ELG-04 from V1 | Complete | Handoff → web, or call | Assisted (DNR-09 BR-28) |
| Report status | Complete after step-up | None | Complete after step-up | None | Assisted |
| Recovery | Complete ([02 R-4]) | Complete ("This is no longer possible") | Complete | Notify | Assisted (phone) |

## 6. Business rules

**Triggers and reach**

- **BR-1 Outcome map.** Only `attendance.completed` and `attendance.under_collected` start LCY-01. After `attendance.deferred_at_screening` DEF-01's notice [health, T] or class C Task replaces the thank-you ([02 §7.1.1]); other outcomes and donations without an attendance (GAM-01, DNR-07) start nothing.
- **BR-2 Once.** One record and at most one thank-you and one check message per attendance, despite retries, syncs or corrections.
- **BR-3 Reach.** Only to the attendance's account via a `telegram_link.linked` chat or `phone_verification.verified` number ([00 §5.1] MS-5); never to `account.suspended`, `account.banned` ([02 §10.1.2] invariant 6), deleted, merged or (V1) deceased accounts, or after a death report (DNR-09 BR-21). Being transactional, they ignore the contact budget, NTF-02 purposes and do-not-contact (DNR-09 BR-24).

**Thank-you**

- **BR-4 Due time.** End of collection (else commit time) plus `adverse.observation_minutes` [01 §14.2], or the commit if later; held from `quiet_hours.start_time` to `quiet_hours.end_time` (CFG-05 BR-23).
- **BR-5 Late variant.** Outcomes committed after the visit date (back-entry [00 §5.3] DP-6, corrections, V1 offline sync [02 R-8]) get the late variant: visit date named, same-day lines dropped, check buttons added if due; after the window (BR-17), nothing.
- **BR-6 Content.** Bot: thanks with the given name [03 §8]; date, site, type; three `aftercare-first-day` lines (CNT-01; `aftercare-apheresis` for apheresis); the RUL-02 next date with "The centre physician decides on the day"; "Tell us if you feel unwell or fall ill within N days" (N: `aftercare.illness_report_window_days`); the centre's primary phone (ONB-02 BR-8); buttons "Aftercare advice", "My donations". SMS: thanks, date, one line, the public PUB-02 link, phone.
- **BR-7 Variants.** First donation: welcome and the DPR-05 link. Lapsed (`eligibility.lapsed_after_months` [01 §4.1]): welcome back. Under-collected: "Today's donation could not be completed. This happens sometimes and is nobody's fault"; the waiting period still applies (`interval.undercollected_counts_as_donation` [01 §3.3], CNF-12). Replacement-case credit (SHD-06): CNT-01 `replacement-explainer`, without patient, hospital or a directed-donation promise ([00 §2.2 Directed donation]), dropped after a compassionate closure ([00 §2.2 Compassionate closure]). Autologous: "Your blood is kept for your own treatment".
- **BR-8 S1.** CNT-01 blocks give the [01 §15] advice as tokens (CNT-01 BR-4), including the [01 §13] meal and work lines (CNF-57, CNF-58); `what-happens-next-whole-blood` or `what-happens-next-apheresis` covers testing, components, issue by clinical need and a call only when a result needs one ([01 §8.3] N-02). The used-blood promise ([01 §15] Impact) needs LCY-04 enabled (CFG-06); the Ramadan window (CFG-03 BR-20) adds PUB-02's fasting article. A closed block (CNT-01 BR-17) leaves the template lines and "Ask your centre".
- **BR-9 Next date.** RUL-02's date for the donated type; in `donor_status.temporarily_deferred`, `.deferred_pending_review` or `.permanently_deferred` [02 §8.1], "See My donation status" (LCY-02); none if RUL-02 cannot compute.
- **BR-10 Re-check.** Each send re-reads outcome, record, account and destination, cancelling with a reason on failure ([02 R-4]); a switch between qualifying outcomes switches the variant.

**Day-3 check**

- **BR-11 Schedule.** Visit date plus `aftercare.reaction_check_day` calendar days ([01 §1.4] R-DATE-02) at the thank-you's clock time, moved to `quiet_hours.end_time` if inside quiet hours; holidays do not move it. Without a reachable destination: `card_only`.
- **BR-12 Class.** `personal`: "How are you after your donation on DATE?", two buttons, window end and phone; identical for every donor, with no symptom or illness term (CFG-05 BR-11). Everything after a problem answer is `health` ([01 §14.4] R-ADV-09; OQ-2).
- **BR-13 Skip.** The check message is cancelled if, before it is due, a report exists; a class C or permanent deferral or (V1) an open DEF-07 case or `adverse_reaction` follows the visit, S2 then showing only phone and emergency number because staff contact follows ([00 §5.1]); or BR-3 or BR-10 fails.
- **BR-14 Answers.** "All good" stores `answered_fine`; reports stay possible until the window ends. After either answer the bot message becomes "Thank you for your answer." without buttons, as does S2; details need step-up (ACC-05).
- **BR-15 Free text.** Bot text, photos or voice during an open check get BOT-01's menu (BOT-01 BR-28) plus "Press 'Something is bothering me' or call PHONE; if very unwell, call EMERGENCY"; nothing is stored (proposed to BOT-02).

**Report**

- **BR-16 Access.** S3 needs the attendance's account signed in, active health-data consent ([00 §2.12 Health-data consent], `OD-09`) and a collecting centre in `centre.active` or `centre.suspended`, whose staff still answer donors [02 §9.1]; otherwise S2 offers the phone (for `centre.closed`, its CTR-01 registry phone) and the emergency number.
- **BR-17 Window.** Until 23:59 of the visit date plus the longer of `aftercare.self_report_window_days` and `aftercare.illness_report_window_days` [01 §14.4]; then an unanswered check becomes `closed_unanswered`, buttons answer "This is no longer possible" with the phone, and reports go by phone (DNR-09 BR-28).
- **BR-18 Fields.** Required: ≥1 problem, a start date from visit to today, "How is it now?"; details (≤500 characters, no attachments) are required with "Something else". Choices never set a category, grade, deferral or flag ([02 §7.4.2] invariant 2).
- **BR-19 Emergency first.** S2 and S3 open with "If you feel very unwell now, call EMERGENCY" (CFG-03 BR-27), repeated around "Send" for urgent choices; LCY-01 never tells a donor to wait (CNF-64).
- **BR-20 One open Task.** A submission during an open Task joins it and re-evaluates its flags; after completion, one inside the window opens a new Task.

**Routing at MVP**

- **BR-21 Entry.** Each submission writes one automatic medical contact-log entry, purpose `reaction_or_illness`, visible only to the collecting centre's physicians (DNR-09 BR-29, BR-31).
- **BR-22 Task.** One Task for `centre_physician` holders with the collecting site in scope, else all the centre's physicians, else `centre_admin` without content; never for a physician who is the donor ([00 §4.7 SG-2]). Flags "Urgent" (urgent problems, now `worse`, care `emergency_or_hospital`) and "Illness after donation", as components may need withdrawal ([01 §14.4] R-ADV-08). Staff bot: "You have a new item" at once (ONB-06). Due at closing time on the `adverse_reaction.acknowledge_working_days`-th working day ([02 §16.5]; ONB-05 hours, CFG-03 calendar), shown on S3; overdue Tasks go to the physician in charge ([00 §4.4]), then all physicians, with a count to `centre_admin`.
- **BR-23 Completion.** Codes `post_visit_report_outcome` (CFG-07): `contacted_donor`, `reviewed_without_contact`, `could_not_reach`, `duplicate`, with a note as a second entry. `could_not_reach` needs a logged dialler call (OUT-02) and sends one neutral notice [health, T]; S1 then shows, after step-up, "Your centre tried to call you. Please call PHONE". Other codes show "Your centre has dealt with your report".
- **BR-24 Medical decisions.** Deferrals, flags and look-back stay with physicians (DEF-01; DNR-05, DEF-07 from V1); LCY-01 sets none ([02 R-11]).
- **BR-25 V1 handover.** With ELG-04 and DNR-05 enabled (CFG-06), the problem button opens ELG-04: reactions create `adverse_reaction.reported` ([02 §7.4.1]), illness a DEF-07 case (TS-14 [01 §5.3]); BR-16 to BR-23 stop (proposed to ELG-04, DNR-05, DEF-07).

**Wording and channels**

- **BR-26 Wording.** Non-emotive, never implying fault, formal "Siz" and "вы" (LOC-01 BR-23); never group, vitals, volume, test status, deferrals, recognition, patient, hospital or "save a life" ([00 §5.6] WR-10); bot footer (BOT-01 BR-2); nothing to third parties ([00 §5.1] MS-3).
- **BR-27 Channels.** NTF-01 cascade: linked bot, then SMS; inbox from V1 (NTF-04). SMS in GSM-7 Latin unless Cyrillic was chosen (LOC-01 BR-11), within `sms.max_segments.transactional_gsm7_count` or `sms.max_segments.transactional_ucs2_count` (CFG-05 BR-9), on the collecting centre's line even over its cap (CFG-05 BR-25, BR-26).
- **BR-28 Neighbours.** LCY-01 links, never repeats, other features' content; DPR-06's "Documents" button joins the thank-you from V1 (DPR-06 Q-6). Proposed: LCY-03 waits while a check is unanswered or a Task open; USR-08 never surveys after a report.

| Parameter | Default | Who can change |
|---|---|---|
| `aftercare.*`, `adverse.observation_minutes` | [01 §14.4], [01 §14.2] (CNF-65, CNF-63) | RUL-01 release after RBTC sign-off; `platform_admin` in CFG-01 from V1 |
| `adverse_reaction.acknowledge_working_days` | [02 §16.5] | `platform_admin`, CFG-05 registered setting (proposed) |
| `quiet_hours.*`, `sms.max_segments.*` | CFG-05 | `platform_admin` with a checker |
| Templates, CNT-01 blocks, emergency number | uz-Latn, uz-Cyrl, ru after RBTC review (CNF-64) | `platform_admin` |
| Problem list | Section 7 | Release after RBTC review (CNF-61) |

## 7. Data

| Field | Type | Required | Validation | Notes |
|---|---|---|---|---|
| Post-visit record | Attendance, account, collecting site, donation type, visit date | Yes | One per attendance | Personal |
| Variant | `first`, `returning`, `under_collected`, `replacement`, `apheresis`, `autologous`, `late` | Yes | Re-read at send | Internal |
| Delivery | Status (section 5.4); reason `outcome_changed`, `record_reversed`, `account_state`, `no_destination`, `report_exists`, `human_contact`, `window_passed`; time; template version; class; channel | Yes | — | Metadata for `support_agent` |
| Answer | `answered_fine` or `answered_problem`, time, channel | No | Inside the window | Health data; staff see aggregates |
| Report | Problems; start date; now (`passed`, `better`, `same`, `worse`); care sought (`none`, `doctor`, `emergency_or_hospital`); details; call time (`any`, `morning`, `afternoon`) | Problems, date, now | BR-18 | Health data; collecting centre's physicians |
| Task | Flags, due time, escalations, physician, outcome code, note | Yes | BR-22, BR-23 | Physicians; counts for `centre_admin` |

Problems, with the [01 §14.1] category hint shown to physicians, never stored as a category: `arm_bruise_pain` (A); `arm_bleeding` (A, urgent); `arm_numbness` (A); `dizzy` (B); `fainted` (B, urgent); `rash_itching` (D); `chest_breathing` "Chest pain, palpitations or difficulty breathing" (E, urgent); `illness` "I have fallen ill since donating" ([00 §2.5 Post-donation information]); `other` (F). Seeded without an MVP editor: rule-profile values (RUL-01) and this list.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour |
|---|---|---|
| 1 | Reversal after the thank-you | Check cancelled; S1 "This visit was corrected"; any notice is SHD-05's |
| 2 | Attendance moved to the right person before close-out ([02 §7.1.2] invariant 7) | Wrong person's check and S1 removed; the right person thanked; audited |
| 3 | Desk record without account; suspended walk-in ([02 §10.1.2] invariant 4) | No message; verbal advice |
| 4 | Dormant number; number marked foreign; bot blocked; all channels fail | Waits for re-verification ([02 §10.2.1]), dropped at the window's end; linked chat only; SMS; `undelivered`, counted in OPS-02 |
| 5 | Account merged, deleted or death-reported before the check | Merge: one check for the survivor; otherwise cancelled |
| 6 | Double tap; "All good" while a report is sent | First commit wins; a report always counts ([02 R-4]) |
| 7 | Report on Saturday evening or before a holiday | Working days counted and shown; emergency line |
| 8 | Donor misses the call; donor is a physician of the centre | BR-23 notice; Task hidden (BR-22) |
| 9 | Two qualifying attendances in one window (apheresis) | Two checks; a report belongs to its card |
| 10 | Language changed after the visit; donor abroad | Rendered at send time (LOC-01 BR-10); times always Asia/Tashkent ([00 §5.6] WR-7) |

**Offline and low-literacy** [00 §5.2]

- **OL-1 No connection:** delivered messages stay readable with advice, phone and emergency number; paper outcomes start LCY-01 after back-entry ([00 §5.3] DP-8).
- **OL-2 No smartphone:** SMS on any phone; the centre phone is the report route; proxies from V1 (DPR-09).
- **OL-3 Shared phone:** bodies say only that the person donated; the trace is identical for both answers; details need step-up; PIN lock (ACC-05).
- **OL-4 Low literacy:** one question, two buttons, icons with words; plain language from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl, ru at MVP; Karakalpak and donor English from V1 (LOC-04).
- **OL-6 Data cost:** text only; S1 has no images or video.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing |
|---|---|---|---|---|---|---|
| Thank-you | Qualifying outcome | Donor | `personal` | T | Bot, SMS fallback | BR-4, BR-5 |
| Day-3 check | BR-11 | Donor | `personal` | T | Bot buttons; SMS link | BR-13 skips |
| Answer trace | An answer | Donor | `personal` | T | Bot message edit | At once |
| Could not reach | BR-23 | Donor | `health` | T | Neutral notice, deep link | Once per Task |
| Report Task, overdue | BR-22 | Physicians; count to `centre_admin` | `personal`, content behind sign-in | T | Portal, staff bot | At once; at due time |

NTF-03 assigns template keys. **Reads:** DNR-04, SHD-05, SHD-06, RUL-02, `donor_status` (DPR-02), DEF-01, ONB-02, ONB-05, CFG-03, PRV-01. **Calls:** NTF-01, BOT-02, BOT-04, CNT-01, DNR-09, OUT-02. **Called by:** DPR-02, DPR-04; from V1 ELG-04, DNR-05, DEF-07, LCY-03, USR-08, DPR-06.

## 10. Permissions and privacy

- **Rights:** own records for the donor; report content for the collecting centre's physicians only (DNR-09 BR-29); counts for `centre_admin`; metadata for `support_agent` (PRV-02); nobody answers or reports for another account ([00 §4.7 SG-9]); calls through the dialler ([00 §4.7 SG-8]).
- **Data classes:** visit facts are personal data; answers, reports and Tasks are health data, special data under Personal Data Law ZRU-547 (2019) Art. 25, under medical secrecy (Health Law 265-I Art. 45).

| Flow | Legal basis | Operator (`OD-14` default) |
|---|---|---|
| Thank-you, check, S1 | Account terms for service messages (PRA-01); visit facts under the health-data consent (PRV-01, `OD-09`) | Platform operator, reading the centre's record under PRA-03 (unverified; owner legal) |
| Answers, reports, Tasks | Health-data consent (PRV-01, `OD-09`) | Collecting centre; platform as processor |
| Bot and SMS delivery | No health content in bodies | Telegram, SMS gateways as processors |

- **Retention:** delivery records follow NTF-01 and leave with the account (ACC-06); answers, reports and Tasks are centre records under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17, scheduled by PRV-04 (V1), kept unlinked after deletion ([02 §15.1] CS-3).
- **Audit** (PRV-03): sends and cancellations with reasons, answers, submissions, Task views, escalations and completions with actor, role and scope ([00 §4.7 SG-13]).

## 11. Localization and regional notes

Working wordings, final through LOC-03 and CFG-04: "Thank you for your donation" (Qon topshirganingiz uchun rahmat / Спасибо за донацию); "How are you after your donation?" (Donatsiyadan keyin o'zingizni qanday his qilyapsiz? / Как вы себя чувствуете после донации?). Dates DD.MM.YYYY in Asia/Tashkent (LOC-01 BR-13); phones +998 90 123 45 67. Stations work weekdays and Saturday mornings [03 §2], so call-by dates follow site hours. Some donors prefer contact through family or female staff [03 U15]: neutral bodies and the call-time choice respect this.

## 12. Analytics and success metrics

Events, without free text: thank-you sent or cancelled (variant, channel, reason); S1 viewed; check sent and answered (answer, channel, day); report submitted (category hints, flags, day); Task completed (outcome, working hours, overdue). KPIs: section 2 goals; reports per 1,000 donations by centre, type and first-time flag; illness share; could-not-reach rate; answer rates by channel, language and region; 12-month return of first-time donors by check answer, the LCY-03 baseline.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2).** Given `attendance.completed` replayed by a retry, when it is processed, then one thank-you and one check exist; given `deferred_at_screening`, `aborted` or a GAM-01 self-report, then none; given `left_without_donating` then `completed`, then one thank-you.
2. **AC-2 (BR-3, edge 3).** Given `account.suspended` or a desk record without account, when the outcome is recorded, then nothing is sent; given a do-not-contact flag, then both messages arrive.
3. **AC-3 (BR-4, BR-5).** Given collection ending at 10:00, when nothing is corrected, then the thank-you leaves at 10:00 plus `adverse.observation_minutes`; when committed inside quiet hours, it waits; when back-entered after the check date, the late variant carries the check buttons.
4. **AC-4 (BR-6, BR-26).** Given a uz-Cyrl whole-blood donor with a linked chat, when thanked, then the text has name, date, site, type, three advice lines, the next date with the physician line, the illness line, phone, buttons and footer, and nothing BR-26 excludes.
5. **AC-5 (BR-7 to BR-10, edge 1).** Given a first donation, when thanked, then welcome and the DPR-05 link; `under_collected` gets the blame-free line; a case credit the replacement block unless closed compassionately; LCY-04 disabled, no used-blood promise; `donor_status.temporarily_deferred`, "See My donation status"; a reversal before sending cancels, after it shows "This visit was corrected".
6. **AC-6 (BR-11, BR-12).** Given a thank-you due at 10:15 on 12.11.2026, when the check is scheduled, then it is due at 10:15 that date plus `aftercare.reaction_check_day` days, even on a Sunday, with no CFG-05 blocked term.
7. **AC-7 (BR-13 to BR-15).** Given a report on day 1 or a class C deferral on day 2, when the check falls due, then no message goes; when either answer is given, then "Thank you for your answer." replaces the buttons; when free text arrives, the menu replies and nothing is stored.
8. **AC-8 (BR-16, BR-17).** Given withdrawn consent or `centre.closed`, when the problem button is pressed, then only phone and emergency number show; given "All good" on day 3, when a bruise is reported on day 6, then it is accepted; after the window, "This is no longer possible".
9. **AC-9 (BR-18, BR-19).** Given S3, when "Something else" has no details, then "Send" is refused; when "Fainted" is chosen, then the emergency line shows before and after "Send" and the Task is "Urgent".
10. **AC-10 (BR-20, BR-21).** Given a report, when sent, then one `reaction_or_illness` entry exists, visible only to the collecting centre's physicians; when a second follows during the open Task, it joins it.
11. **AC-11 (BR-22, edges 7, 8).** Given a Monday-to-Saturday site, when a report arrives at 18:00 on Saturday 14.11.2026, then it is due at closing time on the `adverse_reaction.acknowledge_working_days`-th working day after, shown on S3; when overdue, the physician in charge is tasked; a physician-donor never sees it.
12. **AC-12 (BR-23 to BR-25).** Given an open Task, when `could_not_reach` is chosen without a logged call, then it is refused, and with one, one `health` neutral notice goes; no LCY-01 action changes a deferral, flag or outcome; with ELG-04 and DNR-05 enabled, a bruise creates `adverse_reaction.reported` and no LCY-01 Task.
13. **AC-13 (BR-27, edge 4).** Given a blocked bot, when the thank-you is sent, then it goes as GSM-7 Latin SMS within `sms.max_segments.transactional_gsm7_count` on the centre's line, even over its cap; a dormant number without chat gets nothing until re-verified.
14. **AC-14 (BR-28, edges 2, 5, 6, 9, 10).** Given LCY-03 enabled, when a check is unanswered, then LCY-03 waits; a moved attendance leaves one check, for the right person; a merge leaves one; a double tap counts once; two apheresis visits give two; ru chosen later renders Russian.

## 14. Open questions

| Row | Depends on it | Default assumed | Owner | Changeable through |
|---|---|---|---|---|
| CNF-64, CNF-41, CNF-57, CNF-58, CNF-65, CNF-63, CNF-61, CNF-12 | Advice, fasting, meal and work lines, check day, windows, problem hints, under-collection | As in [01 §17] | RBTC; legal for CNF-57, CNF-58 | CNT-01 blocks; section 6 parameters |
| `OD-09` | Report consent (BR-16) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 consent state |
| `OD-14` | Operators (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |

1. **OQ-1** Thank `attendance.aborted` visits after a needle attempt and check them? Recommended: not at MVP; revisit with DNR-05 data. Owner: product with the RBTC.
2. **OQ-2** Is the check `personal` (recommended) or `health`? Owner: `compliance_officer` with legal; raising the class in CFG-05 only turns the bodies into the neutral notice.
3. **OQ-3** Is the CFG-03 emergency seed 103 valid in every region, Karakalpakstan included? Recommended: use it, marked (unverified), until the Ministry of Health confirms.
4. **OQ-4** [02 §7.4.3] escalates to "the centre's medical lead", undefined in [00 §4.4]. Recommended: a designation on `centre_physician` in ONB-04; until then the physician in charge.
5. **OQ-5** Fewer checks for frequent apheresis donors [00 P2]? Recommended: none at MVP; review answer rates after a quarter. Owner: product with the RBTC.
