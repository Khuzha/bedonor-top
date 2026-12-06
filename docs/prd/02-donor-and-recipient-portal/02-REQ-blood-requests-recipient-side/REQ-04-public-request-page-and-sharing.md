# REQ-04 — Public request page and sharing

| Field | Value |
|---|---|
| Feature ID | REQ-04 |
| Portal | Donor and Recipient Portal |
| Area | Blood Requests (Recipient Side) (REQ) |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-04, SAF-01, PRV-05, SAF-05 |
| Related | GRW-04 (V1) depends on this feature; PUB-03, PUB-04, REQ-01, REQ-03, REQ-05, RSP-02, RSP-03, RSP-05, MOD-01, MOD-03, MOD-06, TRS-01, TRS-02, ONB-02, ONB-03, APT-01, ELG-01, GAM-07, CNT-01, CNT-02, SHD-03, ACC-01, BOT-01, BOT-02, BOT-04, SAF-02, SAF-03, PRA-01, CFG-05, CFG-06, CFG-07, LOC-01, LOC-02; V1: NTF-06, GRW-08, BOT-05, PUB-06, LOC-04, TRS-03; V2: TRS-05 |

## 1. Summary

REQ-04 gives every approved blood request [00 §2.2 Blood request] one public page, the public request card [00 §2.2 Public request card], and the means to share it: the request code, a short link, a QR code, a Telegram-ready image, ready-to-paste text, a printable sheet and link previews. The card tells a stranger what is needed (component, the donor groups who can help, donors needed and progress), where and when to donate (the donation site with address and hours), that treatment never waits for donors [03 §11], what the family entitlement of Presidential Resolution PP-348 (09.08.2022) item 4(в) offers [00 §2.9 Family entitlement], and that no money ever changes hands [00 §2.14 Scam warning]. It is anonymised by default (PRV-05) and always renders the request's current state ([02 §3.4] invariant 9): once a request ends or is hidden, every old link, QR code and forwarded image leads to a final page that recruits nobody, so recirculated "qon kerak" posts [03 §12] do no harm. It serves families sharing a need [00 P3, P4], the donors and strangers who receive it [00 P1, P2] and centre moderators who must see what will be published [00 P6]. References: DonorSearch's patient request cards ("карточка реципиента") with "found N of M" counters and a replacement explainer (research donorsearch §2.9); American Red Cross SleevesUp pages with progress and share tools (research american-red-cross §2.15); the stale recirculated requests and "travel money" scams seen on community platforms (research matching-platforms §2.8, §2.14).

## 2. Goals and non-goals

**Goals**
- G1 Every live request (`request.active`, `request.partially_covered`, `request.covered` [02 §3.1]) without `request.hidden_from_public` has a working card, code, link and image within `public_pages.publish_lag_minutes`; every ended or hidden request shows its final page within `request_page.hide_lag_minutes`.
- G2 Zero patient names, photos, phone numbers, diagnoses, departments or patient blood groups in any image, preview, copy text, print sheet or search snippet (monthly sample of 200 outputs plus every `personal_data_exposed` report).
- G3 At least 50% of requests are shared within 24 hours of approval (proposed).
- G4 At least 20% of pledges on public requests start from a shared link, code or QR code, and at least 5% of registrations in live regions carry the source `request_link` (ACC-01 BR-19) (proposed).
- G5 At least 15% of final-page views continue to the board, "Donate near you" or a centre page (proposed).

**Non-goals**

| Out of scope | Owner |
|---|---|
| Request states, transitions, closing reasons, flags and their triggers | SHD-04 [02 §3] |
| Request form, age band, legal basis, publication consent, takedown | REQ-01, PRV-05 |
| Edits, extensions, updates, thanks, delegation | REQ-03 |
| Family invitation link and invitee page | REQ-05 |
| Board listing and filters | PUB-04 |
| Pledging, reserve list, masked contact relay | RSP-03, SAF-01 |
| Matching and request alerts | RSP-01, RSP-05 |
| Crediting a donation given with the request code | MOD-03, RSP-04 |
| Scam-warning text, anti-scam rules, auto-hold | SAF-01, PRA-01, SAF-05 |
| Explainer and teaser wording | CNT-01, GAM-07 |
| Centre and site content | ONB-02, ONB-03 |
| Story formats; regional channel posts | GRW-08, NTF-06 (V1) |
| Intake of outside "qon kerak" posts | TRS-05 (V2) |

Unlike DonorSearch, the card never lists the donors who pledged or donated, not even by alias.

## 3. Users and roles

| Role (persona) | In REQ-04 |
|---|---|
| `guest` [00 P1, P3] | Reads cards and final pages, opens codes, shares, reports where SAF-02 allows; acting needs sign-in (ACC-01) ([00 §4.6 M01]) |
| `donor` [00 P1, P2] | As a guest, plus the donor layer: own pledge visits, "I can help", "Save" ([00 §4.6 M05], own) |
| `requester` [00 P3, P4] | On their own request, the requester layer (BR-11) ([00 §4.6 M04], own) |
| `invitee` (not a role) | Sees the card through REQ-05, which reuses S1's blocks ([02 §1.4]) |
| `centre_moderator` [00 P6] | Opens the staff preview S7 before approval and re-approval (MOD-01); prints S5 for a family ([00 §4.6 M29]) |
| `centre_registrar` [00 P6] | Reads the code a donor shows or says at the desk; crediting stays with MOD-03 ([00 §4.6 M30]) |
| `platform_moderator`, `support_agent` [00 P10] | Handle reports and fake copies (SAF-02, TRS-01); open S7 and the publication log ([00 §4.6 M44]) |
| `platform_admin` [00 P9] | Sets `request_page.*` parameters and the kill switches (CFG-06) |

REQ-04 grants no other right: every button hands off to its owner, which checks scope at commit ([00 §4.7 SG-6]).

## 4. User stories

1. As a relative [00 P3], I want one link and one image to post in our family and mahalla Telegram groups, so that my brothers in Namangan and strangers see what the hospital asked for and where to go.
2. As a relative, I want my father's name, diagnosis and our phone numbers kept off the card, so that his illness stays private and scammers cannot call us.
3. As a donor [00 P2] holding a forwarded image, I want its QR code to show whether donors are still needed, so that I do not travel for a covered need.
4. As a first-time donor [00 P1], I want to understand that any group helps a replacement case and that the patient is treated anyway.
5. As the mother of a transfused child [00 P4], I want to learn how regular donation can give our family free blood, so that we stop recruiting strangers every month.
6. As a centre moderator [00 P6], I want to see the exact card, image and preview before I approve.
7. Unhappy path: opening a three-week-old forwarded post, I want a clear "no longer active" page with somewhere useful to go.
8. Unhappy path: as a family whose patient died, I want every public trace to stop at once and say nothing about why.
9. Unhappy path: asked for "transport money" after seeing a card, or holding a copy that shows a phone number, I want to report it in one tap and to know real cards never carry personal numbers.

