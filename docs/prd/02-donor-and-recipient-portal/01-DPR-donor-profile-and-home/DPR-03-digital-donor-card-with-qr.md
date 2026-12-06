# DPR-03 — Digital donor card with QR

| Field | Value |
|---|---|
| Feature ID | DPR-03 |
| Portal | Donor and Recipient Portal (DON) |
| Area | Donor Profile and Home (DPR) |
| Priority | MVP (Apple and Google Wallet passes V1) |
| Status | Draft |
| Depends on | DPR-01, ACC-03 |
| Related | Built on it: DNR-01; from V1 APT-05, APT-08. Read the card or the donor number: DNR-09, ONB-06, USR-01, USR-02, RPT-05; from V1 DRV-07, RPT-03, SCH-06, SCH-07, BOT-03, DPR-09. Uses: PRV-01, PRA-01, ACC-05, ACC-06, PRV-02, PRV-03, LOC-01, LOC-02, SHD-03, DPR-02, DPR-05, NTF-01, NTF-03, CFG-06, BOT-01, BOT-04, APT-02, APT-04, APT-07, RSP-03, DNR-03, DPR-08, PUB-10, SAF-01, PUB-01, USR-04, USR-06; from V1 USR-09, OPS-01, PRA-02, PRA-04, PRA-06, TRS-03 |

## 1. Summary

DPR-03 gives every donor a permanent donor number [00 §2.6 Donor number] and an opt-in digital donor card [00 §2.6 Donor card]: a screen on the web portal and in the Telegram mini app, a printable card and, from V1, an Apple or Google Wallet pass. Each carries a QR code that staff of any connected centre [00 §2.7 Connected centre] scan at check-in (DNR-01) to open the right record in one step. The code holds the donor number, the legal name, date of birth and sex, the identity level [00 §2.13 Identity level] and ABO, RhD and Kell with their confirmation levels [01 §8.4]. It is signed, so readers detect forgery, and staff read it without a connection, which matters at regional stations and mobile sessions that work on unstable networks and paper registers ([03 §2]; [00 §5.3] DP-3). Only staff readers can read it: the holder, a relative on a shared phone or anyone who photographs the card sees a name, a number and a neutral page, never a blood group the holder has not yet been shown (DPR-01 BR-20, BR-36). Activation records the holder's consent and turning the card off deletes it. The card speeds identification but never replaces the identity document, which decides identity at every visit (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12); a donor without a phone or card is found by document, PINFL, phone or name and date of birth. It serves first-time and regular donors [00 P1, P2] and the registrars and physicians who identify them [00 P6, P7]. Reference platforms: the DRK digital Blutspendeausweis (QR with group, Rh and Kell for poor connectivity, activated by consent, deleted when consent is revoked, Wallet), the Japanese Red Cross app barcode with a name-plus-date-of-birth fallback, the American Red Cross card with Donor ID, blood group and Wallet (used there instead of photo ID, which Bedonor does not copy) and the NHS Give Blood in-app donor card.

## 2. Goals and non-goals

**Goals**
- G1: At centres live for three months, at least 60% of check-ins of donors holding an active card are identified by a card read (DNR-01 records the identification method).
- G2: Median time from scan to candidate record at most 3 seconds online and 2 seconds offline; unreadable scans below 2% of attempts.
- G3: Zero PINFLs, document numbers, phone numbers, deferral, eligibility or consent content in any issued code (automated check of every version); zero blood groups on any copy without the holder's print choice.
- G4: At least 50% of complete profiles with a booking or walk-in intent hold an active card before that visit.
- G5: Zero check-ins or donations refused for lack of a card ([02 §15.1] CS-6).
- G6: A revoked card reads "not valid" at every online read after the revocation, and (V1) wallet passes stop within `donor_card.wallet_update_max_minutes`.

**Non-goals** (owner in brackets): the desk lookup, document check, check-in and walk-in records (DNR-01); the staff donor record (DNR-09); PINFL, documents and identity levels (ACC-03; ACC-04 from V1); profile fields, group values and levels, conflicts and first disclosure (DPR-01); the group reveal and blood-group certificate (DPR-05); documents with a verification code, which the card is not (PUB-10, DNR-06; DPR-06 from V1); the statutory donor account card and the Donor guvohnomasi (RPT-05, DNR-06; Regulation 2556 Arts. 17, 40); intent, request, venue and other short codes (APT-07, REQ-04, MOD-06, PUB-03); the home questionnaire pass (APT-05, V1) and queue tickets (APT-08, SCH-06, V1); tiered physical cards as milestone items (GAM-04, V1); the public profile and share cards (DPR-08; GRW-08 from V1); consent texts and the consent log (PRA-01, PRV-01); sign-in, step-up and the PIN lock (ACC-01, ACC-05); offline recording at mobile sessions (SCH-07, V1); dependant profiles (DPR-09, V1).

## 3. Users and roles

| Role | What the role does in DPR-03 | Basis |
|---|---|---|
| `donor` | Activates, views, saves, prints, replaces and turns off own card; sees own group on it within DPR-01's disclosure rules | [00 §4.6 M08] own; [00 §4.1] rule 9 |
| `family_proxy` (V1) | Shows and prints a dependant's active card; never activates, replaces or turns it off (BR-7) | [00 §4.6 M10] through `donor` |
| `centre_registrar` | Reads cards in DNR-01 at sites in scope; prints a holder's card at the desk (BR-26); from V1 records a dependant's signed card form (BR-7) | [00 §4.6 M14] full |
| `centre_nurse` (proposed, [00 §6.2] PR-2), `centre_physician`, `centre_admin` | Read cards through DNR-01 within PRV-02 scope | M14 read |
| `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator` | None | M14 none |
| `support_agent` | Sees the donor number and whether a card is active in USR-01; explains the self-service routes; never acts on a card | M08 none; [00 §4.6 M42] |
| `platform_admin` | Holds the CFG-06 switch and runs a mass revocation with a second `platform_admin` (BR-31); keeps `donor_card.*` by configuration release; never sees a code's content | [00 §4.6 M51]; [00 §4.7 SG-3] |
| `compliance_officer` (proposed) | Owns the card consent text (PRA-01); reads card consent entries and card reads for data-subject requests | [00 §4.6 M56, M57] |
| `system` | Allocates numbers, issues and revokes versions, resolves reads, applies account cascades | — |
| `guest`, `requester` without a donor profile, `org_lead`, `hospital_dept_user`, `event_volunteer`, `regional_coordinator`, `platform_moderator`, `super_admin`, `platform_analyst` | None; a guest sees only S6; `platform_analyst` sees aggregates only | M08, M14 none |

Personas: [00 P1], [00 P2], [00 P4], [00 P6], [00 P7], [00 P10].

## 4. User stories

1. As a first-time donor [00 P1], I want one code to show with my ID card, so that I do not spell my name or recite numbers in a queue.
2. As a first-time donor [00 P1], I want my blood group on my card once my centre has told me, so that I have something to keep.
3. As a regular donor [00 P2], I want the card to work at any connected station, also when its internet is down.
4. As a regular donor [00 P2], I want a printout and later a wallet pass, so that I need neither battery nor data.
5. As a mother who shares a phone with relatives [00 P4], I want the card not to reveal my blood group to whoever holds the phone.
6. As a registrar [00 P6], I want a scan to open the right record in seconds and to warn me when a card is old, replaced or forged, so that I check the right person's document.
7. As a physician at a mobile session without connection [00 P7], I want the scanned card to give the group and how it was confirmed, so that I can plan screening.
8. As a donor who lost a printed card, I want to replace it so that the lost copy stops working.
9. As a donor who no longer wants a card, I want to turn it off and have it deleted while I can still donate with my ID card.
10. As a support agent [00 P10], I want to see whether a caller has an active card, so that I can explain how to show, replace or turn it off.
11. Unhappy paths: an edited or forged code; a photo of someone else's card; an expired printout read offline; the card of a banned or deleted account; a code scanned by a passer-by's phone.

## 5. How it works

### 5.1 Entry points

| Entry | Opens |
|---|---|
| "My donor card" on the home screen (DPR-02) and in the profile menu, on the web and in the mini app | S2, or S1 while the card is not active |
| Any entry on an incomplete profile | DPR-01 inline completion first (DPR-01 BR-5), then S1 |
| Booking and walk-in intent confirmations (APT-02, APT-07): "At the desk, show your donor card and your ID card", or, once per planned visit while the card is not active, "Get your donor card" | S2 or S1 |
| The bot: "Open my card" on the activation notice; "Show my donor card" on APT-04 reminders and "My donor card" in BOT-01's linked menu (both proposed, OQ-7) | Handoff → mini app at S2 (BOT-04) |
| A desk scan in DNR-01 or the staff bot (ONB-06) | Staff read result (BR-21, BR-22) |
| A generic camera or QR app scanning the code | Public page S6 |
| From V1: the wallet pass; a card request to BOT-03; a proxy's dependant switcher (DPR-09) | The pass; the card image; S2 of the dependant |

