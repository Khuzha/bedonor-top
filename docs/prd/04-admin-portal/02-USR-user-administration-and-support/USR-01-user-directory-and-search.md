# USR-01 — User directory and search

| Field | Value |
|---|---|
| Feature ID | USR-01 |
| Portal | Admin Portal |
| Area | User Administration and Support |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01, LOC-02 |
| Related | Depend on this feature: USR-04, USR-06; from V1 USR-09, PRA-02, PRA-04. Shows data owned by ACC-02, ACC-03, ACC-05, ACC-06, ACC-08, BOT-01, DPR-01, DPR-03, DNR-09, PRV-01, NTF-02, OPS-02, PRA-01, PRA-03, SAF-03, TRS-01, SHD-04, RSP-03, APT-02, APT-07, GAM-01, GAM-02, GAM-03, GAM-06, GAM-07, GMA-08. Launches USR-02, USR-03, ACC-06. Applies ACC-07, PRV-02, PRV-03, LOC-01, CFG-03, CFG-07. From V1: SAF-04, DPR-09, PRA-06, TRS-03, USR-07, OPS-01 |

## 1. Summary

USR-01 is the only way platform staff find a person's account and see it as one record. Support agents, platform moderators, platform administrators, the compliance officer and super administrators search by an exact identifier (phone, PINFL, identity document, Telegram username or user ID, donor number, account ID) or by name in Uzbek Latin, Uzbek Cyrillic or Russian spelling with LOC-02's cross-script matching, and open a user record that shows, within each role's limits, the account state, identity level and its source, contact routes, roles and assignments, consents and preferences, flags and a non-medical activity summary. Every search and open is tied to a purpose (a ticket, a moderation item, an identity review, a data request or a written reason), audited (PRV-03) and capped; full identifiers and health data are never shown and nothing is exported. USR-01 changes nothing itself: the actions that support, moderation, identity review, role administration and data-rights work need are launched from the record into their owners (USR-06, TRS-01, USR-04, USR-02, USR-03, ACC-06), which re-check permission and state. It serves [00 P10], who at night answers "my code does not come", "this number is not mine" and "is this the banned scammer again?" in three languages and two scripts. Comparable tools are the administrator and regional-coordinator cabinets in DonorUA's early design, the registry (регистратура) module of Russia's АИСТ (inferred in the research) and the donor management of blood-establishment systems such as WellSky; unlike Friends2Support's public donor directory, which the research links to harassment and scams, Bedonor's directory is staff-only, purpose-bound and masked.

## 2. Goals and non-goals

**Goals**

- G1 At least 95% of support tickets about an existing account are matched to it by one exact-identifier search; the record header shows within 3 seconds at the 95th percentile.
- G2 Cross-script name search lists the right account in at least 95% of a LOC-02 test set of transliteration, apostrophe and spelling pairs.
- G3 100% of searches, opens, detail checks, refusals and cap lifts carry a purpose and an audit entry; the purpose "other" stays below 5% of opens each month.
- G4 Zero full phone numbers, PINFLs or document numbers and zero health data on any USR-01 screen, in tests and in the monthly audit sample.
- G5 90% of daily access digests reviewed by the compliance officer within one working day.

**Non-goals** (owner in brackets): the ticket inbox, delivery log, resends, unlocks, phone changes, unlinking Telegram and open-pledge resolution (USR-06); identity review, merges and claim routing (USR-02); granting roles and break-glass (USR-03); sanctions (USR-04; ladder SAF-04, V1); death reports (DNR-09 at MVP; USR-09, V1); deletion and correction (ACC-06; PRA-02, V1); authority disclosures (PRA-04, V1); audit search (PRV-03; OPS-01, V1); anomaly alerts and recertification (PRA-06, V1); the visibility rules themselves (PRV-02, which USR-01 applies and to which it proposes rows); transliteration and matching rules (LOC-02); centre-side lookup and the staff donor record (DNR-01, DNR-09, OUT-02); staff lists (ONB-04, USR-03); audience segments (NTF-05); statistics (ANA-01 to ANA-04); public search (PUB-05); organisation and hospital directories (USR-05, HOS-01). USR-01 never lists people by attribute: there is no browse, filter-only query or bulk list.

## 3. Users and roles

Personas: [00 P10] (the main user) and [00 P9] (identity reviews and roles); `compliance_officer` and `super_admin` work from their role definitions [00 §4.3]. The capability is [00 §4.6 M42]. Every holder needs identity level 1, the current undertaking and a second factor [00 §4.7 SG-4, SG-5], and ACC-07 takes every access decision (ACC-07 BR-11 to BR-16).

| Role | M42 | In USR-01 |
|---|---|---|
| `support_agent` | full | Searches and opens for tickets; "Check a detail"; launches USR-06 console actions; sees no medical data ([00 §4.6] note M07) |
| `platform_moderator` | read | Searches and opens for moderation items, sanctions and evidence review; sees the full trust-and-safety section; launches TRS-01, USR-04 and GMA-08 |
| `platform_admin` | read | Searches and opens for identity reviews, role administration and death reports; launches USR-02 and USR-03; clears a public-figure flag (DNR-09 BR-26); lifts other viewers' caps as access administration ([00 §4.6 M49]) |
| `compliance_officer` | read | Locates data subjects; "Check a detail"; full consent log and access history; launches ACC-06 (PRA-02 and PRA-04 from V1); reviews the daily digest |
| `super_admin` | read | Locates accounts for platform-role administration and break-glass reviews (USR-03) in the minimal view of section 10; lifts caps ([00 §4.6 M49]) |
| `centre_admin` | own | No directory access: "own" in M42 covers complaints routed to the centre (USR-07, V1; note M42). Centre staff find donors through DNR-01 and DNR-09 |
| All other roles, donors, requesters, guests | none | The menu item is absent; a direct link shows "Not found or not available to you" (ACC-07 BR-32). Account holders are the subjects of the data, never users of USR-01 |

## 4. User stories

1. As a support agent [00 P10] answering the Telegram support chat at night, I want the ticket's Telegram user ID to find the account at once, so that I can tell the person why sign-in fails.
2. As a support agent, I want to confirm the date of birth or PINFL a person gives me without seeing the stored value, so that I can complete the identity check before an unlock or phone change.
3. As a support agent, I want "Каримова Дилноза" typed in Cyrillic to find "Karimova Dilnoza", also under a previous surname, so that tickets in any script reach the right account.
4. As a platform moderator, I want reports, sanctions and blocklist matches on one screen, so that I decide a sanction knowing the history, and I want a search by a banned number to say so, so that I spot ban evasion.
5. As a platform administrator [00 P9], I want a staff member's assignments, states and undertaking standing, so that I can fix "I cannot sign in to the portal" through USR-03.
6. As the compliance officer, I want to locate and verify a data subject and see their consent history, so that I can answer an access or deletion request within the statutory term.
7. As an account holder, I want staff to see only what their task needs and to answer for every look.
8. Unhappy paths: a number now belongs to someone else; a merged account's old number; namesakes with the same birth year; a name that matches too many people; a cap reached on a busy night; a source that does not load; an agent who tries to open their own account or a colleague's without a work item.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Users › Directory (foydalanuvchilar katalogi / каталог пользователей; working terms until LOC-03 and CFG-04 review), on the web only (ACC-07 BR-29); never in the donor bot, the mini app, the staff bot or the Blood Center Portal.
- "Find account" in a USR-06 ticket, pre-filled with the ticket's phone number or Telegram user ID and with the ticket as purpose.
- Account links in TRS-01 items, USR-02 reviews, USR-04 sanction cases, GMA-08 items (which link back with "Open in evidence queue"), USR-03 grant screens, ACC-06 request records and DNR-09 death-report tickets in USR-06; from V1 PRA-02, PRA-04, PRA-06, TRS-03, USR-07 and USR-09 items.
- A record link copied by a colleague, which opens only after the recipient's own purpose (BR-3).