## 5. How it works

### 5.1 Entry points

- Share links, QR codes, images and printed sheets in Telegram groups, on mahalla boards and hospital walls (BR-13 to BR-19).
- The request code as a bot start code or after "I have a code" (BOT-01 BR-26), or in a "Find a request by code" field on the web (proposed to PUB-04).
- Links from the board (PUB-04), the needs feed (RSP-02), request alerts and their "Open" buttons (RSP-05, BOT-02), the requester dashboard (REQ-03), the approval message (SHD-04), the invitation page (REQ-05), CNT-02 banner buttons and PUB-03's open-requests line.
- Search engines, for indexable cards only (BR-20).
- Staff: "Preview public card" in MOD-01, TRS-01 and TRS-02 (BR-24).

### 5.2 Main flow

1. A centre moderator opens a request in MOD-01; S7 shows the card, image and preview exactly as they will appear, beside the PII checklist [00 §2.14 PII checklist].
2. On `request: pending_moderation → active`, or `request: draft → active` for a desk-originated request (`OD-07`), the Feed side effect [02 §1.5] publishes S1, issues the image and preview and, where BR-20 allows, lists the card for search engines, within `public_pages.publish_lag_minutes`. SHD-04's approval message carries the short link and "Share" (proposed to SHD-04).
3. The requester [00 P3] taps "Share" (S4): in Telegram the mini app opens the chat picker (BOT-04); on the web they copy the link or text, download the image or print. "Invite family (private link)" opens REQ-05 instead.
4. Whoever receives the link taps it; the messenger shows the preview (BR-17); the page opens in the mini app inside Telegram or in a browser, in the language of LOC-01 BR-5.
5. "I can help" opens RSP-03 with the request context; a guest signs in or registers first (ACC-01), recording the source `request_link` (BR-16).
6. A donor may instead walk in and show the QR code or say the code; the registrar attaches the visit (MOD-03) and the credit moves the counters ([02 §3.2]).
7. Changes to state, counters, flags, site, consent or approved text re-render S1 and, under BR-14, re-issue the outputs.
8. When the request ends or is hidden, S1 gives way to its final page (BR-21), outputs are withdrawn and search engines lose the address; every old link, code and image leads there.

### 5.3 Alternative flows

- **A1 Code in the bot:** preview with status, "Open" and, before linking, "Register to help" (BR-18; BOT-01 BR-26).
- **A2 Requester on their own card:** the requester layer; a hidden request shows that it still works through invitation links and the centre (BR-11).
- **A3 Covered:** "Donors found" and "Join the reserve list" (`pledge.waitlisted`, RSP-03); share prompts stop (BR-15).
- **A4 Material change after approval:** S2 until re-approval ([02 §3.4] invariant 6), then new outputs.
- **A5 Transfer or donation-site change:** new details within the lag, the "place changed" line and re-issued outputs; the code is unchanged, so old copies lead to the new details (BR-14).
- **A6 Desk-originated request (MOD-06):** S1 exists at once; the centre may print S5 for a family (BR-24).
- **A7 Kill switches:** S3e or paused actions (BR-10, BR-23). **A8 Duplicate merged:** the survivor shows (BR-22).

### 5.4 States and transitions

REQ-04 owns no lifecycle and adds no state or transition ([02 §1.6] R-1; [00 §5.5] RF-3). It maps the states and flags of [02 §3.1] to renderings:

| State or flag read | Public rendering | Indexed (BR-20) | Outputs (BR-14, BR-15) |
|---|---|---|---|
| `request.draft`; `request.pending_moderation`, `request.needs_changes` or `request.rejected` before any approval; unknown code | S3d "This request is not available" | No | None |
| `request.active`, `request.partially_covered`, `request.covered` | S1 | Yes, unless named | Issued |
| `request.pending_moderation` or `request.needs_changes` after an approval | S2 | No | Withdrawn |
| Live with `request.on_hold` | S1 with the last approved text | Unchanged | Unchanged |
| Live with `request.stale` | S1 with "Need not recently confirmed" | Yes, unless named | Issued; prompts stop |
| Any state with `request.hidden_from_public` | S3b; pledged donors see the reduced card (BR-11) | No | Withdrawn |
| `request.fulfilled` | S3a | No | Withdrawn |
| `request.expired`, `request.closed`, `request.cancelled` | S3b "This request is no longer active" | No | Withdrawn |
| `request.closed` with reason `duplicate_merged` | The survivor's rendering (BR-22) | As the survivor | As the survivor |
| `request.archived` | S3c "This request has ended" | No | Deleted |
| Region under the CFG-06 board kill switch | S3e "Not available here now" | No | Withdrawn |

Re-opening ([02 §3.1]: a reversal within `request.reopen_window_hours`, a re-opened `request.expired`, a closure in error, a restored `request.cancelled`) restores S1 at the same address; compassionate, takedown and fraud endings never re-open ([02 §1.6] R-6).

### 5.5 Screens and key UI elements