### 5.2 Main flow

Activation and first use by a donor with a complete profile, on the web or in the mini app:

1. The donor opens "My donor card". S1 shows the donor number allocated at profile completion (BR-1), what the card holds, who can read it and what it is not, the PRA-01 summary of the card consent with "Read in full", and "Activate my card" or "Not now".
2. On "Activate my card" PRV-01 checks the text and records the holder's per-object consent (BR-6). In the same commit the system issues version 1 of the code (BR-9 to BR-14) from DPR-01's fields, ACC-03's level and PRV-01's health-data consent check. S2 opens and the "Card ready" notice reaches the linked chat (section 9).
3. On the day of the visit the donor opens S2, the card kept on the device (BR-35) or a saved copy, and taps the code: S3 shows it full screen, never with the group.
4. The registrar scans it in DNR-01. Online, the reader checks the signature, resolves the donor number and shows the live record with "Current card" (BR-21). The registrar compares the identity document and checks the donor in under DNR-01, ACC-03 BR-13 and DPR-01 BR-12; the read is audited (BR-24).
5. Later changes, such as a level raised at the desk, an express typing recorded under the health-data consent or a name change, issue new versions without any action by the donor (BR-13). The face shows a group only after DPR-05's reveal and behind health protection (BR-16).

### 5.3 Alternative flows

- **A1 Desk offline.** Without a connection, or with the platform unavailable, the reader checks the code locally (BR-22): names, birth date, sex, donor number, identity level and, for a version within its validity, ABO, RhD and Kell with their levels, all "as of" the issue date. The registrar checks the document as always and writes the visit and the donor number in the daily donor log (RPT-05); DNR-01 back-enters and reconciles it ([00 §5.3] DP-6, DP-7). History, plans and deferrals never come from the card.
- **A2 First visit at level 0.** The code carries `identity_level.level_0` and an unknown or self-declared group. The registrar records the PINFL from the document (ACC-03 BR-13 (a)) and staff type the group (DNR-03); once the health-data consent is signed (PRV-01), the next version carries the express-typed group, which the face shows only after DPR-05's reveal (BR-11, BR-16).
- **A3 Printed card.** The holder downloads a PDF (S4) and prints it anywhere, or asks the registrar to print it (BR-26). The number printed on it stays a lookup key after the code expires (BR-4).
- **A4 Lost phone or card.** From any signed-in device, "Replace my card" revokes every earlier version and issues a new one (BR-27); ACC-05 ends sessions on the lost phone.
- **A5 Turning off and on again.** "Turn off my card" deletes the card (BR-8); the donor number stays and the holder may activate again later.
- **A6 Health-data consent.** Signing it adds centre-recorded values to the next version; withdrawing it removes them at once (BR-30).
- **A7 Group conflict.** The code carries the lowered level and "Retyping needed"; the face keeps what DPR-01 BR-20 lets the holder see (BR-11, BR-16).
- **A8 Merge.** The survivor's card gets a new version; the merged account's card reads "Merged" online and leads to the survivor (BR-3, BR-28 (g); USR-02 BR-26).
- **A9 Account restrictions and endings.** BR-28.
- **A10 Dependant (V1).** After the dependant signs the card form at a desk, the proxy shows or prints the dependant's card; readers show "Dependant profile" (BR-7, BR-9).
- **A11 Wallet pass (V1).** "Add to Apple Wallet" or "Add to Google Wallet" on S2 (BR-32).
- **A12 Generic scan.** A phone camera or QR app reads nothing from the code and any link it offers opens S6 (BR-12, BR-34).
- **A13 No card.** The desk finds the person by document, PINFL, phone, codes or name and date of birth (BR-25).

### 5.4 States and transitions

DPR-03 owns no machine of `02-lifecycles` and adds no state or transition ([00 §5.5] RF-3). It reacts to these:

| Machine state or transition | DPR-03 behaviour |
|---|---|
| `identity_level.level_0`, `identity_level.level_1` with flag `desk_checked`, `identity_level.level_2` (V1), `identity_level.under_review` [02 §8.4] | The level travels in the code ([02 §8.4]); every change issues a version (BR-13); under review, readers warn (BR-29) |
| `account.active` (any flags), `account.locked`, `account.suspended`, `account.banned`, `account.pending_deletion`, `account.deleted`, `account.deceased` (V1), `account.merged`, `account.archived` [02 §10.1], with the cascades of [02 §15.2] | BR-28 |
| `attendance.checked_in` [02 §7.1] | DNR-01 links the read that led to it (BR-24); the card does not change |
| DPR-01 profile "Complete"; DPR-01 conflict "Open", flag "donor told", "Resolved", "Closed by correction" (feature attributes of DPR-01) | Number allocated (BR-1); code and face per BR-11, BR-16 |

Card and version statuses are feature attributes, not lifecycle machines (OQ-9):

| Status | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| Card "Not activated" | Complete profile with a donor number, no active card consent | → "Active" | `donor`; from V1 `centre_registrar` recording a dependant's signed form (BR-7) | PRV-01 consent entry; version issued; "Card ready" notice |
| Card "Active" | Card consent active; exactly one current version | → "Not activated" (turned off, BR-8); → "Paused" (`account.banned`; `account.deceased`, V1); → "Ended" (`account.deleted`, `account.merged`) | `donor`; `system` on account transitions | Every version revoked on leaving; passes voided (V1) |
| Card "Paused" | Account banned or, from V1, recorded deceased; no valid version; card screens hidden | → "Active" (ban lifted or overturned; death reported in error); → "Ended" (`account.deleted`, `account.archived`) | `system` | New version on return (BR-13) |
| Card "Ended" | Account deleted, merged or archived | None (terminal) | `system` | Number retired or resolved to the survivor (BR-3) |
| Version "Current" | The version S2, new copies and passes carry | → "Superseded"; → "Revoked" | `system` (BR-13) | — |
| Version "Superseded" | Genuine but older; online readers show the live record with "Older card" | → "Revoked" | `system` | — |
| Version "Revoked" | Turned off, replaced, paused, ended or mass-revoked; online readers show "This card cannot be used" | None (terminal) | `system` | Content not kept (BR-36) |

"Expired" is derived: a current or superseded version past its valid-until date (BR-14).

### 5.5 Screens and key UI elements

- **S1 Card introduction and consent.** "Donor card" (donor kartasi / карта донора); "Your donor number: 482 173 9056"; four lines: "Show the code with your ID card at the desk of any blood centre connected to Bedonor"; "It holds your donor number, name, date of birth and sex, how you are identified, and your blood group with how it was confirmed"; "Only centre staff can read the code, also without internet"; "It is not an identity document and does not decide whether you can donate". The PRA-01 summary of the card consent with "Read in full"; "Activate my card"; "Not now". If PRV-01 cannot check the text: "Temporarily unavailable. Try again later".
- **S2 Card.** The face of BR-15 with "Copy" next to the number and "Tap to enlarge" on the code. Below it: "Blood group: hidden" with "Show" (BR-16); "Updated DD.MM.YYYY · Valid until DD.MM.YYYY"; "Save to phone", "Print", "Replace my card", "Turn off my card", "How the card works" (help sheet); from V1 "Add to Apple Wallet" or "Add to Google Wallet". Banners: the copies notice (BR-18), "Your card stops working on DD.MM.YYYY" (pending deletion, BR-28), "Your card was renewed" (BR-31). On a day with a booking, intent or pledge visit, one line names it and links to its own screen (APT-02, APT-07, RSP-03); from V1 APT-05's pass and APT-08's ticket show here as separate panels with their own codes. Loading failure: "Could not load your card. Try again", with the kept card (BR-35) marked "Shown without internet: updated DD.MM.YYYY".
- **S3 Full-screen code.** The code as large as the screen allows, the number under it, "Turn your screen brightness up", "Close"; never the group, so the phone can be handed to staff.
- **S4 Save and print.** "Save to phone" saves a PNG of the face (BR-17). "Print" asks the language (uz-Latn, uz-Cyrl, ru; en and Karakalpak from V1), offers "Print my blood group" only under BR-17, previews and downloads an A4 PDF with the card at ID-1 size (85.60 × 53.98 mm), front and back side by side with cut and fold lines. The back reads: "Show this card and your ID card at the desk. Only blood centre staff can read the code. This card is not an identity document. If it is lost, replace it in Bedonor and this copy stops working at centres that are online", with the support route (USR-06) and the issue and valid-until dates.
- **S5 Replace and turn off.** "Replace my card?": "Copies you printed or saved and your wallet pass stop working at centres that are online. Your donor number stays." → "Replace". "Turn off your donor card?": stops (the code, every copy and pass); continues (your donor number, history and plans; centres find you by your ID card) → "Turn off". One confirmation each, no step-up.
- **S6 Public page.** "This is a Bedonor donor card. Only staff of blood centres connected to Bedonor can read its code." The official handle, the PRA-01 scam warning and a link to the home page (PUB-01); identical for every code.
- **Staff read result** (placed by DNR-01, ONB-06 and the V1 readers): one banner on the candidate record: "Current card"; "Older card: details may have changed, the current record is shown"; "Card expired on DD.MM.YYYY"; "This card cannot be used. Identify the person by the identity document"; "Merged: the surviving record is shown"; "Unknown donor number"; "Not a Bedonor card"; offline "Read without internet: details as of DD.MM.YYYY"; plus "Identity under review: check the document", "Retyping needed" beside a lowered group and, from V1, "Dependant profile".