### 5.2 Main flow

A support agent works a Telegram support-chat ticket at 23:40:

1. In the ticket the agent taps "Find account"; S1 opens with the ticket as purpose and the sender's Telegram user ID as the value (BR-3, BR-8).
2. The exact search returns one result line (BR-12); the search and the accounts listed are audited (BR-5).
3. The agent opens the record; access and purpose are checked at commit and the open is audited (BR-1, BR-3, BR-5). Header and flag strip load first, each tab separately (BR-28).
4. The header shows `account.locked` until 23:58 and the number in `phone_verification.verified` (BR-17, BR-20).
5. USR-06's identity check before an unlock asks for the date of birth; the agent enters what the person wrote in "Check a detail" and gets "Matches" (BR-19).
6. The agent launches "Unlock"; USR-06 re-checks the account and acts under ACC-05's rules (BR-29). USR-01 changes nothing.
7. "Link to ticket" hands the account back to the ticket (USR-06). The purpose stays in force for the agent's next searches until replaced, sign-out or `user_directory.purpose_idle_minutes` without activity (BR-3).

### 5.3 Alternative flows

- **A. Free search.** Without a work item the viewer picks a purpose type and a reference, or "other" with text (BR-3).
- **B. Name search.** Surname and given name, or one of them with the full date of birth; birth year, region, district and patronymic narrow or rank; cross-script and spelling matches come labelled; above `user_directory.result_limit_count` matches nothing is listed until the viewer narrows (BR-10).
- **C. Phone with history.** A number returns its current holder and the accounts whose binding of it ended, each labelled, so that nobody acts on the wrong person after a reissue (BR-9; [03 U5]).
- **D. Merged account.** Its identifiers lead to the surviving account; its own record is a read-only stub (BR-13).
- **E. Opened from a work item.** The item is the purpose; there is no prompt (BR-3).
- **F. Data-subject request.** The compliance officer finds the person, checks a detail against the identity evidence received, reads the consent log and the activity, and launches ACC-06 (manual at MVP; PRA-02 from V1) (BR-19, BR-22).
- **G. Identity and roles.** A platform administrator opens a record from a USR-02 review or a USR-03 grant screen and reads identity sources, duplicate markers, assignments and undertaking standing (BR-21).
- **H. Protected records.** Holders of platform roles and people with DNR-09's public-figure flag show initials in results and open only with a work-item purpose (BR-4).
- **I. Own account.** Listed as "Your account"; it never opens (BR-4).
- **J. Caps.** At a cap new opens or name searches are refused until the count falls or another administrator lifts the cap (BR-6).
- **K. Break-glass.** Under a USR-03 break-glass assignment the viewer uses the cells of the elevated role; every search and open is flagged and listed for the break-glass review (BR-5).
- **L. From V1.** `account.deceased` (USR-09) replaces DNR-09's interim death markers; SAF-04 adds the Reliability tab; dependant profiles (DPR-09) appear on the proxy's record (BR-2); PRA-02, PRA-04, PRA-06, TRS-03, USR-07 and USR-09 items become purposes.

### 5.4 States and transitions

USR-01 owns no lifecycle and moves no state ([02 R-1]; [00 §5.5] RF-3). It displays, read-only: `account` with its flags `restricted`, `merge_proposed`, `identity_review` and `legal_hold` [02 §10.1]; `identity_level` with `desk_checked` [02 §8.4]; `phone_verification` and `telegram_link` [02 §10.2]; `role_assignment` [02 §10.3]; `report`, `sanction` and `appeal` [02 §13]; `request`, `pledge`, `appointment` and `walk_in_intent` [02 §3, §4, §6]; `tier`, `regular_donor_status`, `faxriy_progress` and `badge_award` [02 §12]; and `donation.pending_verification` for self-reports [02 §7.2]. It never shows `donor_status`, `deferral`, `attendance`, `donation_processing` or `adverse_reaction` (BR-16). Its own items are attributes, not machines:

| Item and status | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| Purpose "In force" | The viewer's current purpose | → replaced; → "Ended" at sign-out, after `user_directory.purpose_idle_minutes`, or when the work item becomes invalid | Viewer; `system` | Written on every search and open (BR-5) |
| View cap "Reached" | A BR-6 cap is used up | → cleared as the count falls; → "Lifted until 23:59" | `system`; another `platform_admin` or a `super_admin` | Refusals; notices (section 9) |
| Detail check "Limit reached" | BR-19 attempts used for one account | → cleared when the rolling window passes | `system` | Digest item |

### 5.5 Screens and key UI elements

- **S1 Directory search.** Purpose bar ("Purpose: Ticket NUMBER", "Change"); identifier tabs Phone, PINFL, Identity document, Name, Telegram, Donor number or account ID; inputs with format hints; "Find". "Recently opened" lists the viewer's own last `user_directory.recent_list_count` opens of the day. Messages: "No account matches", "Landline numbers never belong to accounts", "The check digit does not match. Search anyway?", "Wildcards are not supported", "More than N people match. Add the date of birth, region or district."
- **S2 Results.** One line per account (BR-12) with its match label (Exact, Other script, Spelling variant, Previous surname, Former number) and markers; "Open".
- **S3 User record** (foydalanuvchi yozuvi / карточка пользователя; working terms). Fixed header (BR-17); the flag strip below; tabs Identity and contact, Roles and access, Consents and preferences, Activity, Trust and safety, Reliability (V1, SAF-04), Access history; an action bar of launchers by role (BR-29). Each tab loads alone and shows "As of HH:MM" and "Reload"; a failure shows "Not loaded — retry", never an empty list; an empty tab says so ("No role assignments"). An on-screen watermark shows the viewer's name and the time (BR-7).
- **S4 Purpose dialog.** Purpose type, work-item reference validated as typed ("Ticket NUMBER is closed since DATE"), text for "other" with a live character count; "Use" stays disabled until valid.
- **S5 Check a detail.** Detail type (date of birth, PINFL, identity document number), value, "Check"; answers "Matches", "Does not match", "Not recorded on this account", "Check limit reached".
- **S6 Directory access digest** (`compliance_officer`). The previous working day's items (BR-30) with filters by viewer and type, and "Mark reviewed".
- **Refusals** (ACC-07 S1): "Not found or not available to you", "Someone else must do this", "This record needs a linked work item", "View limit reached — ask another platform administrator", "Your access changed", "Confirm with your second factor".

Flag strip (BR-20). `super_admin` sees only the flags marked (s):

| Label | Source |
|---|---|
| "Death reported — do not contact", "Death verified", with date and reporting centre (s, without the centre); "Deceased" from V1 | DNR-09 BR-21, BR-22; USR-09 |
| "Locked until HH:MM" (s); "Suspended until DATE" (s); "Banned" (s) | `account.locked`, `account.suspended`, `account.banned` |
| "Restricted: ACTIONS until DATE" | Flag `restricted` |
| "Deletion scheduled for DATE" (s); "Deletion postponed" | `account.pending_deletion`; flag `legal_hold`, whose matter only `compliance_officer` and `platform_admin` see |
| "Identity under review since DATE" (s); "Possible duplicate — under review" (s); "Merge proposed" (s) | `identity_level.under_review`, due after `identity_level.review_sla_working_days` [02 §8.4.3]; flag `identity_review`; DNR-09's duplicate flag; flag `merge_proposed` |
| "Under 18 — account to be closed" | ACC-01 BR-15, reading `eligibility.age.min_years` [01 §4.1] |
| "Number not recently confirmed"; "Reported as someone else's number"; "No reachable route"; "SMS held"; "Telegram link broken" | `phone_verification.dormant`; `phone_verification.marked_foreign`; no usable binding and no linked chat; the OPS-02 BR-7 hold; `telegram_link.broken` |
| "Open reports: N"; "Sanction pending review" | Open `report` items; `sanction.pending_review`, shown only to `platform_moderator` and `platform_admin` |
| "Identifier blocked for new registrations" | SAF-03 blocklist (TRS-03 from V1); `support_agent` sees "Restricted identifier — refer to a platform moderator" |
| "Public figure" (s) | DNR-09 BR-26; its reason only to `platform_admin` |
| "Needs interpreter: LANGUAGE" | DNR-09 BR-25; "sign language" reads "Needs assistance" (BR-16) |
| "Staff: ROLE KEYS" (s) | Any non-terminal `role_assignment` |

