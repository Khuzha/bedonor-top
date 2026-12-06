# GRW-01 — Referral programme

| Field | Value |
|---|---|
| Feature ID | GRW-01 |
| Portal | Donor & Recipient Portal |
| Area | Growth and Community |
| Priority | V1 |
| Status | Draft |
| Depends on | SHD-05, ACC-01 |
| Related | Build on it: GMA-07 (V1), GRW-07 (V2). Also: ACC-02, ACC-03, ACC-05, ACC-06, BOT-01, BOT-02, BOT-04, DPR-01, DPR-02, DPR-08, GAM-03, GAM-05, GMA-01, GMA-03, GRW-05, GRW-08, LCY-01, LCY-03, NTF-01, NTF-02, NTF-03, NTF-04, SHD-08, PRV-01, PRV-03, PRA-01, PUB-03, SAF-01, SAF-02, SAF-03, SAF-04, TRS-01, TRS-03, USR-02, USR-04, USR-06, USR-09, CFG-05, CFG-06, CFG-07, CNT-01, LOC-01, LOC-02, LOC-03, LOC-04, ANA-02 |

## 1. Summary

GRW-01 gives every Bedonor account holder one personal referral link, code and QR code [00 §2.10 Referral] to bring friends, classmates, colleagues and neighbours to donate, and counts a referral only after the referred person's second counted donation, so that the programme rewards new donors who come back rather than sign-ups. It covers the referrer's "Invite friends" page with sharing and a progress view; the public invitation page and its bot preview, where the referred person agrees, or declines, to be linked to the referrer; late entry of a code; the counting and anti-fraud rules (identity level, shared-device and shared-phone signals, velocity review, no self-referral, no payment); the referred person's control over what the referrer sees; and the donor side of referral contests, which GMA-07 sets up as `leaderboard_period` seasons [02 §12.6]. Rewards are symbolic only: referral badges (GMA-01, GAM-03), contest standings and non-cash prizes; Bedonor never pays for invitations or donations (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 4; R-BEN-01 [01 §13]). Reference platforms: DonorSearch counts a referral when the invited person reaches two confirmed donations after registration and runs referral contests whose 2025 winners brought 56, 53 and 30 donors (research: donorsearch §2.14); the American Red Cross "Refer a Friend" gives e-gift cards to both parties after an attempted donation and caps youth referrers at five (research: american-red-cross §2.14), a cash-like model Bedonor does not copy; paid-plasma "buddy bonuses" are not a template for a voluntary system (research: gamification §2.9).

## 2. Goals and non-goals

**Goals** (targets proposed; measured through ANA-02):
- G-1 Acquisition: at least 8% of new donor-profile registrations come with a referral in the first 12 months after launch.
- G-2 Quality: at least 30% of referred people make a first counted donation within 6 months of joining, and at least 15% of referrals reach `counted` inside their window.
- G-3 Retention: referred people whose referral counted reach regular-donor status (GAM-07) more often within 12 months than donors who joined without a referral.
- G-4 Privacy: zero cases in which a referrer learns more about a referred person than BR-24 allows.
- G-5 Integrity: fewer than 2% of counted referrals cancelled or revoked for manipulation; at least 95% of review items decided within `referral.review_sla_working_days`.
- G-6 No money: nothing with a cash value reaches anyone through GRW-01.

**Non-goals** (owner in brackets): acquisition-source capture and registration (ACC-01); start-code routing and the code-prefix registry (BOT-01); referral contest set-up, prizes, prize delivery and referral fraud administration (GMA-07); badge definitions and awarding (GMA-01, GAM-03); list privacy rules, thresholds and the anti-gaming review queue (GMA-03); donation leaderboards (GAM-05); team join links (GRW-02); event and virtual-campaign codes (SHD-07, GRW-04); donating with a friend (GRW-05); designed share cards (GRW-08); ambassador tracks (GRW-07, V2); first-timer journeys of referred people (LCY-03); request share links and family invitations (REQ-04, REQ-05); requester conversion (REQ-08); device signals and duplicate detection (SAF-03); merges (USR-02); sanctions (USR-04, SAF-04); fraud investigation (TRS-03); partner offers (GRW-06); transport codes (GRW-10, V2).

## 3. Users and roles

| Actor | What they do in GRW-01 |
|---|---|
| `guest` [00 role guest] | Opens an invitation page or bot preview, types a code on the public page, chooses to join with or without the invitation ([00 §4.6 M11], read) |
| Referrer: any adult account holder, usually a `donor` [00 role donor] | Holds one code, shares it, follows progress, resets the code, takes part in referral contests ([00 §4.6 M11], own); accounts without a donor profile may refer too (BR-1) |
| Referred person: the holder of an account created through a code | Sees and controls the link (S4) under the own-account rights of [00 §4.1] rule 9 |
| `platform_moderator` [00 role platform_moderator] | Decides referral review items in the anti-gaming queue ([00 §4.6 M53]), cancels or revokes referrals, pauses codes after reports (M44), opens fraud cases (TRS-03, M46) |
| `platform_admin` [00 role platform_admin] | Programme switch (CFG-06, M51); parameters and referral contests through GMA-07 (M52) |
| `support_agent` [00 role support_agent] | Explains a referral's status; at the person's request stops sharing or resets a code, recorded as acting on behalf ([00 §4.7 SG-9]; M42) |
| `compliance_officer` | Owns the opt-in text and programme terms (PRA-01, M56) |
| `platform_analyst` | Aggregates only ([00 §4.7 SG-11]) |
| `system` | Issues codes, creates and recomputes referrals, opens review items, sends messages |

Centre roles, `org_lead`, `hospital_dept_user` and `regional_coordinator` have no GRW-01 capability: desk staff record donations as for anyone (DNR-04) and never see a referral (BR-27).

Personas: [00 P1] recruits classmates through course chats; [00 P2] invites colleagues and her mahalla; [00 P4] asks relatives to become regular donors; [00 P10] decides held referrals; [00 P9] runs the programme.

## 4. User stories

1. As a student who has just donated [00 P1], I want to send my link to my course's Telegram chat, so that classmates can join in two taps.
2. As a regular donor [00 P2], I want to see how many of the people I invited have donated, without seeing their private details, so that I know my effort helps.
3. As a friend who received a link, I want to know who invited me and exactly what they will see before I join, so that I decide knowingly.
4. As a referred person, I want to stop sharing my progress at any time.
5. As someone who joined without opening the link, I want to add my friend's code afterwards for a short time.
6. As the mother of a child with thalassaemia [00 P4], I want relatives who join through me to count only when they keep donating, because that is what my son needs.
7. As a referrer who can no longer donate, I want to keep recruiting others.
8. As a referrer, I want to take part in a referral contest and see my place without showing my real name.
9. Unhappy path: as a referrer whose friend registered on my phone, I want the invitation to count once my friend donates at a centre.
10. Unhappy path: as a referred person who could not donate on the day, I do not want my inviter to learn that.
11. Unhappy path: as a referrer whose code ended up in spam groups, I want to replace it.
12. Unhappy path: as a platform moderator [00 P10], I want suspicious referrals held before they count in a contest.

## 5. How it works

### 5.1 Entry points