Channel matrix ([00 §5.2]; MVP unless marked):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: open the card | Complete | Handoff → mini app ("Open my card"; OQ-7 buttons) | Complete | None | Assisted (desk print of an active card, BR-26) |
| Identification of the person | Complete (ACC-01; Login Widget, ACC-02) | Complete (linked chat) | Complete (launch data, BOT-04) | None | Assisted (identity document, DNR-01) |
| Activate (card consent) | Complete | Handoff → mini app | Complete | None | None; Assisted from V1 for dependants (signed form, BR-7) |
| Show the code at check-in | Complete (S2, S3; kept card, BR-35) | Partial: link to the card (handoff → mini app); card image in chat from V1 (BOT-03) | Complete | None | Assisted (lookup by document, PINFL, phone, codes, or name and date of birth, DNR-01) |
| See own group on the card | Complete behind health protection | None (BR-17) | Complete behind health protection | None | Assisted (in person) |
| Save, print, wallet | Complete (image, PDF; wallet from V1) | None | Complete where Telegram allows downloads; wallet from V1 | None | Assisted (desk print, BR-26) |
| Replace or turn off | Complete | Handoff → mini app | Complete | None | None (support explains, USR-06) |
| Card notices (section 9) | Partial: inbox from V1 (NTF-04) | Notify | Partial: inbox from V1 | Notify (turn-off and replacement only) | None |
| Recovery when a step fails | Complete ("Try again"; the desk lookup is unaffected) | Complete (the handoff link again) | Complete | None | Assisted (BR-25) |

## 6. Business rules

**Donor number**

- **BR-1 Allocation.** In the commit that first makes a donor profile "Complete" (DPR-01 BR-4) the system allocates one donor number to it, whether or not a card is ever activated. A dependant profile gets its own number at completion (DPR-09, V1). Centre records without an account (DNR-01 walk-in records, DNR-07 imports), accounts without a donor profile and pre-member accounts (LCY-05, V2) have none; a claimed record uses the claiming profile's number.
- **BR-2 Format.** Ten digits: a nine-digit serial whose first digit is 1 to 9, drawn at random from unused serials so that numbers reveal neither registration order nor counts, plus a check digit computed with the Luhn algorithm (ISO/IEC 7812-1). Shown in groups of three, three and four ("482 173 9056"); stored and compared without separators. Input accepts spaces, dashes and dots, reads other digit forms as 0 to 9 (as ACC-01 BR-2 does for phones) and refuses a failed check digit with "Check the number" before any lookup. Ten digits differ from every other desk key: national phone numbers have nine, PINFLs fourteen, and documents and short codes contain letters ([03 §4], [03 §5]).
- **BR-3 Permanence.** A number never changes and is never reused or reassigned: name, phone and level changes, replacement and turning the card off leave it as it is. In a merge (USR-02) the survivor keeps its number and the merged profile's number resolves online to the survivor; on deletion (ACC-06) the number is retired and resolves to nothing. It is not a medical record number [00 §2.6 Donor number].
- **BR-4 Where it appears and works.** The number appears on the holder's own screens (S1, S2, and where DPR-01 and DPR-02 place it), on the card and its copies, on staff surfaces (DNR-09 BR-8, USR-01) and in desk logs (RPT-05); never on public pages, share cards, leaderboards, requesters' or hosts' views or messages to anyone but the holder. It is an exact lookup key only on staff surfaces: the desk lookup (DNR-01, OQ-7) and the user directory (USR-01 BR-8). No public page, bot command or code family resolves it.

**Activation, consent and deletion**

- **BR-5 Preconditions.** Activation needs a complete profile (otherwise DPR-01 BR-5 completion runs first and activation resumes) and an account in `account.active`, with or without flags [02 §10.1], at any identity level including `identity_level.under_review`. It is refused in `account.suspended` and `account.banned` (activation is not among the restricted screens of [02 §15.2]) and in `account.pending_deletion` ("Cancel your deletion request first"). The switch of BR-31 can stop new activations.
- **BR-6 Card consent.** "Activate my card" records through PRV-01 a per-object consent of the holder (proposed key `consent.donor_card`; text owned by PRA-01; method tap; OQ-1) to the issue of a card whose code staff of any connected centre can read with or without a connection, and to the copies the holder makes. It adds no processing purpose: the identity content rests on the ordinary-data consent (purpose `service`) and centre-recorded group values on the health-data consent (purposes `health_record` and `cross_centre`; `OD-09` default) (PRV-01 section 7.2). No step-up is asked. A PRV-01 check returning `reconsent_needed` runs PRV-01's re-consent first; `text_unavailable` or no answer shows "Temporarily unavailable" and activates nothing (PRV-01 BR-15, BR-16).
- **BR-7 Nobody acts for another.** Only the holder activates, replaces or turns off a card; staff, support and proxies never do ([00 §4.7 SG-9]; PRV-01 BR-14). From V1 a dependant's card is activated only by the dependant's signature on the printed card consent form at a desk, recorded by a `centre_registrar` under PRV-01 BR-24 (the key then lists `paper_signature`, OQ-1); the proxy then shows and prints it, and the card follows the dependant profile's status in DPR-09.
- **BR-8 Turning off deletes the card.** "Turn off my card" (S5, one confirmation, no step-up) records the withdrawal in PRV-01 at commit, revokes every version (reason `turned_off`), voids wallet passes (V1) and returns the card to "Not activated"; the donor number stays. Bedonor keeps only what BR-36 lists. Activating again records a new consent entry and issues a new version with a new serial.

**Code and versions**

- **BR-9 Code content.** A version's code carries exactly: format version; card serial; donor number; issue date and time and valid-until date (Asia/Tashkent); surname and given name in the Latin form held by DPR-01 (DPR-01 BR-6); date of birth; sex; identity level (`level_0`, `level_1`, `level_2` from V1, `under_review`) with `desk_checked` [02 §8.4]; ABO and RhD, each with its confirmation level [01 §8.4] and the "Retyping needed" marker (DPR-01 BR-19); Kell with its level; from V1 the profile kind (own or dependant); and the platform's signature over all of it.
- **BR-10 Never in the code or on the card.** PINFL and document numbers (ACC-03 BR-25), phone numbers, address and home location, photo (DPR-01 BR-29), patronymic and previous surnames, extended antigens, deferrals or their existence, eligibility dates and donor status, consent states (PRV-01), donation history, category, tier, badges and programme memberships. Readers needing these use the live record online (DNR-09).
- **BR-11 Which group values.** The code carries the values readers use (DPR-01 BR-31): a centre-recorded ABO, RhD or Kell value only while the health-data consent covers `health_record` and `cross_centre` (PRV-01 BR-17); otherwise a self-declared ABO and RhD with the self-declared level, or "unknown"; during an open conflict the lowered level and marker of DPR-01 BR-19 ([01 §8.4] R-GRP-01). A centre value enters the code when it is recorded, before DPR-05's reveal (DPR-01 BR-36, AC-87), because the code is unreadable to the holder (BR-12).
- **BR-12 Signed and readable only by staff readers.** Every version is signed by the platform so that a reader detects any altered or forged code, with or without a connection. Its content is readable only through the staff readers of BR-20, also offline; a generic camera or QR app reads no field of it, and any link it offers opens S6. The code must be readable by the camera readers of DNR-01 and ONB-06 and by the handheld 2D scanners DNR-01 supports, whatever keyboard layout (Uzbek or Russian) the desk computer uses. How signing and protection are built is an engineering decision; changing them never changes donor numbers (BR-31).
- **BR-13 New versions.** The system issues a new version (new serial, issue date and validity) at once on: activation; a change of any BR-9 field (names, birth date, sex, level, `desk_checked`, ABO, RhD, Kell, any of their levels, the marker, or a health-data consent change that adds or removes centre values); replacement (BR-27); return from "Paused"; a merge, for the survivor (USR-02 BR-26); a mass reissue (BR-31); and when the holder opens S2 online while the current version expires within `donor_card.renewal_before_expiry_days` or has already expired. The new version makes the previous one "Superseded". An equal centre result that changes no BR-9 field issues nothing. Nobody types or edits a code.
- **BR-14 Validity.** A version is valid until 23:59 Asia/Tashkent on its issue date plus `donor_card.payload_validity_days` ([01 §1.4] R-DATE-01, R-DATE-02). Expiry stops offline readers from showing group values (BR-22) and online readers from showing "Current card"; it never blocks a check-in or a donation.