DNR-09's do-not-contact flag is centre-scoped and never appears in USR-01.

## 6. Business rules

**Access and accountability**

- **BR-1 Who and where.** Only the roles of [00 §4.6 M42] other than `centre_admin` use USR-01, in national scope, in the Admin Portal on the web (ACC-07 BR-29). Each search, open, check and launch re-checks the assignment, undertaking standing, second factor and identity level at commit; a change since the page loaded refuses with "Your access changed" and clears the screen (ACC-07 BR-13, BR-14). Kill switches apply as everywhere (ACC-07 BR-16). Regional rollout (CFG-06) does not narrow the directory, which covers accounts in every region.
- **BR-2 Accounts only.** The directory finds accounts in `account.active`, `account.locked`, `account.suspended`, `account.banned`, `account.pending_deletion`, `account.merged` (as BR-13 says), `account.deceased` (V1) and `account.pre_member` (V2). Accounts in `account.deleted` or `account.archived` match no identifier, because their personal data is erased or anonymised [02 §10.1]; compliance work on them uses the ACC-06 record, and centres keep their own records unlinked (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17). Desk records without an account, unclaimed imports (DNR-01, DNR-07), organisation profiles and guests never appear. From V1 an exact search by a dependant's PINFL or document (DPR-09) returns the proxy's account marked "Dependant profile", and the proxy's record lists its dependants.
- **BR-3 Purpose.** Every search and open carries a purpose: either a work item the viewer may see — a USR-06 ticket, TRS-01 item, USR-02 review, USR-04 sanction case, USR-03 grant or break-glass review, GMA-08 evidence item or ACC-06 request; from V1 PRA-02, PRA-04, PRA-06, TRS-03, USR-07 and USR-09 items — that is open or was closed less than `user_directory.closed_item_purpose_days` ago; or "other" with at least `user_directory.purpose_text_min_count` characters. Opening from a work item records it without a prompt. A purpose stays in force for the viewer until replaced, sign-out or `user_directory.purpose_idle_minutes` without a search or open; a work item that becomes invalid (closed beyond the window, or barred to the viewer by a conflict declaration, ACC-07 BR-20) ends it, and the next search asks again.
- **BR-4 Own and protected records.** The viewer's own account shows as "Your account" and never opens ("Someone else must do this"; proposed extension of ACC-07 BR-19 (c), Q5). The records of holders of a non-terminal platform role assignment and of people with DNR-09's public-figure flag are protected: result lines show initials and "Protected record", they open only with a work-item purpose ("This record needs a linked work item"), and every open enters the digest (BR-30). Protection gives no priority anywhere.
- **BR-5 Audit.** PRV-03 receives one entry per search (identifier type; the value masked as BR-18 masks it, names as typed; filters; purpose; result count; the accounts listed), per open (account, route, purpose, tabs viewed), per detail check (type and outcome, never the typed value), per launch (target feature), refusal and cap lift, each with actor, role, scope, break-glass flag and time ([00 §4.7 SG-13]; [02 R-2]). Searches and opens under break-glass are listed on the USR-03 break-glass review Task ([00 §4.7 SG-10]; [02 §10.3]).
- **BR-6 Caps.** Per viewer and across purposes: at most `user_directory.hourly_open_limit_count` distinct accounts opened per rolling 60 minutes and `user_directory.daily_open_limit_count` per day (00:00 to 23:59, Asia/Tashkent), and at most `user_directory.hourly_name_search_limit_count` name searches per rolling 60 minutes. Reopening an account already counted in the window does not count. At a cap, new opens or name searches are refused with "View limit reached — ask another platform administrator"; records already open stay usable. Another `platform_admin` or a `super_admin`, never the viewer, may lift that viewer's caps until 23:59 with a reason of at least `user_directory.purpose_text_min_count` characters ([00 §4.6 M49]). The day's first refusal for a viewer and every lift notify the compliance officer (section 9). This applies PRV-02's rate limit [00 §4.7 SG-8].
- **BR-7 No bulk and no copies.** There is no export, download, print, copy-all, list longer than `user_directory.result_limit_count`, or message carrying a record [00 §4.7 SG-8]. Result lists and records carry an on-screen watermark with the viewer's name and the time.

**Search**

- **BR-8 Keys.** Exact values only, without wildcards or partial values: phone, normalised as ACC-01 BR-2 sets, with any country code, landlines refused (ACC-01 BR-3); PINFL of 14 digits, where a failed check digit asks "Search anyway?" because the layout is unconfirmed ([03 §4]; [03 U1]); identity document, type optional, number upper-cased with Cyrillic look-alikes read as Latin (LOC-01 BR-19), matched against the document recorded on the account (ACC-03), which keys a foreigner without a PINFL [03 §4]; Telegram username (with or without "@" or a t.me link, case-insensitive) or numeric user ID; donor number (DPR-03); account ID. Email is never a key (ACC-01 BR-1).
- **BR-9 Phone history.** A phone search returns first every account whose binding of that number is not detached, labelled by state: current (`phone_verification.verified`), "Number not recently confirmed" (`phone_verification.dormant`) or "Reported as someone else's number until DATE" (`phone_verification.marked_foreign`, DATE derived from `phone_verification.detach_grace_days` [02 §16.8]); then the accounts whose binding of it ended (`phone_verification.detached`), labelled "Former number until DATE", newest first with "Show more".
- **BR-10 Names.** Inputs: surname, given name, patronymic, date of birth or birth year, region, district. A search needs surname and given name, or one of them with the full date of birth, each name part at least `user_directory.name_min_length_count` letters. Matching applies LOC-02's equivalences — both scripts, every apostrophe form, 1995 and 2026 Latin spellings, Russian spellings and romanisations of Uzbek names, document Latin without apostrophes ([03 §8]; [03 U9]; [03 U10]) — and previous surnames (DPR-01 BR-6). A patronymic only ranks, being free text in two styles [03 §8]. Results are ordered Exact, Other script, Spelling variant, Previous surname, then alphabetically in the staff language (LOC-01). When more than `user_directory.result_limit_count` accounts match, nothing is listed and the viewer adds the date of birth, region or district. A name never decides identity; the PINFL or document does [03 §8].
- **BR-11 Telegram.** A username matches the last-known username of chats in `telegram_link.linked`, `telegram_link.pending_confirmation` or `telegram_link.broken`; BOT-01 refreshes it on use, so each line shows "Username last seen on DATE" and one username can show on two accounts with different dates. A user ID matches the same links. A chat in `telegram_link.not_linked` matches nothing.
- **BR-12 Result lines.** Names in both scripts, birth year, region, identity level, account state, the masked current number and markers: Your account, Protected record, Staff, Possible duplicate, Death reported, Merged into ACCOUNT, Former number, Dependant profile (V1). Never any digit of a PINFL or document number, the full date of birth, a sanction reason or health data.
- **BR-13 Merged and duplicate accounts.** Any identifier of an `account.merged` account returns the surviving account with "Merged from ACCOUNT on DATE" and, until `account.merge_reversal_days` [02 §16.8] have passed, "Merge reversible until DATE"; opening the merged account shows a read-only stub with the survivor's link. Accounts carrying `merge_proposed`, `identity_level.under_review` for a duplicate binding or DNR-09's duplicate flag are marked "Possible duplicate" and listed together whenever one identifier matches both. USR-01 never merges; "Refer for identity review" opens USR-02.
- **BR-14 Blocklisted identifiers.** A phone, PINFL or document on the SAF-03 blocklist (TRS-03 from V1) adds the line "Identifier blocked for new registrations since DATE", with a link to the banned account while it exists, for `platform_moderator`, `platform_admin` and `compliance_officer`; `support_agent` sees "Restricted identifier — refer to a platform moderator" and no link.

