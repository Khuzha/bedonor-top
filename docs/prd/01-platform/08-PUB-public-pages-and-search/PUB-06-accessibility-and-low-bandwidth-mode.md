# PUB-06 — Accessibility and low-bandwidth mode

| Field | Value |
|---|---|
| Feature ID | PUB-06 |
| Portal | Platform (cross-cutting) |
| Area | Public Pages and Search |
| Priority | V1 |
| Status | Draft |
| Depends on | LOC-01 |
| Related | No feature depends on PUB-06; it sets rules for every surface. Works with LOC-02, LOC-03, CFG-03, CFG-05, CFG-06, CNT-01, CNT-02, PRA-01, PUB-01, PUB-02, PUB-03, PUB-04, PUB-10, REQ-01, REQ-03, REQ-04, APT-01, APT-02, APT-07, ELG-01, DPR-02, DPR-03, DPR-04, BOT-01, BOT-02, BOT-04, ONB-06, ACC-01, ACC-05, ACC-07, SAF-03, USR-06, NTF-01, NTF-03, STK-02, SHD-02, GMA-03, PRV-03; V1: LOC-04, CFG-04, USR-07, NTF-04, PUB-05, GRW-08, DNR-06, DPR-06, OPS-05; V2: NTF-07, BOT-06, PUB-09 |

## 1. Summary

PUB-06 makes Bedonor usable by people who rely on a screen reader, magnification, a keyboard or switch access, by people who read with difficulty and by people on slow or costly mobile data, and it makes that promise public. It has four parts. (1) The platform accessibility standard: WCAG 2.1 AA plus six WCAG 2.2 criteria on every public page and every Donor and Recipient Portal screen on the web and in the Telegram mini app, a baseline for staff surfaces, content rules for bots, messages and documents, and the audits, monitoring and release gate that keep the standard true. (2) The low-bandwidth mode, labelled "Save data" (Trafikni tejash / Экономия трафика) and called "reduced-data mode" in some PRDs, which loads text first and leaves images, maps, charts, documents and refreshes to a tap within a page-weight budget. (3) Plain-language variants of key copy, shown on screens and in bot and in-app messages to people who turn on "Plain language" (Oddiy til / Простой язык). (4) A published accessibility statement fed by a register of known barriers, with a reporting route and alternative formats. It serves [00 P1], who pays for a monthly data package and studies far from home; [00 P3], filling a request form at night on a weak signal; older relatives who read slowly and share phones ([03 §13], [03 U15]); and donors with disabilities. NHS Give Blood publishes statements for its website (partially WCAG 2.2 AA, monthly automated monitoring, alternative formats on request) and its app (partially WCAG 2.1 AA, VoiceOver, TalkBack, 200% text), but only in English and without a data-saving mode (research nhs-give-blood §2.5, §2.17, §4); none of the reference platforms researched offers plain-language variants. Bedonor needs all three because about half of Uzbekistan lives outside cities and regional stations work on unstable connections (research uzbekistan-context §1; [00 §5.3]).

## 2. Goals and non-goals

**Goals**

- G1 At the V1 audit, no open blocker (BR-42) on any core task (BR-3) on donor-facing surfaces; every serious finding fixed within `accessibility.serious_fix_days` of the audit report.
- G2 Every donor-facing page kind passes BR-27 at each release; in the field, the 75th percentile time to main text in low-bandwidth mode stays within `low_bandwidth.standard_text_ready_seconds` for the centre and city pages of every region with at least `disclosure.min_cell_size_count` sessions.
- G3 Before "Plain language" opens on a surface, every designated text there has an approved variant (BR-37), and at least 80% of reader-test participants answer each key group's comprehension question correctly.
- G4 100% of accessibility reports acknowledged within `accessibility.feedback_ack_working_days`; at least 90% of blockers fixed within `accessibility.blocker_fix_days`.
- G5 The statement is never older than `accessibility.statement_review_months` and is corrected within `accessibility.statement_update_working_days` of each audit report or blocker change.

**Non-goals** (owner): languages, formats and the interface-string catalogue (LOC-01); script conversion (LOC-02); translation tooling and coverage reports (CFG-04); writing articles, legal texts, templates, deferral texts and reason texts (CNT-01, PRA-01, CFG-05, CFG-02, CFG-07); physical access to venues such as step-free entry (ONB-02, APT-01); interpreter and assistance flags at the desk (DNR-09); voice calls (NTF-07, V2); SMS keywords and USSD (BOT-06, V2); the offline donor card (DPR-03) and offline recording at mobile sessions (SCH-07); complaints and the help centre (USR-07); the status page (OPS-05); how speed is engineered (architecture is out of scope; PUB-06 states outcomes).

## 3. Users and roles

| Role [00 §4.3] | Personas | In PUB-06 |
|---|---|---|
| `guest` | [00 P1, P3] | Uses S1's settings on the device, reads the statement ([00 §4.6 M01]), reports a barrier, asks for an alternative format |
| `donor`, `requester`; from V1 `family_proxy`, `team_champion`, `org_lead`, `event_volunteer` | [00 P1, P2, P3, P4] | As `guest`, plus the account setting "Plain language", which also governs their messages ([00 §4.1] rule 9) |
| Centre roles; from V1 `hospital_dept_user`, `regional_coordinator` | [00 P6, P7, P8] | Use staff surfaces at the BR-2 baseline with the low-bandwidth mode; report barriers; give the assisted routes of BR-23 at the desk, including the physician completing the official questionnaire on request and large-print printouts |
| `platform_admin` | [00 P9] | Keeps the barrier register, designation list, audit records, per-surface statuses, release-gate exceptions and PUB-06 parameters, with a second `platform_admin` approving (BR-35, BR-40); edits the statement in CNT-01 ([00 §4.6 M55]) |
| `support_agent` | [00 P10] | Works `accessibility` tickets (USR-06), opens and links register entries, delivers alternative formats, changes a holder's "Plain language" only at the holder's request ([00 §4.6 M42]) |
| `compliance_officer` | — | Reads the register and audits; agrees each `accepted_exception`; reviews the statement's legal wording with legal |
| `super_admin` | — | Reads; told when no second `platform_admin` can approve |
| Outside Bedonor: the accessibility auditor, RBTC medical reviewers, plain-language reviewers, reader-test participants | — | No account; named only in audit records and review references |

## 4. User stories

1. As a student on a monthly data package [00 P1], I want "Save data" to stop photos and maps loading so that checking a venue costs little, with everything still one tap away.
2. As a relative on a weak signal at night [00 P3], I want the request form to keep what I typed when the connection drops and to tell me plainly that it was not sent.
3. As a blind donor using TalkBack in Russian, I want to check eligibility, declare a walk-in intent and show my card without sighted help.
4. As a low-vision donor in the mini app, I want text twice as large without cards being cut.
5. As an older relative who reads slowly, I want the screens and reminders that matter in short, simple words, with the standard wording one tap away.
6. As a donor who meets a barrier, I want to report it in two taps and get help finishing my task today, not only a ticket number.
7. As a donor who cannot use PDF files, I want my certificate as a web page or in large print at the desk.
8. As a platform administrator [00 P9], I want known barriers to reach the statement without republishing it, and releases that break a core task to be stopped.
9. As a registrar on a slow connection [00 P6], I want uploaded requisition and certificate images to load only when I open them.
10. As a compliance officer, I want no disability or condition recorded because someone used these settings or reported a barrier.

## 5. How it works

### 5.1 Entry points

- The footer of every public page and every Donor and Recipient Portal screen, placed by PUB-01: "Accessibility" (with an eye icon and a text label), "Save data" and "Report an accessibility problem".
- Settings → "Accessibility and data" (Maxsus imkoniyatlar va trafik / Специальные возможности и трафик) on the web portal and in the mini app (BOT-04); the user menu of the Blood Center Portal and the Admin Portal.
- In context: S3's suggestion bar; "Show in simpler words" under designated texts; "Show (120 KB)" on placeholders.
- Donor bot: /help (BOT-01) links the statement and the report form; BOT-01's /language reply carries the "Plain language" switch.
- The desk: staff mention the settings, print large-print documents and complete the questionnaire on request.
- Admin Portal page "Accessibility" (S7).

### 5.2 Main flow

1. A guest opens a venue page (APT-01) on a slow connection. The page shows its main text within the standard-mode target (BR-27); after a second slow page in the same visit, S3 suggests "Save data" (BR-25).
2. The guest taps "Turn on". From the next view, images, maps, charts and documents become placeholders, lists shorten and nothing refreshes by itself (BR-26); a "Saving data" chip with "Turn off" stays in the header.
3. In S1 the guest chooses "Large" text and turns "Plain language" on; the device keeps the choices (BR-24, BR-31).
4. The guest registers (ACC-01). The new account takes "Plain language" from the device (BR-31); designated texts on screens and in bot and in-app messages now use approved variants (BR-32).
5. On a step that the screen reader cannot complete, the person opens "Report an accessibility problem" (S6). The form shows what it will attach (page, surface, locale, settings, browser family); the person describes the problem and chooses "I need help now" (BR-44).
6. USR-06 acknowledges with a ticket ID and helps finish the task by a route BR-23 allows; the `support_agent` opens or links a register entry with a proposed severity (BR-42, BR-43).
7. A `platform_admin` confirms the severity. A blocker gets a public workaround within `accessibility.blocker_workaround_hours`, which the statement shows at once through its generated block (BR-41), and a fix date.
8. The fix ships, a re-test marks the entry `fixed`, the statement drops it and the reporter is told (BR-42, section 9).

### 5.3 Alternative flows