**Face, copies and display**

- **BR-15 Face.** The face on S2, saved images, printouts and wallet passes shows: "Donor card"; Bedonor and the official handle [00 §2.11 Official handle] (SAF-01); the surname and given name in the script of the card language (Latin for uz-Latn and, from V1, en; Cyrillic for uz-Cyrl and ru, as LOC-02 stores them), with the Latin form underneath when the face is Cyrillic; the donor number; the code; "Show this code and your ID card at the desk"; and the valid-until date. It never shows the PINFL, a document, a phone number, a photo, the identity level, eligibility or any status.
- **BR-16 Group on S2.** The group row opens only behind health protection (ACC-05 BR-28; catalogue entry proposed in OQ-8) and shows only what the holder's own screens may show, as the SHD-03 group chip in LOC-01 BR-18 notation: no centre value before DPR-05's reveal (DPR-01 BR-36); during an open conflict the last disclosed group until "donor told", then "Being re-checked by your centre" (DPR-01 BR-20); no centre value without the health-data consent, with PRV-01 BR-16's explanation. S3 never shows the group.
- **BR-17 Group on copies.** Saved images, the bot image (V1) and wallet passes (V1) never carry a readable group. A printout carries one only when the holder ticks "Print my blood group" on S4 behind health protection, and only for a centre-recorded value that S2 currently shows (express-typed or laboratory-confirmed; never self-declared or "Being re-checked"), with its confirmation label, the print date and "Hospitals always test blood before a transfusion".
- **BR-18 Copies belong to the holder.** Bedonor generates images and PDFs on request, keeps no copy and records only that a copy was made, of which version and whether it shows the group. After a change that leaves earlier copies with outdated names, level or group, or a withdrawal of the health-data consent, S2 shows "Copies you printed or saved before DD.MM.YYYY may show old details" until dismissed, adding "Printouts with your blood group still show it. Please destroy them" when such a printout exists and the consent was withdrawn. No message is sent.
- **BR-19 Legibility.** The code is always dark on light with a clear margin, also in dark themes and Telegram's dark mode; on print it is at least `donor_card.print_qr_min_mm` wide. A version with the longest names DPR-01 BR-7 allows must scan from a mid-range phone at default brightness and from a monochrome laser print; long names wrap and the surname is never cut.

**Reading at centres**

- **BR-20 Readers.** Only staff with [00 §4.6 M14] rights read cards, through DNR-01 at a site in their scope: `centre_registrar` to identify and check in; `centre_nurse`, `centre_physician` and `centre_admin` to read. The staff bot's QR confirmation (ONB-06) is the same audited read. From V1 the readers whose PRDs say so: DRV-07 stations (DRV-07 BR-11, blind reading), RPT-03 hand-overs (RPT-03 BR-4 `qr_card`), SCH-06 queue tickets and SCH-07 offline sessions. Each reader shows only the fields PRV-02 gives the role and its own PRD allows; a code never widens a view.
- **BR-21 Online read.** With a connection the reader checks the signature, resolves the donor number and the serial and shows one result: "Current card"; "Older card" (superseded); "Card expired"; "This card cannot be used. Identify the person by the identity document" (revoked, paused or ended, with no reason); "Merged" with the surviving record (USR-02 BR-26); "Unknown donor number"; "Not a Bedonor card" (signature fails). Wherever a record exists, DNR-01 shows the live record's data, never the code's, plus "Identity under review: check the document" for `identity_level.under_review` ([02 §8.4.1]).
- **BR-22 Offline read.** When the reading device has no connection or the platform is unavailable ([00 §5.3] DP-3), the reader checks the signature locally and shows "Read without internet: details as of DD.MM.YYYY" with names, birth date, sex, donor number and identity level and, only for a version within its validity by the reading device's Asia/Tashkent date, ABO, RhD and Kell with levels and markers. An expired version, or a device date earlier than the issue date, shows "Card expired on DD.MM.YYYY" and no group. A failed signature shows "Not a Bedonor card" and no field. The reader cannot know of later revocations: the desk writes the donor number in the daily donor log (RPT-05) and DNR-01 reconciles on back-entry ([00 §5.3] DP-6, DP-7, DP-9).
- **BR-23 Never proof, never a decision.** A read identifies a candidate; the identity document decides identity at every check-in (Regulation 2556 Art. 12; [02 §8.4.2] invariant 6), and a mismatch follows ACC-03 BR-13 and DPR-01 BR-12 whatever the card says. A group in a code never replaces typing or laboratory work, and nothing in a code decides eligibility ([02 §1.6] R-11; [00 §4.7 SG-1]). A feature may accept a card read as identification for a non-medical hand-over only where its PRD says so (RPT-03 BR-4, V1).
- **BR-24 Audit of reads.** Every read writes an audit entry (PRV-03; [00 §4.7 SG-13]): reader feature, role, centre, site, time, online or offline, card serial, result and, when DNR-01 checks the person in, the attendance. Offline reads are written when the device reconnects, with device time and the recorded-offline flag ([02 §1.6] R-8). Reads appear in per-donor access reports (OPS-01, V1) and in answers to access requests (ACC-06; PRA-02 from V1), and feed sensitive-access alerts (PRA-06, V1; [00 §4.7 SG-8]).

**Fallback and desk print**

- **BR-25 No card needed.** No card, phone or connection is ever a condition for check-in or donation ([02 §15.1] CS-6). The desk identifies the person by identity document, PINFL, document number, phone, intent or request code, the donor number from a printout, or name and date of birth in either script (DNR-01; [00 §2.6 Check-in]).
- **BR-26 Desk print.** At the holder's request a `centre_registrar` may print the "Active" card of an account holder identified on the document in DNR-01: the current version, in the language the holder chooses, never with the group, marked "Printed at CENTRE on DD.MM.YYYY". Printing needs a connection. Staff never print their own card from a staff surface ([00 §4.7 SG-2]). For a card that is "Not activated" the registrar sees "Activate your card in Bedonor first"; dependants follow BR-7 (V1).

**Lost cards, accounts and switches**

- **BR-27 Replacement.** "Replace my card" (S5, one confirmation, no step-up) revokes every version (reason `replaced`), voids passes (V1) and issues a new version under the same consent and number.
- **BR-28 Account states** ([02 §10.1], [02 §15.2]):
  - (a) `account.active` with any flags, and `account.locked`: no change.
  - (b) `account.suspended`: the card stays "Active" and visible on the restricted screens as the holder's own data; activation is refused, replacement and turning off are allowed; desks read it as usual (CS-6).
  - (c) `account.banned`: "Paused": every version revoked (reason `account_restricted`), card screens hidden; "Active" with a new version when the ban is lifted or overturned.
  - (d) `account.pending_deletion`: unchanged until execution; S2 shows the date the card stops working.
  - (e) `account.deleted`: "Ended": every version revoked (reason `account_ended`), the number retired (BR-3), passes voided.
  - (f) `account.deceased` (V1): "Paused"; "Ended" at `account.archived`; a death reported in error restores it with a new version (USR-09).
  - (g) `account.merged`: "Ended" for the merged account (reason `merged`), whose number resolves to the survivor; the survivor gets a new version (BR-13). After a reversal within `account.merge_reversal_days` [02 §16.8] the restored account gets its number back and its card returns "Not activated" ([02 §15.1] CS-4).