- "Invite friends" (Do'stlarni taklif qilish / Пригласить друзей) in the profile menu of the web portal and the mini app (BOT-04); a card on the donor home (DPR-02) and on the LCY-01 post-visit screen after a counted donation; the referral badge page (GAM-03); bot notices with "Open" (BOT-02).
- The referral web link and its QR code open the invitation page S2; the bot link with the referral start code (BOT-01 BR-25, BR-26) opens the bot preview S6.
- A typed code: on the public page "I have an invitation code" (S3), in the bot chat (BOT-01 BR-28), or in the account through "Were you invited?" for `referral.late_code_entry_days`.
- "My invitation" (S4) in the referred person's privacy settings.
- Referral contest pages (S5) from S1, from the GAM-05 leaderboard area and from contest messages.

### 5.2 Main flow

Referrer in the mini app, friend without an account:

1. The referrer opens "Invite friends" (S1). The first visit issues the code (BR-1, BR-2) and shows the "Name on my invitation" setting with its value (BR-6).
2. The referrer taps "Share in Telegram": Telegram's share picker opens with the share text in the chosen language and the bot link (BR-7), and the referrer sends it to a chat.
3. The friend opens the link. The bot preview S6 (on the web, S2) shows the referrer's label, what Bedonor is, the line that Bedonor never pays for invitations or donations, and what the referrer will see (BR-8).
4. The friend taps "Join with this invitation". ACC-01 registration runs with the source `referral` and the code (ACC-01 BR-19; BOT-01 BR-29); in the same operation as the account, GRW-01 logs the opt-in and creates the referral in `referral.active` with its start date and window (BR-8, BR-9, BR-14).
5. The referrer gets the day's single "Someone joined through your invitation" message (BR-32); S1 lists the friend's label with "Joined".
6. The friend donates at a centre and the record enters the ledger as `donation.verified` (DNR-04, SHD-05); GRW-01 recomputes and S1 shows "1 of 2" (BR-13, BR-16).
7. After the second counted donation, with the friend at identity level 1 (the desk records the PINFL at check-in, [02 §8.4]), the referral qualifies: `referral: active → counted`, with the collection date of the second donation as qualifying date (BR-15). GAM-03 updates the referral badge progress, referral contests the referrer takes part in count it (BR-28), and the referrer gets "An invitation you shared now counts" (BR-32).

### 5.3 Alternative flows

- **A. Telegram only.** S6 runs in the bot; "Join with this invitation" continues with contact sharing and the mini app (ACC-01 5.3 B); "Join without the invitation" clears the kept code (BR-8).
- **B. Poster or screen QR.** The QR opens S2 in the phone browser, which offers "Open in Telegram"; method `qr`.
- **C. Typed code.** On S3 or in the bot the code is normalised and checked (BR-2): a valid code opens S2 or S6; an invalid one gets one neutral reply.
- **D. Late entry.** A new account whose source is `organic` or `unknown_code` sees "Were you invited?" for `referral.late_code_entry_days`; the person enters a code, sees the referrer's label and the BR-8 notice, and confirms once (BR-11).
- **E. Existing account.** A signed-in visitor, or a visitor whose number already has an account, is signed in and sees "Invitations are for people new to Bedonor" with "Donate together" (GRW-05); no referral (BR-10).
- **F. Join without the invitation.** Registration continues without the code; no referral and no opt-in exist (BR-8).
- **G. Held for review.** A qualifying referral with a review trigger enters `referral.pending_review` and shows "Being checked" to the referrer (BR-18 to BR-20).
- **H. Referral contest.** The referrer opens a contest from S1, taps "Take part", grants the leaderboard opt-in if missing, adds a PINFL if at level 0 (ACC-03), and follows "your place" (BR-28 to BR-31).
- **I. Stop sharing.** The referred person taps "Stop sharing" on S4: before counting the referral ends (`→ withdrawn`); after counting it keeps counting anonymously (BR-25).
- **J. Programme paused.** With the CFG-06 switch off, S1 is hidden and S2 or S6 shows "Invitations are paused" with plain registration (BR-34).

### 5.4 States and transitions

`02-lifecycles` has no referral machine, so this PRD proposes `referral` (owner GRW-01) as a new section 12.7 of `02-lifecycles`, with its timers in [02 §16.10] and a row in the account cascades of [02 §15.2] (OQ-1). It uses the shared words of [02 §1.2]; `counted` is new because `completed` means a planned activity happened, while a referral counts when a condition is met. `active`, `counted` and `expired` are derived ([02 §1.1]; [02 R-10]): people change the inputs (a donation, a reversal, an identity level), never these states. Transitions into `withdrawn`, `cancelled`, `revoked` and `released` carry a CFG-07 code ([02 R-3]; OQ-5); every transition is audited ([02 R-2]); when two actions meet, the first committed wins ([02 R-4]).

| State (display / machine) | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| "Joined" or "1 of 2" / `active` | The referred person joined through the code and agreed to the link; fewer than two counted donations in the window, or two without the identity condition (BR-15) | → `counted`: qualifies with no review trigger. → `pending_review`: qualifies with a trigger (BR-18, BR-19). → `expired`: 00:00 after the window ends unqualified. → `withdrawn`: the referred person stops sharing. → `cancelled`: same person or earlier account (BR-17), manipulation or paid recruitment found (BR-22). → `released`: account cascade (BR-35) | `system` at account creation or late entry; referred person; `support_agent` at their request; `platform_moderator` | Opt-in logged (PRV-01); join message to the referrer [personal, B] (BR-32); S1 and S4 entries |
| "Being checked" / `pending_review` | Qualified, waiting for a platform moderator; counts nowhere | → `counted`: "Clear". → `cancelled`: "Manipulation found". → `active` or `expired`: an input reversal removes the qualification. → `withdrawn`. → `released` | `platform_moderator`, `system`, referred person | Task in the GMA-03 anti-gaming queue due within `referral.review_sla_working_days`; a breach escalates to `platform_admin` |
| "Counted" / `counted` | Qualified and cleared; counts toward the referrer's total, GMA-01's `referral` criterion and referral contests, by its qualifying date | → `active` (window open) or `expired` (window ended): recomputation after a reversal. → `revoked`: manipulation found after counting (BR-21), same person found (BR-17). → `archived`: with the referrer's account (BR-35) | `system`, `platform_moderator` | Counted message to the referrer [personal, B]; GAM-03 and contest recomputation; flag `anonymised` when the referred person stops sharing, is deleted or dies |
| "Ended" / `expired` | The window ended with fewer than two counted donations, or without the identity condition; no blame and no message | → `counted` or `pending_review`: a record collected inside the window is verified later, or the identity condition is met later (BR-16). → `archived` after `referral.archive_after_days` | `system` | None |
| Not shown / `withdrawn` | The referred person stopped sharing before counting | → `archived` after `referral.archive_after_days` | Referred person; `support_agent` at their request | Removed from S1; no message |
| "Not counted" / `cancelled` | Ended for invalidity before counting: same person, earlier account, manipulation, paid recruitment | → previous state: an appeal against the decision is upheld ([02 §13.3]). → `archived` | `platform_moderator`, `system` | One neutral notice to the referrer [personal, T] when a platform moderator decided; optional TRS-03 case and USR-04 proposal |
| "No longer counted" / `revoked` | A counted referral taken back: manipulation found or same person found after counting | → `counted`: an appeal against the decision is upheld. → `archived` | `platform_moderator`, `system` | GAM-03 revokes badge levels that relied on it; contest correction within `leaderboard_period.correction_window_days`; neutral notice [personal, T] for a platform moderator's decision |
| Not shown / `released` | Ended without fault by an account cascade of either person | → `archived` after `referral.archive_after_days` | `system` | Removed from S1; no message |
| Not shown / `archived` | Retention end: the link between the two accounts is removed; an anonymous count remains (PRV-04) | None | `system` | Anonymisation |

The referral code is not a machine: it is a record whose status field takes the values `active`, `paused` and `retired` (BR-4, BR-5; section 7). GRW-01 also reads, without changing them: `account.*` [02 §10.1], `identity_level.*` [02 §8.4], `donation.verified`, `donation.reversed` and `donation.archived` with the flag `bulk_claim` [02 §7.2], the counting rules [02 §7.5], `leaderboard_period.*` [02 §12.6] and `appeal` [02 §13.3]; GAM-03 moves `badge_award` [02 §12.1] from the counts.

Account cascades (proposed row for [02 §15.2]; owners as [02 §15.1] CS-8):

| Trigger | Code of the account | Referrals where the account is the referrer | Referrals where the account is the referred person |
|---|---|---|---|
| Suspension or ban [02 §10.1] | `paused` | Unchanged and still recomputed; contest rows hidden and prizes withheld while in force ([02 §15.2]) | Unchanged (donation is never barred, [02 §15.1] CS-6); label falls back to "Friend N" |
| Deletion requested | `paused` | Unchanged until execution | Unchanged until execution |
| Deletion executed | `retired` | `active` and `pending_review` → `released` (`account_closed`); every other → `archived` with the account | `active` and `pending_review` → `released` (`account_closed`); `counted` keeps counting with `anonymised` |
| Death (V1, USR-09) | `retired` | `active` and `pending_review` → `released` (`account_cascade`); the rest kept with the account, never public | As deletion, with `account_cascade` |
| Merge (USR-02) | The merged account's code `retired` | Move to the surviving account, unless the survivor is the referred person (BR-17) | Survivor is the referrer, or either account was created before the start date: `→ cancelled`, or `counted → revoked` (BR-17); otherwise the referral follows the survivor and is recomputed with the moved records |

### 5.5 Screens and key UI elements

- **S1 Invite friends.** The code in large type ("T-K7M3PE6"); "Share in Telegram", "Copy link", "Copy text", "Show QR code", "Download QR card" (a plain image with the QR, the code and the official handles [00 §2.11 Official handle]; designed cards may come with GRW-08) and the output-language picker (BR-7); "Name on my invitation" (BR-6); "How it works" (CNT-01 block `referral-how-it-works`: counts after the second counted donation inside the window, what friends see and control, no money); totals Counted, On the way and Ended; the referral list with label, "Joined MM.YYYY" and stage (BR-24); referral badge progress (GAM-03); referral contest cards (S5); tips (CNT-01 block `referral-tips`: tell how your visit went, offer to come along with "Donate together" (GRW-05), point to the self-check (ELG-01), never press anyone, only the centre's physician decides who donates); "Reset my code" with a confirmation and the next allowed date (BR-5). Empty: "Nobody has joined through your invitation yet". Paused: "Your invitation link is paused" with the reason line (BR-4). Error: "We could not load your invitations. Your referrals are safe."
- **S2 Invitation page** (public, excluded from search engines). "LABEL invited you to Bedonor" (BR-6); two lines on what Bedonor is; links to "Who can donate" (PUB-02) and the self-check (ELG-01); the BR-8 notice: "If you join through this invitation, LABEL will see that you joined and, until the invitation counts or ends, how many of your first two donations are done. LABEL never sees dates, places, results or anything about your health. You can stop this at any time"; the PRA-01 short scam warning with "Bedonor never pays for invitations or donations"; "Join with this invitation", "Join without the invitation", "Open in Telegram", "I already have an account"; the official handles. Variants: invalid code ("This invitation link is not valid. You can still join"); paused or retired code, or programme paused ("Invitations are paused", no name); signed-in visitor (BR-10).
- **S3 Enter a code.** A public page "I have an invitation code" and, inside the late-entry period, an account card "Were you invited?", each with a code field read as BR-2 sets. On the public page a valid code opens S2; on the account card it shows the referrer's label, the BR-8 notice and "Confirm". Errors: "This code is not valid", "This code can no longer be used", "You already joined through an invitation", "You can no longer add an invitation".
- **S4 My invitation** (privacy settings of the referred person). "You joined through LABEL's invitation on DD.MM.YYYY", what LABEL sees, "Stop sharing" with one confirmation; after counting, "Your invitation has counted. LABEL sees only that it counted" with "Remove my name".
- **S5 Referral contest.** Title, dates (DD.MM.YYYY), scope, counting rule and prizes (GMA-07); state line "Starts on DATE", "Ends on DATE", "Provisional results, final on DATE", "Final results" or "Cancelled"; "Take part" (Qatnashish / Участвовать) with the BR-29 checks; standings under GMA-03 with "your place"; "Not enough people take part here yet" below the threshold.
- **S6 Bot preview.** BOT-01's referral preview: the S2 text in the chat with the buttons "Join with this invitation", "Join without the invitation" and "What is Bedonor?", and the official-handle footer.

Channel matrix ([00 §5.2]; V1 unless a cell says otherwise):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: "Invite friends", home card, notice | Complete | Handoff → mini app (menu and notices, BOT-02) | Complete | None | None |
| Identify the referrer | Complete (ACC-01, ACC-02) | Complete (linked chat) | Complete (launch data, BOT-04) | None | None |
| Share the link, code or QR | Complete | Partial: forward a notice or the preview; share sheet → mini app | Complete (Telegram share picker) | None: Bedonor sends nothing; people may paste the link or code into their own SMS | None |
| Open an invitation | Complete (S2) | Complete (S6, BOT-01) | Complete (S2) | None | None |
| Join with or without the invitation | Complete (S2 with ACC-01) | Handoff → mini app for basics and consent (ACC-01 5.3 B) | Complete | None | None: staff never register a person ([00 §4.7 SG-9]) |
| Enter a code later | Complete (S3) | Partial: a typed code opens S3 in the mini app (BOT-01 BR-28) | Complete | None | None |
| Qualifying donations | None | None | None | None | Assisted: donations recorded as for anyone (DNR-01, DNR-04); staff see no referral |
| Progress, totals, badges | Complete (S1) | Handoff → mini app | Complete | None | None |
| Referral contest | Complete (S5) | Notify (contest messages); Handoff → mini app | Complete | None | None |
| Messages | Partial: inbox (NTF-04) | Notify (BOT-02, "Open") | Partial: inbox | Notify: only the T notice of BR-32 | None |
| Stop sharing, reset the code | Complete (S4, S1) | Handoff → mini app | Complete | None | Assisted: support at the person's request (USR-06) |
| Recovery: invalid, paused or retired code; existing account; programme paused | Complete (S2 variants) | Complete (neutral reply, BOT-01 BR-27, BR-28) | Complete | None | Assisted (support explains) |

## 6. Business rules

**Codes and sharing**

- **BR-1 Holders.** Every account in `account.active` or `account.locked` [02 §10.1] may hold one referral code, with or without a donor profile (GMA-01 BR-4), because people who cannot donate can still recruit. The code is issued when the holder first opens S1, never at registration. Dependant profiles (DPR-09), pre-member accounts (LCY-05, V2) and organisation profiles (ACC-09) hold no code; organisations recruit through events (SHD-07).
- **BR-2 Code format.** A code is the prefix T (proposed, registered among BOT-01's code prefixes; OQ-2), six random characters from PUB-03 BR-21's alphabet (3, 4, 6, 7, 9, A, C, E, H, K, M, P, T, X) and one check character from the same alphabet: the positions of the six characters in that list (0 to 13), multiplied by the weights 1 to 6 and summed, modulo 14, give the position of the check character in the same list. It is shown as "T-K7M3PE6" and read without regard to case, spaces or hyphens, with Cyrillic look-alikes read as Latin (BOT-01 BR-28). A code whose check character fails is refused as invalid, so most single typos never land on another person's code. Codes carry no personal data, are unique across code families and are never reused.
- **BR-3 Addresses.** Each code has a short web link, a bot link that carries it as a start code (BOT-01 BR-25), and a QR code of the web link with a marker that records the method `qr`. All three open S2 or S6 and resolve against the code's status at that moment ([02 R-4]; BOT-01 BR-27).
- **BR-4 Code status.** `active`; `paused` while the holder's account is `account.suspended`, `account.banned` or `account.pending_deletion`, or while a `platform_moderator` pauses it after reports of unsolicited bulk posting (SAF-02 reason `spam`, TRS-01), with a CFG-07 code and a notice (section 9); `retired` after a reset (BR-5) or when the account becomes `account.deleted`, `account.merged` or `account.deceased`. A paused or retired code creates no referral: S2 and S6 show "Invitations are paused" without any name, and a registration completed with it records `unknown_code` (ACC-01 BR-19). Pausing and retiring never change existing referrals; any `platform_moderator` may lift a pause that a platform moderator set.
- **BR-5 Reset.** The holder may replace the code at most once per `referral.code_reset_min_days`. The old code retires at once, without grace, the new one is issued in the same operation and existing referrals are unchanged.
- **BR-6 Name on the invitation.** S2, S6 and the share texts show the referrer as DPR-08 renders them to other donors (an alias by default) or, if the referrer chooses, by the given name of ACC-01; an account without a donor profile shows the given name. A label is always shown, because the referred person must know to whom the link discloses (BR-8). The current choice is shown at the first share. Link previews in chats show only a generic Bedonor title and image, never the label.
- **BR-7 Share texts.** Fixed texts per language (LOC-03; seeded in uz-Latn, uz-Cyrl and ru, with en and Karakalpak from LOC-04), non-emotive ([00 §5.6] WR-10), carrying the label, the code and a link: Telegram shares carry the bot link, every other output the web link. They contain no phone number, no money or reward wording, no health claim and no promise about where blood goes; a referrer can edit a text only in their own messenger after sharing. The output language defaults to the interface language and can be changed per share. Invitation pages are excluded from search engines.

**Joining**

- **BR-8 Choice and opt-in.** S2 and S6 show, before any registration step, what the referrer will see (BR-24) and two actions, "Join with this invitation" and "Join without the invitation"; the S3 account card shows the same notice with "Confirm" (BR-11). Joining with it, or confirming, records the referral opt-in [00 §2.12 Opt-in] in PRV-01 (proposed purpose `referral_progress` with the PRA-01 text `consent.optin.referral_progress`; OQ-3), with text version, channel and time, and passes the code to ACC-01. Joining without it removes the code from the visit, so ACC-01 records the source the visit has without it (`organic` for a bare referral link), and BOT-01 clears a kept referral start code (proposed to BOT-01, OQ-2).
- **BR-9 Creation.** When ACC-01 creates an account (ACC-01 BR-17) from a visit that carries an `active` code and the opt-in, GRW-01 creates the referral in `referral.active` in the same operation, with the method (`web_link`, `qr`, `bot_link` or `typed_code`), the start date (the account's creation date, Asia/Tashkent) and the window (BR-14). On the web, the code of the page from which registration started counts; in the bot, the first kept code (BOT-01 BR-29). If the referral cannot be written, the account is still created and GRW-01 retries from the logged opt-in; ACC-01's source is never rewritten.
- **BR-10 New accounts only.** Only an account created through a code (or added under BR-11) can be a referred person. A signed-in visitor, or a visitor whose verified number leads to sign-in (ACC-01 BR-10), creates no referral and sees "Invitations are for people new to Bedonor" with "Donate together" (GRW-05).
- **BR-11 Late entry.** For `referral.late_code_entry_days` after its creation, an account with no referral and the acquisition source `organic` or `unknown_code` (ACC-01 BR-19) may enter one code, once, after the BR-8 notice and opt-in (S3). Accounts whose source names a request link, family invitation, guest claim, staff invitation, centre QR, promotion link, event code or regional channel cannot, so that every account has one origin. The referral starts on the day after the entry, with method `late_entry`; ACC-01's source stays as written ("written once"), and ANA-02 reads both.
- **BR-12 One referral, one level.** An account is referred at most once in its life, including after the referral ends; an account cannot refer itself; credit goes only to the direct referrer and never further up a chain. The referred person is not an `invitee` in the sense of [02 §1.3], which names holders of REQ-05 family invitations, although [00 §2.10 Referral] says "invitee" (rewording proposed, OQ-4).

**Counting**

- **BR-13 Counted donations.** A ledger record of the referred account counts toward its referral when all of these hold: [02 §7.5] admits it in the column "Tiers and donation-count badges" (verified, full, allogeneic and free, not `excluded_from_counts`, and not from a facility whose capability policy does not count recognition, so paid records stay out under the `OD-03` default and private plasma centres under the `OD-04` default, while free replacement donations count as [01 §12.4] states with `OD-02`); its collection date lies inside the window (BR-14; [02 §7.5] C-2); and the referrer did not record, correct or verify it as staff (DNR-04, DNR-08; an extension of [00 §4.7 SG-2], OQ-6). A record with the flag `bulk_claim` counts only once GMA-03's anti-gaming review admits it ([02 §7.5] C-6); a multicomponent procedure counts once (C-3); under-collected and autologous records never count.
- **BR-14 Window.** From 00:00 on the start date to 23:59 on the day before the same date `referral.qualification_window_months` months later ([01 §1.4] R-DATE-03), in Asia/Tashkent ([02 R-5]). The window is fixed when the referral is created; a parameter change applies only to referrals created afterwards.
- **BR-15 Qualification.** A referral qualifies at the first moment when two counted records lie in its window and the referred account is at `identity_level.level_1` or `identity_level.level_2` and not `identity_level.under_review` ([00 §4.2]; [02 §8.4]). Its qualifying date is the collection date of the second counted record. Without a review trigger it becomes `counted`; with one, `pending_review` (BR-18, BR-19).
- **BR-16 Recomputation.** GRW-01 recomputes a referral whenever a ledger record of the referred account is verified, reversed, corrected or moved by a merge, whenever its identity level changes, and at 00:00 after the window ends ([02 R-10]). Downward moves (`counted → active` while the window is open, `counted → expired` after it, `pending_review → active` or `→ expired`) send nothing and show "Updated on DD.MM.YYYY" on S1. Because [02 §7.5] C-2 counts by collection date, a record collected inside the window but verified after it, or an identity level reached after it, still moves an `expired` referral to `counted` or `pending_review` until the referral is archived.
- **BR-17 Same person or earlier account.** When the two accounts prove to belong to one person (a USR-02 merge in either direction, or the same PINFL or document found in identity review), or the referred account is merged with an account created before the start date, the referral moves to `cancelled` with `self_referral` or `duplicate_merged`, or from `counted` to `revoked`, by `system`. GAM-03 and open referral contests recompute; the only messages are USR-02's.
- **BR-18 Shared-device or shared-phone signal.** When SAF-03 reports that the referred account was created on a device on which the referrer's account had a session within `referral.shared_device_lookback_days`, or that the referred account's number was once bound to the referrer's account, the referral carries the flag `shared_signal`, shown to neither person. Families share phones [03 U5], so the flag alone ends nothing: the referral qualifies straight to `counted` when both counted records are centre-recorded ([02 §7.2] verification source), because the desk checked a document at each donation, and goes to `pending_review` otherwise.
- **BR-19 Velocity.** When a referral qualifies and its referrer already has at least `referral.velocity_review_count` referrals in `counted` or `pending_review` whose qualifying dates fall in the `referral.velocity_window_days` days before its own qualifying date, it goes to `pending_review` with the flag `velocity_hold`.
- **BR-20 Review.** A `pending_review` referral is an item of GMA-03's anti-gaming review queue (item type `referral`, proposed to GMA-03 and GMA-07, OQ-7), due within `referral.review_sla_working_days`; a breach escalates to `platform_admin`. The item shows the two accounts' creation dates and identity levels, the method, the triggers and SAF-03 signals, and for each counted record its verification source, collection date, recording or verifying centre and staff role; never a deferral, result, screening value or paid record. A `platform_moderator` who is neither party records "Clear" (→ `counted`, qualifying date unchanged) or "Manipulation found" (→ `cancelled`, with a CFG-07 code and a note of 10 to 500 characters), and may open a TRS-03 case and propose a sanction (USR-04).
- **BR-21 After counting.** A `platform_moderator` may move `counted → revoked` on a manipulation finding from a TRS-03 case or a report (SAF-02), with a code and a note. GAM-03 revokes badge levels whose basis no longer holds ([02 §12.1]); a completed referral contest changes only within `leaderboard_period.correction_window_days` (GMA-03, GMA-07). The referrer may lodge an appeal against the decision ([02 §13.3]); an upheld appeal returns the referral to its previous state.
- **BR-22 No money and no inducement.** No money, cash equivalent or gift reaches anyone for an invitation or for a referred person's donation; referral contest prizes are non-cash and set by GMA-07; nothing offered or shown to a referred person depends on their donating, so no one is pressed to hide a contraindication (Law 402-II Art. 4; R-BEN-01 [01 §13]; the reasoning of [00 §2.10 Incentive rule]). Offering money or gifts to people to register or donate through a code breaks the programme terms (PRA-01): the referrals concerned are cancelled or revoked with `paid_or_induced` (proposed, OQ-5) and the referrer is proposed for a sanction (USR-04, SAF-04). S1 and S2 state that Bedonor never pays for invitations or donations (SAF-01).
- **BR-23 Medical status stays invisible.** Deferrals, screening outcomes, attendances without a donation, reactions and laboratory results never change a referral's state, label or timing; an unqualified referral ends only at its window end, by stopping sharing, by a cascade or by a review decision ([02 R-12]).

**Visibility**

- **BR-24 Referrer's view.** For each referral S1 shows the label (the referred person's display name as DPR-08 renders it to other donors, otherwise "Friend N" numbered in join order, and "A friend" once `anonymised`), "Joined MM.YYYY" and one stage: "Joined" (no counted record), "1 of 2" (one), "Being checked" (`pending_review`), "Counted", "Ended" (`expired`) or "Not counted" (`cancelled`, `revoked`, with the neutral CFG-07 text). Referrals in `withdrawn`, `released` and `archived` do not appear. Never shown: donation dates, places, types or counts beyond the stage, the qualifying date, deferrals or "could not donate", blood group, next-eligible dates, region, contact data, identity level, flags or review signals. Totals: Counted; On the way (`active` and `pending_review`); Ended.
- **BR-25 Referred person's control.** S4 shows the referrer's label and what they see. "Stop sharing" works at any time without step-up: before counting the referral moves to `withdrawn` (`stopped_by_referred_person`); after counting it keeps counting and gets `anonymised` ("Remove my name"). GRW-01 sends nothing to the referred person, and nothing shown to them mentions the referrer's progress, badges, contests or prizes or asks them to donate for the referrer.
- **BR-26 No contact between the two.** GRW-01 never shows either person the other's phone number, Telegram username or any other contact data, and offers no messaging between them.
- **BR-27 Other roles.** Centre staff, hosts, organisation leads, hospital department users and regional coordinators see nothing of referrals; the "read" of `centre_coordinator` in [00 §4.6 M11] covers events and teams only ([00 §4.1] rule 10). `support_agent` sees code status and the referrals as the referrer and the referred person see them, plus method and dates (USR-06), and at the person's request stops sharing or resets a code as acting on behalf ([00 §4.7 SG-9]); support never creates a referral or records an opt-in for someone else. `platform_admin` reads referral records for administration; `platform_analyst` sees aggregates only.

**Referral contests**

- **BR-28 Contests.** A referral contest is a `leaderboard_period` [02 §12.6] that GMA-07 creates with dates, scope types (country, viloyat and, from ACC-09, organisation), counting rule and non-cash prizes; the rule is fixed when the period becomes `active` ([02 §12.6.2] invariant 6). A participant's count is the number of their `counted` referrals whose qualifying date lies between the period's start and end dates; a `referral.pending_review` referral enters when cleared while the period is `leaderboard_period.active` or `leaderboard_period.finalising`.
- **BR-29 Taking part.** "Take part" is open from `leaderboard_period.scheduled` until the end date and needs `account.active` with no sanction in force, identity level 1 ([00 §4.2]) and the leaderboard opt-in (`consent.optin.public_profile`; GMA-03 BR-1), which S5 offers to grant, alias by default (DPR-08). Referrals qualifying from the period's start count even when the referrer took part later. The participant's units (the viloyat of the DPR-01 profile region; ACC-09 organisations) are frozen when they take part; an account without a profile region competes in the country scope only. Withdrawing the opt-in removes the participant's rows (GMA-03) and ends their participation in periods not yet `leaderboard_period.completed`.
- **BR-30 Standings.** Rows, ranks, ties, the minimum-participant threshold (`leaderboard_period.min_participants_count`), cell-size suppression (`disclosure.min_cell_size_count`), hide-on-request and row content follow GMA-03 BR-1, BR-5, BR-8, BR-14, BR-16 and BR-17. Each participant sees "your place", also outside the top; `leaderboard_period.finalising` is labelled provisional and `leaderboard_period.completed` is frozen ([02 §12.6]).
- **BR-31 Prizes.** S5 shows the prizes GMA-07 set and, after `leaderboard_period.completed`, the participant's place and how GMA-07 delivers the prize. No prize goes to an account with a suspension or ban in force ([02 §15.2]), and no prize is money (BR-22).

**Messages**

- **BR-32 Referrer messages.** "Someone joined through your invitation" goes for the first new referral of the referrer's calendar day only; later joins that day appear on S1 only. "An invitation you shared now counts" goes once per referral, at its first `counted`. Both are [personal, B (promotional)] under the NTF-02 purpose "recognition", with quiet hours and the promotional cap (SHD-08; `contact_budget.promotional.max_count`), name nobody, go by bot with "Open" (BOT-02) and to the inbox (NTF-04), and never by SMS (`sms.budgeted_fallback.promotional` off, CFG-05). A platform moderator's cancellation or revocation, and a code pause by a platform moderator, send one [personal, T] notice through the NTF-01 cascade with the neutral CFG-07 text and, for decisions, the route for an appeal against a decision. Expiry, stopping sharing, cascades, recomputation and review holds send nothing.
- **BR-33 Contest messages.** For referral contests GRW-01 sends the messages of [02 §12.6]: the start to those who took part before it [personal, B], the final place to winners [personal, B] and a cancellation to participants [personal, B], on the channels of BR-32; the cascades of [02 §15] override them ([00 §5.1] MS-6).

**Switch, cascades and outputs**

- **BR-34 Programme switch.** A national CFG-06 switch for the referral programme (proposed, OQ-8) turns GRW-01 on and off. While off: S1 and its entry points are hidden, S2 and S6 show "Invitations are paused" with plain registration, late entry is closed and no referral is created; existing referrals are still recomputed, and referral contests run unless GMA-07 cancels them ([02 R-7]).
- **BR-35 Account cascades.** The cascade table of section 5.4 applies, run by the owners of the triggers ([02 §15.1] CS-8); a referral a cascade ended stays ended if the trigger is reversed ([02 §15.1] CS-4).
- **BR-36 Outputs.** `counted` referrals are the only input of GMA-01's `referral` criterion (evaluated by GAM-03), of referral contests (BR-28) and, from V2, of GRW-07's "people brought"; ANA-02 reads aggregates.

Parameters. The new parameters are proposed for [02 §16.10] (OQ-1). Until GMA-07's editor exists they are seeded configuration ([00 §2.15 Seeded configuration]) that `platform_admin` changes through a configuration release.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `referral.qualification_window_months` (proposed) | 12 | `platform_admin` in GMA-07 ([00 §4.6 M52]); new referrals only | BR-14 |
| `referral.late_code_entry_days` (proposed) | 7 after account creation | `platform_admin` in GMA-07 | BR-11 |
| `referral.code_reset_min_days` (proposed) | 30 | `platform_admin` in GMA-07 | BR-5 |
| `referral.shared_device_lookback_days` (proposed) | 90 | `platform_admin` in GMA-07, with the SAF-03 owner | BR-18 |
| `referral.velocity_review_count`, `referral.velocity_window_days` (proposed) | 10 within 30 days | `platform_admin` in GMA-07 | BR-19 |
| `referral.review_sla_working_days` (proposed) | 3 working days | `platform_admin` in GMA-07 | BR-20 |
| `referral.join_spike_alert_count` (proposed) | 50 new referrals on one code within 24 hours | `platform_admin` in GMA-07 | E-25 |
| `referral.archive_after_days` (proposed) | 730 after a referral ends; `counted` referrals are archived with the referrer's account | `platform_admin`, with PRV-04 | Section 5.4 |
| `leaderboard_period.finalising_days`, `leaderboard_period.correction_window_days` [02 §16.10] | As [02 §16.10] | Owner of `02-lifecycles` (OI-14) | BR-21, BR-30 |
| `leaderboard_period.min_participants_count`, `disclosure.min_cell_size_count` (GMA-03) | As GMA-03 | `platform_admin` under GMA-03 | BR-30 |
| `contact_budget.promotional.max_count`, `quiet_hours.start_time`, `quiet_hours.end_time`, `sms.budgeted_fallback.promotional` (CFG-05) | As CFG-05 | `platform_admin` (CFG-05, M51) | BR-32, BR-33 |
| `bot.pending_code_hours` (BOT-01) | As BOT-01 | `platform_admin` under BOT-01 | BR-9 |

| Setting (not a parameter) | V1 seed | Who can change |
|---|---|---|
| Referral programme switch (CFG-06, proposed) | On, nationally, at the V1 release | `platform_admin` (CFG-06, M51) |
| Prefix T in BOT-01's code-prefix registry | Registered with the V1 release (OQ-2) | Owner of BOT-01 |
| Share texts, S1 to S6 strings | uz-Latn, uz-Cyrl, ru; en and Karakalpak with LOC-04 | `platform_admin` (LOC-03; CFG-04 from V1) |
| CNT-01 blocks `referral-how-it-works`, `referral-tips` | Seeded with legal and medical review | `platform_admin` (CNT-01, M55) |
| CFG-07 family `referral_end` and the `report_reason` code `pattern_referral_spike` | As OQ-5 | CFG-07 owner |

## 7. Data

**Referral code** (one `active` or `paused` code per account)

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Code | Text, 8 characters plus display hyphen | Yes | BR-2; unique across code families; never reused | Pseudonymous; public when shared; holder, support, platform |
| Holder | Account reference | Yes | BR-1 | Platform |
| Status | Enum `active`, `paused`, `retired` | Yes | BR-4, BR-5 | Holder (S1), support, platform |
| Pause reason | CFG-07 code: `account_restricted`, `pending_deletion`, `bulk_posting` | When `paused` | BR-4 | Holder sees the neutral text |
| Issued at; retired at; last reset at | Date and time, Asia/Tashkent | Issued: yes | BR-5 | Holder (next reset date); audit |
| Name on the invitation | Enum `public_display` (default), `given_name` | Yes | BR-6; accounts without a donor profile: `given_name` only | Public on S2 and S6 |
| Output language | Enum `uz-Latn`, `uz-Cyrl`, `ru`; `en`, `kaa` with LOC-04 | Yes | Defaults to the interface language | Holder |

**Referral**

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Referral ID | System identifier | Yes | — | Support, platform |
| Referrer, referred account | Account references | Yes | Different accounts; one referral per referred account ever (BR-12) | Platform; each person sees the other only as BR-24 and BR-25 allow |
| Code used | Text | Yes | The code at creation or late entry | Platform |
| Method | Enum `web_link`, `qr`, `bot_link`, `typed_code`, `late_entry` | Yes | BR-9, BR-11 | Platform; aggregates |
| Opt-in record | PRV-01 log reference (text version, channel, time) | Yes | BR-8 | `compliance_officer` |
| Start date; window end date | Dates, Asia/Tashkent | Yes | BR-11, BR-14; fixed at creation | Referrer sees "Joined MM.YYYY" only |
| State | Enum of the proposed `referral` machine | Yes | Section 5.4 | — |
| Counted records | Up to two ledger references | When any | BR-13 | Platform only |
| Qualifying date | Date | When qualified | Collection date of the second counted record | Platform; contest counting |
| Flags | `shared_signal`, `velocity_hold`, `anonymised` | No | BR-18, BR-19, BR-25 | Platform only |
| Review | Triggers, reviewer, decision, CFG-07 code, note of 10 to 500 characters, times | When reviewed | BR-20, BR-21 | `platform_moderator`, `platform_admin` |
| End reason | CFG-07 `referral_end` code | On `withdrawn`, `cancelled`, `revoked`, `released` | [02 R-3] | Referrer sees the neutral text for `cancelled` and `revoked` |
| Friend number | Integer | Yes | Join order per referrer | Referrer ("Friend N") |
| Last recomputed at; updated-on date | Date and time | Yes | BR-16 | Referrer sees "Updated on DD.MM.YYYY" after a downward move |

**Referral contest participation**

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Period | `leaderboard_period` reference (GMA-07) | Yes | A referral contest | Public |
| Participant | Account reference | Yes | BR-29 checks | Public only as GMA-03 rows |
| Taken part at | Date and time | Yes | From `scheduled` until the end date | Participant |
| Frozen units | SHD-01 viloyat code; ACC-09 organisation references | Yes | Frozen at taking part | Participant; platform |
| Count, rank, place | Derived | — | BR-28, BR-30 | Participant; public rows under GMA-03 |

Reference data: PUB-03 BR-21's alphabet and BOT-01's prefix registry; SHD-01 regions; DPR-08 display names; LOC-03 strings and share texts; CNT-01 blocks; PRA-01 opt-in text, programme terms and short scam warning; CFG-05 official handles and templates; CFG-07 codes; GMA-01's `referral` series; GMA-07 contest definitions.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Code typed in lower case, with spaces or hyphens, or on a Cyrillic keyboard ("т-к7м3ре6") | Normalised and resolved (BR-2; BOT-01 BR-28) |
| E-2 | One character mistyped | The check character fails: "This code is not valid"; nothing is attributed to another person (BR-2) |
| E-3 | Code reset while a friend has the old link open | The old code is refused at account creation, ACC-01 records `unknown_code` and no referral exists; the friend may use late entry with the new code (BR-5, BR-11) |
| E-4 | Two referral codes opened in one visit or chat | Web: the page from which registration started; bot: the first kept code (BR-9) |
| E-5 | Visitor already has an account, or signs in from S2 | No referral; "Invitations are for people new to Bedonor" with "Donate together" (BR-10) |
| E-6 | Visitor under 18 | ACC-01 refuses registration (ACC-01 BR-14); no referral and no opt-in are kept |
| E-7 | Visitor in a region not yet open for donor registration | The account is created without a donor profile (ACC-01 BR-18); the referral exists and counts later donations (BR-9, BR-13) |
| E-8 | Account created from a request link or family invitation, then a referral code is typed | Refused: "You can no longer add an invitation" (BR-11) |
| E-9 | Person chose "Join without the invitation", then changes their mind | Late entry within `referral.late_code_entry_days`, source `organic` (BR-11) |
| E-10 | Late entry of a stranger's code taken from a public list | Accepted once; counts only on two counted donations; velocity review and reports guard abuse (BR-11, BR-19, BR-22) |
| E-11 | Referred person donates on the day they entered the code late | That donation does not count; the window starts the next day (BR-11) |
| E-12 | Paid plasma, a free donation at a private plasma centre, an autologous or an under-collected donation | Not counted (BR-13; `OD-03`, `OD-04` defaults) |
| E-13 | The second donation is a replacement donation for a relative's case | Counts as a free donation (BR-13; `OD-02` default) |
| E-14 | Donations made abroad or at a centre not on Bedonor, verified by certificate (DNR-08, GMA-08); a bulk claim | Count by collection date once verified; a `bulk_claim` record only after anti-gaming review (BR-13) |
| E-15 | The referrer, working as registrar or nurse, records the referred person's donation | That record does not count for this referral; a donation recorded by other staff does (BR-13; SG-2) |
| E-16 | Donation at 23:50 on the window's last day; phone set to another time zone | The Asia/Tashkent collection date decides (BR-14) |
| E-17 | The second donation, collected inside the window, is verified after it ended, or synced late from an offline session (SCH-07) | `expired → counted` (BR-16; [02 R-8]) |
| E-18 | A qualifying record is reversed | Recomputed downward without any message; badges and contests follow GAM-03 and GMA-03 (BR-16, BR-21) |
| E-19 | Two counted records, account at level 0 or under identity review | Stays `active` until level 1 is reached and the review ends (BR-15) |
| E-20 | Friend registered on the referrer's phone | `shared_signal`; counts on two centre-recorded donations, otherwise review (BR-18) |
| E-21 | Referrer registers a second account through their own code | The same PINFL leads to identity review and a merge; `cancelled` or `revoked` with `self_referral` (BR-17) |
| E-22 | The referred person already had an older account | Merge with an account older than the start date: `cancelled` or `revoked` with `duplicate_merged` (BR-17) |
| E-23 | A class of 30 students who joined through one ambassador qualify within a month after two university drives | After the tenth, the rest are held for review and cleared within the SLA (BR-19, BR-20) |
| E-24 | Referrer pays people to register and donate | Report or TRS-03 finding; referrals cancelled or revoked with `paid_or_induced`; sanction proposed (BR-22) |
| E-25 | Code posted in many Telegram groups; spam reports, or `referral.join_spike_alert_count` joins within 24 hours | A TRS-01 item (`pattern_referral_spike` or the reports); a platform moderator may pause the code with a T notice; existing referrals unchanged (BR-4) |
| E-26 | Referred person deferred at screening, permanently deferred or ill after donating | Nothing changes or shows; an unqualified referral ends at its window end (BR-23) |
| E-27 | "Stop sharing" committed at the same moment as qualification | First committed wins ([02 R-4]): `withdrawn`, or `counted` with `anonymised` (BR-25) |
| E-28 | Referrer suspended or banned | Code paused; referrals unchanged; contest rows hidden; no prize while in force (BR-31, BR-35) |
| E-29 | Referrer deletes the account, or dies (V1) | Code retired; open referrals `released` without messages; S4 of the referred persons no longer shows the link (BR-35) |
| E-30 | Referred person deletes the account, or dies (V1) | Open referral `released`; a counted one stays counted as "A friend"; no message (BR-35) |
| E-31 | Referral qualified inside a contest period but verified after the period reached `leaderboard_period.completed` | Not in the frozen standings; counts on S1 and for badges ([02 §12.6]; BR-28) |
| E-32 | Participant moves to another viloyat during a contest | The unit frozen at taking part stays (BR-29) |
| E-33 | Participant withdraws the leaderboard opt-in | Rows removed; participation in open periods ends (BR-29) |
| E-34 | Programme switched off while a friend is registering | At account creation the code is not attributable: `unknown_code`, no referral (BR-34) |
| E-35 | Referrer reads uz-Latn, the friend reads Russian | Output-language picker; S2 renders in the visitor's language (BR-7; section 11) |
| E-36 | Link opened in a desktop browser without Telegram | S2 web registration works (BR-3) |
| E-37 | Referrer's account merged into another account of the same person | Merged code retired; referrals move to the surviving account (BR-35) |
| E-38 | Connection lost after "Join with this invitation" | ACC-01 resumes in the same browser or chat within its registration window, with the code and the opt-in (BR-8, BR-9) |
| E-39 | "Open" pressed on an old message after the referral ended | S1 opens with the current state ([02 R-4]) |
| E-40 | Referral record cannot be written at account creation | Account created; GRW-01 retries from the logged opt-in; ACC-01's source unchanged (BR-9) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** The code is eight characters that can be said aloud, written down or shown as a saved QR card without a connection; joining needs a connection (ACC-01); qualifying donations at the desk need nothing from either person, as counting runs later.
- **OL-2 No smartphone.** A person without a smartphone cannot open a link and is served at the desk as anyone (DNR-01); a referral attaches only to an account the person creates, possibly with a relative's help within the late-entry period; dependant profiles (DPR-09) are not accounts and cannot be referred (BR-1, BR-12).
- **OL-3 Shared phone.** Messages name nobody (BR-32); S1 shows labels and stages only; S4 lets the referred person stop sharing; a relative registering on the referrer's phone raises BR-18 without blocking anything; sign-in and the PIN lock follow ACC-05.
- **OL-4 Low literacy.** "Share in Telegram" and the QR avoid typing; one action per screen; icons with words; the code alphabet avoids confusable characters; plain-language variants from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru, with Karakalpak and donor English from LOC-04 (V1); the output-language picker; the code reads the same on Latin and Cyrillic keyboards.
- **OL-6 Data cost.** S2 and S6 load no maps or photos, only the small Bedonor logo; the QR is a small image; the bot path is text only; low-bandwidth mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Someone joined | First `→ referral.active` of the referrer's calendar day | Referrer | `personal` | B (promotional) | Bot with "Open" (BOT-02); inbox (NTF-04); never SMS | No name; later joins that day on S1 only; NTF-02 purpose "recognition" (BR-32) |
| An invitation counts | First `→ referral.counted` of a referral | Referrer | `personal` | B (promotional) | As above | No name; never repeated after a recomputation (BR-32) |
| Invitation not counted | `→ cancelled` or `counted → revoked` by a `platform_moderator` | Referrer | `personal` | T | NTF-01 cascade: bot, inbox, SMS fallback in GSM-7 Latin | Neutral CFG-07 text and the route for an appeal against a decision (BR-21, BR-32) |
| Invitation link paused | A `platform_moderator` pauses the code (BR-4) | Referrer | `personal` | T | As above | Reason text; how to reset the code or contact support |
| Referral contest started | `leaderboard_period: scheduled → active` | Participants who took part before the start | `personal` | B (promotional) | Bot, inbox; never SMS | [02 §12.6] (BR-33) |
| Final place | `leaderboard_period: finalising → completed` | Winners | `personal` | B (promotional) | Bot, inbox; never SMS | Place and how GMA-07 delivers the prize (BR-31, BR-33) |
| Referral contest cancelled | `→ leaderboard_period.cancelled` | Participants | `personal` | B (promotional) | Bot, inbox; never SMS | Neutral CFG-07 text (BR-33) |

GRW-01 sends nothing to referred people (BR-25). Every template is written for NTF-03 in the recipient's language and script, non-emotive, with the official-handle footer on bot messages ([00 §5.1] MS-1 to MS-8); messages go only to verified destinations (MS-5); quiet hours and caps may delay or drop budgeted messages (MS-8); the suspension, deletion and death cascades override them (MS-6). Sharing itself is the person's own action in Telegram or another app; Bedonor sends no invitation on anyone's behalf.

- **Calls:** ACC-01 (source and registration), BOT-01 (start codes, prefix, preview), BOT-02, BOT-04, SHD-05 and [02 §7.5] (counted records), ACC-03 (identity level), SAF-03 (device and phone signals), USR-02 (merges), DPR-01 (profile region), DPR-08 (labels, alias), PRV-01 (opt-ins), PRA-01 (texts, scam warning), GAM-03, GMA-01, GMA-03 (review queue and list rules), GMA-07 (referral contests and prizes), NTF-01 to NTF-04, SHD-08, CFG-05, CFG-06, CFG-07, CNT-01, LOC-01 to LOC-04, PRV-03, TRS-01, TRS-03, USR-04, GRW-05 (link only).
- **Called by:** GAM-03 (referral criterion), GMA-07 (counts, review, contests), GMA-03 (review items), USR-06 (support view and actions), ACC-06, USR-02, USR-04 and USR-09 (cascades), BOT-01 (routing of referral codes), DPR-02 and LCY-01 (entry cards), ANA-02 (aggregates); from V2 GRW-07.

## 10. Permissions and privacy

- **Who may do what.** As section 3 and [00 §4.6 M11]: guests read S2, S3 and S6; any account holder refers and manages their own code, referrals and contest participation; the referred person controls the link under [00 §4.1] rule 9; `platform_moderator` decides reviews, cancellations, revocations and code pauses (M53, M44, M46); `platform_admin` runs the switch and, through GMA-07, the parameters and contests (M51, M52); `support_agent` acts only at the person's request and on the record (M42; SG-9); `compliance_officer` owns the texts (M56); centre, regional, hospital and organisation roles have nothing (BR-27). A platform moderator who is either party, or the referrer's or referred person's relative as they declare it, does not decide the item (SG-2).
- **Personal data.** The referrer's label on public pages (alias or given name, by their choice); the link between two accounts; the referred person's stage (none, one or two counted donations), which is ordinary personal data about recognition, as donation counts are in GMA-03; the method, dates and opt-in record; SAF-03 device and phone signals as security data. GRW-01 reads the ledger only through the admission rules of [02 §7.5] and never reads or shows health data: no blood group, deferral, screening value, reaction or result ([00 §2.12 Health data]).
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Referrer's code, settings, share events | The referrer's ordinary-data consent and the programme terms (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01, PRA-01) | Platform operator (`OD-14` default) | None; a share through Telegram is the person's own act |
| Referrer's label on S2, S6 and share texts | The referrer's choice under BR-6, within the same consent | Platform operator | None |
| Link and stage shown to the referrer | The referred person's referral opt-in, given on S2, S3 or S6 and withdrawn by "Stop sharing" (ZRU-547 Art. 21; proposed PRV-01 purpose, OQ-3) | Platform operator | None |
| Counting from the ledger | The recognition purpose of the ordinary-data consent; recognition is operated by the platform under `OD-14` | Platform operator | None |
| Fraud signals and review items | The programme terms and the operator's duty to protect the programme; article to be named by legal in the PRV-04 register (unverified) | Platform operator | None |
| Contest rows | The leaderboard opt-in (PRV-01; GMA-03 BR-1) and DPR-08 toggles | Platform operator | None |

- **Transfers.** Whether showing the stage to the referrer is a transfer to a third party that needs the notice of ZRU-547 Art. 31 is for legal to confirm (OQ-3); until then the S2 notice and S4 serve as the notice. Nothing leaves the platform: no partner, centre or organisation receives referral data.
- **Retention** (PRV-04 schedule). Ended referrals are archived `referral.archive_after_days` after they end; counted referrals stay while the referrer's account exists and are archived with it; a deleted or deceased referred person's counted referral is kept only as "A friend" with the link removed (BR-25, BR-35); retired codes are kept as bare strings so that they are never reused; review records follow their referral, and manipulation findings are kept as fraud-prevention data with sanctions under PRV-04 ([02 §15.2]).
- **Audit** (PRV-03; [02 R-2]): code issued, reset, paused, lifted and retired; referral created (method, opt-in reference) and late entries; "Stop sharing" and "Remove my name"; every state change with actor, role, channel and code; review items opened and decided, and each platform moderator's view of an item, since it links two accounts; support actions on behalf (SG-9); contest participation and opt-in prompts; programme switch changes.

## 11. Localization and regional notes

- Codes use PUB-03 BR-21's alphabet of characters that look alike in Latin and Cyrillic, so a code can be typed on either keyboard, read aloud or copied from a poster; the prefix T reads the same in both scripts.
- Share texts are written per language and chosen per share (uz-Latn by default, uz-Cyrl, ru; en and Karakalpak with LOC-04); S2 and S6 render in the visitor's language from the browser or Telegram ("uz" maps to uz-Latn, [03 §8]) with the language picker, never in the referrer's language by default.
- Aliases appear as written; given names in the viewer's script where DPR-01 holds both forms (LOC-02), otherwise as typed [03 §8]; messages and screens use the given name only, never the full name order of documents.
- Dates are DD.MM.YYYY; "Joined MM.YYYY" uses the month and year only; windows, contest dates and "today" are Asia/Tashkent [03 §9].
- Contest scopes use SHD-01 region names in the viewer's language and script [03 §3]; mahalla and district scopes are not offered for referral contests, so small groups are not exposed (GMA-03).
- Word of mouth through mahalla, university, workplace and family chats on Telegram is the main channel [03 §6], [03 §13]; stories on Instagram come with GRW-08.
- The alias by default and the absence of any contact channel respect people, many of them women, who prefer contact through family [03 §13] ([03 U15]).
- No money, gifts for donating or claims about donating while fasting: copy follows the non-cash approach of PP-348 and the cultural notes on paid donation and Ramadan [03 §1], [03 §13].

## 12. Analytics and success metrics

Events (no names, phone numbers or codes in payloads): `referral_page_opened`; `referral_shared` (output: Telegram, link, text, QR shown, QR card; language); `referral_landing_viewed` (channel, code status: valid, invalid, paused, retired; method); `referral_join_choice` (with, without); `referral_created` (method); `referral_late_entry` (result); `referral_stage` (none to one, one to two; days since start); `referral_review` (trigger, outcome, working days); `referral_ended` (state, CFG-07 code); `referral_stop_sharing` (before or after counting); `referral_code_reset`; `referral_code_paused` (reason); `referral_contest_taken_part`; `referral_contest_viewed`.

KPIs: G-1 to G-6; share-to-join conversion per output and language; the share of joins choosing "Join without the invitation" (above 30% means the notice deters and needs testing); join to first counted donation within 6 months; median days from join to `counted`; regular-donor status of counted referred people at 12 months against other new donors (GAM-07); review items per 100 counted referrals and the share cleared (above 90% means the triggers are too wide); stop-sharing rate below 5%; code pauses for bulk posting per 1,000 codes; contest participation among active referrers. ANA-02 applies `disclosure.min_cell_size_count` to every breakdown.

## 13. Acceptance criteria

1. **AC-1 (BR-1)** Given an `account.active` account without a donor profile, when its holder opens S1, then a code is issued; given a dependant profile (DPR-09), then no code exists and S1 is not offered for it.
2. **AC-2 (BR-2; E-1, E-2)** Given the issued code "T-K7M3PE6", when "t k7m3pe6" or "Т-К7М3РЕ6" in Cyrillic is typed, then S2 or S6 opens for it; when "T-K7M3PA6" is typed, then "This code is not valid" is shown and no referrer is named.
3. **AC-3 (BR-3; E-36)** Given a code, when its QR is scanned, then S2 opens and a registration from it records the method `qr`; when its bot link is opened, then S6 opens; when its web link is opened in a desktop browser, then S2 offers web registration.
4. **AC-4 (BR-4)** Given a referrer whose account is `account.suspended`, when their link is opened, then S2 shows "Invitations are paused" without a name, a registration completed from it records `unknown_code`, no referral is created, and the referrer's existing referrals are unchanged.
5. **AC-5 (BR-5; E-3)** Given a reset on 01.03.2027 with `referral.code_reset_min_days` at its default, then the old code is refused at once, existing referrals are unchanged, and the next reset is offered from 31.03.2027.
6. **AC-6 (BR-6)** Given a referrer with a donor profile and the default setting, then S2 and S6 show their DPR-08 display name and a chat link preview shows no name; after they choose `given_name`, then S2 shows the given name.
7. **AC-7 (BR-7; E-35)** Given a referrer with interface uz-Latn who picks ru for a share, then "Copy text" yields the Russian text with the web link, "Share in Telegram" carries the bot link, and neither text contains a phone number, money or reward wording; S2 opened by a visitor whose browser is Russian renders in Russian; S2 is excluded from search engines.
8. **AC-8 (BR-8)** Given S2, when the visitor taps "Join without the invitation" and registers on the web, then ACC-01 records `organic`, no referral exists and no opt-in is logged; when they tap "Join with this invitation" and register, then PRV-01 holds the referral opt-in with text version, channel and time.
9. **AC-9 (BR-9)** Given "Join with this invitation" and a registration completed on 10.03.2027, then the account and a `referral.active` with start date 10.03.2027 and window end 09.03.2028 result from one operation, and the referrer's S1 lists the person with "Joined 03.2027".
10. **AC-10 (BR-9; E-4)** Given a web visitor who opened code A and then code B and started registration from B's page, then the referral credits B's holder; given a chat that opened code A and then code B before registering in the bot, then it credits A's holder.
11. **AC-11 (BR-10; E-5)** Given a visitor whose verified number already has an account, when they verify it from S2, then they are signed in, no referral is created and S2 shows "Invitations are for people new to Bedonor" with "Donate together".
12. **AC-12 (BR-11; E-9, E-10, E-11)** Given an account created on 10.03.2027 with source `organic`, when its holder enters a valid code on 15.03.2027 and confirms the notice, then a `referral.active` with method `late_entry` starts on 16.03.2027, ACC-01's source stays `organic`, a donation collected on 15.03.2027 does not count, and a second code is refused; for another account created on 10.03.2027 that entered no code, "Were you invited?" is no longer offered on 18.03.2027.
13. **AC-13 (BR-11; E-8)** Given an account whose source is `family_invitation`, then "Were you invited?" is never offered and a typed code is refused with "You can no longer add an invitation".
14. **AC-14 (BR-12)** Given an account whose referral ended `withdrawn`, when it enters another code, then the code is refused; given a referred person who refers someone else, then that referral credits only them and nothing reaches their own referrer.
15. **AC-15 (BR-13; E-12)** Given a referred person whose records in the window are a paid plasma donation, an under-collected whole-blood donation, an autologous donation and a free donation at a facility CTR-05 excludes from recognition, then the stage stays "Joined".
16. **AC-16 (BR-13; E-13, E-14)** Given a free replacement donation and a free donation abroad verified by GMA-08, both inside the window, then the referral qualifies (level 1 assumed); given a record carrying `bulk_claim`, then it counts only after GMA-03 admits it.
17. **AC-17 (BR-13; E-15)** Given that the referrer, as `centre_nurse`, recorded the referred person's first donation, then that record does not count for this referral, and "1 of 2" appears only after a donation recorded by other staff.
18. **AC-18 (BR-14; E-16)** Given a window ending 09.03.2028, then a donation collected at 23:50 on 09.03.2028 Asia/Tashkent counts and one collected on 10.03.2028 does not, whatever the time zone of any device.
19. **AC-19 (BR-15; E-19)** Given two counted records and the referred account at `identity_level.level_0`, then the referral stays `active`; when a PINFL raises it to `level_1`, then it becomes `counted` with the collection date of the second record as qualifying date; while the account is `identity_level.under_review`, it does not qualify.
20. **AC-20 (BR-16; E-17)** Given an `expired` referral and a certificate-verified record collected inside its window and verified after the window ended, then the referral becomes `counted` and the referrer receives "An invitation you shared now counts" once.
21. **AC-21 (BR-16; E-18)** Given a `counted` referral whose qualifying record is reversed while the window is open, then it becomes `active` at "1 of 2", no message is sent and S1 shows "Updated on DD.MM.YYYY"; the same reversal after the window ended makes it `expired`.
22. **AC-22 (BR-17; E-21)** Given a referrer who adds the PINFL held by the referred account, when USR-02 merges the two accounts, then the referral becomes `cancelled` with `self_referral`, or `revoked` if it was `counted`, and GAM-03 and open referral contests recompute without any GRW-01 message.
23. **AC-23 (BR-17; E-22)** Given a referred account merged with that person's account created in 2026, before the referral's start date, then the referral becomes `cancelled` (or `revoked`) with `duplicate_merged`.
24. **AC-24 (BR-18; E-20)** Given a referral with `shared_signal`, when both counted records are centre-recorded, then it becomes `counted`; when one is certificate-verified, then it becomes `pending_review`; neither person ever sees the flag.
25. **AC-25 (BR-19; E-23)** Given `referral.velocity_review_count` and `referral.velocity_window_days` at their defaults and ten of a referrer's referrals in `counted` with qualifying dates between 01.10.2027 and 20.10.2027, when another qualifies with the qualifying date 25.10.2027, then it goes to `pending_review` with `velocity_hold`; one qualifying on 30.11.2027, with fewer than ten in the 30 days before, becomes `counted`.
26. **AC-26 (BR-20)** Given a review item, then it shows no deferral, result, screening value or paid record; a platform moderator who is a party cannot decide it; "Clear" gives `counted` with the original qualifying date; "Manipulation found" needs a CFG-07 code and a note of 10 to 500 characters; an item older than `referral.review_sla_working_days` escalates to `platform_admin`.
27. **AC-27 (BR-21)** Given a `counted` referral revoked by a platform moderator after a TRS-03 finding, then GAM-03 revokes the badge level that relied on it, the referrer gets one [personal, T] notice with the neutral text and the route for an appeal against a decision, and an upheld appeal returns the referral to `counted`.
28. **AC-28 (BR-22; E-24)** Given a confirmed report that a referrer paid people to register and donate, then the referrals concerned are `cancelled` or `revoked` with `paid_or_induced` and a sanction proposal reaches USR-04; S1 and S2 always state that Bedonor never pays for invitations or donations.
29. **AC-29 (BR-23; E-26)** Given a referred person deferred at screening and later permanently deferred, then the referral's stage, label and dates on S1 do not change, and an unqualified referral ends only at its window end.
30. **AC-30 (BR-24)** Given any referral, then S1 shows no donation date, place, type, qualifying date, deferral, blood group, next-eligible date, region, contact data, identity level or flag; `withdrawn` and `released` referrals are absent; the totals read Counted, On the way and Ended.
31. **AC-31 (BR-25; E-27)** Given a referred person who taps "Stop sharing" before counting, then the referral is `withdrawn` and leaves S1; after counting it stays counted and S1 shows "A friend"; in both cases neither person receives a message.
32. **AC-32 (BR-25)** Given any referred person, then no GRW-01 message reaches them and S4 does not mention the referrer's progress, badges, contests or prizes.
33. **AC-33 (BR-26)** Given the screens of either person, then none shows the other's phone number or Telegram username or offers a way to message them.
34. **AC-34 (BR-27)** Given a `centre_coordinator`, `centre_registrar` or `org_lead`, then no screen of theirs shows a referral; given a `support_agent` who stops sharing at a referred person's request, then the action is recorded as acting on behalf with the reason.
35. **AC-35 (BR-28; E-31)** Given a referral contest from 01.06.2027 to 31.08.2027 and a participant's referrals qualifying on 31.08.2027 and 01.09.2027, then only the first counts; a referral whose qualifying record dated 20.08.2027 is verified after the period reaches `leaderboard_period.completed` changes S1 and badge progress but not the final standings.
36. **AC-36 (BR-29; E-32)** Given a referrer at level 0 without the leaderboard opt-in, when they tap "Take part", then S5 asks for the opt-in and a PINFL and records participation only after both; referrals qualifying since the period's start count; a later change of profile region does not change their viloyat in that period.
37. **AC-37 (BR-29; E-33)** Given a participant who withdraws the leaderboard opt-in during `leaderboard_period.active`, then their rows leave the lists and their participation in that period ends.
38. **AC-38 (BR-30)** Given a viloyat view with fewer participants than `leaderboard_period.min_participants_count`, then viewers read "Not enough people take part here yet" and each participant there sees only their own count and place.
39. **AC-39 (BR-31; E-28)** Given a winner whose suspension is in force when the period becomes `leaderboard_period.completed`, then their row is hidden and no prize is delivered while the suspension lasts.
40. **AC-40 (BR-32)** Given three referrals of one referrer created on one day, then one "Someone joined" message is sent, without a name, by bot and to the inbox and never by SMS; the other two appear only on S1; with the promotional cap exhausted the message is delayed or dropped as SHD-08 sets; expiry, stopping sharing and recomputation send nothing.
41. **AC-41 (BR-33)** Given a referral contest that becomes `leaderboard_period.active`, then participants who took part during `leaderboard_period.scheduled` receive one start message [personal, B]; at `leaderboard_period.completed`, winners receive their place.
42. **AC-42 (BR-34; E-34)** Given the programme switch off, then S1 is hidden, S2 shows "Invitations are paused", late entry is closed, a registration completed with a code records `unknown_code` and creates no referral, and existing referrals still qualify when donations are recorded.
43. **AC-43 (BR-35; E-29, E-30)** Given a referrer whose deletion is executed, then their code is retired, their `active` referrals become `released` without messages and the referred persons' S4 no longer shows the link; given a referred person reported deceased (V1), then an `active` referral becomes `released` and a `counted` one stays counted as "A friend".
44. **AC-44 (BR-35; E-37)** Given a referrer whose account is merged into another account of theirs, then the merged account's code is retired and its referrals move to the surviving account.
45. **AC-45 (BR-36)** Given GMA-01's `referral` series, then a holder's progress equals the number of their `counted` referrals and never includes `pending_review` ones.
46. **AC-46 (E-25)** Given `referral.join_spike_alert_count` new referrals on one code within 24 hours, then a TRS-01 item with `pattern_referral_spike` opens and nothing is blocked; when a platform moderator pauses the code, the holder receives one [personal, T] notice.
47. **AC-47 (E-6, E-7)** Given a visitor under 18, then ACC-01 refuses registration and no referral or opt-in is kept; given a visitor in a region where donor registration is not open, then the account and the referral exist and the referral counts later donations.
48. **AC-48 (E-38, E-39, E-40)** Given a dropped connection after "Join with this invitation", when the visitor returns within ACC-01's registration window in the same browser, then registration resumes with the code and the opt-in; given an "Open" button on an old message for a referral since withdrawn, then S1 opens without it; given a failed write of the referral at account creation, then the account exists and the referral appears after a retry, with ACC-01's source unchanged.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Add the proposed `referral` machine as [02 §12.7], its parameters to [02 §16.10] and the cascade row of section 5.4 to [02 §15.2]? | Adopt as proposed | Lead product manager (owner of `02-lifecycles`) |
| OQ-2 | Register the prefix T and the check character in BOT-01's code registry; make S6 BOT-01's referral preview; clear a kept referral start code on "Join without the invitation" | Yes, as BR-2, BR-8 and S6 describe | Lead product manager with the BOT-01 author |
| OQ-3 | Add `referral_progress` to the PRV-01 opt-in purposes with the PRA-01 text `consent.optin.referral_progress`; is showing the stage to the referrer a transfer to a third party needing the ZRU-547 Art. 31 notice? | Opt-in purpose; the S2 notice and S4 serve as the notice | Legal with the `compliance_officer` |
| OQ-4 | Reword [00 §2.10 Referral] from "the invitee's second confirmed donation" to "the referred person's second counted donation", and add the rows Referrer, Referred person, Referral code and Referral contest | Yes, since [02 §1.3] reserves `invitee` for REQ-05 | Lead product manager (owner of `00-glossary-and-roles`) |
| OQ-5 | CFG-07 family `referral_end`, bound to `referral: → withdrawn, cancelled, revoked, released` and code pauses: per `stopped_by_referred_person`; dup `self_referral`; frd `paid_or_induced` (i), `anti_gaming_finding` (i); cnd `bulk_posting`; err `created_in_error`; sys `account_restricted`, `pending_deletion`, `account_closed`, `account_cascade`, `duplicate_merged`; plus `pattern_referral_spike` (i) in `report_reason` | Accept as listed | CFG-07 owner |
| OQ-6 | Extend [00 §4.7 SG-2]: a staff member's own recording, correction or verification of a donation never counts toward their own referral | Yes | ACC-07 author |
| OQ-7 | Referral items in GMA-03's anti-gaming queue (fields of BR-20) and their administration in GMA-07 | One queue in GMA-03; GMA-07 owns referral settings and contests | GMA-03 and GMA-07 authors |
| OQ-8 | A national CFG-06 switch for the referral programme, or regional switches too? | National only: the referred person's region is unknown before registration | CFG-06 author |
| OQ-9 | Should request, event and team share links also carry the sharer's referral code? | No at V1; ACC-01 keeps one source per account; review with ANA-02 data | Product |
| OQ-10 | Window of 12 months and late entry of 7 days | As proposed; review after six months of ANA-02 data | Product |
| OQ-11 | Show the stage "1 of 2", or only "Joined" and "Counted"? | Show it under the opt-in: support from a friend predicts a first-timer's return (research: gamification §4.3) | Product with the `compliance_officer` |
| OQ-12 | May staff of a centre take part in referral contests whose scope covers their own centre? | Yes, with BR-13's exclusion of their own entries; GMA-07 may exclude staff per contest | GMA-07 author |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Free replacement donations count toward referrals (BR-13) | They are free donations and count; flagged for review | Ministry / RBTC | BR-13 reads the tier column of [02 §7.5]; a decision is applied by recomputation (BR-16) |
| `OD-03` | Paid donations never count (BR-13) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | The `paid` flag stays on every record ([02 §7.5] C-7) |
| `OD-04` | Donations at private plasma centres do not count (BR-13) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 capability policy read through [02 §7.5] |
| `OD-14` | The platform operates referral data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Register of processing (PRV-04) |
| PR-1 [00 §6.2] | Identity level 1 to qualify a referral and to take part in a contest (BR-15, BR-29) | Level 1 gates | ACC-03, ACC-07 | The level is read, never set, by GRW-01 |
| [02 §17 OI-14] | Leaderboard period timers used by referral contests | [02 §16.10] values | GAM-02 to GAM-07, GMA-01 to GMA-04 | Parameters |
| [03 U5] | Shared phones and reissued numbers | A signal, never a refusal (BR-18) | Product | `referral.shared_device_lookback_days` |
| [03 U15] | Family and gender contact preferences | Alias by default; no contact channel (BR-6, BR-26) | Product | Setting of BR-6 |