**The record**

- **BR-15 Sections by role.** Each role sees the sections and fields of section 10. A hidden section or field is absent, never greyed out or hinted by counters (as DNR-09 BR-6).
- **BR-16 No health data.** Health is special data (Personal Data Law ZRU-547 (2019) Art. 25) and stays with centres (`OD-14` default). USR-01 shows no blood group, Rh, Kell or phenotype, confirmation level, `donor_status`, next-eligible date, deferral of any kind (self-declared included, so the `OD-05` form never arises), attendance outcome, screening value, result, reaction, programme membership, questionnaire answer, staff note or contact-log content, and no reason flagged (h) in CFG-07, which shows as "Reason not shown"; DNR-09's "sign language" shows as "Needs assistance". Medical questions go to the person's own screens (DPR-02, DPR-04) or their centre and are never read out by support ([00 §4.6] note M07; Health Law 265-I Art. 45).
- **BR-17 Header.** Names in Latin and Cyrillic, with forms derived by LOC-02 marked "transliterated"; the given name used in messages; date of birth and age (Asia/Tashkent); region and district (SHD-01); `interface_language`, `staff_language` and `sms_letters` (LOC-01); account state with its time detail (lock end, sanction end, deletion date derived from `account.deletion_cooling_off_days` [02 §16.8]); identity level with its source (self-declared, desk-checked, state-verified) and date ([02 §8.4.2] invariant 9); the masked PINFL, or "Not applicable — keyed on document"; document type and its last three characters; donor number. Never sex, photo, mahalla, work or study, or the acquisition source (ACC-01 BR-19).
- **BR-18 Masking.** Phone as `+998 90 *** ** 67` (ACC-01 BR-2; other countries keep the country code and the last two digits); PINFL as its last four digits; document as type and last three characters; Telegram username and user ID in full. No screen, notice or audit view shows a full phone number, PINFL or document number: a full value is confirmed only by searching with it (BR-8) or checking it (BR-19).
- **BR-19 Check a detail.** `support_agent` and `compliance_officer` may check a date of birth, PINFL or document number that a person states against the open record. The answer is "Matches", "Does not match" or "Not recorded on this account", never the stored value. After `user_directory.detail_check_max_attempts_count` checks by one viewer on one account within a rolling 60 minutes the dialog shows "Check limit reached" until the window passes, and the event enters the digest. A check changes nothing; USR-06 and ACC-06 decide which checks their actions need.
- **BR-20 Flags.** The strip shows the flags of 5.5 with source and date; USR-01 sets none. The one flag action hosted here is DNR-09's: a `platform_admin` clears a public-figure flag with a reason under DNR-09 BR-26, DNR-09 owning the change (Q5).
- **BR-21 Roles and access.** Contextual roles are derived live: requester of N live requests and, from V1, `family_proxy`, `team_champion` and `org_lead` ([00 §4.1] rule 4). Each assignment shows role key and name, scope, `role_assignment` state, designations [00 §4.4], start and end dates, a break-glass mark and the holder's standing for the role's undertaking (`current`, `outdated`, `declined` or `none`; PRA-03); `platform_admin`, `super_admin` and `compliance_officer` also see the grantor. Ended assignments (`role_assignment.expired`, `role_assignment.revoked`, `role_assignment.cancelled`) show under "Show ended".
- **BR-22 Consents and preferences.** From PRV-01's consent log: the ordinary-data consent, terms of use and privacy notice with versions and dates; the health-data consent only as "Given on DATE", "Withdrawn on DATE" or "None" (`OD-09`); each opt-in [00 §2.12 Opt-in] on or off with its date; NTF-02's channel choices per purpose. The `compliance_officer` sees every log entry with key, version, locale, channel, time and integrity code (PRA-01), withdrawals included.
- **BR-23 Activity.** Read live from the owners over `user_directory.activity_window_months` unless stated, with the definitions of section 7: registration date and channel (ACC-01); last sign-in with channel, active sessions and locks in the window (ACC-05); requests as requester or delegate (SHD-04); pledge visits (RSP-03); appointments and walk-in intents (APT-02, APT-07); recognition — tier, regular-donor status with its end date, Faxriy state with both counters against `recognition.faxriy.whole_blood_count` and `recognition.faxriy.component_count` [01 §12.2], claimed badges (GAM-02, GAM-03, GAM-06, GAM-07); self-reported donations awaiting verification with "Open in evidence queue" (GAM-01, DNR-08, GMA-08); tickets (USR-06); last delivery per channel and failures in the last 30 days, the log itself staying in USR-06 (OPS-02). Counts are never edited ([02 R-10]).
- **BR-24 Trust and safety.** `platform_moderator` sees reports about the person and their content (open, actioned, dismissed, with TRS-01 links), reports the person made with the share dismissed, sanctions in every state with type, reason code, dates and the role that applied them, appeals against a decision, the blocklist line and SAF-03's count of other accounts on the same device, never their identities (USR-02 and, from V1, TRS-03 investigate). `support_agent` sees sanctions in force and past with the text the person was shown (CFG-07 BR-8), open appeals against a decision and report counts; `platform_admin` and `compliance_officer` see the same with reason codes, and `platform_admin` also pending sanctions. No record names a reporter ([02 §13.1.2] invariant 1).
- **BR-25 Recognition is staff-visible.** Platform roles see the recognition of BR-23 whatever the person's DPR-08 visibility settings, which govern public surfaces only (Q1); nothing in USR-01 is public.
- **BR-26 Death reports.** While a DNR-09 death report is "Reported" or "Verified", the header carries a red banner and launchers that contact the person are hidden, except a one-time code the person asks for through support (DNR-09 edge 4). `support_agent` and `platform_admin` see the report's status, date and reporting centre and decide in the USR-06 ticket (DNR-09 BR-22). From V1 `account.deceased` (USR-09) applies, and the account stays findable until `account.deceased_archive_days` [02 §16.8] end in `account.archived`.
- **BR-27 Account states.** `account.pending_deletion` shows the execution date and the requests, pledge visits and plans that will end [02 §15.2]; only the holder cancels (ACC-06). `account.suspended` and `account.banned` show the sanction summary and "Donation at a centre is never barred" ([02 §15.1] CS-6). `account.merged` follows BR-13. `account.pre_member` (V2) shows only the header, consents and roles. Owners decide which launched actions each state allows.
- **BR-28 Freshness and failure.** The header and flag strip load first and each tab loads alone with "As of HH:MM"; a failed tab shows "Not loaded — retry", never an empty list; flags that fail to load show "Flags could not be loaded — check before acting". The page does not refresh by itself; owners check launched actions against the state at commit ([02 R-4]).
- **BR-29 Launchers.** The action bar offers: to `support_agent`, the USR-06 actions (delivery log, resend code, unlock, phone change, unlink Telegram, open-pledge resolution, link to ticket), "Refer for identity review" (USR-02), "Refer to a platform moderator" (a TRS-01 staff referral) and "Route a data request" (ACC-06); to `platform_moderator`, TRS-01 items, "Apply sanction" (USR-04), GMA-08 items and the USR-02 referral (TRS-03 from V1); to `platform_admin`, USR-02, USR-03, the death-report ticket (USR-06; USR-09 from V1) and the public-figure clearing (BR-20); to `compliance_officer`, ACC-06 (PRA-02 and PRA-04 from V1); to `super_admin`, USR-03. A launcher passes the account and the purpose; the owner re-checks permission and state and records any act on behalf of the person [00 §4.7 SG-9].
- **BR-30 Access history and digest.** The Access history tab lists every USR-01 listing, open and check of the account with viewer, role, purpose and time: in full to `compliance_officer`, read-only to `platform_admin` and `super_admin` ([00 §4.6 M58]). The person's right of access to it is answered through ACC-06 (PRA-02 from V1). The S6 digest is ready at the digest time on working days (CFG-03 calendar), non-working days rolling into the next working day, and lists opens with purpose "other", protected-record opens, break-glass searches and opens, cap refusals and lifts, detail-check limits and own-account attempts. From V1 PRA-06 also reads these items.