- **BR-29 Identity review.** Under `identity_level.under_review` the card stays usable; the code carries the level, readers show "Identity under review: check the document" (BR-21) and the face is unchanged ([02 §8.4.1]).
- **BR-30 Consent changes.** Signing the health-data consent issues a version with centre values at commit; withdrawing it issues one without them at commit and shows BR-18's banner (PRV-01 BR-20 (e)). Withdrawing the card consent is BR-8; ending the ordinary-data consent is account deletion (ACC-06).
- **BR-31 Switch and mass revocation.** A CFG-06 switch (proposed key `donor_card`, OQ-9) stops activations, copies and new passes and hides S1 to S4 platform-wide without changing any status ([02 §1.6] R-7); "Turn off my card" stays available from the profile menu, because a withdrawal is never blocked, and desks keep reading issued cards. If issued codes can no longer be trusted, a `platform_admin` revokes every version issued before a chosen time, a second `platform_admin` approving ([00 §4.7 SG-3]); every "Active" card gets a new version, shown at the next S2 open and pushed to passes (V1), and S2 shows "Your card was renewed. Copies you printed or saved before DD.MM.YYYY no longer work". No message is sent.

**Channels and the device**

- **BR-32 Wallet passes (V1).** From V1 S2 offers "Add to Apple Wallet" and "Add to Google Wallet" where the device supports them. A pass shows the BR-15 face without the group, carries the current code, updates within `donor_card.wallet_update_max_minutes` of a new version without a change notification, carries no location or time relevance (so it never surfaces on a lock screen by itself) and shows "No longer valid" once revoked. Passes are offered only after PRA-01 names the wallet providers as a processor category in a version the holder accepted (PRV-01 BR-31) and legal confirms what a pass may carry (OQ-6).
- **BR-33 Bot.** At MVP the bot reaches the card only by handoff to the mini app (BOT-04): "Open my card" on the activation notice and the buttons proposed to BOT-01 and APT-04 (OQ-7). From V1 BOT-03 may send the face as an image in the linked chat when the holder asks, never unprompted and never with the group. No other bot message carries a code.
- **BR-34 Public page.** S6 is identical for every code, valid, revoked or forged. Opening it sends no card content to Bedonor and records nothing about the card; search engines do not index it.
- **BR-35 Card kept on the device.** After an online open, the web portal and, where Telegram can open it, the mini app keep the current version on the device so that S2 and S3 open without a connection, marked "Shown without internet: updated DD.MM.YYYY", until sign-out, the end of the session or the next online check that finds the version revoked. A session marked as a shared device (ACC-05) keeps nothing. Saved images, printouts and, from V1, passes are the reliable offline copies.
- **BR-36 What Bedonor keeps.** Per version: serial, donor number, issue and valid-until dates, issue reason, status and revocation reason; the content of superseded and revoked versions is not kept. Audit entries of activations, versions, copies, desk prints, reads, revocations and passes follow PRV-03 and, from V1, the PRV-04 schedule. Consent entries are PRV-01's. Retired numbers stay reserved without personal data.

**Configurable parameters**

| Parameter | Default | Rule | Who can change |
|---|---|---|---|
| `donor_card.payload_validity_days` | 365 days | BR-14, BR-22 | `platform_admin` by configuration release (seeded configuration [00 §2.15 Seeded configuration]; no editor), with RBTC agreement (OQ-4) |
| `donor_card.renewal_before_expiry_days` | 30 days | BR-13 | `platform_admin` by configuration release |
| `donor_card.print_qr_min_mm` | 25 mm | BR-19 | `platform_admin` by configuration release |
| `donor_card.wallet_update_max_minutes` (V1) | 15 minutes | BR-32 | `platform_admin` by configuration release |
| `account.step_up_validity_minutes` (ACC-05) | As ACC-05 sets | BR-16, BR-17 | ACC-05's owner |
| `account.merge_reversal_days` [02 §16.8] | As [02 §16.8] | BR-28 (g) | USR-02's owner |
| CFG-06 switch `donor_card` (proposed) | On wherever donor registration is open | BR-31 | `platform_admin` [00 §4.6 M51] |

`donor_card.*` values are feature configuration, neither rule-profile nor lifecycle values ([00 §5.5] RF-2); OQ-9 proposes them for the index of shared names.

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Donor number | 10 digits | System, at profile completion | BR-2: first digit 1 to 9, Luhn check digit, unique, never reused | Personal identifier. Holder; staff in M14 and M15 scope; support in USR-01; never public |
| Card status | Enum: not activated, active, paused, ended | System | BR-5 to BR-8, BR-28 | Holder; support sees active or not (USR-01) |
| Card consent entry | PRV-01 reference: key, version, channel, method, time | Yes while active | BR-6, BR-7 | PRV-01's log; holder; `compliance_officer` |
| Version serial | Identifier, unique | System | One current version per active card | In the code; audit |
| Issued at; valid until | Date and time; date (Asia/Tashkent) | System | BR-13, BR-14 | In the code; the holder sees "Updated" and "Valid until" |
| Issue reason | Enum: activation, data_change, consent_change, replacement, resumed, merge, renewal, mass_reissue | System | BR-13 | Audit |
| Version status; revocation reason | Enum: current, superseded, revoked; turned_off, replaced, account_restricted, account_ended, merged, mass_revocation | System | BR-8, BR-27, BR-28, BR-31 | Internal; readers show only the neutral results of BR-21 |
| Code: surname, given name | Text, Latin form held by DPR-01 | System | DPR-01 BR-6, BR-7 | Personal. Staff readers |
| Code: date of birth; sex | Date; male or female | System | From DPR-01 | Personal. Staff readers |
| Code: identity level | `level_0`, `level_1`, `level_2` (V1), `under_review`; `desk_checked` yes or no | System | [02 §8.4] | Personal. Staff readers ([02 §8.4.2] invariant 9) |
| Code: ABO; RhD | O, A, B, AB, unknown; positive, negative, unknown; level self-declared, express-typed, lab-confirmed; marker "Retyping needed" | System | BR-11; SHD-03 BR-19 | Health. Staff readers within PRV-02; the holder only through BR-16 |
| Code: Kell | Positive, negative, unknown; level lab-confirmed or phenotype established | System | BR-11; CNF-45 | Health. As above |
| Code: profile kind (V1) | Own, dependant | System | DPR-09 | Staff readers |
| Copy record | Kind (image, PDF, PDF with group, desk print, pass added, pass removed), version, language, time, channel, centre and site for desk prints | System | BR-17, BR-18, BR-26, BR-32 | Audit only |
| Read record | Serial or "unreadable", reader feature, role, centre, site, online or offline, result, device and receipt times, attendance link | System | BR-24 | Audit; OPS-01 (V1); access requests |
| Copies banner | Date of the last change that outdated copies; dismissed yes or no | System | BR-18 | Holder |