**S1 Public request card** (ommaviy so'rov kartasi / публичная карточка запроса). Blocks in this order; an empty block is hidden, never shown as zero:
1. The CNT-02 banner slot for the request's region (CNT-02 BR-9).
2. "Blood donors needed" (Qon donorlari kerak / Нужны доноры крови), the code in large type, the status chip with the state's display name ([02 §1.1]), and "Checked and published by CENTRE on DATE" ("Registered at CENTRE" for desk-originated requests).
3. Progress (BR-5).
4. What is needed: component in words with an icon; "For a patient's replacement case" where `request.replacement` is set; "Donors who can help"; "K-negative donors only" where SHD-03 BR-24 applies; timing lines (BR-7).
5. Patient line (BR-3, BR-4).
6. Where to donate (BR-6): "Directions", "Call the centre", "What to bring" (CNT-01 block `what-to-bring`), "Donate near you".
7. Instructions and the latest public update (BR-12).
8. Explainers and the family-entitlement teaser (BR-8).
9. The scam warning above the actions "I can help" (primary), "Check if you can donate", "Share", "Save" (signed-in donors) and "Report" (BR-9, BR-10).
10. Footer: official handles, "Bedonor cards never show a family's phone number", "Loaded at HH:MM" when due (BR-2).

Text and actions load first; on phones the photo of a named card and the map load on tap. Error: "We could not load this request. Try again." with the code and a board link.

**S2:** the code and "The centre is checking this request again. Please check back later." (Markaz so'rovni qayta tekshirmoqda / Центр повторно проверяет запрос), board link, scam warning.

**S3 Final pages:** S3a shows component, donation-site city, code and "This request was fulfilled. Thank you to everyone who helped." (So'rov bajarildi / Запрос выполнен); S3b "This request is no longer active" (Bu so'rov endi faol emas / Этот запрос больше не активен), S3c, S3d and S3e show the code and their text only. All add "See open requests" (PUB-04), "Donate near you" (APT-01), "Need blood for a patient?" (REQ-01) and the scam warning.

**S4 Share sheet** ("Share" / Ulashish / Поделиться): "Share in Telegram", "Copy link", "Copy text", "Download image", "Show QR code", "Print", with a language picker for outputs (uz-Latn, uz-Cyrl, ru; default the interface language). The requester sees "Invite family (private link)" first (REQ-05) and the note "Anyone with the public link can see this card".

**S5:** a landscape image in the proportions messengers use for link previews, legible on a phone; an A4 print sheet (BR-13). **S6:** link preview and bot code preview (BR-17, BR-18). **S7 Staff preview:** S1, S5 and S6 from current data in every locale, watermarked "Preview — not public", inert, never indexed or publicly addressable; "Print sheet" works (BR-24).

**Channel matrix** ([00 §5.2]), MVP:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: link, QR, code, board | Complete | Partial: code preview (BR-18); Handoff → mini app | Complete | Notify (the requester's approval SMS carries the short link, SHD-04) | Assisted (staff read the code from a slip or screen) |
| Identification | None to read; sign-in to act (ACC-01, ACC-02) | Linked chat for the layers (BOT-01) | Launch data (BOT-04) | None | Assisted (document or QR card, DNR-01) |
| Read the card or final page | Complete | Partial: preview with status | Complete | None | Assisted (staff confirm the request by code, MOD-03) |
| Respond ("I can help") | Handoff → RSP-03 | Handoff → mini app; Complete from V1 (BOT-05) | Handoff → RSP-03 | None | Assisted (the donor gives the code; MOD-03 credits) |
| Share | Complete | Partial: forward the preview | Complete (share-to-chat, BOT-04) | None; people may paste the link themselves | Assisted (the centre prints S5 from S7) |
| Report a problem or fake copy | Complete (SAF-02) | Complete (Help → "Report a fake bot", BOT-01) | Complete | None | Assisted (support by phone, USR-06) |
| Recovery: ended, hidden, unknown code | Complete (final page with alternatives) | Complete (final state, no actions, BOT-01 BR-27) | Complete | None | Assisted |

## 6. Business rules

**Rendering**

- **BR-1 Code and addresses.** Each request has one request code [00 §2.11 Short code], issued at submission ([02 §3.1] draft row), which is BOT-01 BR-26's request share code. Format (proposed, OQ-1): prefix K plus six characters from PUB-03 BR-21's alphabet (3, 4, 6, 7, 9, A, C, E, H, K, M, P, T, X), shown as "K-3T9A4C"; random, never reused, unchanged by transfer, merge or re-opening, free of personal data (BOT-01 BR-25). It has one locale-free short link (LOC-01 BR-5) and, while BR-20 allows indexing, one address per live locale, made of the locale, a fixed page word and the code (LOC-01 BR-9). No address carries a name, place, diagnosis or the sharer's identity. The code opens the public rendering only: it never grants invitee rights (REQ-05) or claims a request (REQ-01, MOD-06).
- **BR-2 Current state only.** Each rendering reads the request at load ([02 §3.4] invariant 9) and follows section 5.4. Counters, status and flags change within `public_pages.publish_lag_minutes`; an end state, `request.hidden_from_public`, S2 or a kill switch takes effect within `request_page.hide_lag_minutes`. After `public_pages.open_page_refresh_minutes` an open page shows "Loaded at HH:MM" and "Refresh"; actions re-check the state at commit ([02 §1.6] R-4).
- **BR-3 Anonymised by default** (PRV-05; [00 §2.12 Publication consent]). Without a valid publication consent the patient line reads "Patient: AGE BAND, treated in CITY" (REQ-01's band; the hospital's SHD-01 city). With or without consent the card never shows the patient's own blood group, diagnosis or reason for treatment; the hospital's name (the donation site's own name excepted, BR-6), department, ward or physician; the anonymised patient ID; the contact person; any phone number but the centre's official one; the requester's identity or identity level ([00 §2.14 Verified mark]); the requisition; or the names and aliases of pledged or credited donors.
- **BR-4 Named cards.** With a valid PRV-05 publication consent, S1 adds the patient's name as consented, in the viewer's script (LOC-02), and the photo as SAF-05 cropped it. No photo is rendered when the age band is under 18, whatever is recorded, and TRS-01 receives a `minor_in_photo` item (CFG-07). Name and photo appear on S1 only, never on S2, S3, outputs, previews, page titles or image descriptions, and a named card is never indexed. Withdrawn consent, a takedown or any hiding removes them within `request_page.hide_lag_minutes`.
- **BR-5 Progress** ([02 §3.2]). "N of M donors": N is coverage (open plus credited pledge visits), M the target in donors needed (`OD-08` default; SHD-03 BR-16). "X have donated" counts credited visits, credits without a pledge included. Platelet, plasma and granulocyte requests say "donor visits". At zero, "No donors yet", without colour or warning. In `request.covered`, "Donors found" replaces the counter and "Join the reserve list" replaces "I can help" (RSP-03).
- **BR-6 Donation site.** The request donation site of ONB-03 BR-12 with its ONB-02 content, even when the site is not public (ONB-02 edge 10): names, address and landmark, "Directions" (SHD-02), reception hours for today and the next six days (ONB-02, CFG-03 calendar), the official phone and live centre notices [00 §2.7 Centre notice]. A site in `site.temporarily_closed` or a centre in `centre.suspended` shows that line and puts "Donate near you" first, which opens APT-01 with the request context (APT-01 BR-25); crediting elsewhere follows `OD-01` (RSP-04). The trust line names the centre that last approved, never a person.
- **BR-7 Timing lines.** Needed-by shows with REQ-01's urgency level while ahead ("Needed by 20:00 today"), then gives way to "Donors still welcome until DATE". Search-until reads "Open until DD.MM.YYYY"; platelet and granulocyte requests show their end time (SHD-03 BR-15); `request.stale` adds "Need not recently confirmed by the family". Times are Asia/Tashkent (LOC-01 BR-13; [02 §1.6] R-5).
- **BR-8 Explainers.** Replacement requests show CNT-01's `replacement-explainer` expanded under "How replacement donation works" (O'rnini to'ldiruvchi donorlik qanday ishlaydi / Как работает замещающее донорство). For REQ-04 it must state that the hospital asks families to replace blood used; that blood joins general supply; the patient is treated according to clinical need whether or not donors come ([03 §11], [03 U13]); every group helps ([01 §10.6] M-01, M-06); giving the code at the desk credits the donation to the request; and Bedonor never promises a donation goes to the patient ([00 §2.2 Directed donation]). Group-specific requests show the fixed line "Only donors of the groups listed can help with this request. The centre's doctors decide how donated blood is used." with the explainer collapsed. Every S1 then shows GAM-07's teaser (GAM-07 BR-9), generic and never revealing anyone's status (GAM-07 BR-10; [02 §12.3.2] invariant 6).
- **BR-9 Trust and safety.** The current PRA-01 short scam warning (SAF-01) stands above the actions and in every output. The footer shows the official handles (CFG-05 list; [00 §2.11 Official handle]) and "Bedonor cards never show a family's phone number. If a copy shows one, it is not from Bedonor." "Report" opens SAF-02 with the request reference and CFG-07 `report_reason` codes; "Someone asked me for money" preselects `scam_or_payment_request`, "This is a fake copy" `impersonation`. A report never changes the card; hiding comes only from SHD-04 flags and transitions after TRS-01 decisions.
- **BR-10 Actions.** "I can help" (Yordam bera olaman / Могу помочь) opens RSP-03 with the request context, after ACC-01 sign-in for a guest; RSP-03 applies its gates (identity level 1 [00 §4.2], intervals, open-pledge cap). "Check if you can donate" opens ELG-01; "Save" uses RSP-02. S2 and S3 have no actions. Under the CFG-06 pledging kill switch, S1 drops "I can help" and "Join the reserve list" and says "Responding through Bedonor is paused here. You can still donate at the centre and give the request code at the desk."
- **BR-11 Personal layers.** A signed-in viewer may see one private layer, never publicly cached, shared, printed or put in an output: (a) on their own request, the requester layer: state in plain words, expected time to decision before approval, hidden status, "Manage request" (REQ-03), "Invite family" (REQ-05), and GAM-07 BR-11's own line in `regular_donor_status.regular` or `regular_donor_status.expiring`; (b) the donor layer: their own pledge visits on the request with "Open my pledge" (RSP-03). On a request with `request.hidden_from_public`, donors with an open pledge visit, and only they, see a reduced card: code, donation site and their pledge. S2 and S3 pages carry no layer except the requester's link to REQ-03.
- **BR-12 Requester text.** Instructions (REQ-01) and the latest update marked public in REQ-03 (OQ-8) show only in their last approved version after SAF-05 and the PII checklist; while new text is held, the previous one stays (flag `request.on_hold`). Text keeps its language with the label "Written by the family"; Uzbek text is converted to the viewer's script by LOC-02 and marked "Converted automatically". Links in it are not clickable, and it never enters an output.

**Sharing**

- **BR-13 Output content.** Every output (image, print sheet, copy text, link preview) carries only "Blood donors needed"; the component in words; "Donors who can help" (LOC-01 BR-16 groups or "Any blood group"); the site's centre name and city; "Open until DD.MM.YYYY"; the code and short link, as a QR code on image and sheet; the scam warning; the official bot handle; and "Check the current status before you go". The sheet adds address, landmark, weekly hours as of printing, the official phone, three steps ("Check if you can donate", "Bring your identity document", "Give the request code at the desk") and "Printed on DD.MM.YYYY". Outputs never carry the patient line, a name or photo (named cards included, OQ-10), counters, "Donors found", urgency words, needed-by, requester text, personal phone numbers or donor data: copies outlive the moment and cannot be recalled. The bot code preview, composed when asked for, adds only the time-stamped status line of BR-18.
- **BR-14 Versions.** Outputs are re-issued when a field they carry changes: approval, re-approval, an extension (up to `request.max_extensions`), a transfer or a site change. Older copies still work through the unchanged code. For `request_page.place_change_notice_days` after a transfer or site change, S1 shows "The place of donation changed on DATE" above the site, and the requester layer offers "Share the updated card".
- **BR-15 When sharing is offered.** Only S1 offers S4. In `request.covered` or with `request.stale`, share prompts (RSP-03 confirmations, SHD-04's approval message) are dropped while "Share" stays. On S2, S3 and under a kill switch outputs are withdrawn: their image address returns the fixed Bedonor image and S5 cannot be printed. Bedonor never posts for anyone and never reads a person's contacts.
- **BR-16 Attribution.** Links and QR codes carry only the code and a method tag (`telegram`, `link`, `text`, `image`, `qr`, `print`), never the sharer's identity; a registration started from them records ACC-01's source `request_link` with the code as reference (ACC-01 BR-19).
- **BR-17 Link previews.** Share links carry no locale (LOC-01 BR-5), so previews are bilingual (OQ-4): title "Qon donorlari kerak · Нужны доноры крови — CITY", the fixed description "Open to see the current status. Bedonor never asks for money." in uz-Latn and ru, and the issued image. Ended, hidden, kill-switched or unknown codes preview as the fixed Bedonor preview without request facts. Messengers may cache an older preview, so previews never carry counters, status or urgency.
- **BR-18 Bot code preview** (BOT-01 BR-26, BR-27). In the chat language: the BR-13 facts, the status line stamped with its time ("Status at HH:MM: N of M donors", "Donors found" or the final-page text), "Open" and, before linking, "Register to help". Ended requests get their final text without actions; a hidden request previews only to its requester and to invitees recognised by their linked accounts, and as S3b to others; a kill-switched region gets "Not available here now". The reply is `public` [00 §5.1] with the footer (BOT-01 BR-2).
- **BR-19 Copy text.** Plain lines in the S4 language, starting "Blood donors needed in CITY" and ending with the short link and the scam warning, written with plain apostrophes so that it also fits an SMS (LOC-01 BR-11).

**Indexing and endings**

- **BR-20 Indexing.** Only S1 of a live, unhidden, unnamed request outside the board kill switch is indexable, its title and snippet built from BR-13 facts only (PRV-05: snippets never contain a name). S2, S3, S7, named cards and personal layers are never indexed; an address leaves the list within `request_page.hide_lag_minutes` of ceasing to qualify ([02 §1.4]).
- **BR-21 One final page for every unhappy ending.** `request.expired`, `request.closed` for any reason (the compassionate closure `patient_died` and the takedown `patient_withdrew_consent` included), `request.cancelled` and any request with `request.hidden_from_public` render the identical S3b, so no reason can be read from the page ([00 §2.2 Compassionate closure]; CFG-07 BR-10; [02 §1.6] R-12). Only an unhidden `request.fulfilled` renders S3a and `request.archived` S3c. Final pages show no counters, no celebration and no thanks but S3a's fixed line ([00 §5.6] WR-10).
- **BR-22 Duplicates.** A request closed with `duplicate_merged` renders the surviving request under the survivor's state and flags ([02 §15.3]).
- **BR-23 Switches.** Under CFG-06's public request board kill switch for the request's region, every public rendering, output and bot preview shows S3e while the requester and pledged-donor layers remain (proposed reading, OQ-3). Switches never change a request's state ([02 §1.6] R-7; [00 §2.15 Kill switch]).

**Staff and records**

- **BR-24 Staff preview.** MOD-01 shows S7 before approval and before re-approval, in every live locale; centre roles with [00 §4.6 M29] and platform roles with M44 open it for requests in their scope, hidden ones included; opening S7 of a named card is audited (PRV-03). A centre may print S5 from S7 for a family. PRV-05's consent screen shows the same preview, so the patient or representative sees exactly what becomes public (proposed to PRV-05).
- **BR-25 Publication log.** Per request, the system logs what was public and when: rendering, approved text versions, named or anonymised, outputs issued and withdrawn, index status. Centre and platform roles read it in MOD-01, TRS-01 and TRS-02 for complaints and, from V1, fraud cases (TRS-03). It is anonymised with the request at `request.archive_after_days`; a legal hold delays this (PRV-04).
- **BR-26 Abuse controls.** Code look-ups on the web and in the bot are throttled per device and chat (`bot.invalid_code_limit_per_hour`, SAF-03); unknown codes and never-public requests both get S3d, so nothing reveals that a request exists. SAF-03 throttles bulk fetching. Repeated "unknown relation" donors arriving with a public code are recorded at check-in (MOD-02) and feed pattern detection (SAF-01; [00 §2.14 Pattern detection]).

**Configurable parameters**

| Parameter | Default | Who can change |
|---|---|---|
| `public_pages.publish_lag_minutes` (PUB-03) | 5 | `platform_admin` |
| `public_pages.open_page_refresh_minutes` (PUB-03) | 30 | `platform_admin` |
| `request_page.hide_lag_minutes` (proposed, OQ-2) | 1 | `platform_admin` |
| `request_page.place_change_notice_days` (proposed, OQ-2) | 7 | `platform_admin` |
| `bot.invalid_code_limit_per_hour` (BOT-01) | 10 | `platform_admin` (SAF-03 settings) |

Read, not owned: `request.max_extensions`, `request.reopen_window_hours`, `request.stale_after_unanswered_nudges`, `request.archive_after_days` [02 §16.1]; `matching.<component>.units_per_donation_count` (SHD-03 BR-16).

## 7. Data

REQ-04 stores only its outputs and the publication log; every other field is read from its owner.

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Request code | Text, 7 characters | Yes, from submission | BR-1 alphabet; unique across code families; never reused | Public; printed; read at the desk |
| Short link, locale addresses | Address | While S1 exists | The code is the only identifier | Public |
| State, flags, coverage, target, credited visits | SHD-04 values [02 §3.1, §3.2] | Yes | — | Counts public; flags drive rendering |
| Component, accepted groups, K-negative flag | SHD-03 codes | Yes | SHD-03 BR-19, BR-22, BR-24 | Public |
| Needed-by, urgency, search-until, end time | Date-time, Asia/Tashkent | Search-until yes | [02 §3.5] limits | S1; outputs carry search-until only |
| Age band, hospital city | REQ-01 band; SHD-01 code | Yes | — | S1 only; the patient's personal data |
| Patient name, photo | PRV-05 consent; SAF-05 crop | No | Valid consent; no photo under 18 | Health data when shown (BR-4); S1 only |
| Donation site content | ONB-03 BR-12; ONB-02 | Yes | — | Organisation data; public |
| Instructions, latest public update | Text (REQ-01, REQ-03) | No | Last approved version | May hold the requester's personal data; S1 only |
| Output versions | Image and sheet per locale; version; issued and withdrawn times | Yes when live | BR-13 content only | Public while issued; deleted at archive |
| Preview texts | Bilingual title and description | Yes | BR-17 | Public |
| Publication log | Rendering, versions, consent mode, index status, time | Yes | Append-only | Centre and platform roles; anonymised at archive |
| View and share events | Event, method tag, channel, guest or signed in, region | Yes | No identifiers for guests | Aggregates (section 12) |

**Reference data:** SHD-01, SHD-03, ONB-02 and ONB-03 content, the CFG-03 calendar, CNT-01 blocks `replacement-explainer`, `what-to-bring` and the GAM-07 teaser, the PRA-01 short scam warning, CFG-05 official handles, CFG-07 `report_reason` codes and LOC-01 strings. **Seeded at MVP:** the K prefix in BOT-01's code registry (OQ-1), the fixed Bedonor preview image and the S1 to S7 strings in three languages.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Image, text or sheet from a request that ended weeks ago | QR, code and link lead to S3a or S3b with alternatives; "Open until" and "Printed on" show its age |
| E2 | A messenger keeps a cached preview after the end | It never carried counters or urgency (BR-17); tapping opens the final page |
| E3 | Takedown on a live card (PRV-05) | Hidden or closed; S3b within `request_page.hide_lag_minutes`; outputs withdrawn; downloaded copies cannot be recalled, as PRV-05's consent text states |
| E4 | Compassionate closure | The same S3b as any closure; no thanks or reason (BR-21) |
| E5 | Credit reversed within `request.reopen_window_hours` of fulfilment | S1 returns with recomputed counters and new outputs |
| E6 | Material change after approval | S2; outputs withdrawn; pledges kept, SHD-04 tells pledged donors; new outputs on re-approval |
| E7 | Edited instructions auto-held | Last approved text stays (BR-12) |
| E8 | A name or phone slipped past the checklist | `personal_data_exposed` report (urgent); TRS-01 hides the text or card; the log shows the exposure window (BR-25) |
| E9 | Photo consent recorded for a patient under 18 | No photo; TRS-01 item (BR-4) |
| E10 | Transfer after approval | New centre and site within the lag; change line; old copies resolve to new details; RSP-03 asks pledged donors to re-confirm ([02 §3.4] invariant 2) |
| E11 | Donation site closes during the search period | ONB-03 BR-12 (e) picks the next site, shown with the change line; with none left, the closure line and "Donate near you" first |
| E12 | Responsible centre suspended or closed | "This centre is not taking donors through Bedonor at the moment" and "Donate near you"; TRS-02 transfers; crediting elsewhere per `OD-01` |
| E13 | Requester suspended or banned | Cascade sets `request.hidden_from_public` ([02 §15.2]); S3b; pledged donors keep the reduced card |
| E14 | Requester deleted or deceased | A delegate or the centre takes over and S1 continues, or `requester_account_closed` closes it and S3b shows ([02 §15.2]) |
| E15 | "I can help" tapped as the request ends | RSP-03: "this is no longer possible" with the current status ([02 §1.6] R-4) |
| E16 | Guest under 18 or with a foreign number | ACC-01 refuses donor registration under 18 or applies its non-+998 route; reading and sharing still work |
| E17 | Relatives in another region | "Donate near you" (APT-01 BR-25); crediting elsewhere per `OD-01` |
| E18 | Walk-in with the code, no pledge | MOD-03 attaches by code; "X have donated" rises within `public_pages.publish_lag_minutes` |
| E19 | Fake copy with a phone or card number | Real outputs never carry one (BR-13); footer says so; "This is a fake copy" → SAF-02 `impersonation`, TRS-03 from V1; CNT-02 may warn |
| E20 | Fake QR code to a look-alike bot or site | Outputs print the official handle and short domain as text; "Report a fake bot" (BOT-01) |
| E21 | Code typed in Cyrillic, with spaces or hyphens | Read as Latin (BOT-01 BR-28) |
| E22 | Code guessing or scraping | Random codes, throttling, one S3d for unknown and never-public codes (BR-26) |
| E23 | Family text in Russian, viewer in uz-Cyrl | Interface uz-Cyrl; text as written, labelled; Uzbek text script-converted (BR-12) |
| E24 | Device in another time zone; needed-by passed | Tashkent times marked "Tashkent time"; "Donors still welcome until DATE" (BR-7) |
| E25 | Image generation fails | Link, text, QR and S1 work; "Image is being prepared"; preview uses the fixed image |
| E26 | Board kill switch turned on during sharing | S3e for the public; requester layer explains; state unchanged (BR-23) |
| E27 | Requester posts the private invitation link publicly | REQ-05 rules apply; S4 labels the two links apart |
| E28 | The donation site is the blood department of the patient's hospital | The site is public; the patient line still says city only (BR-3) |
| E29 | Two requests for one patient merged | The old link shows the survivor (BR-22) |
| E30 | Slow network or Telegram's in-app browser | Text and actions first; images on tap; mini app where available (BOT-04) |

**Offline and low-literacy** [00 §5.2]
- **OL-1 No connection.** A downloaded image or printed sheet keeps code, centre, city and date readable; the registrar types the code, so the donor needs no connection at the desk.
- **OL-2 No smartphone.** Families print S5, or the centre prints it from S7, for mahalla offices and hospital boards; relatives phone the centre's official number; proxy profiles come with DPR-09 (V1).
- **OL-3 Shared phone.** S1 is public content; personal layers need sign-in and the app PIN (ACC-05); the viewer's own health data never shows.
- **OL-4 Low literacy.** Icons with words, never colour alone; one primary action; a code that reads alike in Latin and Cyrillic, read out character by character by screen readers; short explainer sentences; plain-language mode from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); bilingual previews; outputs in the sharer's chosen language.
- **OL-6 Data cost.** On phones S1 loads text first and no photo, map or image until tapped; the image is compressed for messengers; reduced-data mode follows (PUB-06, V1).

## 9. Notifications and integrations

REQ-04 sends no notification and no budgeted message; nothing counts against the contact budget (SHD-08). SHD-04's approval, transfer and extension messages carry the short link and "Share" while the request is live (proposed to SHD-04).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Code preview | The request code is opened or typed in the bot | That person | `public` | T | Bot (sent by BOT-01) | BR-18; footer [00 §5.1 MS-7] |
| Shared card | A person shares from S4 | The chat, group or wall the person picks | `public` | Not a platform send | Telegram, any messenger, print | BR-13, BR-19 |
| Link preview | A messenger or search engine fetches the link | Anyone | `public` | Not a message | Messengers, search | BR-17, BR-20 |

**Calls:** SHD-04, SHD-03, SHD-01, SHD-02, ONB-02, ONB-03, CFG-03, PRV-05, SAF-01, SAF-02, SAF-03, SAF-05, PRA-01, CFG-05, CFG-06, CFG-07, CNT-01, CNT-02, GAM-07, LOC-01, LOC-02, LOC-03, ACC-01, ACC-02, RSP-02, RSP-03, ELG-01, APT-01, REQ-03, REQ-05, BOT-01, BOT-04, PRV-03. **Called by:** PUB-04, RSP-02, RSP-05, BOT-01, BOT-02, REQ-03, REQ-05, MOD-01, MOD-06, TRS-01, TRS-02, SHD-04, CNT-02, PUB-03; from V1 NTF-06 (posts follow BR-13 and BR-17), GRW-08 (story formats under BR-13), GRW-04 (virtual campaign pages reuse S4, BR-13 to BR-19 and the final-page pattern, never a patient line), BOT-05, PUB-05; V2 TRS-05.

## 10. Permissions and privacy

**Rights.** All renderings: [00 §4.6 M01]; requester layer: M04 (own); donor layer and its actions: M05 (own); S7 and the log: M29 for centre roles, M44 for platform roles; parameters: `platform_admin`.

**Data and legal basis** ([00 §5.4] LC-8) under Personal Data Law ZRU-547 (2019), operators as `OD-14` assigns them:

| Data | Class | Legal basis | Operator and processors | Retention |
|---|---|---|---|---|
| Anonymised need facts (component, groups, counts, site, age band, city) | Pseudonymous information about a patient's care; no identified person | The basis attested under PRV-05 at submission (patient's consent or legal representation) for an anonymised request | Platform; Telegram and the map provider as processors | Public while live; final page after; anonymised at `request.archive_after_days` |
| Patient name and photo | Personal and health data: a named card implies medical status ([00 §2.12 Health data]; ZRU-547 Art. 25), covered by medical secrecy (Health Law 265-I Art. 45) | PRV-05 publication consent at identity level 1, in the form `OD-09` sets; withdrawn by takedown | Platform | Public only while consent and a live state hold |
| Requester text | Personal data of the requester, possibly others | The requester's consent at submission (PRV-01, PRV-05), after SAF-05 and the checklist | Platform | With the request |
| Site content | Organisation data | Publication by the centre (ONB-02) | Centre | While published |
| Outputs and previews | As the need facts | As the need facts | Platform; messengers cache previews on their own terms | Withdrawn at end or hiding; deleted at archive |
| View and share events | No identifiers for guests; accounts only under ACC-01's analytics purpose | ACC-01's consent for service and analytics (PRV-01) | Platform | Aggregated; retention per PRV-04 (V1) |
| Publication log | Record of what was published, holding no more than the published data | The basis of the data it records; kept as part of the audit trail (PRV-03) | Platform | Anonymised at archive; legal hold delays (PRV-04) |

No donor health data is read: the donor layer shows only the viewer's own pledge visits, and the groups shown are the request's accepted groups, never the patient's or a viewer's. **Audit** (PRV-03): REQ-04 writes the publication log, S7 openings of named cards and parameter changes; public reads are not audited; transitions are audited by SHD-04 ([02 §1.6] R-2).

## 11. Localization and regional notes

- Interface strings in uz-Latn, uz-Cyrl and ru (LOC-01, LOC-03); Karakalpak (UZ-QR) and donor English from V1 (LOC-04). The Uzbek and Russian strings here are working terms until LOC-03 and CFG-04 review them ([00 §5.6] WR-3).
- S1's language follows LOC-01 BR-5 because links carry no locale; outputs use the sharer's choice; previews are bilingual (BR-17).
- Groups as LOC-01 BR-16 ("B(III) Rh−"); component names from SHD-03; plural forms per LOC-01 BR-15 ("2 донора", "5 доноров").
- Dates DD.MM.YYYY, 24-hour time, Asia/Tashkent; long dates on the print sheet [03 §9].
- A consented name shows in the viewer's script from LOC-02's dual-script storage, in the form PRV-05 recorded.
- Region and city names per [03 §3] from SHD-01; a station city is never derived from a regional capital.
- The code alphabet reads alike on Latin and Cyrillic keyboards (BOT-01 BR-28).
- Tone: non-emotive, no "save a life", no guilt, no promise that blood goes to the patient ([00 §5.6] WR-10); the explainer answers the belief that treatment waits for donors ([00 P3]; [03 §11]).
- Telegram is the main sharing channel [03 §6]; Instagram and Telegram story formats wait for GRW-08 (V1).

## 12. Analytics and success metrics

**Events** (no names, phone numbers or guest identifiers): `request_page_viewed` (rendering S1, S2 or S3a to S3e; entry: link, QR, web code, bot code, board, feed, alert, dashboard, search, invitation; method tag; channel; guest or signed in; region); `share_opened`; `share_completed` (method, output language); `preview_fetched` (messenger or search engine); `help_tapped`; `reserve_list_tapped`; `donate_near_you_tapped`; `eligibility_check_tapped`; `report_tapped` (preselected reason); `final_page_continued` (destination); `staff_preview_opened`.

**KPIs:** G1 to G5; median time from approval to first share; share-method mix; pledges per 100 S1 views by entry; final-page views per ended request by days since the end (the recirculation curve); `scam_or_payment_request` and `impersonation` reports per 100 live requests, falling each quarter; confirmed `personal_data_exposed` findings at zero; S1 text visible within 3 seconds on mobile networks for 75% of loads.

## 13. Acceptance criteria

| AC | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-16, E21 | An approved request with code K-3T9A4C | A guest types "к 3т9а4с" in the bot, then opens the short link on the web and registers from it | The bot previews the request; the page opens in the LOC-01 BR-5 language; the account records `request_link` with reference K3T9A4C; no address holds anything but the code |
| AC-2 | BR-2, 5.4, E6 | One request in each row of 5.4; a live request then given a material change | Each short link is opened by a guest | Rendering, index status and outputs match the row; a live request that ends shows S3b within `request_page.hide_lag_minutes`; the changed request shows S2 with its outputs withdrawn until re-approval |
| AC-3 | BR-3, G2, E28 | An anonymised replacement request for a patient of group B Rh− in a Samarqand haematology department, the hospital's blood department being the donation site | S1, image, copy text and preview render | S1 reads "Patient: AGE BAND, treated in Samarqand" and "Any blood group" and names the hospital only as the donation site in the site block; nothing shows the department, B Rh−, the anonymised patient ID, the contact person or a phone but the centre's |
| AC-4 | BR-4, E9 | A named card with photo and valid consent; another with consent and an age band under 18 | Both render | First: name and photo on S1 only, absent from outputs, previews, title and image description, page not indexed; second: name, no photo, a TRS-01 item |
| AC-5 | BR-5 | Target 4 platelet donor visits, 1 credited and 2 open; later coverage 4 with 2 credited | S1 is viewed each time | "3 of 4 donor visits", "1 has donated"; then "Donors found", "Join the reserve list", "2 have donated" |
| AC-6 | BR-6, E11, E12, E17 | A donation site that is a non-public hospital department, later `site.temporarily_closed`; a second request whose centre enters `centre.suspended` | S1 is viewed before and after; "Donate near you" is tapped | Before: address, landmark, today's hours, official phone, "Directions"; after: the next ONB-03 BR-12 site with the change line, or with none left the closure line and "Donate near you" first; the second shows the suspension line; "Donate near you" opens APT-01 with the request's site pinned |
| AC-7 | BR-7, E24 | An urgent request needed by 20:00 today, open until tomorrow; Tashkent time 21:10 | S1 is viewed on a device set to UTC | No "Needed by"; "Donors still welcome until DD.MM.YYYY"; "Tashkent time" shown |
| AC-8 | BR-8 | A replacement request and a group-specific platelet request | Both are viewed | First: `replacement-explainer` expanded with every required statement; second: the fixed line, explainer collapsed; both show the generic teaser and no donor status |
| AC-9 | BR-9, E19 | A live card | "Someone asked me for money" is tapped | SAF-02 opens with `scam_or_payment_request` and the request reference; the card is unchanged; warning and footer line show |
| AC-10 | BR-10, E15, E16 | A guest on S1; the pledging kill switch on in region B | The guest taps "I can help" as the request closes; a region-B card is opened | ACC-01 sign-in, then RSP-03 says "this is no longer possible" with the final state; the region-B card shows the paused line and no "I can help" |
| AC-11 | BR-11, E13 | A requester in `regular_donor_status.regular`; a donor with a pledge visit; a hidden live request with pledged donors | Each opens a card; the requester prints and shares | Requester layer with GAM-07's line and "Manage request"; the donor sees their pledge; on the hidden request pledged donors see the reduced card and others S3b; outputs show no layer |
| AC-12 | BR-12, E7, E23 | Approved instructions v1 in Russian containing a web address; edit v2 auto-held; a viewer whose interface is uz-Cyrl | S1 is viewed | The interface is uz-Cyrl; v1 shows in Russian, labelled "Written by the family", address not clickable; v2 only after clearing; neither in any output |
| AC-13 | BR-13, BR-19, E20 | A live replacement request | The ru image, copy text and print sheet are produced | Exactly the BR-13 facts, the official bot handle and short domain written as text; the sheet adds address, landmark, weekly hours, official phone, three steps and "Printed on"; no counters, urgency words, needed-by, patient line or requester text |
| AC-14 | BR-14, E10 | Outputs v1 issued; the request transferred to centre B | The old QR code is scanned | Outputs v2 carry B's site; S1 shows B's site with the change line for `request_page.place_change_notice_days`; the requester layer offers "Share the updated card" |
| AC-15 | BR-15, E27 | A request in `request.covered` | Its requester opens "Share"; a donor sees an RSP-03 pledge confirmation for it | "Invite family (private link)" first, with the public-link note; the confirmation has no share prompt; "Share" stays on S1 |
| AC-16 | BR-17, E2 | A live request that later closes | A messenger fetches the link before and after | Before: bilingual title, fixed description, image without counters; after: the fixed Bedonor preview without request facts |
| AC-17 | BR-18 | A live request with `request.hidden_from_public` | Its requester's linked chat, an invitee's linked chat and an unlinked chat send the code | The first two get the preview with status; the third gets the S3b text; all carry the footer |
| AC-18 | BR-20 | A live unnamed, a live named and an ended request | The indexed list is read | Only the first is listed, its snippet from BR-13 facts; the ended one left within `request_page.hide_lag_minutes` |
| AC-19 | BR-21, E1, E3, E4, E14 | Requests closed with `patient_died`, `no_longer_needed` and `requester_account_closed`, an expired one, and a live one after a takedown | Their links, and the QR code of an old printed sheet of one of them, are opened | All show the identical S3b without thanks, counters or reason; their image addresses return the fixed image |
| AC-20 | BR-21, E5 | A fulfilled request; a credit reversed within `request.reopen_window_hours` | Viewed before and after | S3a with component, city, code and the fixed thanks; then S1 with recomputed counters and new outputs |
| AC-21 | BR-22, E29 | Request A merged into live request B | A's link is opened | B's S1 shows |
| AC-22 | BR-23, E26 | The board kill switch on for UZ-SA | A guest and the requester open a Samarqand card | Guest: S3e, no outputs; requester: the layer with "Your card is not public in this region right now"; state unchanged |
| AC-23 | BR-24 | A named request awaiting moderation | The centre moderator opens S7 in MOD-01 | Every locale, image and preview as they will publish, watermark, inert actions, an audit entry, no public address |
| AC-24 | BR-25, E8 | A card shown named for two hours, then taken down | A platform moderator opens the log in TRS-01 | The named interval, outputs issued and withdrawn and index changes appear with times |
| AC-25 | BR-26, E22 | A chat sending wrong codes; a rejected request's code | Look-ups run | Past `bot.invalid_code_limit_per_hour` the chat is throttled; the rejected request and an unknown code both get S3d |
| AC-26 | E25 | Image generation failing | The requester opens "Share" | Link, text and QR code work; "Image is being prepared"; the preview uses the fixed image |
| AC-27 | E18 | A walk-in donor gives the code; MOD-03 credits it | S1 is reloaded | "X have donated" rose within `public_pages.publish_lag_minutes` |
| AC-28 | OL-6, E30 | A phone on a slow network | S1 opens | Text and actions appear before any image; photo and map load only on tap |

## 14. Open questions

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-01` | "Donate near you"; crediting at another centre | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / Republican Blood Transfusion Center | REQ-04 passes context only (BR-6); RSP-04 and MOD-02 decide |
| `OD-02` | Teaser and explainer say donations for a patient count toward regular-donor status | They are free donations and count; flagged for review | Ministry / RBTC | CNT-01 block versions (GAM-07 BR-9) |
| `OD-07` | Desk-originated requests get a card at creation | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | Rendering follows the state (5.4) |
| `OD-08` | "M donors needed" | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | Ministry / RBTC with hospitals | BR-5 reads SHD-03 BR-16 |
| `OD-09` | Form of the publication consent behind named cards | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | BR-4 reads only PRV-05's validity |
| `OD-14` | Operators of cards and outputs; messengers and maps as processors | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| CNF-53 | Teaser content: who qualifies and which donations count | Rolling 12 months; all free allogeneic types; paid and under-collected excluded; replacement counts; centre-issued proof | Ministry of Health | `recognition.regular_donor.*` tokens in the CNT-01 block [01 §12.1] |
| [03 U13] | The explainer's replacement statements | Replacement shares, quota and group mechanics unverified | RBTC | CNT-01 medical review of `replacement-explainer` |

Product questions:

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| OQ-1 | Is the share code the request short code issued at submission, and with which prefix? | Yes, one code for sharing and the desk; prefix K plus six characters of PUB-03 BR-21's alphabet, registered among BOT-01's prefixes and distinct from the REQ-05 and MOD-06 codes | Lead product manager with the SHD-04 and BOT-01 authors |
| OQ-2 | Where do `request_page.hide_lag_minutes` and `request_page.place_change_notice_days` live? | [02 §16.1], beside the request timers, edited by `platform_admin` | Lead product manager (owner of 02) |
| OQ-3 | Does CFG-06's public request board kill switch cover cards, outputs and bot previews? | Yes, keeping the requester and pledged-donor layers (BR-23) | CFG-06 author |
| OQ-4 | Which language do previews use when links carry no locale? | Bilingual uz-Latn and ru (BR-17); no locale hint in links | LOC-01 owner |
| OQ-5 | Which age bands appear publicly? | REQ-01's band coarsened to "child", "adult" or "older adult" on public surfaces | REQ-01 and PRV-05 authors |
| OQ-6 | [02 §3.1] says compassionate closures hide the card; [02 §3.3] and [00 §2.2] say "on request" | Always render S3b (BR-21); SHD-04 sets `request.hidden_from_public` automatically and 02 is aligned | SHD-04 author; owner of 02 |
| OQ-7 | Accept GAM-07 BR-11's own line on the requester's card? | Yes, in the requester layer only (BR-11) | GAM-07 and REQ-03 authors |
| OQ-8 | Are REQ-03 updates public? | Only the latest one the requester marks public, after SAF-05 (BR-12) | REQ-03 author |
| OQ-9 | Add "Share code", "Share image" and "Final page" to [00 §2.11]? | Yes, proposed under [00 §1.5] | Lead product manager |
| OQ-10 | May a consented name or photo ever appear in outputs? | Never: copies cannot be recalled after a takedown (BR-13) | Legal with the PRV-05 author |