Parameters. The `user_directory.*` values are feature configuration, neither rule-profile nor lifecycle values, proposed for the index of shared names [00 §7] under [00 §1.5] (Q7). They are seeded at launch [00 §2.15 Seeded configuration] and changed by `platform_admin` through an audited configuration release with the `compliance_officer` as checker (ACC-07 BR-21), as no editor exists.

| Parameter | Default | Rule | Who can change |
|---|---|---|---|
| `user_directory.purpose_text_min_count` | 20 characters | BR-3, BR-6 | `platform_admin` with `compliance_officer` |
| `user_directory.closed_item_purpose_days` | 30 | BR-3 | As above |
| `user_directory.purpose_idle_minutes` | 30 | BR-3 | As above |
| `user_directory.hourly_open_limit_count` | 60 accounts | BR-6 | As above |
| `user_directory.daily_open_limit_count` | 300 accounts | BR-6 | As above |
| `user_directory.hourly_name_search_limit_count` | 30 searches | BR-6 | As above |
| `user_directory.result_limit_count` | 20 accounts | BR-7, BR-10 | As above |
| `user_directory.name_min_length_count` | 2 letters | BR-10 | As above |
| `user_directory.detail_check_max_attempts_count` | 3 | BR-19 | As above |
| `user_directory.activity_window_months` | 12 | BR-23 | As above |
| `user_directory.recent_list_count` | 10 | S1 | As above |

| Setting (not a parameter) | MVP seed | Who can change |
|---|---|---|
| Digest time | 09:00 Asia/Tashkent on working days | `platform_admin` with `compliance_officer` |

Read, never changed here: `account.merge_reversal_days`, `account.deletion_cooling_off_days`, `account.deceased_archive_days` and `phone_verification.detach_grace_days` [02 §16.8]; `identity_level.review_sla_working_days` [02 §8.4.3]; `recognition.faxriy.whole_blood_count` and `recognition.faxriy.component_count` [01 §12.2]; `eligibility.age.min_years` [01 §4.1], through ACC-01 BR-15.

## 7. Data

USR-01 keeps only the items below; every displayed field belongs to its owner and is read live, never copied.

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to) |
|---|---|---|---|---|
| Purpose | Type (`directory_purpose`); work-item reference; text | Type, and a reference or text | BR-3; text from `user_directory.purpose_text_min_count` to 500 characters; SAF-05's phone, PINFL and card-number patterns refused with "Do not write numbers or identifiers in the purpose" | Personal where the text names someone; audit readers ([00 §4.6 M58]) |
| Search entry | Identifier type; value stored as BR-5 says; filters; result count; accounts listed; time | System | BR-8 to BR-11 | Personal; audit readers |
| Open entry | Account; route (result, work item, record link, recent list); purpose; tabs viewed; break-glass flag; time | System | — | Personal; Access history (BR-30) |
| Detail check | Account; type (`date_of_birth`, `pinfl`, `document_number`); outcome (`match`, `no_match`, `not_recorded`, `limit`); time | System | The typed value is never stored | Audit readers; digest |
| Cap event | Viewer; cap (`hourly_open`, `daily_open`, `hourly_name_search`); refusal time; lifter, reason, lifted until 23:59 | System; reason on a lift | The lifter is never the viewer; reason as for purpose text | Digest; `platform_admin`, `compliance_officer` |
| Digest item | Type; viewer; account; purpose; time; reviewed by and at | System | — | `compliance_officer` |
| Recently opened | Up to `user_directory.recent_list_count` account references | System | Cleared at 23:59 and at sign-out | The viewer only |

Activity definitions (BR-23):

| Item | States counted | Shown |
|---|---|---|
| Requests | Live `request`: `pending_moderation`, `needs_changes`, `active`, `partially_covered`, `covered`; ended in the window: `fulfilled`, `expired`, `closed`, `cancelled`, `rejected`; drafts never | Live ones with code, state, flags `on_hold` and `stale`, responsible centre and date; ended ones counted |
| Pledge visits | Open `pledge`: `waitlisted`, `pledged`, `confirmed`, `arrived`; in the window: `credited`, `no_show`, `withdrawn`, `released` | Open ones with request code and date; others counted |
| Appointments | Upcoming `appointment`: `requested`, `booked`, `reminded`, `confirmed`; in the window: `completed`, `no_show`, `cancelled_by_donor`, `cancelled_by_centre` | Upcoming ones with centre and date; others counted |
| Walk-in intents | Upcoming `walk_in_intent`: `declared`, `expected_today`; in the window: `arrived`, `converted`, `lapsed`, `cancelled` | As for appointments |
| Recognition | `tier`, `regular_donor_status`, `faxriy_progress`; `badge_award.claimed` | States and counters |
| Self-reports | `donation.pending_verification` from GAM-01 | Count with "Open in evidence queue" |
| Trust and safety | Open `report` items (`pending_review`, `in_review`, `escalated`); `sanction` in every state; open appeals against a decision (`appeal`: `pending_review`, `in_review`, `needs_info`) | As BR-24 allows |