Reference data and seeds at MVP: SHD-03 value sets and the group chip; the [01 §8.4] labels; LOC-01 BR-18 notation; LOC-02 name forms; PRA-01 texts: the card consent (proposed `consent.donor_card`, version 1, method tap, in uz-Latn, uz-Cyrl and ru) and `warning.scam`; the official-handle list (BOT-01, SAF-01); LOC-01 strings for S1 to S6, the printout and the staff results; the CFG-06 switch and the `donor_card.*` seeds of section 6.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Profile incomplete when the card is opened | DPR-01 inline completion, then S1 (BR-5) |
| E-2 | Home region not yet open | DPR-01's waitlist; the profile cannot complete, so no number or card (DPR-01 BR-3) |
| E-3 | Person under `eligibility.age.min_years` [01 §4.1]; pre-member (LCY-05, V2) | No donor profile, so no number or card (DPR-01 BR-2; BR-1) |
| E-4 | Two profiles draw the same serial at once | The first committed allocation wins and the other draws again ([02 §1.6] R-4); no two profiles ever share a number |
| E-5 | Card consent text unavailable or PRV-01 not answering | "Temporarily unavailable"; nothing activated (BR-6) |
| E-6 | "Activate" tapped twice or on two devices | One consent entry and one version; the second tap opens S2 (R-4) |
| E-7 | No health-data consent; a laboratory confirmed the group | Code without centre values; S2 shows the self-declared group or "Not known yet" with PRV-01 BR-16's explanation (BR-11, BR-16) |
| E-8 | Express group recorded at the first visit, before DPR-05's reveal | In the code at once; on S2 only after the reveal (BR-11, BR-16) |
| E-9 | Conflict opened and not yet disclosed | Code: lowered level and marker; S2 and printouts: the last disclosed group; after "donor told", "Being re-checked by your centre" and no group printing; no message (BR-11, BR-16, BR-17) |
| E-10 | Health-data consent withdrawn while a printout shows the group | New version without centre values at commit; S2 asks the holder to destroy such printouts; online readers show the live record (BR-18, BR-30) |
| E-11 | Holder shows a superseded copy | Online "Older card" with live data; offline its own details as of its date (BR-21, BR-22) |
| E-12 | Expired copy read offline | Identity fields, "Card expired", no group; the number still works online (BR-14, BR-22) |
| E-13 | Turned-off or replaced card at an online desk | "This card cannot be used…", no reason; check-in on the document (BR-21, BR-25) |
| E-14 | The same card at an offline desk | Reads as of its date; the document decides; back-entry reconciles the number (BR-22, BR-23) |
| E-15 | Edited or forged code | "Not a Bedonor card", no field; the read is audited, and from V1 reviewed for fraud patterns (TRS-03) (BR-12, BR-24) |
| E-16 | Photo or screenshot of someone else's card | The document decides; nothing attaches to the card's account on the card alone; a mismatch follows ACC-03 BR-13 (BR-23) |
| E-17 | Card of a banned account | Online "cannot be used"; the person may still donate as a walk-in on the document (BR-28 (c); CS-6) |
| E-18 | Card of a suspended account | Reads as usual; visible on the restricted screens (BR-28 (b)) |
| E-19 | Printout of a deleted account | Online "cannot be used" (number retired); offline readable as of its date; DNR-01 finds any centre record by document (BR-3, BR-28 (e)) |
| E-20 | Card of a merged account | Online "Merged" and the survivor; offline its own details, reconciled by number (BR-21, BR-28 (g)) |
| E-21 | Identity under review | Card usable; readers warn (BR-29) |
| E-22 | Name changed or level raised at the desk | New version at commit; copies banner (BR-13, BR-18) |
| E-23 | Phone lost or stolen | Replace from another device (BR-27); remote sign-out and PIN lock (ACC-05 BR-7, BR-30) |
| E-24 | Relative uses a shared phone | Face shows name and number only; the group needs health protection; S3 never shows it (BR-15, BR-16) |
| E-25 | Code unreadable (cracked screen, low brightness, faded print) | S3 brightness hint; the registrar types the number online or uses another key; offline the number goes in the daily donor log (BR-2, BR-25) |
| E-26 | Typed number with a wrong digit | "Check the number" before any lookup (BR-2) |
| E-27 | Card shown to an employer, the police or at a centre not on Bedonor | Nothing to read and nothing proven: employers use DNR-06 or DPR-06 documents with PUB-10 codes; authority requests go to PRA-04 (V1); S6 confirms nothing (BR-23, BR-34) |
| E-28 | Passer-by scans a code from a donor's social-media photo | Nothing readable; any link opens S6; the holder may replace the card; share cards and public profiles never carry the card (BR-12; DPR-08; GRW-08, V1) |
| E-29 | Staff member who is also a donor | Another registrar reads and checks them in; no self-printing from a staff surface ([00 §4.7 SG-2]; BR-26) |
| E-30 | Many reads by one registrar without check-ins | Each read audited; patterns reviewed (PRA-06, V1) (BR-24) |
| E-31 | Desk print requested offline | "Printing needs a connection"; the visit goes ahead on the document (BR-26) |
| E-32 | Signing arrangements compromised | Switch and mass revocation (BR-31); desks use lookups for older copies |
| E-33 | Russian card language with a name marked "not transliterated" | Face shows the stored form; the code always carries Latin (BR-15; DPR-01 BR-6) |
| E-34 | Longest allowed names | Face wraps without cutting the surname; the code still scans (BR-19) |
| E-35 | Phone in another time zone or reading device with a wrong date | Dates come from the platform in Asia/Tashkent; a reading device dated before the issue date treats the card as expired (BR-14, BR-22) |
| E-36 | Telegram dark theme | Code stays dark on light with a margin (BR-19) |
| E-37 | Account pending deletion | Card works until execution; S2 shows the end date; new activation refused (BR-5, BR-28 (d)) |
| E-38 | Dependant without a smartphone (V1) | Signs the card form at a desk; the proxy prints; readers show "Dependant profile"; the dependant shows their own document (BR-7) |
| E-39 | Device without Apple or Google Wallet (V1) | No wallet button; image and PDF remain (BR-32) |
| E-40 | Another Bedonor code (intent, request, venue) scanned at the desk | DNR-01 routes it to its owner; only card codes give card results |
| E-41 | Two accounts of one person, each with a card | The document decides at the desk; USR-02 merges; BR-28 (g) applies |

**Offline and low-literacy** ([00 §5.2])
- **OL-1 No connection:** saved images, printouts and (V1) passes work anywhere; S2 opens from the card kept on the device (BR-35); centres read the code offline (BR-22).
- **OL-2 No smartphone:** the desk finds the person by document or by name and date of birth (BR-25); a printout made by the holder or at the desk (BR-26) carries the number and code; dependants' cards from V1 (DPR-09); SMS and USSD (BOT-06, V2) carry no card.
- **OL-3 Shared phone:** the face and copies never show the group, PINFL or documents; the group needs health protection; the PIN lock covers the app (ACC-05 BR-30); notices name no health detail.
- **OL-4 Low literacy:** one large code and one instruction line, icons with words, and the registrar does the rest.
- **OL-5 Language and script:** face in uz-Latn, uz-Cyrl or ru (Karakalpak and donor English from V1); the code is language-neutral; printouts in a chosen language; SMS notices in GSM-7 Latin.
- **OL-6 Data cost:** S2 loads only the face and code; images and PDFs are generated on tap; no maps or media; low-bandwidth mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Card ready | Card "Not activated" → "Active" | Holder | `personal` | T | Bot when a chat is linked, with "Open my card" (handoff → mini app); otherwise the screen confirmation only | Never the code or the group |
| Card turned off | BR-8 committed | Holder | `personal` | T | Bot; SMS fallback; inbox from V1 | "If this was not you, contact support" (USR-06) |
| Card replaced | BR-27 committed | Holder | `personal` | T | Bot; SMS fallback; inbox from V1 | Same security line |
| Dependant's card activated (V1) | BR-7 desk recording | The proxy (DPR-09) | `personal` | T | Bot; SMS fallback | Centre and date only |

No message is sent for new versions, renewals, consent changes, groups, pauses, endings or desk prints; the owners of account events (USR-04, ACC-06, USR-02, USR-09) send their own notices. NTF-03 assigns the template keys; bot messages carry the official-handle footer (BOT-01 BR-2); `personal` messages go only to verified destinations and the cascades of [02 §15.2] override all of them ([00 §5.1] MS-5, MS-6).

- **Calls:** DPR-01 (fields, completion, conflicts, disclosure), ACC-03 (level, `desk_checked`), PRV-01 (consent entries and checks), PRA-01 (texts), ACC-05 (health protection, PIN lock, shared-device sessions), PRV-02 (fields per role), PRV-03 (audit), LOC-01, LOC-02, SHD-03, NTF-01, NTF-03, CFG-06, BOT-04, SAF-01, PUB-01.
- **Called by:** DNR-01 (reads, desk print), ONB-06 (staff bot reads), DNR-09 (number in the header), USR-01 (number key, card status), USR-02 (merge), DPR-02 (home entry), APT-02, APT-04 and APT-07 (desk hints and buttons), ACC-06 and USR-04 (cascades); from V1 APT-05, APT-08, SCH-06, SCH-07, DRV-07, RPT-03, BOT-03, DPR-09, USR-09, OPS-01, PRA-06.

## 10. Permissions and privacy

- **Who may do what.** Section 3 and BR-20; staff see only the fields PRV-02 gives their role; every read is audited (BR-24); nobody acts on another person's card (BR-7).
- **Legal basis.** Donor number, names, birth date, sex and identity level are personal data processed under the ordinary-data consent, purpose `service` (Personal Data Law ZRU-547 (2019) Art. 21). ABO, RhD, Kell and their levels are health data, special data under ZRU-547 Art. 25 and medical secrecy under Health Law 265-I Art. 45 [00 §2.12 Health data]: they enter a code only under the health-data consent (purposes `health_record` and `cross_centre`; `OD-09` default) and only staff readers can read them (BR-12). The card consent (BR-6) records the holder's agreement to an offline-readable card and its copies.
- **Operators and processors** (`OD-14` default). The platform operator operates the card, its records and its copy of centre-recorded values (PRV-01 BR-17, BR-20 (e)); the reading centre operates the visit it records (DNR-01); Telegram and the SMS gateways carry notices only; from V1 the wallet providers become processors once a PRA-01 version names them (BR-32). In-country storage under ZRU-547 Art. 27-1 applies only to biometric, genetic and telecom-user data [03 §1]; the card holds none.
- **Not a statutory record.** The card is neither the donor account card of Regulation 2556 Art. 17 [00 §2.6 Donor account card] nor the Donor guvohnomasi of Art. 40 (RPT-05, DNR-06); its retention follows BR-36, pending OQ-10.
- **Retention and deletion.** BR-8 and BR-36; account deletion ends the card (BR-28 (e)); access requests include card reads (BR-24).
- **Audit events.** Activation and turning off with consent references; each version with its reason; each revocation with its reason; copies and desk prints; reads, online and offline; mass revocation with both approvers; switch changes; passes added and removed (V1).