- **Another device.** "Save data", text size and motion stay with each device; "Plain language" follows the account (BR-24, BR-31).
- **Bot-only person.** Messages follow the account's "Plain language", switched in the /language reply; an unlinked chat keeps a chat choice (BR-31). Telegram's own settings govern media and font size (BR-20).
- **Browser asks to save data.** With "Auto" the mode starts with one notice and "Turn off" (BR-25).
- **Staff on a weak connection.** The same mode on staff surfaces, with images on tap and live lists slowed (BR-26); the BR-2 baseline applies.
- **Alternative format.** Requested in S6, through support or at the desk, and delivered within `accessibility.alt_format_working_days` (BR-45).
- **Audit cycle.** Before the V1 claim and every `accessibility.audit_interval_months`: audit, register entries, per-surface statuses and statement review (BR-5, BR-40).
- **Release gate.** A release that changes donor-facing screens passes BR-4 or ships under a recorded exception.
- **Authoring variants.** Owners write variants in their own editors; approval needs a `plain_language` review plus the source's own reviews (BR-36); CFG-06 opens the switch per surface once BR-37's gate passes.

### 5.4 States and transitions

PUB-06 owns no machine and adds no state or transition ([00 §5.5 RF-3]). It reads:

- `account` [02 §10.1]: the settings apply in `account.active`, `account.locked` and `account.pending_deletion`; the restricted screens of `account.suspended` and `account.banned` follow the person's settings, and a change made there sends no message ([02 §10.1.2] invariant 6); `account.deleted` erases `plain_language`; after `account.merged` the surviving account keeps its own value; `account.deceased` (V1) receives nothing.
- `need_level` [02 §14.1]: `need_level.critical`, `need_level.needed`, `need_level.sufficient` and `need_level.unknown` are displayed under BR-8 and never changed here.
- `telegram_link.linked` [02 §10.2]: the chat that receives plain-language bot messages.
- `request.draft` [02 §3.1]: REQ-01's autosaved form, which BR-29 leaves to its owner.

Plain-language variants carry LOC-01's translation statuses (`missing`, `unreviewed`, `approved`, `stale`; LOC-01 §5.4), and only `approved` variants show (BR-32). Barrier register entries carry a status attribute owned by this feature, not a machine of `02-lifecycles` (proposed term, OQ-10):

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `open` | Recorded with a severity; no fix date | → `fix_planned`; → `fixed`; → `accepted_exception` | `support_agent` or `platform_admin` creates; `system` from a scan (BR-6) | Blocker: Task and alert to `platform_admin` holders; blocker and serious entries with a public description appear on the statement (BR-41) |
| `fix_planned` | Fix date set; blocker and serious entries carry a published workaround | → `fixed`; → `open` (date withdrawn); → `accepted_exception` | `platform_admin` | Expected month shown on the statement; overdue reminders (section 9) |
| `fixed` | Re-tested by a `platform_admin` who did not record the fix, or by the auditor | → `open` when a scan, audit or report finds the same failure (history kept) | `platform_admin`; `system` (scan) | Leaves the statement; linked reporters told (section 9) |
| `accepted_exception` | Outside Bedonor's control (third-party content) with a documented alternative route | → `open` when the alternative stops working or the third party changes | `platform_admin` with `compliance_officer` agreement | Stays on the statement with the alternative |

### 5.5 Screens and key UI elements