Reference data: the `directory_purpose` enumeration (`support_ticket`, `moderation_item`, `identity_review`, `sanction_case`, `role_administration`, `evidence_item`, `data_subject_request`, `other`; from V1 `disclosure_request`, `access_review`, `fraud_case`, `complaint`, `deceased_report`), detail types, identifier types and match labels are USR-01 reference data with four-language LOC-03 labels, seeded at launch and changed by configuration release; they are not CFG-07 codes, which hold reasons and outcomes only (CFG-07 Q-4; Q6). Read from owners: regions and districts (SHD-01), LOC-02's equivalence rules, the working-day calendar (CFG-03), CFG-07 texts and flags, PRA-03 standings and OPS-02 number holds.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Reissued number: account B holds it now, account A held it until a phone change | B first as current, A as "Former number until DATE" (BR-9); the agent checks a detail before acting (BR-19) |
| 2 | Number in `phone_verification.marked_foreign` on A, no new holder yet | "Reported as someone else's number until DATE" (BR-9); ACC-01 BR-11 governs the new holder |
| 3 | Landline, or digits with spaces, brackets, 998 or 00998 | Landline refused; other forms normalised (BR-8; ACC-01 BR-2) |
| 4 | PINFL failing its check digit | "Search anyway?"; the search runs on confirmation [03 U1] |
| 5 | Document typed with Cyrillic "АС" | Read as Latin (LOC-01 BR-19) |
| 6 | "Ўткиров Хуршид", the Russian spelling "Уткиров Хуршид" or "Utkirov Khurshid" typed for "O'tkirov Xurshid" | Listed as Other script or Spelling variant (BR-10; [03 U10]) |
| 7 | Maiden name on an old certificate | Found as Previous surname (BR-10) |
| 8 | Common name above the result limit | Nothing listed; the viewer narrows (BR-10) |
| 9 | Namesakes with the same birth year | Both listed; exact identifiers or a detail check decide; nothing merges (BR-13) |
| 10 | One caller's phone finds A and PINFL finds B | "Possible duplicate" if already flagged, else "Refer for identity review" (USR-02) |
| 11 | Telegram username taken by someone else after a change | Two lines with "last seen" dates; the user ID decides (BR-11) |
| 12 | Ticket from an unlinked Telegram account or by email | No result; USR-06 asks for the number; email is never a key (BR-8) |
| 13 | Identifier of a merged account; merge later reversed | Survivor with "Merged from" (BR-13); after reversal each account answers to its own identifiers |
| 14 | Deleted account | No match on any identifier (BR-2) |
| 15 | Deletion postponed by a legal hold | "Deletion postponed"; the matter only for `compliance_officer` and `platform_admin` |
| 16 | Identifiers of a banned person | Blocklist line or "Restricted identifier" by role (BR-14) |
| 17 | Viewer searches their own number | "Your account", no "Open"; a direct link refuses and enters the digest (BR-4) |
| 18 | Colleague or public figure without a work item | "This record needs a linked work item" (BR-4) |
| 19 | Viewer recognises a relative | Declares a conflict on the work item (ACC-07 BR-20), which ends the purpose (BR-3) |
| 20 | Cap reached during a scam wave at night | Refusal; another `platform_admin`, or a `super_admin` when none is on duty, lifts it; compliance notified (BR-6) |
| 21 | Work item closed beyond the window between search and open | The purpose ends and S4 asks again (BR-3) |
| 22 | Role revoked, undertaking outdated or second factor reset mid-session | "Your access changed"; screen cleared (BR-1) |
| 23 | Break-glass expires while a record is open | Next action refused; the activity is listed on the review Task (BR-5) |
| 24 | A platform moderator suspends the account while support has it open | Support's view keeps its "As of" time until "Reload"; launched actions are checked at commit (BR-28) |
| 25 | Two staff open the same record | Both allowed; USR-01 is read-only; owners resolve concurrent actions ([02 R-4]) |
| 26 | A source such as sanctions or OPS-02 fails | That tab shows "Not loaded — retry"; flag warning; never an empty list (BR-28) |
| 27 | Death reported on the account | Red banner; contact launchers hidden; a one-time code the person requests still goes (BR-26) |
| 28 | Account shown to belong to someone under 18 | "Under 18 — account to be closed", with the compliance officer's ACC-01 BR-15 Task linked |
| 29 | Caller asks for their blood group, a deferral reason or a relative's details | Not in USR-01 (BR-16); support points to DPR-02, DPR-04 or the centre; third parties get nothing by phone; authority requests go to the compliance officer (PRA-04 from V1) |
| 30 | No usable binding and no linked chat | "No reachable route"; recovery through USR-06 |
| 31 | Account at `identity_level.level_0`, or a foreigner keyed on a passport | PINFL "Not recorded" and the check answers "Not recorded on this account"; or "Not applicable — keyed on document", found by the document (BR-8, BR-17) |
| 32 | Staff member blocked from the Blood Center Portal | Roles shows `role_assignment.blocked` with standing `outdated`; the platform administrator asks the person to accept the undertaking (PRA-03) or launches USR-03 |
| 33 | Purpose text containing a phone number or PINFL | Refused by the SAF-05 patterns (section 7) |
| 34 | Day boundary | Daily caps, "today" and digest days follow Asia/Tashkent; a lift ends at 23:59 ([02 R-5]) |
| 35 | Someone writes from the linked Telegram chat of another person's account | The record shows the link, but the identity check decides (BR-19); a "wrong person" case goes to USR-06 under ACC-05 |

## 9. Notifications and integrations

USR-01 sends nothing to account holders and never tells a person that their record was opened; their right of access is answered from the audit (BR-30). Staff notices are transactional, outside the contact budget (SHD-08), rendered in the recipient's `staff_language` (LOC-01 BR-11) and name no account in Telegram text ([00 §5.1] MS-3).

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling |
|---|---|---|---|---|---|---|
| Directory cap reached | First BR-6 refusal of the day for a viewer | `compliance_officer` holders; the other `platform_admin` holders | `personal` | T | Admin Portal notice; Telegram "You have a new item" through NTF-01 when the staff chat is linked | Once per viewer per day |
| Directory cap lifted | A lift is recorded | The viewer; `compliance_officer` holders | `personal` | T | Admin Portal notice | At once |
| Directory access digest ready | A working day with digest items | `compliance_officer` holders | `personal` | T | Admin Portal; Telegram "You have a new item" | At the digest time on working days (BR-30) |

Break-glass activity reaches the USR-03 review Task and, from V1, anomalies reach PRA-06; neither is a message.

- **Reads:** ACC-01, ACC-02, ACC-03, ACC-05, ACC-06, ACC-07, ACC-08, BOT-01, LOC-01, LOC-02, SHD-01, DPR-01, DPR-03, DNR-09, PRV-01, PRV-02, NTF-02, OPS-02, PRA-01, PRA-03, SAF-03, TRS-01, USR-04, USR-06, SHD-04, RSP-03, APT-02, APT-07, GAM-01, GAM-02, GAM-03, GAM-06, GAM-07, GMA-08, CFG-03, CFG-07; from V1 SAF-04, USR-09, DPR-09, ACC-09, TRS-03.
- **Writes:** PRV-03 audit entries only.
- **Launches:** USR-06, USR-02, USR-03, USR-04, TRS-01, GMA-08, ACC-06 and DNR-09's public-figure clearing; from V1 USR-09, PRA-02, PRA-04, TRS-03.
- **Called by:** USR-06 ("Find account"), USR-02, USR-03, USR-04, TRS-01 and GMA-08 (account links); from V1 USR-09, PRA-02, PRA-04, PRA-06, USR-07 and OPS-01 (audit entries).

## 10. Permissions and privacy

Sections and capabilities by role, applying [00 §4.6 M42], note M07 and [00 §4.7 SG-8]. PRV-02 owns visibility; this table is proposed to it (Q4).

| Section or capability | `support_agent` | `platform_moderator` | `platform_admin` | `compliance_officer` | `super_admin` |
|---|---|---|---|---|---|
| Search and result lines | Yes | Yes | Yes | Yes | Yes |
| Header (BR-17) | Yes | Yes | Yes | Yes | Names, account state, identity level |
| Flag strip | Without the legal-hold matter or pending sanctions; blocklist as "Restricted identifier" | Without the legal-hold matter | Yes | Without pending sanctions | Flags marked (s) |
| Identity and contact: numbers and their states, Telegram, previous surnames, patronymic | Yes | Yes | Yes | Yes | No |
| Roles and access (BR-21) | Without grantor | Without grantor | Yes | Yes | Yes |
| Consents and preferences (BR-22) | Summary | Summary | Summary | Full log | No |
| Activity (BR-23) | Yes | Yes | Yes | Yes | No |
| Trust and safety (BR-24) | Summary | Full | Summary with codes and pending sanctions | Summary with codes | No |
| Reliability (V1) | Read, audited (SAF-04) | Read | Read | Through the audit | No |
| Access history (BR-30) | No | No | Read | Full | Read |
| Check a detail (BR-19) | Yes | No | No | Yes | No |

- **Personal data.** Everything displayed is personal data of the account holder, and the Roles tab also of staff; USR-01 processes no health data (BR-16). Directory audit entries are personal data of both the subject and the viewer.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Staff reading account, contact, consent, activity and safety data for support, moderation and identity work | The holder's ordinary-data consent for the service and support purposes (ZRU-547 Art. 21; PRV-01) and the accepted terms of use for moderation and sanctions (PRA-01); the article for security processing to be named in the PRV-04 register (unverified) | Platform operator (`OD-14` default) | Hosting as legal decides (`OD-14`) |
| Lookups for data-subject requests | The person's rights of access, correction and deletion (ZRU-547 Art. 31) | Platform operator | — |
| Staff role, undertaking and assignment data | The undertaking and the staff agreement (PRA-03); article to be named in the PRV-04 register (ACC-07 OQ-8) | Platform operator | — |
| Directory audit entries and the digest | The operator's duty to protect personal data and account for access to it (PRV-03); article to be named in the PRV-04 register (unverified) | Platform operator | — |
| Health data | None processed (BR-16); medical secrecy stays with the centres (Health Law 265-I Art. 45) | Centres (`OD-14` default) | — |