## 11. Localization and regional notes

- S1 to S6, the face, printouts and notices exist in uz-Latn, uz-Cyrl and ru at MVP; donor English and Karakalpak from V1 (LOC-04). Strings go through LOC-01's catalogue and the consent text through PRA-01; working labels: Donor card (donor kartasi / карта донора), donor number (donor raqami / номер донора).
- Names in Familiya Ism order without the patronymic [03 §8]; script per BR-15 from LOC-02's stored forms; the code always carries the Latin form; o', g' and the tutuq belgisi render as LOC-01 prescribes.
- Group notation per LOC-01 BR-18: "O(I) Rh−" in uz-Latn, "0(I) Rh−" in ru and uz-Cyrl, "K−" or "K+" only when known.
- Dates DD.MM.YYYY and validity ending at 23:59 Asia/Tashkent [03 §9]; the donor number grouped 3-3-4 in every locale and read digit by digit by screen readers.
- Printouts use a font covering both Uzbek scripts and Russian (LOC-01 BR-27) and print legibly on the monochrome printers stations use (BR-19).
- No regional behaviour: the card works at every connected centre in every region; rollout acts through DPR-01's profile gate and CFG-06 [00 §2.15 Regional rollout].
- Many donors keep paper certificates; the printout serves them, and it never replaces the Donor guvohnomasi.

## 12. Analytics and success metrics