- **S1 Accessibility and data.** "Save data": Auto ("Follows your browser's data saver"), On, Off. "Text size": Standard, Large, Largest, with a sample sentence. "Motion": "Follow my device", "Always reduce". "Plain language": Off or On, with one standard and one plain example sentence; for signed-in people "Also used in your messages". "Reset these settings" (device settings only); links to the statement and S6. Offline: device settings apply at once; the account setting shows "Will be saved when you are back online".
- **S2 Low-bandwidth elements.** Header chip "Saving data · Turn off"; image placeholder "Image: ALTERNATIVE TEXT · Show (120 KB)"; map placeholder with address, landmark, distance, APT-01 BR-22's three direction links and "Show map (uses more data)"; documents as "Open as a page", then "Download PDF (210 KB)"; "Show more" under shortened lists; "Loaded at HH:MM · Refresh".
- **S3 Bars.** "Pages are loading slowly. Save data?" with "Turn on" and "Not now"; "Save data is on because your browser asks to save data" with "Turn off".
- **S4 Plain-language elements.** "Show in simpler words" (Soddaroq so'zlar bilan / Показать проще) under a designated text; when on, a "Plain language" marker with "Show standard wording" on each varied text; "In short" (Qisqacha / Кратко) summaries at the top of designated articles (BR-38).
- **S5 Accessibility statement** (Maxsus imkoniyatlar bo'yicha bayonot / Заявление о доступности). The fixed sections of BR-39; the generated block of BR-41 with per-surface status and "Known barriers" (what is affected, what to do instead, expected month); empty state "We know of no barriers at the moment. Tell us if you find one."; "Last reviewed DD.MM.YYYY", plus "Review overdue" when late (BR-40).
- **S6 Report an accessibility problem.** "What were you trying to do?" (the core tasks of BR-3 and "Something else"); "What happened?" (up to 1,000 characters, with "Please do not include health details"); "I need help now" or "Report only"; "How can we reply?" (support chat, email, for signed-in people "My Bedonor messages", or "No reply needed"); "We will also send: PAGE, LANGUAGE, SETTINGS, BROWSER". Results: the ticket ID and any known workaround (BR-43); on failure "Not sent. Your text is kept. Try again".
- **S7 Admin "Accessibility".** The register with filters (surface, feature, type, severity, status, overdue, source) and an entry editor with history; per-surface statuses with their basis; the designation list with plain-language coverage per surface and locale; audit records; release-gate exceptions; PUB-06 parameters. Empty states "No open barriers" and "No audit recorded yet: the statement shows 'Not yet audited'"; save errors "Not saved".

Channel matrix [00 §5.2] at V1:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: statement and settings | Complete (footer, Settings) | Partial: /help links the statement (BOT-01) | Complete | None | Assisted (staff show or print the statement) |
| Save data | Complete | None: bot messages are text only (CFG-05 BR-10); Telegram's own settings govern media | Complete; "Auto" rarely applies inside Telegram (unverified) | None | None |
| Text size and motion | Complete | None: Telegram's own font settings apply | Complete (up to 200%, BR-21) | None | Assisted (large print, BR-45) |
| Switch "Plain language" | Complete | Complete (/language reply, BOT-01) | Complete | None | None: staff explain; the person switches, or support does at the person's request (BR-31) |
| Read plain-language variants | Complete | Complete (designated dialogue and messages) | Complete | None: SMS keep standard texts (BR-34) | Assisted (staff explain; the physician completes the questionnaire on request, BR-23) |
| Report a barrier; urgent help | Complete | Handoff → support chat (USR-06) | Complete | None | Assisted (staff report it without the person's details) |
| Alternative format | Complete (request) | Partial: request in the support chat; public content delivered there as plain text | Complete (request) | None | Assisted (large-print printout) |
| Recovery when a step fails | Complete ("Not sent", entries kept, BR-29) | Complete (support chat) | Complete | None | Assisted |

## 6. Business rules

**Standard, scope and assurance**

- **BR-1 Donor-facing standard.** Donor-facing surfaces are LOC-01 BR-1's `public_web` and `donor_portal` (with the mini app): every public page (PUB-01 to PUB-04, REQ-04, APT-01, the statement, PUB-10's verification page; PUB-05 from V1) and every Donor and Recipient Portal screen, including from V1 the screens of `family_proxy`, `team_champion`, `org_lead` and `event_volunteer`. Each meets WCAG 2.1 level AA in every locale enabled on it, plus the WCAG 2.2 criteria 2.4.11 Focus Not Obscured (Minimum), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum), 3.2.6 Consistent Help, 3.3.7 Redundant Entry and 3.3.8 Accessible Authentication (Minimum) (OQ-1). BR-7 to BR-23 say how this lands in Bedonor; a feature PRD may be stricter, never looser.
- **BR-2 Staff-surface baseline.** Staff surfaces are LOC-01 BR-1's `centre_portal` (with the hospital department workspace from V1), `staff_bot` and `admin_portal`. At V1 they meet WCAG 2.1 criteria 1.3.1, 1.4.1, 1.4.3, 1.4.4, 1.4.11, 2.1.1, 2.1.2, 2.4.3, 2.4.7, 3.3.1, 3.3.2 and 4.1.2, plus BR-15 and BR-20; full 2.1 AA follows by V2 (OQ-2). Wide data grids may scroll both ways at 200% with their headers kept in view.
- **BR-3 Core tasks.** Audits, the release gate and severities use this list, each task tested end to end in every enabled donor locale: find a venue, its hours and directions (APT-01, PUB-03); check eligibility (ELG-01); register and sign in (ACC-01, ACC-02); declare a walk-in intent, book, change or cancel (APT-07, APT-02); see status and next date (DPR-02); show the donor card (DPR-03); read a request and pledge (REQ-04, RSP-03); create and manage a request (REQ-01, REQ-03); read history and documents (DPR-04); read the knowledge base (PUB-02); verify a document (PUB-10); change language (LOC-01); use S1; report a barrier (S6); contact support (USR-06); give, view and withdraw consent and delete the account (PRV-01, ACC-06). The list changes only under BR-35's approval.
- **BR-4 Release gate.** A release that adds or changes donor-facing screens ships only when, for those screens in every enabled donor locale, (a) automated checks find no confirmed failure of a BR-1 criterion, (b) a keyboard and screen-reader pass of each changed core-task step succeeds, (c) BR-27 holds and (d) no blocker (BR-42) is introduced. A `platform_admin` may let a failing release ship only for a security or safety fix, recording the reason and opening the register entry at once; the exception is audited (PRV-03) and listed in S7. Staff-surface releases may not fall below BR-2.
- **BR-5 Audits.** An audit of every core task and every public page kind (one template of page, such as a venue page, a request card or an article), following W3C's WCAG-EM method, precedes the first conformance claim. For that claim it is done by an organisation independent of the build team (OQ-5), and it repeats every `accessibility.audit_interval_months` and after a redesign of a core task. It covers NVDA with Chrome or Firefox on Windows, TalkBack with Chrome on Android, VoiceOver with Safari on iOS, the mini app in Telegram for Android and iOS, keyboard only, 200% text, a 320 CSS px width and forced colours; uz-Latn, uz-Cyrl and ru (en and kaa once LOC-04 enables them for donors); and at least `accessibility.audit_participants_min_count` participants with disabilities (blind or low vision, motor, deaf, reading difficulties) whom the auditor recruits (OQ-6). Findings enter the register (BR-42), and per-surface statuses follow the result (BR-40).
- **BR-6 Monitoring.** Automated checks run every `accessibility.scan_interval_days` on every public page kind in every enabled donor locale and on the signed-in core-task screens through synthetic test accounts, never real people's data. A confirmed new failure opens a register entry with source `scan` and severity `serious` until a `platform_admin` sets the severity.

**How the standard lands in Bedonor**

- **BR-7 Text alternatives and media.** Icons have names in the screen's language; decorative images are hidden from screen readers. Content images need alternative text in every locale in which their item is published (CNT-01 BR-6; also ONB-02 photos, GRW-06 logos, GAM-03 badge art, GRW-08 cards). Text never sits inside an image except a logo, and the facts on a generated image also appear on the page. QR codes always come with their short code or verification code as text (DPR-03, PUB-10, REQ-04); maps come with a list of the same places (APT-01); charts come with a table of the same values (PUB-09). A requester's photo (PRV-05) reads "Photo added by the requester" unless a description passed SAF-05; uploaded document images (GAM-01, DNR-08, MOD-01) read "Uploaded document" and sit outside the conformance claim. Video or audio, if a feature ever adds it, carries captions and a transcript in the page's language and never plays by itself.
- **BR-8 Colour and contrast.** Text meets WCAG 1.4.3; component borders, focus indicators, icons and chart marks meet 1.4.11, in the web's light and dark appearances and in both Telegram themes (BR-21). Colour never carries meaning alone: every status chip has a word and an icon or shape, including need levels (`need_level.critical`, `need_level.needed`, `need_level.sufficient`, `need_level.unknown` [02 §14.1], as STK-02 shows them), tiers (GAM-02), request, pledge and appointment statuses, SLA timers, slot availability and validation errors. Forced-colour modes keep icons, focus and borders visible.
- **BR-9 Keyboard and focus.** Every function works by keyboard in a logical order with visible focus; a "Skip to content" link starts every page; maps and embedded widgets never trap focus; dialogs keep focus inside and return it on close. After a step change, focus moves to the new step's heading; after a failed submission, to an error summary that links each field. Sticky elements (CNT-02's banner strip, S3, the mini app's bottom bar) never cover the focused element.
- **BR-10 Screen readers.** Each page has a unique title ("PAGE — Bedonor") and one main heading in its language, landmarks, ordered headings and tables with headers; controls expose name, role and state. Status messages ("Saved", "Not sent", "Copied", "3 new results") are announced without moving focus. Countdowns (code resend, holds, waiting periods) are announced when they start, `accessibility.countdown_announce_seconds` before they end and when the action becomes available, never every second. Text in a language other than the page's, such as the official Uzbek questionnaire wording beside its Russian version ([01 §7.1] R-QST-08, R-QST-09), is marked with its language (WCAG 3.1.2; LOC-01 BR-27).
- **BR-11 Spoken forms.** Accessible names give blood groups in LOC-01 BR-18's words, short codes and verification codes character by character, phone numbers in their groups ([00 §5.6 WR-6]), dates in LOC-01 BR-15's long form and amounts with the currency word (LOC-01 BR-16).
- **BR-12 Text size and reflow.** Content and functions survive 200% text (browser zoom, the device's font size or S1) and a 320 CSS px width without scrolling in two directions, except maps and data tables. WCAG 1.4.12 text spacing cuts nothing; long Uzbek words wrap instead of overflowing; portrait and landscape both work.
- **BR-13 Targets and gestures.** Targets meet WCAG 2.5.8, and primary actions on donor phone screens are at least `accessibility.primary_target_min_px` CSS pixels square. Map panning, sliders and reordering have buttons (2.5.7); nothing needs a path or multi-finger gesture, hover alone or moving the device.
- **BR-14 Forms.** Labels are visible, never placeholder-only; instructions come before the field; required fields are marked in words; name, phone, birth-date and address fields declare their autofill purpose (WCAG 1.3.5). Errors are in words, name the field and the fix with an example (LOC-01 BR-19), and keep the other entries. Data already given in the same process is offered again rather than asked again (3.3.7). Commitments (pledge, booking, consent, deletion) keep their owners' review, confirmation or cancellation routes (3.3.4).
- **BR-15 Time limits and locks.** A limit that would hide content or discard entries during use (ACC-05's health window under `account.step_up_validity_minutes`, the staff idle lock, a hold an owner sets on a chosen slot or item, form sessions) warns `accessibility.timeout_warning_seconds` ahead with "Continue"; "Continue" is an action of the person that extends the limit, at least `accessibility.timeout_extensions_min_count` times. Locks, ACC-05's PIN lock included, hide content but never discard entries. One-time code validity (`phone_verification.code_validity_minutes`, ACC-01) and SAF-03 challenges are security-essential: the remedy is a new code or challenge with the entries kept.
- **BR-16 Motion.** Nothing flashes beyond WCAG 2.3.1; nothing moves, scrolls or plays by itself for longer than 5 seconds without a pause control; carousels never advance by themselves. With "Always reduce" or the device's reduce-motion setting, celebrations (GAM-03 badges, DPR-05's group reveal), transitions and progress animations become static.
- **BR-17 Authentication.** Code, PIN and phone fields accept paste and autofill and never block password managers. No sign-in, step-up or recovery step needs recall or transcription without another way: the Telegram route, ACC-05's "Use another way" and assisted recovery through USR-06 (WCAG 3.3.8). SAF-03 challenges offer a route that needs neither sight nor puzzle-solving.
- **BR-18 Consistent help.** "Help", opening USR-06's routes and the statement, sits in the same place on every donor-facing screen and in the mini app menu; a function keeps the same name and icon everywhere.
- **BR-19 Documents.** Every PDF Bedonor issues to a person (PUB-10 documents; DNR-06, DPR-06 and GAM-04 certificates) is tagged with title, language, reading order, headings, table headers and alternative text, and shows its verification code as text. A web view with the same facts, behind the holder's sign-in, is offered before the download. Print views (PUB-02 articles, PUB-03 QR sheets) stay readable at 200%. Desk staff can print the person's documents in large print (BR-45; proposed to PUB-10).
- **BR-20 Messages and bots.** In the donor and staff bots every fact is in words: emoji only decorate; every inline button has words (BOT-02, ONB-06); messages read in order aloud, one item per line, with no tables built from spaces; links are buttons with words; an image any feature sends has a caption with every fact on it (GRW-08). A voice note gets one reply pointing to the buttons and the support chat (BOT-01 BR-35) until NTF-07 (V2). Emails, where CFG-05 enables them, have a plain-text part. SMS stay as LOC-01 BR-12 and [00 §5.1 MS-4] set them, and every link they carry opens a page that meets BR-1.
- **BR-21 Mini app.** Inside Telegram for Android and iOS the mini app meets BR-1; offers S1's text size up to 200% whether or not Telegram allows pinch zoom (unverified, OQ-7); uses Bedonor's own colours wherever a Telegram theme colour would fail BR-8; puts words on Telegram's main button; and never signals by vibration alone.
- **BR-22 Third-party surfaces.** Where a step leaves Bedonor, an accessible route stays inside it: the venue list and direction links for a map widget (APT-01 BR-22, SHD-02); identity level 1 by self-declaration or at the desk for OneID and MyID pages (ACC-03, ACC-04); the web portal for a Telegram client. The statement lists these as not covered (BR-39); their barriers are `accepted_exception` entries (BR-42).
- **BR-23 Assisted routes.** Every core task has a route that needs no screen: the desk (DNR-01), the support chat (USR-06) or a centre's phone (PUB-03). At the desk the physician completes the official questionnaire at the donor's request (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 14 and App. 1; [01 §7.1] R-QST-01). A workaround never asks staff or support for what [00 §4.7 SG-9] forbids on another person's account (a consent, a medical decision, a new pledge); the person is pointed to the bot buttons or the desk instead.

**Low-bandwidth mode ("Save data")**

- **BR-24 Settings on the device.** "Save data" (`auto` by default, `on`, `off`), "Text size" (`standard`, `large`, `largest`: 100, 150 and 200% of the size the browser or Telegram already uses), "Motion" (`follow_device`, `always_reduce`) and, for people not signed in, "Plain language" are kept only on the device, never sent with an identifier, and apply to every Bedonor page in that browser or mini app. "Reset these settings" restores the defaults.
- **BR-25 Auto and suggestion.** `auto` turns the mode on while the browser signals a data-saver preference and shows S3's notice once per visit; `on` and `off` override it. When two pages in one visit each take longer than `low_bandwidth.suggest_slow_load_seconds` to show their main text, S3 suggests the mode, at most once per device per `low_bandwidth.suggest_cooldown_days`. Measurement never switches the mode on by itself.
- **BR-26 What the mode changes.** On donor-facing and staff surfaces: (a) content images, photos, partner logos, badge art and uploaded images load only on "Show", which states the size, while interface icons and the official mark stay; (b) maps and map images load only on "Show map"; (c) media never load before "Play"; (d) charts become tables; (e) lists load `low_bandwidth.list_page_size` items at a time where their owner's page size is larger (for example APT-01's `venue_finder.page_size`); (f) pages never refresh by themselves and show "Loaded at HH:MM · Refresh" (as APT-01 BR-30), except lists their owner marks live (the MOD-01 inbox, SCH-03's arrival monitor), which refresh at most every `low_bandwidth.live_refresh_min_seconds`; (g) nothing is fetched before a tap; (h) one weight of the platform font loads, once; (i) motion is reduced as BR-16; (j) documents open as a page first, the PDF with its size, and share images (GRW-08) are built only on request.
- **BR-27 Budgets.** On the reference network (`low_bandwidth.reference_downlink_kbps`, `low_bandwidth.reference_rtt_ms`) with an empty cache, the first view of each donor-facing page kind in the mode transfers at most `low_bandwidth.page_budget_kb`, the platform font excluded, and shows its main text within `low_bandwidth.text_ready_seconds`; in standard mode the main text shows within `low_bandwidth.standard_text_ready_seconds`. No content image is delivered heavier than `low_bandwidth.image_delivery_max_kb` at the size displayed, whatever was uploaded (CNT-01, ONB-02). A breach found after a release becomes a register entry of type `low_bandwidth`.
- **BR-28 What never changes.** The mode removes no function, status or fact, and every hidden item is one tap away. Always shown: forms and buttons; warnings, SAF-01's scam warning included; CNT-02 emergencies and warnings; legal texts and consents (PRA-01); statuses and need levels; the official-handle footer; the donor card's QR code and verification QR codes; SAF-03 challenges.
- **BR-29 Interrupted connections.** On every surface, what is on screen stays when the connection drops. A submission without an answer shows "Sending…", ignores a second tap and after `low_bandwidth.submit_timeout_seconds` reads "Not sent. Your entries are kept. Try again"; nothing shows as done before the platform confirms it ([00 §5.3 DP-1]); a repeated submission never creates a second object, the owner's concurrency rule deciding ([02 R-4]). PUB-06 stores no entries beyond the open page; drafts exist only where their owner keeps them, such as REQ-01's `request.draft` [02 §3.1]. A page that cannot load shows a light error page with "Try again", the support routes and the bot link.
- **BR-30 Graceful pages.** The public pages of PUB-01 to PUB-04, REQ-04 and APT-01, PUB-02 articles, the statement and PUB-10's verification page show their text and links even when their interactive parts fail to load or the browser is too old to run them; an interactive step that cannot run says so and offers the bot link and the centre's phone.

**Plain language**

- **BR-31 The setting.** "Plain language" is off by default. A signed-in person's is the account setting `plain_language`, used on every device and for bot and in-app messages; a guest's is a device choice; an unlinked bot chat's is kept like LOC-01 BR-6's chat language and moves to the account on linking. A new account takes the choice in effect where it is created (the device or the chat), as LOC-01 BR-8 does for language. At sign-in to an existing account, a device choice of "on" over an account value of "off" raises one question, "Use plain language for your account?", whose answer is final on that device (as LOC-01 BR-7). Only the holder changes the account setting, or a `support_agent` at the holder's request from a verified channel with a reason (as LOC-01 BR-28); centre staff cannot.
- **BR-32 Display.** With the setting on, a designated text (BR-35) shows its plain-language variant when one is `approved` and current in the text's effective locale (LOC-01 BR-4), otherwise its standard text in that locale. A variant never stands in for another language, and LOC-01's fallback chain serves standard texts only. "Show standard wording" toggles one text. "Show in simpler words" under a designated text turns the setting on (for the account when signed in), with "Undo".
- **BR-33 Variant content.** A variant says what its source says: (a) the same placeholders or fewer; (b) no link or contact its source lacks (`loc.contact_allowlist`, LOC-01); (c) the source's sensitivity class, with no more personal or medical detail ([00 §5.1 MS-1]); (d) no sentence longer than `plain_language.max_sentence_words` words, one action per message, numbers in digits, dates in long form, no double negatives, "Siz" and "вы" and wording independent of the reader's sex (LOC-01 BR-27); (e) the channel's length limits (CFG-05 BR-10). Imports and editors refuse a variant that breaks (a), (b) or (e) or contains a term on CFG-05's blocked list (CFG-05 BR-11), warn on (d), and leave (c) to the reviewers of BR-36.
- **BR-34 Exclusions.** No variant exists for SMS texts (gateway pre-approval, CFG-05 BR-16, [03 U6]); fixed-wording keys (CFG-05 BR-7); the bot, SMS and email bodies of `health` templates (CFG-05 BR-6); PRA-01 legal texts, whose PRA-01 summary is their plain form; the official questionnaire wording, whose RBTC-approved plain-language version already shows on screens (CFG-02; [01 §7.1] R-QST-08, CNF-40); reason and deferral texts whose class wording is fixed (CFG-02, CFG-07); staff surfaces; and text that people wrote themselves.
- **BR-35 Designation and approvals.** `platform_admin` keeps the designation list: LOC-01 catalogue key groups, CFG-05 template keys (their Telegram and in-app texts) and CFG-02 donor guidance texts that need a variant, each with surfaces, core task and owner feature. Seed: the screen, help and error texts of the core tasks (BR-3); ELG-01 result headlines and next steps; APT-04 reminders and preparation texts; LCY-01 aftercare; LCY-02 next steps for class A deferrals; REQ-01 questions and REQ-03 status texts; REQ-04's replacement-donation explainer; ACC-01 and ACC-03 help texts. The designation list, the core tasks (BR-3) and PUB-06's parameters change only through CFG-03's `config_change`, approved with step-up by a second `platform_admin` ([00 §4.7 SG-3] as extended under [00 §6.2 PR-9]); without one, S7 shows "No second approver" and `super_admin` is told.
- **BR-36 Review.** A variant becomes `approved` only with a review reference of the new kind `plain_language` (proposed for CFG-04 BR-12) plus every review its source needs: RBTC medical sign-off for medical texts (CFG-02 BR-15); RBTC sign-off and a `compliance_officer` review for `health` in-app texts (CFG-05 BR-7). The first approval of a key group in each locale also records a reader test with at least `plain_language.reader_test_min_count` participants who read that locale. A source change makes the variant `stale`, which hides it (BR-32) and gives the owner a Task. uz-Cyrl variants are converted by LOC-02 from the approved uz-Latn and proofread (LOC-01 BR-4). Until CFG-04 is live, variants travel through LOC-01's file route (LOC-01 BR-24).
- **BR-37 Opening the switch.** CFG-06 opens "Plain language" on a donor surface of LOC-01 BR-1 only when every designated text used there has approved uz-Latn and ru variants and a proofread uz-Cyrl. Designated texts added later fall back to standard wording and appear in CFG-04's coverage report until approved; they never close the switch. Karakalpak and donor English variants are optional until the LOC-04 owner requires them.
- **BR-38 Summaries.** The CNT-01 launch-list items of the categories `who-can-donate`, `prepare-and-aftercare` and `replacement-donation`, and the statement, open with an "In short" summary of at most `plain_language.summary_max_characters` characters, written to BR-33, shown to every reader and reviewed with the item (CNT-01 BR-10; proposed field). PRA-01 summaries follow BR-33's wording rules (proposed to PRA-01).

**Statement, register and feedback**

- **BR-39 Statement content.** The statement is the CNT-01 `page` `accessibility-statement` in category `using-bedonor`, with legal review added to the item (CNT-01 BR-10), published in every enabled donor locale and linked from every footer, BOT-01's /help and S1. Fixed sections: what it covers (BR-1, BR-2, bots, messages, documents); the standard; status per surface ("Fully conformant", "Partially conformant", "Not conformant", "Not yet audited") with the audit date, auditor and method; known barriers (BR-41); what is not covered (BR-22); assisted routes (BR-23); how to report and get help, with BR-44's times; alternative formats (BR-45); how to complain (USR-07, V1) and other remedies once legal confirms them (OQ-4); "Last reviewed DD.MM.YYYY".
- **BR-40 Statement upkeep.** A `platform_admin` reviews the statement at least every `accessibility.statement_review_months`; past that date S5 shows "Review overdue". Per-surface statuses are S7 data rendered by BR-41: any one `platform_admin` lowers a status at once; raising one needs an audit or re-test record and a second `platform_admin`. The text is corrected within `accessibility.statement_update_working_days` of an audit report, a blocker's opening or closing, or a release-gate exception.
- **BR-41 Generated block.** The statement embeds a block generated at view time, as CNT-01 BR-3 does for deferral blocks (proposed to CNT-01): the per-surface statuses, then every blocker or serious entry in `open`, `fix_planned` or `accepted_exception` that has a public description, in the reader's locale through LOC-01's fallback chain, with who is affected, what to do instead and the expected fix month ("Later than planned" when overdue). Minor entries appear as a count.
- **BR-42 Barrier register.** An entry records surface, feature ID, page kind, locale, type (`wcag` with the criterion, `low_bandwidth`, `plain_language`, `third_party`), severity, source (`audit`, `scan`, `report`, `staff`, `release_check`), status (5.4), the workaround and public description per donor locale, the fix date, the owner feature and linked ticket IDs, and nothing about any person. Severity is `blocker` when a core task cannot be completed with an assistive technology, at 200% text, by keyboard or in the low-bandwidth mode and the same channel offers no other route; `serious` when it can be completed only with real difficulty or in another channel; `minor` otherwise. A blocker gets a published workaround within `accessibility.blocker_workaround_hours` and a fix within `accessibility.blocker_fix_days`; serious and minor entries are fixed within `accessibility.serious_fix_days` and `accessibility.minor_fix_days`. `fixed` needs a re-test by a `platform_admin` who did not record the fix, or by the auditor; the same failure found again reopens the entry. `accepted_exception` needs a documented alternative route and the agreement of `compliance_officer`.
- **BR-43 Duplicate reports.** A report of an already registered barrier is linked to its entry, not counted again; the reporter gets the known workaround at once and the outcome when the entry closes.
- **BR-44 Reporting and urgent help.** S6 works for guests and signed-in people on every surface. It creates a USR-06 ticket of category `accessibility` (proposed) holding the page address, surface, locale, S1 settings, browser family and time that the person saw before sending, and it is limited by SAF-03 without a puzzle-only challenge. USR-06 acknowledges within `accessibility.feedback_ack_working_days`, triages into the register within `accessibility.feedback_triage_working_days` and tells the reporter the outcome. "I need help now" shows the support chat with its hours, the phone and hours of the person's nearest centre (PUB-03) and, for a patient who needs blood, MOD-06's desk route; support completes what [00 §4.7 SG-9] allows on the person's behalf and points to the bot or the desk for the rest.
- **BR-45 Alternative formats.** On request through S6, support or the desk, Bedonor provides within `accessibility.alt_format_working_days`: public content as an accessible page or plain text in the support chat or by email; the person's own documents as their web view (BR-19) or a large-print printout at a centre desk; an explanation in person at the desk. Health content goes only behind sign-in or at the desk ([00 §5.1]). Braille, audio recordings and sign-language video are not offered at V1, and the statement says so (OQ-14).
- **BR-46 No disability data.** Bedonor never asks why a person uses a setting, never infers a condition from settings, reports or behaviour, and never shows settings to centre staff. S6 asks people not to include health details, and `support_agent` records no condition in ticket fields or the register. Settings serve rendering, support and aggregate statistics only: never an NTF-05 audience, RSP-01 matching, eligibility, priority or reliability scoring (SAF-04), as LOC-01 BR-29 rules for language. Aggregates below `disclosure.min_cell_size_count` (GMA-03) are suppressed.

**Configurable parameters** (new names proposed for [02 §16] under [00 §5.5 RF-2], OQ-10; seeded at deployment; changed under BR-35's approval)

| Parameter | Default | Who can change |
|---|---|---|
| `accessibility.audit_interval_months` | 12 | `platform_admin` with a second `platform_admin` |
| `accessibility.audit_participants_min_count` | 5 | Same |
| `accessibility.scan_interval_days` | 7 | Same |
| `accessibility.countdown_announce_seconds` | 30 | Same |
| `accessibility.primary_target_min_px` | 44 | Same; never below WCAG 2.5.8 |
| `accessibility.timeout_warning_seconds` | 60 | Same; never below the 20 seconds of WCAG 2.2.1 |
| `accessibility.timeout_extensions_min_count` | 10 | Same; never below the 10 of WCAG 2.2.1 |
| `accessibility.statement_review_months` | 12 | Same |
| `accessibility.statement_update_working_days` | 10 | Same |
| `accessibility.blocker_workaround_hours` | 48 | Same |
| `accessibility.blocker_fix_days`, `accessibility.serious_fix_days`, `accessibility.minor_fix_days` | 30, 90, 180 | Same |
| `accessibility.feedback_ack_working_days`, `accessibility.feedback_triage_working_days` | 2, 5 | Same; complaints follow USR-07 (`OD-12`) |
| `accessibility.alt_format_working_days` | 10 | Same |
| `low_bandwidth.reference_downlink_kbps`, `low_bandwidth.reference_rtt_ms` | 400, 400 | Same (OQ-9) |
| `low_bandwidth.page_budget_kb` | 150 | Same |
| `low_bandwidth.text_ready_seconds`, `low_bandwidth.standard_text_ready_seconds` | 5, 8 | Same |
| `low_bandwidth.image_delivery_max_kb` | 200 | Same |
| `low_bandwidth.list_page_size` | 10 | Same |
| `low_bandwidth.suggest_slow_load_seconds`, `low_bandwidth.suggest_cooldown_days` | 8, 30 | Same |
| `low_bandwidth.live_refresh_min_seconds` | 60 | Same |
| `low_bandwidth.submit_timeout_seconds` | 30 | Same |
| `plain_language.max_sentence_words` | 15 | Same |
| `plain_language.reader_test_min_count` | 5 | Same |
| `plain_language.summary_max_characters` | 600 | Same |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Save data | Enum | Yes, `auto` | `auto`, `on`, `off` | On the device only; not personal data |
| Text size | Enum | Yes, `standard` | `standard`, `large`, `largest` | On the device only |
| Motion | Enum | Yes, `follow_device` | `follow_device`, `always_reduce` | On the device only |
| Plain language (device or unlinked chat) | Boolean | Yes, off | — | Device: not personal data; unlinked chat: as LOC-01's chat choice |
| Suggestion record | Date of the last S3 suggestion | No | — | On the device only |
| `plain_language` | Boolean | Yes, off | Changed under BR-31 | Ordinary personal data; self and `support_agent`; never centre staff, never public |
| Change record | Old and new value, time, channel (web, mini app, donor bot, support), actor, reason for support changes | One per change | — | Self (latest change); support console |
| Designation entry | Item (catalogue key group, template key or CFG-02 text), surfaces, core task, owner feature, added by, date | Yes | Existing item; unique | Not personal |
| Plain-language variant | Text per locale and plural form; LOC-01 status; review references (kind, organisation, date, reader-test count); source version | Per designated item and locale | BR-33, BR-36 | Reviewer names only in the review reference |
| Register entry | ID `A11Y-YYYY-NNNN`; the fields of BR-42; history of changes with actor and time | All except the criterion (types other than `wcag`), the fix date (while `open`) and ticket IDs | Public description and workaround up to 300 characters per locale | No personal data; S7 readers (OQ-12) |
| Per-surface status | Surface, status, basis (audit or re-test record), set by, approved by, date | Yes | BR-40 | Public through BR-41 |
| Audit record | Date, scope, auditor organisation, method, assistive technologies and browsers, locales, participant count, result per surface, report (PDF up to 20 MB) | All | BR-5 | No personal data; participants' details stay with the auditor |
| Release-gate exception | Release reference, screens, failed checks, reason, register entry, `platform_admin`, time | All | Security or safety fixes only (BR-4) | Audited |
| Accessibility ticket (USR-06) | Category `accessibility`; page address; surface; locale; S1 settings; browser family; time; task; description (up to 1,000 characters); urgent flag; reply route; for BR-45 the format, content reference, channel and due date | Category, page address, description | SAF-03 limits | Personal (reply route, description); may hold volunteered health data (BR-46); USR-06 retention |

**Reference data and seeds.** The WCAG criteria of BR-1 and BR-2 with numbers and short names (English as W3C publishes them; Russian and Uzbek working names, unverified until CFG-04's legal-term glossary reviews them); the core tasks (BR-3); the assistive-technology set (BR-5); the severity definitions (BR-42); the designation seed (BR-35); the statement in uz-Latn, uz-Cyrl (converted by LOC-02 and proofread) and ru, showing "Not yet audited" until the first audit (BR-5); S1 to S7 strings as LOC-01 catalogue keys. Until CFG-04 (V1) is live, variants and their review references travel by LOC-01's file route.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | The browser asks to save data but the person chose "Off" | "Off" wins; no notice (BR-24, BR-25) |
| 2 | Save data on; a request card with the patient's photo (PRV-05) | "Photo added by the requester · Show (size)" (BR-7, BR-26) |
| 3 | Save data on; the donor opens the card | The QR code shows in full (BR-28) |
| 4 | Save data on; a CNT-02 emergency for the region | Shown in full (BR-28) |
| 5 | Save data on; the person needs directions | Address, landmark, distance and three direction links; "Show map" on tap (BR-26) |
| 6 | A page kind exceeds its budget in a release | The gate blocks it; under an exception, a `low_bandwidth` entry opens (BR-4, BR-27) |
| 7 | Slow pages while `auto` has no browser signal | One suggestion; "Not now" silences it for `low_bandwidth.suggest_cooldown_days`; never switched on by measurement (BR-25) |
| 8 | The connection drops during a REQ-01 submission | "Not sent", entries and `request.draft` kept; a retry the server had received opens the existing request ([02 R-4]) (BR-29) |
| 9 | Cleared storage, a private window or a shared computer | Defaults return; "Reset these settings" for the next user; nothing personal kept (BR-24) |
| 10 | The mini app where Telegram blocks pinch zoom | S1's text size up to 200% (BR-21) |
| 11 | Telegram's dark theme with a colour that fails contrast | Bedonor's colour is used (BR-21) |
| 12 | A screen-reader user reads health results past the step-up window | Warning with "Continue", which renews the window (BR-15; ACC-05 BR-28) |
| 13 | The staff idle lock during a long entry | Warning first; entries kept behind the lock (BR-15) |
| 14 | A code expires while a person with a motor impairment types | A new code; the number stays entered (BR-15) |
| 15 | A blind guest meets a SAF-03 challenge | A route needing neither sight nor puzzle-solving (BR-17) |
| 16 | Plain language on; the ru variant is `stale` or missing | The standard ru text, never the uz-Latn variant (BR-32) |
| 17 | Plain language on; a `health` reminder | The bot body stays the neutral notice; the in-app text uses its variant only if approved with RBTC and `compliance_officer` reviews (BR-34, BR-36) |
| 18 | A variant import adds `{centre_phone}`, a typed number or a new link | Refused (BR-33) |
| 19 | Device "Plain language" on, account off, at sign-in | One question; the answer is final on that device (BR-31) |
| 20 | A relative asks support to turn on a donor's plain language | Refused unless the holder asks (BR-31) |
| 21 | `account.suspended` changes a setting; `account.deleted`; `account.merged` | Applied without a message; erased; the survivor keeps its own value (5.4) |
| 22 | A guest reports without a reply route | Ticket ID on screen; "We cannot reply; the statement shows updates" (BR-44) |
| 23 | A report names a diagnosis | It stays only in the person's text under USR-06 retention; nothing in ticket fields or the register (BR-46) |
| 24 | Many reports from one network | SAF-03 limits, never a puzzle-only challenge (BR-44) |
| 25 | A barrier inside a map widget or the OneID page | `accepted_exception` with the alternative route; listed on the statement (BR-22, BR-42) |
| 26 | "I need help now" at 02:00 for a patient who needs blood | Support hours, the centre's phone and hours and MOD-06's desk route; nothing promised that support cannot do (BR-44) |
| 27 | A blocker stops screen-reader users from pledging | Workaround: BOT-02's buttons or the desk; support never pledges on the person's behalf ([00 §4.7 SG-9]) (BR-23) |
| 28 | An audit shows the statement claims too much | One `platform_admin` lowers the status at once; the text is corrected within `accessibility.statement_update_working_days` (BR-40) |
| 29 | The statement passes its review date | "Review overdue" shown; Task (BR-40) |
| 30 | A published image lacks uz-Cyrl alternative text | The scan opens an entry; CNT-01 refuses new versions without it (BR-6, BR-7) |
| 31 | A badge is earned with motion reduced | A static badge with words (BR-16) |
| 32 | A long Uzbek word at 320 px and 200% | It wraps; no sideways scrolling (BR-12) |
| 33 | Forced colours (high-contrast mode) | Icons, focus and borders stay visible; chips keep their words (BR-8) |
| 34 | An old browser cannot run the request form | Text and links show; "This step does not work in this browser", with the bot link and the centre's phone (BR-30) |
| 35 | A screen reader reads Uzbek with another language's voice or names U+02BB | Measured in the audit; a `third_party` entry; Russian stays complete (section 11, OQ-8) |
| 36 | The same failure reappears after `fixed` | The entry reopens with its history (BR-42) |
| 37 | A security fix must ship but breaks focus order | Exception recorded and entry opened at once (BR-4) |
| 38 | LOC-04 opens Karakalpak without variants | Standard texts; the switch stays open (BR-37) |
| 39 | No second `platform_admin` for a parameter or designation change | "No second approver"; `super_admin` told (BR-35) |
| 40 | A voice note sent to the bot | One reply pointing to the buttons and the support chat (BR-20) |

**Offline and low-literacy** ([00 §5.2])

- **OL-1 No connection.** What is on screen stays and unsent actions read "Not sent" (BR-29); device settings change offline; the donor card works without a connection (DPR-03).
- **OL-2 No smartphone.** Every core task has a desk route (BR-23); documents come in large print (BR-45); the physician completes the questionnaire on request ([01 §7.1] R-QST-01); proxy profiles from V1 (DPR-09).
- **OL-3 Shared phone.** Device settings reveal nothing about anyone; "Plain language" is never shown to others; message content follows [00 §5.1]; "Reset these settings" in S1.
- **OL-4 Low literacy.** This feature supplies the plain-language variants, "In short" summaries, icons with words and one action per message; voice follows at V2 (NTF-07).
- **OL-5 Language and script.** The statement and variants in uz-Latn, uz-Cyrl and ru; Karakalpak and donor English from V1 (LOC-04); SMS unchanged in GSM-7 Latin (LOC-01 BR-12).
- **OL-6 Data cost and slow networks.** This feature supplies "Save data" (BR-26) and the budgets (BR-27); the bot remains the lightest channel.

**Degraded connection and paper fallback** (staff surfaces)

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Staff screens with images, charts or live lists | Low-bandwidth mode (BR-26); nothing shown as saved before confirmation ([00 §5.3 DP-1]) | The staff bot for ONB-06's actions ([00 §5.3 DP-4]) | The centre's registers ([00 §5.3 DP-5]) | As each owner defines ([00 §5.3 DP-6]) |
| Report a barrier | S6 keeps the text; "Not sent" | Report later through the support chat | None | Ticket created when sent |
| Large print for a donor | "Not printed" until confirmed | Not available | The centre's paper certificate | Large print later from the web view (BR-19) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| Report received | S6 sent with a reply route | Reporter | `personal` | T | The chosen route: support chat, email, or bot and inbox for signed-in people; always on screen | At once, with the ticket ID and any known workaround (BR-43); sent through USR-06 |
| Report outcome | The linked entry becomes `fixed` or `accepted_exception`, or triage closes the report | Reporter | `personal` | T | As above | Once, in plain words |
| Alternative format ready | BR-45 delivery | Requester | `personal`; health content never in the message (BR-45) | T | The chosen route; pick-up at the desk | Within `accessibility.alt_format_working_days` |
| Plain language changed by support | BR-31 | Holder | `personal` | T | Linked bot; SMS only without a linked chat | At once, in the holder's language, with how to undo it |
| New blocker; workaround or fix overdue | BR-42 | `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram | At once; overdue reminders daily at 09:00 |
| Serious or minor entry overdue; statement review or audit due | BR-40, BR-42, BR-5 | `platform_admin` holders | `personal` | T | Admin Portal Task | Weekly, Monday 09:00; review due 30 days ahead, audit due 60 days ahead |
| Variant stale | BR-36 | The owner feature's editors | `personal` | T | Task (CFG-04 coverage) | Once per text |
| Release-gate exception; status lowered | BR-4, BR-40 | Other `platform_admin` holders, `compliance_officer` | `personal` | T | Admin Portal Task; Telegram | At once |
| No second approver | BR-35 | `super_admin` | `personal` | T | Telegram | At once |

Times are Asia/Tashkent ([02 R-5]). None of these messages carries health content or counts against the contact budget (SHD-08); the cascades of [02 §15] override them ([00 §5.1 MS-6]); `account.suspended` and `account.banned` holders get only the on-screen ticket ID and USR-06's own replies ([02 §10.1.2] invariant 6); nothing goes to a dormant number. Staff messages use `staff_language` (LOC-01 BR-3). Plain-language variants change wording only, never a message's class, trigger, recipient or budget (BR-33).

**Calls:** LOC-01 (settings pattern, statuses, fallback chain, file route), LOC-02, CFG-03 (`config_change`), CFG-04, CFG-05, CFG-06, CNT-01 (statement, summaries, generated block), USR-06 (tickets), SAF-03, NTF-01, NTF-03, PRV-03. **Applies to and is read by:** every surface, notably PUB-01 (footer), PUB-02, PUB-03, PUB-04, PUB-10, REQ-01, REQ-03, REQ-04, APT-01, APT-02, APT-07, ELG-01, DPR-02, DPR-03, DPR-04, ACC-01, ACC-05, BOT-01, BOT-02, BOT-04, ONB-06, STK-02, GAM-02, GAM-03, MOD-01, DNR-08; from V1 PUB-05, GRW-08, DNR-06, DPR-06, NTF-04, LOC-04, USR-07, OPS-05; from V2 PUB-09, NTF-07, BOT-06.

## 10. Permissions and privacy

| Capability | Who |
|---|---|
| Read the statement; use S1; report; ask for an alternative format | Everyone ([00 §4.6 M01]; [00 §4.1] rule 9) |
| Account "Plain language" | The holder; `support_agent` at the holder's request ([00 §4.6 M42]) |
| Statement text | CNT-01 under [00 §4.6 M55], with legal review added |
| Variants | The owners' editors: LOC-01 and CFG-02 texts under [00 §4.6 M50], templates under M51, content under M55 |
| Register, per-surface statuses, designations, core tasks, audits, gate exceptions, parameters | `platform_admin` full, with a second `platform_admin` to raise a status or change designations, core tasks or parameters; `support_agent` creates and links entries and reads; `compliance_officer` reads and agrees exceptions; `super_admin` reads; every other role none (proposed row, OQ-12) |

**Legal basis** ([00 §5.4 LC-8])

- Device settings and the suggestion record identify nobody and are not personal data.
- `plain_language` and its change records are ordinary personal data under ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01), with the platform as operator (`OD-14` default). The setting states no condition and is never health data (BR-46). An unlinked chat's choice follows LOC-01's basis for chat data.
- Accessibility tickets and format requests are processed to answer the person's own request (ZRU-547 Art. 21, as USR-06 handles tickets), with the platform as operator. Health details a person volunteers are special data (ZRU-547 Art. 25) and may fall under medical secrecy (Health Law 265-I Art. 45): they stay only in the person's own text, are never copied into fields, the register or analytics, and leave with the ticket under PRV-04's schedule (V1).
- The register, statuses, audits, designations and statement hold no personal data; reviewer and auditor names appear only in review references and audit records. Audit and reader-test participants are recruited and asked for consent by the auditor or testing organisation; Bedonor receives counts and anonymised findings (OQ-6).
- Analytics events carry no account, chat or device identifier; aggregates below `disclosure.min_cell_size_count` are suppressed.

**Retention.** Device settings until cleared; `plain_language` until `account.deleted` (ACC-06); change records and tickets under PRV-04 (V1) and USR-06; the register, audits and statement versions are kept (no personal data).

**Audit** (PRV-03): support changes to `plain_language` (actor, role, request channel, reason, both values); register entries and their severity and status changes; per-surface status changes; release-gate exceptions; `config_change` transitions of designations, core tasks and parameters; audit records.

## 11. Localization and regional notes

- The statement, S1 to S7, variants and public barrier descriptions exist in uz-Latn, uz-Cyrl and ru; uz-Cyrl is converted by LOC-02 and proofread; en and kaa follow LOC-04 (V1). The Uzbek and Russian labels in this PRD are working terms; final strings go through LOC-03 and CFG-04 ([00 §5.6 WR-3]).
- Plain Uzbek prefers everyday words to Russian loan terms and bookish words, and addresses the reader as "Siz"; plain Russian keeps the service terms ([00 §5.6 WR-4]) and explains each once, for example "отвод" with its meaning. Letters follow LOC-01 BR-20, and the revised alphabet reaches variants through `loc.uz_latn.display_orthography` ([03 U9]).
- Common screen readers may lack an Uzbek voice and may read U+02BB and U+02BC by their names (unverified, OQ-8). The audit measures this per locale, Russian remains a complete alternative, and spoken forms (BR-11) limit the symbols read aloud.
- Many Uzbek public websites offer a separate "version for the visually impaired" (unverified). Bedonor offers no separate version: the main pages meet BR-1, and the eye icon on the footer's "Accessibility" link leads people who look for that button to S1.
- Dates, numbers, amounts and phone numbers follow LOC-01 BR-15 and BR-16 ([03 §9]); every timer, SLA and digest runs in Asia/Tashkent ([01 §1.4] R-DATE-01, [02 R-5]); working days follow CFG-03's calendar.
- About half the population lives outside cities and most mobile connections are 3G or faster (research uzbekistan-context §1, §2.11), so the reference network sits at the slow end of 3G; Telegram stays the lightest channel [03 §6]. Older relatives often lack smartphones and rely on family ([03 §13], [03 U15]), so plain language and the desk routes matter most for them.

## 12. Analytics and success metrics

Events carry no account, chat or device identifier, and pages are identified by page kind, never by address: `accessibility_setting_changed` (setting, from, to, surface, channel); `low_bandwidth_suggested`; `low_bandwidth_suggestion_answered`; `low_bandwidth_item_shown` (item kind, size band); `page_first_view` (page kind, mode, transferred-size band, time-to-text band, the page's region for centre and city pages); `plain_variant_shown` (key group, locale); `plain_inline_switch` (key group); `accessibility_report_submitted` (task, surface, urgent); `alt_format_requested` (format); `barrier_entry_changed` (type, severity, status); `release_gate_exception`; `audit_recorded`.

KPIs: G1 to G5; the share of sessions in low-bandwidth mode by the region of the centre and city pages viewed (suppressed); field 75th-percentile transferred size and time to text per page kind and mode against BR-27; core-task completion of at least 90% for audit participants with each assistive technology; plain-language adoption and the "Show standard wording" rate per key group (a high rate flags a weak variant); median days from report to fix per severity; zero PUB-06 settings read by NTF-05, RSP-01 or SAF-04 (design review at each release).

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-9)** Given the APT-01 venue page in uz-Cyrl, when it is used by keyboard only, then "Skip to content" comes first, every control is reached in order with visible focus, and no sticky bar covers the focused element.
2. **AC-2 (BR-2)** Given the MOD-01 inbox at 200% zoom, when it is used by keyboard, then every action works, SLA states show words, and the grid scrolls both ways with its header in view.
3. **AC-3 (BR-3, BR-4, edges 6, 37)** Given a release whose new pledge button has no accessible name, or whose venue page exceeds `low_bandwidth.page_budget_kb`, when the gate runs, then the release is blocked; given a security fix that fails a check, then it ships only with a recorded exception, a register entry opens at once, and the other `platform_admin` holders and `compliance_officer` get a Task.
4. **AC-4 (BR-5, edge 35)** Given the V1 audit plan, when it is approved, then it covers each listed assistive technology, the mini app on Android and iOS, keyboard, 200% text, 320 px and forced colours in uz-Latn, uz-Cyrl and ru with at least `accessibility.audit_participants_min_count` participants, and the record holds counts only; a screen reader that cannot voice Uzbek produces a `third_party` entry.
5. **AC-5 (BR-6, edge 30)** Given the weekly scan finds a missing uz-Cyrl alternative text on a published page, when the failure is confirmed, then an entry opens with source `scan` and severity `serious`; the scan uses synthetic accounts only.
6. **AC-6 (BR-7, edge 2)** Given a CNT-01 image without uz-Cyrl alternative text, when its version is submitted, then it cannot be published; a GRW-08 card's facts also appear on its page; the donor card shows its code as text beside the QR code; a patient photo on a request card reads "Photo added by the requester".
7. **AC-7 (BR-8, edge 33)** Given the eight need levels on a venue page, when they are viewed in greyscale or forced colours, then each level reads by word and icon, and `need_level.unknown` uses no colour of the other levels.
8. **AC-8 (BR-9, BR-14)** Given a REQ-01 submission with two errors, when it fails, then focus moves to an error summary linking both fields, each message names the fix with an example, and the other entries remain.
9. **AC-9 (BR-10)** Given the code screen's resend countdown and a screen reader, then the countdown is announced at start, `accessibility.countdown_announce_seconds` before the end and when "Send again" becomes available, never every second.
10. **AC-10 (BR-10, BR-11)** Given a ru page showing the official Uzbek question text, when a screen reader reaches it, then that text is marked as Uzbek; given "O(I) Rh−", the code "K7M2QX", +998 90 123 45 67 and 13.10.2026, when they are read aloud, then the screen reader says LOC-01's group words, the code character by character, the number in groups and the long date.
11. **AC-11 (BR-12, BR-13, edge 32)** Given a 320 CSS px width and 200% text, when each core-task page is opened, then no page scrolls sideways outside maps and data tables, nothing is cut, long words wrap, primary actions measure at least `accessibility.primary_target_min_px`, and the radius control and the map have buttons.
12. **AC-12 (BR-15, edges 12 to 14)** Given a health screen with no action, when `accessibility.timeout_warning_seconds` remain in the step-up window, then a warning offers "Continue", which renews the window; given the staff idle lock, then entries are intact after unlocking; given an expired code, then a new code is offered with the number kept.
13. **AC-13 (BR-16, edge 31)** Given "Always reduce" or the device's setting, when a badge is earned or the group is revealed, then a static image with words shows; no page advances, flashes or plays by itself.
14. **AC-14 (BR-17, edge 15)** Given the PIN field, when the person pastes or uses a password manager, then the PIN is accepted; given a blind guest at a SAF-03 challenge, then a route without sight or puzzles completes it.
15. **AC-15 (BR-18, BR-19)** Given any two donor-facing screens, when they are compared, then "Help" sits in the same place; given a DNR-06 certificate, then its PDF is tagged with title, language and reading order, shows the code as text, and its web view is offered first.
16. **AC-16 (BR-20, edge 40)** Given a bot reminder, when it is sent, then no fact is carried by emoji alone and every button has words; given a GRW-08 image, then its caption repeats its facts; given a voice note, then one reply points to the buttons and the support chat.
17. **AC-17 (BR-21, edges 10, 11)** Given the mini app in Telegram's dark theme with a failing theme colour, when a screen renders, then Bedonor's colour shows; "Largest" doubles the text with cards intact where pinch zoom is blocked.
18. **AC-18 (BR-22, BR-42, edge 25)** Given a confirmed barrier in the map widget, when a `platform_admin` records it, then the entry becomes `accepted_exception` only after `compliance_officer` agrees, names the list route, and appears on the statement.
19. **AC-19 (BR-23, edge 27)** Given a blocker on pledging for screen-reader users, when its workaround is published, then it names BOT-02's buttons or the desk, and support has no means to create the pledge.
20. **AC-20 (BR-24, edge 9)** Given "Large" and "On" chosen in one browser, when the person signs in on a second device, then that device shows the defaults; "Reset these settings" and cleared storage restore defaults without touching `plain_language`.
21. **AC-21 (BR-25, edges 1, 7)** Given `auto` and a browser data-saver signal, when a page opens, then the mode is on with one notice per visit, and with "Off" chosen the signal changes nothing; given no signal and two pages slower than `low_bandwidth.suggest_slow_load_seconds`, then one suggestion appears, "Not now" silences it for `low_bandwidth.suggest_cooldown_days`, and the mode never turns on by itself.
22. **AC-22 (BR-26, BR-28, edges 3 to 5)** Given the mode on, when a venue page opens, then photos and the map are placeholders with sizes, the direction links work, the CNT-02 emergency, the scam warning, need levels and the footer show in full, the list shows `low_bandwidth.list_page_size` items, and the page never refreshes itself; the donor card's QR code shows in full.
23. **AC-23 (BR-26)** Given the mode on, when a registrar opens DNR-08's queue, then certificate images load only on "Show", and MOD-01's live inbox refreshes at most every `low_bandwidth.live_refresh_min_seconds`.
24. **AC-24 (BR-27)** Given the reference network and an empty cache, when the release check loads each donor-facing page kind, then its first view in the mode transfers at most `low_bandwidth.page_budget_kb` without the font and shows its main text within `low_bandwidth.text_ready_seconds`, and within `low_bandwidth.standard_text_ready_seconds` in standard mode; a 5 MB centre photo is delivered at no more than `low_bandwidth.image_delivery_max_kb`.
25. **AC-25 (BR-29, edge 8)** Given a REQ-01 form, when the connection drops during its submission, then "Sending…" ignores a second tap, "Not sent. Your entries are kept. Try again" shows after `low_bandwidth.submit_timeout_seconds`, and a retry the server had already received opens the existing request.
26. **AC-26 (BR-30, edge 34)** Given a venue page, when its interactive parts fail to load, then its text, hours and links show; given a browser that cannot run the request form, then the form says so with the bot link and the centre's phone.
27. **AC-27 (BR-31, edges 19, 20)** Given device "Plain language" on and the account off, when signing in, then one question appears and the answer is final on that device; given a relative's request, then support changes nothing; given the holder's request from the linked chat, then the change is audited and the holder is told.
28. **AC-28 (BR-32, BR-34, edges 16, 17)** Given the setting on and the ru variant `stale`, when a ru reader opens the screen, then the standard ru text shows, never the uz-Latn variant; SMS, the neutral health notice, code texts, PRA-01 full texts and the official questionnaire wording are unchanged; "Show standard wording" toggles one text.
29. **AC-29 (BR-33, edge 18)** Given a variant that adds `{centre_phone}`, a typed number or a link its source lacks, when it is imported, then it is refused; a sentence over `plain_language.max_sentence_words` words raises a warning only.
30. **AC-30 (BR-35, BR-36, edge 39)** Given a medical guidance variant with only a `plain_language` review, when approval is attempted, then it stays unapproved until the RBTC sign-off is recorded; the first ru approval of a key group records at least `plain_language.reader_test_min_count` readers; a source change hides the variant and creates a Task; a designation change without a second `platform_admin` shows "No second approver" and `super_admin` is told.
31. **AC-31 (BR-37, edge 38)** Given one designated ELG-01 text without an approved ru variant, when a `platform_admin` tries to open the switch, then CFG-06 cannot open the switch on `donor_portal`; after opening, a newly designated text, or Karakalpak from LOC-04, without a variant falls back to standard wording without closing the switch.
32. **AC-32 (BR-38)** Given the launch-list article "Who can donate", when any reader opens it, then it starts with an "In short" summary within `plain_language.summary_max_characters` characters.
33. **AC-33 (BR-39, BR-41)** Given an open blocker with uz-Latn and ru descriptions, when the statement is viewed, then it shows the blocker in the reader's locale with what to do instead and the expected month without a new CNT-01 version; with no entries it shows "We know of no barriers at the moment".
34. **AC-34 (BR-40, edges 28, 29)** Given an audit that lowers the mini app's status, when its record is entered, then one `platform_admin` lowers the status at once, while raising it needs an audit or re-test record and a second `platform_admin`; after `accessibility.statement_review_months`, S5 shows "Review overdue" and a Task exists.
35. **AC-35 (BR-42, edge 36)** Given a blocker opened at 10:00, when `accessibility.blocker_workaround_hours` have passed, then its workaround is on the statement; `fixed` is refused to the person who recorded the fix; a later scan that finds the same failure reopens the entry.
36. **AC-36 (BR-43, BR-44, edges 22, 24)** Given a guest's report of a known barrier with email as the reply route, then a ticket of category `accessibility` holds the page, surface, locale, settings and browser family that the guest saw, and the acknowledgement with the workaround arrives at once and the outcome when the entry closes; without a reply route the ticket ID shows on screen; repeated reports from one network meet SAF-03's limits without a puzzle-only challenge.
37. **AC-37 (BR-44, edge 26)** Given a person on S6 at 02:00, when they choose "I need help now", then the support hours, the nearest centre's phone and hours and MOD-06's desk route show.
38. **AC-38 (BR-45)** Given a donor's certificate, when the donor asks for it in large print, then a centre desk prints it within `accessibility.alt_format_working_days`; health content is never sent by email or chat.
39. **AC-39 (BR-46, edge 23)** Given NTF-05, RSP-01, SAF-04 and DNR-09, when they build audiences, matches, scores or records, then none reads a PUB-06 setting; a report naming a diagnosis leaves no condition in ticket fields or the register; a region with fewer than `disclosure.min_cell_size_count` sessions is suppressed in analytics.
40. **AC-40 (5.4, edge 21)** Given `account.suspended`, when the holder changes a setting, then it applies without a message; `account.deleted` erases `plain_language`; after `account.merged` the survivor keeps its value.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of `plain_language`, change records and tickets | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 names the operator; no rule depends on it |
| `OD-12` | Response terms once a report becomes a complaint | "Configurable SLAs seeded with NHSBT-style values" | Legal | Complaints follow USR-07; report times are the `accessibility.feedback_*` parameters |
| `OD-11` | Accessibility and data weight of the map provider | "Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1" | Product | PUB-06 asks that accessibility and data weight be recorded among the criteria; BR-22 keeps the list route whatever is chosen |
| CNF-40 | Plain-language wording of questionnaire questions | Allowed with the official text kept on the signed form | RBTC | BR-34 leaves the official wording and its plain version to CFG-02 |
| [03 U9] | Letters of the revised alphabet and how screen readers voice them | 1995 display; both spellings accepted | Product owner with legal | LOC-01's `loc.uz_latn.display_orthography`; measured by the audit (BR-5) |
| [03 U15] | How much older relatives need plain language and the desk | Plain language offered, never forced; a desk route for every core task | Product owner | BR-23, BR-31 |
| Disability-access duties (unverified; not in the foundation set) | Whether Uzbek law requires conformance, a statement or a complaint route | WCAG 2.1 AA as the product standard; no legal claim in the statement | Legal (OQ-4) | BR-1, BR-39 |

1. **OQ-1** Claim WCAG 2.1 AA, as the inventory says, or 2.2 AA? Recommended: 2.1 AA plus BR-1's six 2.2 criteria at V1, and a 2.2 AA claim from the first annual audit after V1. Owner: product owner.
2. **OQ-2** Full AA for staff surfaces at V1? Recommended: BR-2's baseline at V1 and full 2.1 AA by V2. Owner: product owner.
3. **OQ-3** Publish an interim statement at MVP launch? Recommended: yes, a CNT-01 page stating the MVP baseline (labels, keyboard operation and icons with words, as ELG-01 commits), "Not yet audited" and the contact route. Owner: product owner with legal.
4. **OQ-4** Do the 2020 law on the rights of persons with disabilities and the UN Convention on the Rights of Persons with Disabilities, ratified in 2021 (both unverified; not in the foundation set), impose duties, formats or remedies on the operator? Recommended: assume none until legal confirms; BR-1 stands either way, and the statement names remedies once known. Owner: legal.
5. **OQ-5** An independent auditor for the V1 claim? Recommended: yes; later audits may be internal, with an external audit every second cycle. Owner: product owner.
6. **OQ-6** Who recruits audit and reader-test participants? Recommended: the auditor, working with national organisations of blind and deaf people through the RBTC (names unverified); Bedonor receives counts only. Owner: product owner with the RBTC.
7. **OQ-7** Does Telegram's in-app view block pinch zoom on Android or iOS (unverified)? Recommended: offer S1's text size everywhere regardless and test at BOT-04 integration. Owner: product owner.
8. **OQ-8** How do NVDA, TalkBack and VoiceOver voice Uzbek and the characters U+02BB and U+02BC (unverified)? Recommended: measure in the first audit, record `third_party` entries, and keep LOC-01's storage unchanged. Owner: product owner with the LOC-01 author.
9. **OQ-9** Confirm the reference network and the budgets from field data? Recommended: review `page_first_view` three months after V1 and set the reference to the 25th percentile of regional sessions. Owner: product owner.
10. **OQ-10** Add `accessibility.*`, `low_bandwidth.*` and `plain_language.*` to [02 §16], and add to [00 §2.11] and [00 §2.16] under [00 §1.5] the terms "low-bandwidth mode" (the "reduced-data mode" of PUB-03, PUB-09, APT-01, REQ-04 and ELG-01), "plain-language variant", "accessibility statement" and "barrier register" with its statuses? Recommended: yes. Owner: lead product manager.
11. **OQ-11** Accept the proposals to other owners: an optional plain-language text per locale on LOC-01 BR-23 keys and on CFG-05's Telegram and in-app texts; review kind `plain_language` in CFG-04 BR-12; CNT-01's "In short" field and the generated `accessibility-known-barriers` block; BR-33's wording rules for PRA-01 summaries; a large-print option in PUB-10; category `accessibility` in USR-06 and the purpose "accessibility" in USR-07; accessibility and data weight among the `OD-11` criteria? Recommended: yes, as written here. Owner: each feature's author.
12. **OQ-12** Which matrix row covers the register, statuses, designations, core tasks, audits and gate exceptions (ACC-07)? Recommended: `platform_admin` full; `support_agent` creates, links and reads; `compliance_officer` and `super_admin` read; every other role none. Owner: ACC-07 author.
13. **OQ-13** Should "Save data", text size and motion follow the account? Recommended: no, because data cost and screens differ per device; revisit if `accessibility_setting_changed` shows people repeating the same choices on new devices. Owner: product owner.
14. **OQ-14** Offer Braille, audio or sign-language video formats? Recommended: not at V1; plain text, web views and large print instead; revisit with disability organisations after the first audit. Owner: product owner.