- **Retention.** USR-01 copies no displayed data. Search, open, check, refusal, lift and digest entries follow PRV-03's audit retention, and PRV-04's schedule from V1 (Q3); the recent list is cleared daily. When an account is deleted, its directory entries are pseudonymised with its other audit entries (ACC-06).
- **Audit events** (PRV-03): search with the accounts listed; open with tabs viewed; detail check; launch; refusal (role, own account, protected record without a work item, cap, access changed); cap lift; digest review; the break-glass flag on each.

## 11. Localization and regional notes

- The Admin Portal runs in the viewer's `staff_language`: uz-Latn, uz-Cyrl, ru or en (LOC-01 BR-3).
- Names show in both scripts, the staff language's script first (Latin for uz-Latn and en, Cyrillic for uz-Cyrl and ru), in the order Familiya Ism Otasining ismi, with the given name used in messages shown apart [03 §8]; forms that LOC-02 derived are marked.
- Search accepts every apostrophe form, either script, 1995 and 2026 Latin spellings and Russian spellings of Uzbek names (LOC-01 BR-19; LOC-02; the [03 §8] pitfalls ш and ч, ў and ғ, х and ҳ, е and э, ц, ъ; [03 U9]; [03 U10]); identifier fields read Cyrillic look-alikes as Latin; Karakalpak letters arrive with LOC-04 (V1).
- Phone numbers follow [00 §5.6] WR-6 and are masked (BR-18); numbers outside +998 keep their country code.
- Dates are DD.MM.YYYY and times 24-hour Asia/Tashkent; ages, daily caps and digest days use Asia/Tashkent ([01 §1.4] R-DATE-01; [02 R-5]); working days come from the CFG-03 calendar.
- Region and district names come from SHD-01 in the staff language's script [03 §3].
- Sex and photos are never shown (BR-17), in line with minimal disclosure and the gender sensitivities noted in [03 §13].

## 12. Analytics and success metrics

Events: `directory_search` (identifier type, purpose type, result bucket: 0, 1, 2 to 5, 6 up to the limit, over the limit; latency), `directory_open` (route, purpose type, role, protected or not, latency), `directory_tab_view` (tab, load outcome), `directory_detail_check` (type, outcome), `directory_refusal` (reason), `directory_cap_lift`, `directory_launch` (target feature), `directory_digest_reviewed` (delay in working days).

KPIs: G1 to G5; the zero-result rate per identifier type (a phone zero-result rate above 20% in a week triggers a normalisation review); the share of name searches over the limit; opens per ticket (median at most 2); the share of opens launched from work items (at least 80%); cap refusals per viewer per week and lifts per week (close to zero); detail checks ending in "Check limit reached".

## 13. Acceptance criteria