- **Events** (no personal data; purpose `analytics`, PRV-01): `donor_card_activated` (channel, identity level, days since profile completion); `donor_card_turned_off` (days active); `donor_card_replaced`; `donor_card_version_issued` (reason); `donor_card_opened` (channel, offline yes or no); `donor_card_fullscreen`; `donor_card_group_shown`; `donor_card_copy_made` (kind, language, with group); `donor_card_desk_printed` (centre); `donor_card_read` (reader feature, online or offline, result, centre); `donor_card_public_page_opened` (count only); from V1 `donor_card_pass_added` and `donor_card_pass_removed` (provider).
- **KPIs:** G1 to G6; activation within 30 days of profile completion; share of offline reads per centre (a connectivity signal for CTR-03, V1); "Not a Bedonor card" results per 1,000 reads (target below 1, each reviewed); unreadable scans per centre; share of printouts with the group; turn-off rate below 3% of active cards per quarter; support contacts about the card below 2 per 1,000 active cards.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2, BR-3, E-4)** Given a profile whose last DPR-01 BR-4 field is saved, when the commit completes, then the profile holds one ten-digit number with a valid Luhn digit that no other profile holds or held; given two consecutive allocations, then their numbers are not consecutive; given a later name change, phone change, replacement or turn-off, then the number is unchanged.
2. **AC-2 (BR-1, E-2, E-3)** Given an incomplete profile, a profile blocked by the regional waitlist, an account without a donor profile, a refused under-age registration or a DNR-01 walk-in record, then none has a donor number.
3. **AC-3 (BR-2, E-26)** Given "482-173-9056" or the same digits in another digit form, then it is read as 4821739056; given a number with a wrong check digit, then "Check the number" shows and no lookup runs.
4. **AC-4 (BR-4)** Given a donor with a number, then it shows on S1, S2, DNR-09's header and in USR-01, and never on the public profile, leaderboards, share cards or any message to someone other than the holder; given the number typed on a public page or in the bot, then nothing resolves it.
5. **AC-5 (BR-5, E-1)** Given an incomplete profile, when "My donor card" opens, then DPR-01 completion runs and S1 follows; given `account.suspended`, `account.banned` or `account.pending_deletion`, then activation is refused with the account's text.
6. **AC-6 (BR-6, E-5, E-6)** Given S1, when "Activate my card" is tapped, then PRV-01 records one per-object consent entry with version, channel and method tap, version 1 is issued in the same commit without step-up and S2 opens; given the text unavailable or PRV-01 not answering, then "Temporarily unavailable" shows and no entry or version exists; given two taps, then one entry and one version exist.
7. **AC-7 (BR-7, E-38)** Given a support agent, a registrar or a proxy, then no control activates, replaces or turns off another person's card; from V1, given a dependant's signed card form recorded by a registrar, then the dependant's card becomes "Active", the proxy can show and print it, readers show "Dependant profile" and the proxy receives the activation notice.
8. **AC-8 (BR-8)** Given an active card, when "Turn off my card" is confirmed without step-up, then PRV-01 records the withdrawal, every version is revoked with `turned_off`, an online read shows "This card cannot be used…", the number is unchanged and the turn-off notice goes; when the holder activates again, then a new consent entry and a new serial exist.
9. **AC-9 (BR-9, BR-10)** Given every version issued in a test run covering all levels and group states, when decoded by a staff reader, then each holds exactly the BR-9 fields, and an automated check finds no PINFL, document number, phone, address, photo, patronymic, previous surname, deferral, eligibility, consent or history content.
10. **AC-10 (BR-11, BR-30, E-7)** Given a laboratory-confirmed group and no health-data consent, then the code carries the self-declared group with its level, or unknown, and no Kell; when the consent is recorded, then a new version carries the laboratory values and levels at commit.
11. **AC-11 (BR-11, BR-16, E-8)** Given a first visit at which express O+ is recorded under the health-data consent, then the new code carries O+ express-typed while S2's group row shows "Not known yet" until DPR-05's reveal, and afterwards "O(I) Rh+" with "Typed at a centre (express test)".
12. **AC-12 (BR-11, BR-16, BR-17, E-9)** Given an undisclosed conflict on ABO, then the code carries the earlier value as self-declared with "Retyping needed", S2 and a printout show the last disclosed group and no message is sent; given "donor told", then S2 shows "Being re-checked by your centre" and "Print my blood group" is not offered.
13. **AC-13 (BR-12, BR-34, E-28)** Given a valid, a revoked and a forged code scanned by a phone camera app, then no field is readable, any link offered opens the same S6, and no request to Bedonor carries the card's content.
14. **AC-14 (BR-12, E-40)** Given a handheld 2D scanner at a DNR-01 desk on a computer with the Russian and then the Uzbek keyboard layout, when it reads a card, then DNR-01 receives the complete code and shows the read result; given an intent or request code scanned instead, then DNR-01 routes it to its owner and no card result shows.
15. **AC-15 (BR-13, E-22)** Given each BR-13 trigger, including a desk name change and a level raised at the desk, then exactly one new version is issued and the previous one is "Superseded"; given an equal centre result that changes no BR-9 field, then no version is issued; given S2 opened online 20 days before the valid-until date with the default 30, then a version is issued.
16. **AC-16 (BR-14)** Given a version issued on 24.10.2026 with the default 365 days, then it is valid until 23:59 on 24.10.2027 Asia/Tashkent, and an online read on 25.10.2027 shows "Card expired" with the live record; when the holder then opens S2 online, a new version is issued.
17. **AC-17 (BR-15, E-33, E-34)** Given uz-Latn, then the face shows surname and given name in Latin without a patronymic; given ru, then the Cyrillic form with the Latin form underneath; given 60-character name parts, then the names wrap without cutting the surname; in every case the face shows no PINFL, document, phone, photo, level or status.
18. **AC-18 (BR-16, E-24)** Given S2, then the group row reads "Blood group: hidden", and "Show" asks for the PIN or a code unless a step-up younger than `account.step_up_validity_minutes` exists; given S3, then no group is shown.
19. **AC-19 (BR-17)** Given a disclosed laboratory-confirmed group, when "Print my blood group" is ticked after step-up, then the PDF shows the group, "Confirmed by laboratory", the print date and "Hospitals always test blood before a transfusion"; given a self-declared group, then the option is absent; given "Save to phone", then the image shows no group.
20. **AC-20 (BR-18, BR-30, E-10)** Given a printout with the group made on 01.11.2026, when the health-data consent is withdrawn, then a version without centre values is issued at commit, S2 shows the copies banner with the destroy line, and no message is sent; given a PDF downloaded, then no copy of it is stored.
21. **AC-21 (BR-19, E-34, E-36)** Given Telegram's dark theme, then the code is dark on light with a margin; given a version with maximum-length names printed at 25 mm on a monochrome laser printer and shown on a mid-range phone at default brightness, then each scans at the first attempt in at least 98 of 100 tries.
22. **AC-22 (BR-20)** Given a `centre_lab` or `centre_coordinator` user, then no card read is possible; given a `centre_nurse`, then the result shows only the fields PRV-02 gives that role; given a DRV-07 station (V1), then the group value is not shown.
23. **AC-23 (BR-21, E-11, E-13, E-15, E-17, E-20)** Given online reads of a current, superseded, expired, turned-off, replaced, banned-account, merged and forged code, then the results are "Current card", "Older card", "Card expired", "This card cannot be used…" three times without a reason, "Merged" with the survivor's record and "Not a Bedonor card"; every result with a record shows the live record's data.
24. **AC-24 (BR-14, BR-22, E-12, E-14, E-35)** Given an offline reader and a valid version, then it shows names, birth date, sex, number, level and group values with "Read without internet: details as of DATE"; given an expired version or a reading device dated before the issue date, then it shows the identity fields and "Card expired on DATE" without any group value; given a revoked version, then it reads as of its date.
25. **AC-25 (BR-22, BR-24)** Given an offline read and a paper check-in, when DNR-01 back-enters the visit, then the read entry carries device time and the recorded-offline flag, and the donor number links the visit to the live record or flags it for reconciliation.
26. **AC-26 (BR-23, E-16, E-41)** Given the card of account X shown by a person whose document names Y, then check-in runs on Y's document, nothing attaches to X on the card's strength and ACC-03 BR-13 governs any review; given two accounts of one person, then the document decides and USR-02's merge applies BR-28 (g).
27. **AC-27 (BR-24, E-30)** Given any read, then one audit entry with the BR-24 fields exists; given 50 reads by one registrar in an hour without check-ins, then the entries are available to PRA-06's alerts (V1).
28. **AC-28 (BR-25, E-25, E-31)** Given a donor without a card, phone or connection, then DNR-01 identifies them by document or by name and date of birth and the visit proceeds; given a desk print requested offline, then "Printing needs a connection" shows and the visit proceeds.
29. **AC-29 (BR-26, E-29)** Given an account holder identified on the document with an active card, when the registrar prints, then the current version prints in the chosen language with "Printed at CENTRE on DATE", without the group, and the print is audited; given a card "Not activated", then the registrar sees "Activate your card in Bedonor first"; given the registrar's own account, then printing is refused.
30. **AC-30 (BR-27, E-23)** Given an active card, when "Replace my card" is confirmed, then all earlier versions are revoked with `replaced`, a new version is current with the same number, online reads of old copies show "This card cannot be used…" and the replacement notice goes by bot with SMS fallback.
31. **AC-31 (BR-28 (a) to (c), E-17, E-18)** Given `account.locked` or `account.suspended`, then the card stays "Active" and reads as usual; given `account: active → banned`, then the card is "Paused", its screens are hidden, online reads show "This card cannot be used…" and the person can still be checked in on the document; given the ban overturned, then a new version is current.
32. **AC-32 (BR-28 (d), (e), E-19, E-37)** Given `account.pending_deletion`, then the card works and S2 shows the date it stops; given `account.deleted`, then the card is "Ended", the number is retired and online reads of a kept printout show "This card cannot be used…".
33. **AC-33 (BR-3, BR-28 (g), E-20)** Given a merge, then the merged account's number resolves to the survivor and the survivor has a new version; given a reversal within `account.merge_reversal_days`, then the restored account has its number back and its card "Not activated".
34. **AC-34 (BR-28 (f))** From V1, given `account.deceased`, then the card is "Paused"; given a death reported in error, then it is "Active" with a new version; given `account.archived`, then it is "Ended".
35. **AC-35 (BR-29, E-21)** Given `identity_level.under_review`, then the card stays usable, the code carries `under_review` and readers show "Identity under review: check the document".
36. **AC-36 (BR-31, E-32)** Given the CFG-06 switch off, then S1 to S4 are hidden and no activation or copy is possible while desks still read issued cards and no status changes; given a mass revocation approved by a second `platform_admin`, then every earlier version is revoked, every active card has a new version, S2 shows the renewal banner and no message is sent; given the `platform_admin` who started it as approver, then the approval is refused; given the switch off, then "Turn off my card" stays available from the profile menu.
37. **AC-37 (BR-32, E-39)** From V1, given a pass added, then it shows no group and no lock-screen relevance and updates within `donor_card.wallet_update_max_minutes` of a new version without a change notification; given a revocation, then it shows "No longer valid"; given a device without wallet support or a holder without the PRA-01 version naming the providers, then no wallet button shows.
38. **AC-38 (BR-33)** Given an activation by a holder with a linked chat, then the bot message carries "Open my card", which opens S2 in the mini app, and no bot message carries a code or a group; from V1, given the holder asks BOT-03 for the card, then the image shows the face without the group.
39. **AC-39 (BR-35)** Given S2 opened online and the connection then lost, then S2 and S3 reopen with "Shown without internet: updated DATE"; given a shared-device session, then nothing is kept; given the version found revoked at the next online check, then the kept card is removed.
40. **AC-40 (BR-36)** Given a superseded or revoked version, then the platform holds its serial, dates, reasons and status and no copy of its content.
41. **AC-41 (section 9)** Given a turn-off or replacement, then one `personal` transactional notice goes by bot with SMS fallback in GSM-7 Latin, carrying no code or group; given a version issued for any reason or a desk print, then no message is sent.
42. **AC-42 (BR-23, E-27)** Given S1 and S4's printout back, then both state that the card is not an identity document; given S6 opened by a third party, then it confirms nothing about the holder or the card's validity.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Is the card consent a per-object PRV-01 key `consent.donor_card` with a PRA-01 text, given by tap without step-up at MVP, with `paper_signature` added for dependants at V1 (PRV-01 BR-24 (a))? | Yes, as BR-6 and BR-7, adopted through PRV-01 OQ-10 | `compliance_officer` with legal (PRA-01, PRV-01) |
| OQ-2 | Donor number format (ten digits, Luhn, random) and allocation at profile completion; add the format to [00 §2.6 Donor number] | As BR-1 to BR-3 | Lead product manager (owner of 00) |
| OQ-3 | May the code carry date of birth and sex for offline comparison with the document, and Kell, while leaving out extended antigens and the patronymic? | As BR-9 and BR-10 | RBTC with legal (Health Law 265-I Art. 45; ZRU-547) |
| OQ-4 | How long may an offline reader trust a code's group values? | `donor_card.payload_validity_days` = 365; group hidden after expiry (BR-22) | RBTC with the DNR-01 owner |
| OQ-5 | May a printout show the blood group? | Yes, off by default, express or laboratory value only, with the safety line (BR-17) | RBTC (clinical) and legal |
| OQ-6 | Wallet passes (V1): wallet providers as a processor category; may a pass carry the full protected code or only an identity-only code resolved online? | Full protected code after a `reaccept` PRA-01 version; identity-only if legal objects | Legal (`OD-14` owner) |
| OQ-7 | Entry points owned elsewhere: "My donor card" in BOT-01's linked menu; "Show my donor card" on APT-04's day-before and day-of reminders; the DPR-02 home entry; the donor number as an exact DNR-01 lookup key; the desk print in DNR-01 | Adopt all | Owners of BOT-01, APT-04, DPR-02, DNR-01 |
| OQ-8 | Add DPR-03's group row and printing with the group to ACC-05 BR-27's row for opening own health content | Adopt | Owner of ACC-05 |
| OQ-9 | Index the card and version statuses, the revocation reasons, the `donor_card.*` parameters and the CFG-06 switch `donor_card` in [00 §7], CFG-06 and, if wanted, CFG-07 | Keep them as feature attributes and feature configuration as written here | Lead product manager with the owners of CFG-06 and CFG-07 |
| OQ-10 | Is a digital donor card a document whose form the Ministry of Health must approve, or a record under Regulation 2556 Art. 17? (unverified) | Neither: a platform convenience outside Regulation 2556 Arts. 17 and 40, kept under BR-36 | Ministry of Health / RBTC |

Rows of the foundation registers this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | Which group values a code carries and when | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | BR-11 reads PRV-01's check of `health_record` and `cross_centre`; a new consent form changes PRV-01, not this PRD |
| `OD-14` | Operator of the card; processors of notices and passes | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | PRA-01 versions name processors (BR-32); section 10 |
| `OD-05` | Codes never carry deferrals; other centres see the confirmed group only under `cross_centre` | "Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre'" | Ministry / State Personalization Center | Deferral information stays online in DNR-01 and DNR-09; BR-10 keeps it out of codes whatever is decided |
| `OD-13` | The card works the same at every connected centre | "Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere" | RBTC with each centre | The reader is part of DNR-01, which every connected centre uses at check-in |
| CNF-45 | Kell and its levels in the code | As stated in [01 §17] | RBTC | BR-9 carries whatever DPR-01 holds |
| [02 §17 OI-18] | The card is not gated by level 1, since it is not a platform document | Level 1 gates pledging, platform documents and Faxriy counting | ACC-03, ACC-07 | A gate would be a row of ACC-03 BR-22 |