1. **AC-1 (BR-1)** Given a `centre_admin`, `platform_analyst` or donor, when they open the directory link, then "Not found or not available to you" shows; given a `support_agent` with a current undertaking and a second factor, then S1 opens.
2. **AC-2 (BR-1, edge 22)** Given a support agent whose assignment is revoked after S3 loaded, when they open a tab or a launcher, then "Your access changed" shows and the screen clears.
3. **AC-3 (BR-2, edge 14)** Given an account in `account.deleted`, when its former number, PINFL or Telegram user ID is searched, then "No account matches"; given a desk record without an account, then its PINFL finds nothing.
4. **AC-4 (BR-3)** Given no purpose in force, when the viewer presses "Find", then S4 opens and "Use" stays disabled until a valid work item, or an "other" text of at least `user_directory.purpose_text_min_count` characters, is entered.
5. **AC-5 (BR-3, edge 21)** Given a ticket closed longer than `user_directory.closed_item_purpose_days` ago, when it is entered as purpose, then S4 shows "Ticket NUMBER is closed since DATE"; given no search or open for `user_directory.purpose_idle_minutes`, then the next search asks for a purpose.
6. **AC-6 (BR-3)** Given a TRS-01 item about account A, when a platform moderator opens A from the item, then no prompt appears and the audit entry names the item.
7. **AC-7 (BR-4, edge 17)** Given a support agent searching their own number, then the line shows "Your account" without "Open", and a direct link shows "Someone else must do this" and enters the digest.
8. **AC-8 (BR-4, edge 18)** Given an account holding `platform_moderator`, when a support agent finds it under the purpose "other", then the line shows initials and "Protected record" and opening shows "This record needs a linked work item"; under a ticket purpose it opens and enters the digest.
9. **AC-9 (BR-5)** Given a name search listing three accounts and the open of one, then PRV-03 holds a search entry with the typed names, filters, purpose, count and the three accounts, and an open entry with route, purpose and tabs viewed; a searched phone number is stored only masked.
10. **AC-10 (BR-5, edge 23)** Given a break-glass assignment, when its holder searches and opens a record, then both entries carry the break-glass flag and appear on the USR-03 review Task.
11. **AC-11 (BR-6, edge 34)** Given `user_directory.hourly_open_limit_count` distinct accounts opened in the last 60 minutes, when the viewer opens another account, then "View limit reached — ask another platform administrator" shows, reopening an account already counted works, and the compliance officer is notified once that day.
12. **AC-12 (BR-6, edge 20)** Given a capped viewer, when they try to lift their own cap, then it is refused; when another `platform_admin` lifts it with a valid reason, then opens resume until 23:59 and the lift is audited and notified.
13. **AC-13 (BR-7)** Given S2 or S3, then no export, download, print or copy-all control exists, at most `user_directory.result_limit_count` lines show, and the watermark carries the viewer's name and the time.
14. **AC-14 (BR-8, edge 3)** Given "(90) 123-45-67", then the search runs on +998901234567; given a +998 71 landline, then "Landline numbers never belong to accounts" and nothing is searched; given "Karimov*", then "Wildcards are not supported".
15. **AC-15 (BR-8, edges 4, 5)** Given a 14-digit PINFL failing its check digit, then "The check digit does not match. Search anyway?" appears and confirming searches; given "АС1234567" typed with Cyrillic А and С, then the account holding document AC1234567 is found.
16. **AC-16 (BR-9, edges 1, 2)** Given a number in `phone_verification.verified` on B and `phone_verification.detached` from A on 01.09.2026, then B is listed first as current and A as "Former number until 01.09.2026"; given the number in `phone_verification.marked_foreign` on A, then A shows "Reported as someone else's number until" the date `phone_verification.detach_grace_days` after the mark.
17. **AC-17 (BR-10, edges 6, 7)** Given an account "O'tkirov Xurshid" with previous surname "Karimov", when "Ўткиров Хуршид" is searched, then the account is listed labelled Other script; for "Уткиров Хуршид" or "Utkirov Khurshid", Spelling variant; for "Каримов Хуршид", Previous surname.
18. **AC-18 (BR-10, edge 8)** Given more than `user_directory.result_limit_count` matches, then no line shows and the message asks for the date of birth, region or district; given only a given name, then "Find" stays disabled until a surname or a full date of birth is added; a name part shorter than `user_directory.name_min_length_count` letters is refused.
19. **AC-19 (BR-11, edge 11)** Given one username last seen on account A on 01.03.2026 and on B on 01.10.2026, then both lines show their dates; B's user ID lists only B; the user ID of a chat in `telegram_link.not_linked` lists nothing.
20. **AC-20 (BR-12, BR-18)** Given any result line or record, then no full phone number, PINFL or document number appears: the phone reads +998 90 *** ** 67, the record's PINFL its last four digits, the document its type and last three characters, and result lines show the birth year only.
21. **AC-21 (BR-13, edge 13)** Given A merged into B on 05.10.2026, when A's former number is searched, then B is listed with "Merged from A on 05.10.2026" and "Merge reversible until" the date `account.merge_reversal_days` later, and opening A shows the stub with B's link; given two accounts carrying `merge_proposed`, then a search by either PINFL lists both as "Possible duplicate".
22. **AC-22 (BR-14, edge 16)** Given a blocklisted number, then a platform moderator sees "Identifier blocked for new registrations since DATE" with the banned account's link, and a support agent sees "Restricted identifier — refer to a platform moderator" without a link.
23. **AC-23 (BR-15)** Given a `super_admin`, when they open a record, then only names, account state, identity level, the (s) flags, Roles and access and Access history show, and no other tab or counter appears.
24. **AC-24 (BR-16, edge 29)** Given a donor with a confirmed group, an active deferral, a self-declared deferral and a "sign language" interpreter flag, then no USR-01 screen shows the group, a deferral, `donor_status` or an eligibility date, and the interpreter flag reads "Needs assistance".
25. **AC-25 (BR-17, edge 31)** Given an account at `identity_level.level_2`, then the header shows "State-verified" with its date and never sex, photo, mahalla, work or acquisition source; a foreigner keyed on a passport shows "Not applicable — keyed on document".
26. **AC-26 (BR-19, edge 35)** Given a stored date of birth 14.03.1995, when a support agent checks 14.03.1995, then "Matches", and 15.03.1995 gives "Does not match"; after `user_directory.detail_check_max_attempts_count` checks within 60 minutes, "Check limit reached" and a digest item; a PINFL check on a level-0 account gives "Not recorded on this account"; a platform moderator has no "Check a detail".
27. **AC-27 (BR-20)** Given a public-figure flag, when a platform administrator clears it from the strip with a reason, then DNR-09 records the change and the record is no longer protected; a support agent has no such control.
28. **AC-28 (BR-21, edge 32)** Given a registrar's assignment in `role_assignment.blocked` with standing `outdated`, then Roles and access shows the state, the standing and the undertaking; a platform administrator sees the grantor and a support agent does not.
29. **AC-29 (BR-22)** Given a health-data consent given on 02.02.2026 and withdrawn on 03.05.2026, then a support agent sees "Withdrawn on 03.05.2026" and the compliance officer sees both log entries with key, version, locale, channel, time and integrity code.
30. **AC-30 (BR-23)** Given a live request in `request.covered` flagged `stale`, two open pledge visits and a self-report in `donation.pending_verification`, then Activity lists the request with code, state, flag, centre and date, the two visits, and one pending self-report with "Open in evidence queue".
31. **AC-31 (BR-24)** Given a sanction with an internal-only reason code and another in `sanction.pending_review`, then a platform moderator sees the code and the pending sanction, a support agent sees only the generic explanation the person saw and not the pending sanction, and no reporter is named anywhere.
32. **AC-32 (BR-25)** Given a donor who hid leaderboard visibility (DPR-08), then platform roles still see the tier and the Faxriy counters in USR-01.
33. **AC-33 (BR-26, edge 27)** Given a DNR-09 death report in "Reported", then the red banner shows, contact launchers are hidden, and the resend of a one-time code the person asked for in the ticket stays available in USR-06.
34. **AC-34 (BR-27)** Given `account.pending_deletion`, then the header shows the execution date and what will end, and no USR-01 control cancels the deletion; given `account.suspended`, then the record says "Donation at a centre is never barred".
35. **AC-35 (BR-28, edge 26)** Given the sanctions source unavailable, then Trust and safety shows "Not loaded — retry", the strip shows "Flags could not be loaded — check before acting", and the other tabs work.
36. **AC-36 (BR-29)** Given a support agent who launches "Unlock" from S3, then USR-06 receives the account and the ticket and acts only if its own checks pass; USR-01 writes no change to the account.
37. **AC-37 (BR-30)** Given an open under the purpose "other" on Wednesday 21.10.2026, then the digest on 22.10.2026 at the digest time lists it, and an open on Saturday 24.10.2026 appears in Monday's digest; a platform administrator sees the Access history tab read-only and a support agent has none.
38. **AC-38 (BR-2, V1)** Given a dependant profile with PINFL Y (DPR-09), when Y is searched, then the proxy's account is listed marked "Dependant profile".
39. **AC-39 (edges 9, 10)** Given two accounts with the same names and birth year, then both are listed and nothing merges; given one caller whose phone finds A and whose PINFL finds B, when the agent uses "Refer for identity review", then USR-02 receives both accounts and USR-01 changes neither.
40. **AC-40 (BR-8, edge 12)** Given an email address typed in the phone field, then a field error shows and nothing is searched (ACC-01 BR-2).
41. **AC-41 (edge 15)** Given `account.pending_deletion` with the flag `legal_hold`, then a support agent sees "Deletion postponed" without the matter, and the compliance officer sees the matter.
42. **AC-42 (BR-28, edges 24, 25)** Given two viewers with one record open, when one launches a suspension through USR-04, then the other's page keeps its "As of" time until "Reload", which shows `account.suspended`.
43. **AC-43 (edge 28)** Given ACC-01 BR-15 has flagged the account as under 18, then every role except `super_admin` sees "Under 18 — account to be closed" with the compliance officer's Task linked.
44. **AC-44 (edge 30)** Given every binding in `phone_verification.detached` and no linked chat, then "No reachable route" shows and no contact launcher other than USR-06 recovery is offered.
45. **AC-45 (BR-3, edges 19, 33)** Given a purpose text containing a phone number, then "Use" refuses with "Do not write numbers or identifiers in the purpose"; given a viewer who declares a conflict on the ticket in force (ACC-07 BR-20), then the purpose ends and the next search asks again.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q1 | Do platform roles see recognition whatever the person's DPR-08 visibility settings? | Yes, in USR-01 only (BR-25) | PRV-02 author with the `compliance_officer` |
| Q2 | May a support agent ever see a full phone number, for example to call back a web-form ticket? | No; USR-06 replies in the person's own channel or asks them to write in Telegram (proposed to USR-06) | USR-06 author with the `compliance_officer` |
| Q3 | How long are directory audit entries, which hold typed names, kept? | PRV-03's audit retention, seeded at 5 years (proposed); PRV-04's schedule from V1 | Legal |
| Q4 | Adopt the section 10 table, including the minimal `super_admin` view, as PRV-02 rows | Adopt as written | PRV-02 author with the ACC-07 owner |
| Q5 | Extend ACC-07 BR-19 with "opening their own account in USR-01", adopt the protected-record rule (BR-4), and confirm the matrix row for DNR-09's public-figure clearing by `platform_admin` hosted here (BR-20) | Adopt as written | ACC-07 owner |
| Q6 | Keep `directory_purpose`, detail types and match labels as USR-01 reference data, not CFG-07 codes | Yes, as CFG-07 Q-4 decided for DNR-09 | CFG-07 owner with the lead product manager |
| Q7 | Add the `user_directory.*` parameters to [00 §7] | Adopt as written | Lead product manager |
| Q8 | Should BOT-01 keep earlier Telegram usernames so that an old handle still finds the account? | No: the last-known username only, the stable user ID deciding (BR-11) | BOT-01 author with the `compliance_officer` |
| Q9 | Should account holders see who opened their record without making a request? | No at MVP: answered on request through ACC-06; revisit with PRA-02 (V1) | `compliance_officer` |
| Q10 | Different caps per role, for example for platform moderators during fraud sweeps? | One set at MVP with lifts (BR-6); revisit with TRS-03 and PRA-06 data (V1) | Product with the `compliance_officer` |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | USR-01 shows only platform-operated data and no medical records (BR-16; section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Sections move through the section 10 table under PRV-02 |
| `OD-09` | Health-data consent shown as a status only (BR-22) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | BR-22 reads PRV-01 whatever form is decided |
| `OD-05` | No deferral is shown, so the cross-centre form never arises (BR-16) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | Nothing in USR-01 changes |
| [03 U1] | A failed PINFL check digit only prompts (BR-8) | The digit layout and check digit unconfirmed | State Personalization Center | A prompt, never a refusal |
| [03 U5] | Former numbers are listed because numbers are reissued (BR-9) | Numbers are reissued after inactivity | Product with OPS-02 | ACC-05 timers; BR-9 labels |
| [03 U9], [03 U10] | Cross-script and spelling matching (BR-10) | LOC-02's equivalence rules | LOC-02 author | LOC-02 rules, read live |
