# REQ-01 — Blood request creation

| Field | Value |
|---|---|
| Feature ID | REQ-01 |
| Portal | Donor and Recipient Portal |
| Area | Blood Requests (Recipient Side) (REQ) |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01, SHD-04, HOS-01, SAF-01, PRV-05, SAF-05 |
| Related | Built on it: REQ-03, REQ-05, MOD-01; V1: HOS-03, BOT-05; V2: TRS-05. Uses: ACC-03, SHD-01, SHD-03, SAF-03, PRV-01, PRV-02, PRV-03, PRA-01, MOD-07, TRS-01, TRS-02, CTR-05, CFG-06, CFG-07, NTF-01, NTF-03, LOC-01, LOC-02, BOT-01, BOT-04, REQ-04, RSP-03, RSP-05, MOD-02, MOD-06 |

## 1. Summary

REQ-01 is the guided form through which a patient or a relative asks Bedonor for donors. It captures the hospital and department from the directory, what the hospital asked for (replacement of the blood used, or donors of a specific group), the component, the amount in units with the donors-needed conversion, the needed-by time and urgency, the search-until date, a repeated schedule for platelets and granulocytes, the patient reference (anonymised by default), the requester's relationship and legal basis, a contact person, an optional message to donors and an optional requisition for the centre. Submission creates a blood request [00 §2.2 Blood request] in `request.pending_moderation` [02 §3.1] at the centre that serves the hospital, issues the request code and the family invitation link at once (REQ-05), shows the expected time to decision and publishes nothing until the centre approves it (MOD-01). A person without an account can submit with a phone confirmed by a one-time code and claim the request later [00 §2.2 Guest request]. The feature serves the relative who needs donors tonight [00 P3] and the mother who posts before every transfusion [00 P4], and gives the "qon kerak" posts that circulate in Telegram groups a moderated home [03 §12]. Reference platforms: DonorSearch's patient card (components including granulocytes, "any group", donors required, search-until, instructions), which goes live without centre approval; DonorUA's "Потрібні донори?" form with coordinator review, contact person and relation, which also demands a diagnosis and a named patient that Bedonor deliberately omits; Blood Link's requisition upload checked before any alert; Simply Blood's replacement field and hospital smart search; and eRaktKosh, where the blood bank accepts or rejects each request.

## 2. Goals and non-goals

- **Goals:**
  - Median time from "Start" to submission: at most 4 minutes for an anonymised replacement request and 3 minutes for an urgent one, on the web or in the mini app.
  - At least 70% of drafts submitted.
  - At most 10% of requests rejected with `incomplete_information` (CFG-07) and at most 15% sent to `request.needs_changes`.
  - No patient name, photo or diagnosis on a public surface of an anonymised request: fewer than 1 upheld `personal_data_exposed` report per 1,000 approved requests.
  - Request code and family link on screen within 10 seconds of "Submit" for 95% of submissions; the received message delivered within 60 seconds.
  - At least 60% of guest requests claimed within 24 hours of submission.
  - Every duplicate of the requester's own live request stopped before submission; at least 90% of requests later merged as duplicates carried the duplicate marker.
- **Non-goals** (owner in brackets): the request state machine, timers and closing reasons (SHD-04); moderation, the PII checklist, accepted groups and components, transfer and rejection (MOD-01) and after-hours escalation (MOD-07); edits, material changes, extensions, closure, delegation and the values of the request limits (REQ-03); the public card and share link (REQ-04); the family invitation, invitee pledges and replacement-case linkage (REQ-05); opening the replacement case (MOD-02); desk-originated requests (MOD-06); the wording of legal bases and attestations, publication consent and takedown (PRV-05); scam warnings and pattern detection (SAF-01); auto-hold patterns and held-content review (SAF-05, TRS-01); rate limits and CAPTCHA (SAF-03); the hospital directory and its routing (HOS-01) and national routing (TRS-02); matching and alerts (RSP-01, RSP-05); department authoring (HOS-03, V1); requests in chat (BOT-05, V1); standing requests (REQ-07, V2); intake of outside posts (TRS-05, V2).

## 3. Users and roles

| Actor | What they do in REQ-01 |
|---|---|
| `guest` [00 role guest] | Fills the form, confirms a mobile number with a one-time code, submits an anonymised request and claims it later ([00 §4.6 M03] own) |
| `requester` [00 role requester] | Any account holder who submits or claims a request; contextual role held per request ([00 §4.1] rule 4) |
| Patient | Gives the consent code when the basis needs it (BR-19); may demand takedown (PRV-05); holds no role |
| Contact person | Named on the request for the centre to call; needs no account and receives no automated message (BR-20) |
| `centre_moderator` [00 role centre_moderator] | Receives the submission in the MOD-01 inbox and sees the centre-only fields ([00 §4.6 M29]); acts in MOD-01, not here |
| `centre_registrar` | Authors desk requests in MOD-06 ([00 §4.6 M03] full); no REQ-01 action |
| `platform_moderator` [00 role platform_moderator] | Clears or upholds held submissions (TRS-01) and fixes routing gaps (TRS-02) ([00 §4.6 M44]) |
| `support_agent` | Helps by phone and may resend a code under ACC-01 BR-23; never submits or claims for anyone ([00 §4.7 SG-9]) |
| `platform_admin` | Keeps regional enablement and the guest-submission kill switch (CFG-06), the seeded age bands and the proposed parameters ([00 §4.6 M51]) |
| `compliance_officer` | Owns the request rules, attestation and guest consent texts (PRA-01, [00 §4.6 M56]) |
| `org_lead`, `hospital_dept_user` | No rights before V1; from V1 they author through ACC-09 and HOS-03 ([00 §4.6] note M03) |
| `system` | Routes, converts, checks, issues codes and sends messages |

Personas: [00 P3], [00 P4], [00 P6] (receives the result), [00 P10] (held items).

## 4. User stories

1. As a relative at the hospital at night [00 P3], I want one plain question per screen and no diagnosis question, so that I can post in a few minutes while I panic.
2. As the same relative, I want to submit without creating an account, so that I can act before I understand Bedonor, and claim the request later.
3. As a relative told "3 doza", I want to type the units and see how many donors that means, so that I can tell my brothers.
4. As a relative, I want to see when the centre will decide and to get the family link at once, so that my relatives can plan while I wait.
5. As a mother of a child with thalassaemia [00 P4], I want to start a new request from my last one, so that I do not retype everything every few weeks.
6. As a legal representative of a minor, I want the card to stay anonymous and never show my child's photo, so that my son's illness stays private.
7. As a patient who can still use a phone, I want to confirm by a code that my son may post for me, so that nobody posts in my name without my agreement.
8. As a requester who wrote a phone number in the message, I want to be told before submitting, so that my request is not held.
9. As a requester who already posted for this patient, I want to be sent to my existing request, so that I do not split donors between two copies.
10. As a centre moderator [00 P6], I want the hospital, department, patient name for the hospital call and an optional requisition in every submission, so that I can verify in one call.
11. As a platform moderator [00 P10], I want submissions with money or link wording held before publication, so that scams never reach donors.
12. Unhappy path: as a 17-year-old whose parent is in hospital, I want to know who can post instead of me.
13. Unhappy path: as a relative whose hospital's region is not on Bedonor yet, I want the station's phone number instead of a dead end.

## 5. How it works

### 5.1 Entry points

- "Request blood for a patient" on the landing page (PUB-01), the request board (PUB-04), every public request card (REQ-04, "Post your own request") and the donor home menu.
- The bot's guest and linked menus, which open the form in the mini app (BOT-01, BOT-04); from V1 the chat dialog of BOT-05.
- "Resubmit" on a rejected request and "New request from this one" in the requester dashboard (REQ-03).
- The claim link of a guest request (BR-30), by SMS or in the bot chat (BOT-01 BR-26 "Guest claim link").
- Desk path: a family at the centre is served by MOD-06, not by this form.

### 5.2 Main flow

Signed-in requester, web or mini app, anonymised replacement request:

1. "Request blood for a patient" opens S0: the three fixed notices (BR-28) and "Start". The draft starts with the first answer (BR-4).
2. S1 Hospital: the requester types the hospital name in any script or picks the region first, then picks the department or "Not sure" (BR-5). The system checks regional enablement (BR-3), resolves the responsible centre and shows its name, address and today's hours (BR-6).
3. S2 Need: "What did the hospital ask for?" (BR-7) and the component (BR-8). Platelets and granulocytes open the schedule step S2a (BR-11).
4. S3 Group and amount: the patient's group or "Don't know", the proposed donor groups in plain words (BR-9), and the units with the donors-needed conversion (BR-10).
5. S4 Timing: needed-by date and time, urgency, search-until and the optional visiting window (BR-12 to BR-14).
6. S5 Patient: the name for the centre and the age band (BR-15); "Anonymised" is preselected with a live preview of the card's patient line (BR-16); the public board switch (BR-17).
7. S6 You and the patient: relationship and basis (BR-18), the patient consent code when the basis needs it (BR-19), and the contact person (BR-20).
8. S7 Message and documents: the message to donors with inline checks (BR-21) and the requisition upload (BR-22).
9. S8 Review: every answer with "Change", the card preview exactly as donors will see it after approval (REQ-04 layout), the expected time to decision (BR-23), the attestation and request-rules ticks, and "Submit".
10. On "Submit" the system runs the checks (BR-24 to BR-26) and creates the request (BR-27): `request: draft → pending_moderation`, the request code, the family invitation link and code, the MOD-01 inbox item with its SLA and the received message.
11. S9 Submitted: "Pending moderation", the expected time to decision, the request code, the family link with share buttons (REQ-05), what happens next, the scam warning and "Manage my request" (REQ-03).

### 5.3 Alternative flows

- **A. Guest.** At S8 a person who is not signed in chooses "Sign in" (ACC-01, back to S8 with the answers kept) or "Continue without an account": given name, mobile number, the adult tick and the guest consent, then the one-time code; entering the code submits (BR-29). S9 adds the claim link with "Save this link" and says it was also sent by SMS. Naming the patient is not offered (BR-16).
- **B. Claim.** The claim link opens the status view; "Sign in to manage" runs ACC-01 with the number pre-filled and a fresh code; the request moves to the account and REQ-03 opens (BR-30).
- **C. Group-specific or repeated need.** S3 shows the proposed groups to narrow (BR-9); platelets and granulocytes add S2a (BR-11).
- **D. Named request.** "Show the patient's name" at S5 checks the identity level and opens the ACC-03 step at level 0, restricts the bases, and records publication consent with the basis (BR-16, BR-18).
- **E. Patient consent and unlisted hospital.** S6a sends a code to the patient's phone (BR-19); an unlisted hospital routes by district (BR-5).
- **F. Duplicate.** The requester's own duplicate opens the existing request; anyone else's is submitted with a marker and never disclosed (BR-26).
- **G. Reuse.** Resubmission of a rejected request (BR-33) and a new request copied from a previous one (BR-34).
- **H. Refusals.** Region not enabled, account state, missing adult tick, live-request limit, SAF-03 refusal or the guest switch off: each keeps the draft and shows the responsible centre's phone (BR-1 to BR-3, BR-24, BR-25).

### 5.4 States and transitions

REQ-01 adds no states or transitions ([00 §5.5] RF-3). It triggers or reads the following; every other transition belongs to its owner in [02 §2.1].

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `request.draft` [02 §3.1] | The form in progress | → `request.pending_moderation` on submit; discarded by the author or deleted after `request.draft_retention_days` | `requester`, `guest`, `system` | Autosave; no ID, code, link or message (BR-4) |
| `request: draft → pending_moderation` | Submission | — | `requester`, `guest` | BR-27; enters with `request.on_hold` when auto-held (BR-21) |
| `request: rejected → pending_moderation` | Resubmission through this form | Within `request.resubmit_window_days`, at most `request.resubmission_cap` times; beyond the cap the request enters with `request.on_hold` | `requester` | Counter; SLA restarts in MOD-01 (BR-33) |
| `request: needs_changes → pending_moderation` | An answer made on this form's screens | Owned by REQ-03 | `requester` | REQ-03 (BR-35) |
| Flags `request.urgent`, `request.replacement`, `request.hidden_from_public`, `request.on_hold` | Set at submission | Later changed by MOD-01, REQ-03, REQ-05, SAF-05 and TRS-01 | `system` | As [02 §3.1] |
| `report.pending_review` [02 §13.1] | An auto-hold item about the submission | Worked in TRS-01 | `system` (SAF-05) | Approval blocked until cleared (BR-21) |
| `account.active` [02 §10.1] | An account created when a guest claims without one | Owned by ACC-01 | `guest` claiming | Source `guest_claim` (BR-30) |

Read without change: `identity_level.level_0`, `identity_level.level_1` and `identity_level.under_review` [02 §8.4]; `account.suspended`, `account.banned`, `account.pending_deletion` and the flag `restricted` [02 §10.1]; `centre.active` [02 §9.1]; the live states `request.pending_moderation`, `request.needs_changes`, `request.active`, `request.partially_covered` and `request.covered` for limits and duplicates [02 §3.4] invariant 7. Desk and department requests start in `request.active` (`OD-07`) outside this feature.

### 5.5 Screens and key UI elements

- **S0 Before you start.** Three notices (BR-28), "Start", and "I have a code from the centre desk" (MOD-06 claim). A saved draft shows "Continue" and "Start again".
- **S1 Hospital.** Search box tolerant of script and apostrophes, region filter, results with city; department list with "Not sure"; "My hospital is not listed"; the responsible-centre panel (name, address, today's hours, phone) and "The hospital told us donors should go to another centre". Errors: region not enabled (centre phone), no centre found.
- **S2 Need.** Three cards with one-line explanations; component tiles with plain hints ("Red cells: the most common need") and "Not sure, the centre will check"; a warning when no site of the centre offers the component's serving type.
- **S2a Schedule** (platelets, granulocytes). First date and time, last date and time, frequency, donors per occasion, computed target; granulocyte notice.
- **S3 Group and amount.** Eight group buttons in the locale's notation and "Don't know"; proposed donor groups with untick boxes; units field with "The hospital gave a number of donors" switch and the live formula ("3 units = 3 donors").
- **S4 Timing.** Date and time pickers labelled "Tashkent time"; two urgency cards, the urgent one disabled with its reason when not allowed; search-until with hint; "Donors can come any time the centre is open" with "Choose days and hours".
- **S5 Patient.** "Patient's name, as written at the hospital (only the centre sees this)", age band buttons, anonymised and named options with the card preview line, photo upload with square crop (named and adult bands only), "Show on the public request board".
- **S6 You and the patient.** Relationship list, basis cards with the permitted ones only, patient phone and code boxes (S6a), contact person ("Me" or "Someone else").
- **S7 Message and documents.** Message box with counter and inline warnings; up to three files with progress and "Remove".
- **S8 Review.** Sections with "Change", card preview, expected time to decision, attestation and request-rules ticks with full-text links, "Submit"; for guests the guest block and code boxes.
- **S9 Submitted.** Status, expected time, request code, family link and share buttons, claim link (guests), next steps (including that relatives elsewhere may donate at their own centre, `OD-01`, as REQ-05 explains), scam warning, "Manage my request".
- **S10 Claim.** Status view as invitees see it [02 §1.4], masked number "+998 90 *** ** 67", "Sign in to manage"; after a claim, "Already linked to an account".
- Loading and errors: every step saves before moving on; a lost connection shows "Saved on this device, retry"; refusals name what to do next and the centre phone.

Channel matrix at MVP [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry | Complete | Handoff → mini app (BOT-01 menus); Complete from V1 (BOT-05) | Complete | None | Assisted (desk request, MOD-06) |
| Identification | Complete (ACC-01, ACC-02 sign-in, or guest code) | Handoff → mini app (a linked chat is identified, BOT-01; others continue as guests) | Complete (launch data, BOT-04, or guest code) | Notify (one-time code) | Assisted (staff create; the family claims by printed code, MOD-06) |
| Hospital, need, amount, timing | Complete | Handoff → mini app; Complete from V1 (BOT-05) | Complete | None | Assisted |
| Patient, basis, patient consent code | Complete | Handoff → mini app | Complete | Notify (code to the patient's phone) | Assisted |
| Message and requisition | Complete | Handoff → mini app; files in chat from V1 (BOT-05) | Complete | None | Assisted |
| Submit and confirmation | Complete | Notify (received message with links) | Complete | Notify (received message; claim link for guests) | Assisted (approved on creation, `OD-07`) |
| Claim a guest request | Complete | Partial: the claim link waits until the chat is linked, then opens S10 (BOT-01 BR-25, BR-26) | Complete | Notify (claim link) | None (desk claims are MOD-06's) |
| Recovery when a step fails | Complete (draft resume, resend code, refusal reasons) | Complete ("Open again") | Complete | Notify | Assisted (centre phone on every refusal) |

## 6. Business rules

**Access and gates**

- **BR-1 Who may submit.** A `guest` with a number confirmed under BR-29, or an account holder in `account.active` [02 §10.1] ([00 §4.6 M03]). Refused with the account's own notice: `account.suspended`, `account.banned`, `account.pending_deletion`, and the flag `restricted` while its cooling-off blocks posting requests. Centre staff may post for their own relatives as private requesters; MOD-01 keeps them out of its moderation ([00 §4.7 SG-2]). Requests from this form always enter moderation; auto-approval exists only for MOD-06 and HOS-03 (`OD-07` default). Hospital staff at MVP use this form with the patient's or representative's basis, or ask the centre for a desk request (MOD-06).
- **BR-2 Adults only.** Account holders are adults (ACC-01 BR-15). A guest ticks "I am 18 or older"; without it nothing is submitted and S8 points to an adult relative, the centre's phone and the desk (MOD-06), because minors' data needs parental consent (Personal Data Law ZRU-547 (2019) Art. 21). The patient may be of any age.
- **BR-3 Regional enablement and switches.** Submission needs request creation enabled by CFG-06 for the region of the hospital, not of the requester. Otherwise S1 says Bedonor does not yet take requests for hospitals there and shows the phone of the hospital's serving centre from the registry (HOS-01, CTR-01). The guest-submission kill switch hides "Continue without an account" and refuses guest submits at commit with "Please sign in to submit", keeping the draft. Switches never move existing requests ([02 §1.6] R-7).
- **BR-4 Drafts.** A `request.draft` starts at the first answer and is saved after each step. It is visible only to its author, carries no ID, code or link and is checked only for field validity. An account holds one draft; opening the form offers "Continue" or "Start again", which discards it. A guest's draft lives only in that browser or mini-app session on that device. Drafts are deleted `request.draft_retention_days` after the last edit, silently.

**Hospital and routing**

- **BR-5 Hospital and department.** The hospital comes from HOS-01's public fields ([00 §4.6 M41]), searched in any script (LOC-02) and filterable by region; the department from the hospital's list or "Not sure". "My hospital is not listed" asks region and district (SHD-01) and the hospital's name, a centre-only field, and routes by the district.
- **BR-6 Responsible centre.** The responsible centre is the centre HOS-01 routing returns for the hospital or district: the serving centre, else its fallback, always a centre in `centre.active` whose capability policy allows request moderation (CTR-05) ([02 §3.4] invariant 2). S1 names it. The requester cannot change it; "The hospital told us donors should go to another centre" records the named centre as the marker `other_centre_suggested` for the centre moderator, who may transfer with `requester_asked_for_other_centre` (CFG-07). Routing is resolved again at commit; a change is shown on S8 before the request is created ([02 §1.6] R-4). When routing returns no centre, the submit is refused as in BR-3 and TRS-02 gets a Task to fix the directory.

**Need**

- **BR-7 Need type.** "What did the hospital ask for?" offers: "Replace the blood used: bring donors, usually of any group" (replacement: sets `request.replacement` [02 §3.1]; the case is opened by the centre at approval, MOD-02, and linked by REQ-05); "Donors with a specific blood group for this patient" (group-specific [00 §2.2 Group-specific request]); "Not sure" (submitted as replacement with the marker `need_type_unclear`). The screen says that the hospital treats the patient by clinical need whether or not donors come and that donated blood goes to general supply [00 §2.2 Replacement donation], [03 §11] ([03 U13]); copy never promises that a donor's blood goes to the patient [00 §2.2 Directed donation].
- **BR-8 Component.** One of the six requestable components of SHD-03 §7.3 or "Not sure, the centre will check" (SHD-03 BR-13). Albumin, immunoglobulin and autologous blood are not requestable (SHD-03 BR-10, BR-13); typing them shows that the hospital provides these and donors cannot be requested for them. When no site of the responsible centre offers the component's serving type, S2 says the centre will tell the family where donors can go (MOD-01 may transfer).
- **BR-9 Groups.** The patient's group is one of the eight codes of SHD-03 §7.5, entered as a button or typed and normalised by SHD-03 BR-21, or "Don't know"; unmapped text is kept for the centre. For replacement the proposal is "any" ([01 §10.6] M-01). For a group-specific request SHD-03 BR-23 proposes donor groups from the component and the patient's group, shown in plain words; the requester may untick proposed groups and tick the alternatives the proposal lists unticked (platelets), but cannot add other groups; with the group unknown, the requester may tick the groups the hospital named or none. An RhD-negative patient's proposal for red cells, whole blood or granulocytes holds only RhD-negative groups ([01 §10.6] M-04). Everything entered is a proposal: the centre moderator sets the accepted groups and components at approval, independently of the patient's group ([02 §3.4] invariant 3; [00 §2.2 Accepted groups and components]).
- **BR-10 Amount and conversion** (`OD-08`). The default question is "How many units (doza) did the hospital ask for?"; "The hospital gave a number of donors" switches to donors. Units are stored as the hospital-stated quota, and donors needed is shown as units divided by `matching.<component>.units_per_donation_count` (SHD-03 BR-16), rounded up, with the formula; the conversion version is stored. With "Not sure" as component, S3 says the centre will confirm the number of donors. Entries are whole numbers from 1 to `request.target_max_units`; above it S3 says the centre will call about larger needs. The centre moderator sets the final target (MOD-01).
- **BR-11 Repeated needs.** Platelet and granulocyte needs are perishable and carry an end time ([01 §11] R-SHL-02). S2a asks the first date and time (the needed-by), the last date and time (the search-until), the frequency (`daily`, `every_second_day`, `twice_weekly`, `once`) and donors per occasion; the target in donor visits is occasions times donors per occasion, shown and editable downwards. Such requests accept multi-visit pledges [00 §2.2 Multi-visit pledge] (RSP-03). S2a replaces the amount question of BR-10: the units stored are the donor visits times `matching.<component>.units_per_donation_count`, and the computed target is capped at `request.target_max_units`. For granulocytes S2a says the centre prepares and books each donor itself (SHD-03 BR-8). The period ends at most `request.search_until_max_days` after submission; longer needs use extensions (REQ-03) and, from V2, standing requests (REQ-07).

**Timing**

- **BR-12 Needed-by and urgency.** Needed-by is a date and time in Asia/Tashkent ([01 §1.4] R-DATE-01), computed on server time, not in the past and at most `request.search_until_max_days` ahead. The time is required for urgent and perishable requests and otherwise defaults to 23:59. Urgency is "Urgent: needed within hours" (`urgent`) or "Within days or on a planned date" (`standard`), the two SLA classes of [02 §3]. "Urgent" is offered only when needed-by is within `request.urgent_window_hours` of submission; it sets `request.urgent`. When needed-by is closer than `request.moderation_sla_urgent_minutes`, S4 says the hospital decides about blood from its stock now and the request helps replace it. The centre moderator may change the class (MOD-01).
- **BR-13 Search-until.** Defaults to the needed-by date (`request.search_until_default_days` [02 §3.5]); the requester may set a later date up to `request.search_until_max_days` after today, never earlier than the needed-by date; MOD-01 re-checks the limit from the approval date. For replacement S4 hints that families usually have several days and should use the date the hospital gave. When the expected decision time (BR-23) falls after 23:59 of the search-until date, S4 and S8 say so and propose the next day; the requester may keep the date.
- **BR-14 Visiting window.** By default donors may come at any opening time of the responsible centre (ONB-05) until search-until. The requester may narrow it to weekdays and a time range inside those hours; hours outside them are refused. The window is shown on the card (REQ-04) and offered to pledging donors (RSP-03).

**Patient**

- **BR-15 Patient reference.** Required: the patient's name as the hospital knows it and the age band. The name is a centre-only field, used for the hospital call and duplicate checks and never shown on a card, alert, message, share image or export [00 §2.2 Anonymised patient ID]. No field asks for a diagnosis, and every free-text hint says not to write one (Health Law 265-I Art. 45; [00 §2.12 Medical secrecy]).
- **BR-16 Anonymised by default.** The card shows no name or photo, only the age band and the hospital's city [00 §2.12 Publication consent]. "Show the patient's name" needs the requester at `identity_level.level_1` [02 §8.4] (level 0 gets ACC-03's "Add your PINFL" step; `identity_level.under_review` counts as level 0; guests must sign in), a basis that allows publication (BR-18) and publication consent recorded under PRV-05 ([00 §4.2]). The display name has 2 to 40 characters, defaults to the given name and surname initial and passes BR-21. A photo needs a named request and an adult age band, is cropped square before upload, and is never offered for a band under 18. Name and photo appear only after approval and the PII checklist (MOD-01).
- **BR-17 Public board choice.** "Show on the public request board" is on by default. Switching it off sets `request.hidden_from_public` [02 §3.1]: the request works through the family link and the centre, with no public card or channel post; whether matched donors are alerted follows RSP-05.

**Representation**

- **BR-18 Relationship, basis and attestation.** The requester picks a relationship to the patient and a basis from PRV-05's seeded list; S6 shows only the bases the answers allow:

| Basis | Who may use it | Patient | Publication |
|---|---|---|---|
| `self` | The patient | Adult | Name and photo with level 1 |
| `patient_consent` | Anyone the patient authorises by the code of BR-19 | Adult | Name and photo if the consent covers them |
| `legal_representative` | Parent or guardian of a minor; court-appointed guardian of an adult | Any | Name with level 1; never a minor's photo |
| `family_on_behalf` (proposed, OQ-1) | A parent, spouse, child, sibling, grandparent, grandchild or other relative of an adult who cannot agree now (unconscious, in surgery or intensive care) | Adult | Never: anonymised only |

A minor patient accepts only `legal_representative`. The requester then ticks the attestation, which states the consequences of a false statement (PRV-05, text from PRA-01). Nothing is pre-ticked.

- **BR-19 Patient consent code.** For `patient_consent` the requester enters the patient's mobile number and a code with ACC-01 purpose `patient_consent` goes to it; the patient tells the requester the code. The number must differ from the requester's verified number; landlines are refused [03 §5]; a number outside +998 follows ACC-01 BR-4. The message gives the requester's given name, says a request is to be posted on the patient's behalf (and the name or photo shown, when chosen), links to PRV-05's explanation and takedown route, and carries no health term, hospital or component ([00 §5.1] MS-4). The verified consent is logged with its text version (PRV-01). The patient's number is a centre-only field kept for takedown verification (PRV-05). If no code can reach the patient, the requester may choose another permitted basis or keep the draft.

**Contact**

- **BR-20 Contact person.** The contact person defaults to the requester and their verified number. "Someone else" asks a given name, relationship and phone: a +998 mobile or landline or another country's number, displayed per [00 §5.6] WR-6. The requester ticks that the contact person agreed. The number is a centre-only field for the centre moderators and registrars working the request (MOD-01, MOD-02); donors see it only when RSP-03's contact rules allow [00 §2.1 Contact person]; it never receives automated messages, because only verified numbers do ([00 §5.1] MS-5). After approval a change is material (REQ-03).

**Text and files**

- **BR-21 Message to donors and text checks.** The message is optional, up to 500 characters, and shows on the card after approval: instructions and a short note, never a diagnosis. Before submission:
  - SAF-05's auto-hold patterns run on the message and the display name. For a phone number or a link S7 explains that donors reach the family through Bedonor; for card numbers, bank names, money or travel-cost wording and profanity S7 shows the general rule without naming what matched (SAF-01).
  - On an anonymised request, a message containing any word of three or more letters from the patient name for the centre, compared across scripts (LOC-02), cannot be submitted until the word is removed or the request is named.
  - If the requester submits held text anyway, the request enters `request.pending_moderation` with `request.on_hold` and SAF-05 opens a `report` item with the matching `auto_hold_*` code (CFG-07); approval waits until a platform moderator clears it ([02 §3.1] flags).
- **BR-22 Requisition upload.** Optional; up to 3 files of type JPEG, PNG, HEIC or PDF, each at most 10 MB. Location and device metadata are removed; a file failing the malware check is refused. The files are visible only to the responsible centre's moderators and, while the request is with them, to the after-hours escalation steps (MOD-07) and platform moderators (TRS-01, TRS-02); never to donors, invitees, hospitals or the public. They are deleted `request.requisition_delete_after_days` after the request's end state [02 §3.5].

**Checks and submission**

- **BR-23 Expected time to decision.** S8 and S9 show the time MOD-07 computes from the SLA class (`request.moderation_sla_urgent_minutes`, `request.moderation_sla_standard_working_hours`), the centre's moderation hours, the holiday calendar (CFG-03) and, for urgent requests outside hours, the escalation chain (`OD-06` default). When no time can be computed, S9 says "as soon as the centre's moderators are working" and the received message repeats it.
- **BR-24 Checks at submit.** In this order, against the state at commit ([02 §1.6] R-4): field validity; account state and identity level (BR-1, BR-16); regional enablement, routing and switches (BR-3, BR-6); SAF-03 limits on request creation per number, PINFL and device, with SAF-03's honeypot and light CAPTCHA on the guest path; the live-request limit (BR-25); duplicates (BR-26); text checks (BR-21). The contact numbers and message text then go to SAF-01 pattern detection. A refusal keeps the draft and names the next step.
- **BR-25 Live-request limit.** At most `request.max_live_per_account` requests in live states per account, or per verified number for guests, counting guest requests that were later claimed ([02 §3.4] invariant 7; the value is REQ-03's). Live states: `request.pending_moderation`, `request.needs_changes`, `request.active`, `request.partially_covered`, `request.covered`. The refusal lists the requester's live requests (REQ-03).
- **BR-26 Duplicates.** A live request is a duplicate when it has the same hospital (the directory entry, or the same district and normalised name), the same component ("Not sure" matches any) and the same patient name after cross-script normalisation (LOC-02) ([02 §3.4] invariant 7). If it is the submitter's own (same account or verified number), nothing is created and S8 offers "Open my request" (REQ-03) or "This is a different patient", which submits with the marker `likely_duplicate`. If it is someone else's, the submitter learns nothing about it, so the form never reveals who is in hospital; the request is submitted with `likely_duplicate` and the centre moderator merges it (`duplicate_merged`) or rejects it (`duplicate_request`) in MOD-01. The same patient name and component at another hospital is not a duplicate; MOD-01 shows it as a possible transfer.
- **BR-27 Submission.** "Submit" is idempotent per draft. It performs `request: draft → pending_moderation` [02 §3.1] and in the same operation: the request ID and short code (code family rules of BOT-01 BR-28); the family invitation link and code (REQ-05); the flags `urgent`, `replacement`, `hidden_from_public` and `on_hold` as set; the markers `likely_duplicate`, `need_type_unclear` and `other_centre_suggested`; the MOD-01 inbox item with the SLA, escalated by MOD-07 when urgent outside hours; the received message (section 9); the audit entry (PRV-03). Nothing reaches the public or matched donors before approval ([02 §3.4] invariant 1).
- **BR-28 Fixed notices.** S0 and S9 show: the hospital treats the patient whether or not donors come; no money changes hands on Bedonor and requests for "transport money" are scams (SAF-01 scam warning [00 §2.14 Scam warning]); nothing is published before the centre checks it. Texts come from LOC-03 and PRA-01; every bot message carries the official handle ([00 §5.1] MS-7).

**Guest requests**

- **BR-29 Guest submission.** The guest gives a given name (ACC-01 rules), a mobile number and the adult tick (BR-2), accepts the ordinary-data consent for the request, the request rules and the attestation (PRA-01, PRV-01), and enters a code with ACC-01 purpose `guest_request` under ACC-01 BR-5 to BR-9; entering the correct code submits. The request is bound to the verified number, not to an account, whether or not the number has one, and is anonymised (BR-16). SAF-03 decides after the code whether the number and device may submit; a refused one sees a neutral message with the support route.
- **BR-30 Claim link.** On submission the guest receives a claim link with the request code: on S9, by SMS to the verified number (abroad only to countries ACC-01 allowlists) and, when submitted from the mini app, in the originating bot chat ([00 §5.1] MS-5). The link opens S10. Claiming needs ACC-01 sign-in or registration on the same number with a fresh code (ACC-01 §5.3 F); another number cannot claim. On claim the account becomes the request's `requester`; a person without an account registers through ACC-01, which creates `account.active` with source `guest_claim`. After the claim the link shows "Already linked to an account". Any later sign-in on a number with unclaimed guest requests shows a claim prompt. The link works until the request reaches `request.archived`.
- **BR-31 Guest messages.** Until the claim, every message SHD-04, MOD-01 or REQ-03 sends to the requester goes to the verified number, and to the originating chat, in a guest variant: the status in neutral words, the request code, the claim link and the centre's phone; reasons, questions and pledge details stay behind sign-in (CFG-07 E-12). Answering "needs changes" or "still needed?" requires claiming.
- **BR-32 Claim refusals.** A claim by an account in `account.suspended`, `account.banned` or `account.pending_deletion` is refused with that account's notice; the request stays unclaimed and the centre manages it with the family. Support cannot claim or move a guest request for anyone ([00 §4.7 SG-9]).

**Reuse and language**

- **BR-33 Resubmission.** Within `request.resubmit_window_days` of `request.rejected`, "Resubmit" (REQ-03) opens this form pre-filled with the rejection explanation on top (CFG-07); the attestation, consents and any patient consent code are taken again. Submitting performs `request: rejected → pending_moderation` [02 §3.1] on the same request, which keeps its ID and codes, and counts the resubmission; one beyond `request.resubmission_cap` enters with `request.on_hold` and a `capped_resubmission` item for TRS-01.
- **BR-34 Copy a previous request.** "New request from this one" (REQ-03) starts a new draft with the patient reference, age band, hospital, department, need type, component, group, amount, relationship and contact copied for review; dates, files, consents, the attestation and any patient consent code are blank. The copy is a new request under BR-25 and BR-26.
- **BR-35 Shared form.** REQ-03's edits and answers to `request.needs_changes` use these screens and BR-5 to BR-22; REQ-03 decides what may change and what is material.
- **BR-36 Language.** The form runs in the interface language (LOC-01) and keeps answers when it is switched. Free text is stored as typed, in any script; the request keeps its submission language for guest messages. Hospital, department, centre and region names come from HOS-01 and SHD-01 in the chosen script.

**Parameters.** Existing parameters keep their values in their home sections ([00 §5.5] RF-2). The two new ones are proposed for [02 §16.1] (OQ-4); at MVP they are seeded configuration [00 §2.15 Seeded configuration] changed by `platform_admin` through a configuration release, with no editor.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `request.draft_retention_days` [02 §16.1] | As [02 §16.1] | SHD-04 owner | BR-4 |
| `request.search_until_default_days`, `request.search_until_max_days` [02 §16.1] | As [02 §16.1] | SHD-04 owner | BR-11, BR-12, BR-13 |
| `request.moderation_sla_urgent_minutes`, `request.moderation_sla_standard_working_hours` [02 §16.1] | As [02 §16.1] | MOD-01 | BR-12, BR-23 |
| `request.escalation_on_call_minutes`, `request.escalation_regional_minutes`, `request.escalation_platform_minutes` [02 §16.1] | As [02 §16.1] | MOD-07 | BR-23 |
| `request.max_live_per_account` [02 §16.1] | As [02 §16.1] (proposed there) | REQ-03 | BR-25 |
| `request.resubmit_window_days`, `request.resubmission_cap` [02 §16.1] | As [02 §16.1] | MOD-01 | BR-33 |
| `request.requisition_delete_after_days` [02 §16.1] | As [02 §16.1] | PRV-04 | BR-22 |
| `matching.<component>.units_per_donation_count` (SHD-03, proposed for [01 §2]) | As SHD-03 | `platform_admin` in CFG-03 with RBTC sign-off | BR-10 |
| `phone_verification.code_validity_minutes`, `phone_verification.max_wrong_entries`, `phone_verification.resend_cooldown_seconds` (ACC-01) | As ACC-01 | `platform_admin` | BR-19, BR-29 |
| `request.urgent_window_hours` (proposed) | 48 | `platform_admin`, configuration release | BR-12 |
| `request.target_max_units` (proposed) | 20 | `platform_admin` with RBTC sign-off | BR-10 |

| Setting (not a parameter) | MVP seed | Who can change |
|---|---|---|
| Age bands | `0_11`, `12_17`, `18_39`, `40_59`, `60_plus` (proposed, OQ-3) | `platform_admin` after PRV-05 sign-off |
| Basis list and the relationships each allows | BR-18 table (PRV-05 seed) | PRV-05 owner through PRA-01 text versions |
| Request rules, attestation and guest consent texts | PRA-01 versions approved before launch | `compliance_officer` (PRA-01) |
| Auto-hold patterns | SAF-05 seed | `platform_admin` (SAF-05) |
| Request creation per region; guest-submission kill switch | Tashkent and the first regions; switch on | `platform_admin` (CFG-06) |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Request ID, short code | System | System | Issued at submission; BOT-01 BR-28 code rules | Requester, invitees, centre; the code is on the card after approval |
| Author kind | Enum: `account`, `guest` | System | — | Centre, platform |
| Requester account | Account reference | Account path; set at claim | — | Centre sees given name and verified number for calls |
| Guest given name; guest verified number | Text 1-50; E.164 | Guest | ACC-01 name rules; number verified by `guest_request` code | Personal; centre-only; never shown to donors |
| Submission channel; language | Enum: `web`, `mini_app` (`bot` from V1); locale | System | — | Platform; language drives guest messages |
| Hospital | HOS-01 reference | Yes, unless unlisted | Active entry in an enabled region | Card shows the city only when anonymised |
| Unlisted hospital | Region and district (SHD-01); name text 3-120 | When unlisted | Letters, digits, spaces, punctuation; no links | Centre-only |
| Department | HOS-01 reference, `not_sure`, or text 3-80 | Yes | — | Centre-only |
| Responsible centre | Centre reference | System | BR-6 | Requester; card after approval |
| Need type | Enum: `replacement`, `group_specific`, `not_sure` | Yes | BR-7 | Card wording |
| Component | Enum: `red_cells`, `whole_blood`, `plasma`, `platelets`, `cryoprecipitate`, `granulocytes`, `not_sure` | Yes | SHD-03 §7.3 | Card |
| Patient's blood group | Enum: eight SHD-03 §7.5 codes or `unknown`; unmapped original text | Yes ("Don't know" allowed) | SHD-03 BR-21 | Patient health data: requester and centre-only; the card shows accepted groups, never this field |
| Proposed donor groups | Set of group codes, or `any` | System, narrowed by requester | BR-9 | Proposal to the centre |
| Amount; amount unit | Integer 1 to `request.target_max_units`; `units` (default) or `donors` | Yes | BR-10 | Requester, centre |
| Donors needed (proposed); conversion version | Integer; version reference | System | SHD-03 BR-16 | Card after the centre sets the target |
| Repeated schedule | First and last date-time; frequency enum; donors per occasion | Platelets, granulocytes | BR-11 | Card |
| Needed-by; urgency | Date-time Asia/Tashkent; `urgent` or `standard` | Yes | BR-12 | Card |
| Search-until | Date (with end time when perishable) | Yes | BR-13 | Card |
| Visiting window | Weekdays and time range | No (default: opening hours) | Inside the centre's hours | Card |
| Patient name for the centre | Text 2-100 | Yes | Letters of the Uzbek Latin, Uzbek Cyrillic, Russian and Karakalpak alphabets, spaces, hyphens, any apostrophe, full stop | Personal data in a health context: centre-only; never on cards, alerts, messages, share images or exports |
| Patient age band | Enum (seeded bands) | Yes | — | Card |
| Display mode; display name | `anonymised` (default) or `named`; text 2-40 | Mode yes; name when named | BR-16, BR-21 | Public after approval |
| Patient photo | Image, square crop; JPEG, PNG or HEIC up to 10 MB | No | Named request, adult band | Public after approval and the PII checklist |
| Public board choice | Yes/no, default yes | Yes | BR-17 | Sets `request.hidden_from_public` |
| Relationship to the patient | Enum: `self`, `parent`, `spouse`, `child`, `sibling`, `grandparent_or_grandchild`, `other_relative`, `guardian`, `friend_or_colleague`, `other` | Yes | BR-18 | Centre-only |
| Legal basis | Enum: `self`, `patient_consent`, `legal_representative`, `family_on_behalf` (proposed) | Yes | BR-18 table | Centre-only; compliance |
| Patient's phone | E.164 mobile | For `patient_consent` | Not the requester's number; verified by code | Centre-only; kept for takedown verification |
| Consent records | PRV-01 log references: guest consent, patient consent (scope: request, publication), publication consent, attestation and request rules, each with text version, channel and time | As applicable | Nothing pre-ticked | Requester; centre sees that they exist; `compliance_officer` |
| Contact person | Is-requester yes/no; given name 1-50; relationship enum; phone E.164 (mobile, landline, any country); agreement tick | Name, relationship, phone and tick when not the requester | BR-20 | Centre-only; donors only under RSP-03 |
| Message to donors | Text 0-500 | No | BR-21 | Public after approval |
| Requisition files | 0-3 files; JPEG, PNG, HEIC or PDF; up to 10 MB each | No | BR-22 | Patient health data: centre-only; deleted after the end state |
| Markers | `likely_duplicate`, `need_type_unclear`, `other_centre_suggested` with the named centre | System | — | Centre |
| Flags | `urgent`, `replacement`, `hidden_from_public`, `on_hold` [02 §3.1] | System | — | As [02 §3.1] |
| Expected decision time shown | Date-time | System | BR-23 | Requester |
| Resubmission count | Integer | System | BR-33 | Centre, platform |
| Claim status | `unclaimed` or `claimed` with time and account | Guest requests | BR-30 | Centre, platform |

Reference data: hospitals, departments and routing (HOS-01); regions and districts (SHD-01, [03 §3]); components, group codes, synonyms, proposals and conversion (SHD-03); centre opening and moderation hours (ONB-05, MOD-07); capability policy (CTR-05); holiday calendar (CFG-03); reason codes (CFG-07); request rules, attestation and consent texts (PRA-01); basis list (PRV-05); auto-hold patterns (SAF-05); regional enablement and switches (CFG-06); age bands (seeded, section 6).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Double tap on "Submit", two tabs, or a dropped connection during submit | One request; a retry returns the same request and S9 (BR-27) |
| E-2 | Two relatives post for the same patient, component and hospital minutes apart, or at the same second | The later one gets `likely_duplicate`; neither learns of the other; MOD-01 merges and pledges move ([02 §3.3] `duplicate_merged`); two commits at the same instant may both lack the marker and MOD-01's own duplicate view catches them (BR-26) |
| E-3 | The requester posts again for the same patient | Stopped; "Open my request" (BR-26) |
| E-4 | A common name: a different patient with the same name at the same hospital | "This is a different patient" submits with the marker (BR-26) |
| E-5 | Same patient and component at another hospital after a transfer | Not a duplicate; MOD-01 shows a possible transfer (BR-26) |
| E-6 | Patient name typed in Cyrillic, existing request in Latin | Matched after LOC-02 normalisation (BR-26) |
| E-7 | Urgent request at 23:40 with search-until today | S4 and S8 warn that the decision may come after 23:59 and propose tomorrow; the requester may keep today (BR-13) |
| E-8 | Needed-by closer than the urgent SLA | Stock message; submission allowed (BR-12) |
| E-9 | "Urgent" wanted with needed-by five days away | Option disabled with its reason (BR-12) |
| E-10 | Requester abroad, device in another time zone or with a wrong clock | Server time in Asia/Tashkent; pickers labelled "Tashkent time" (BR-12, BR-36) |
| E-11 | Standard request in the evening or before a public holiday | Expected time is in the next moderation period, holidays skipped (BR-23) |
| E-12 | Urgent request at night at a centre whose on-call step does not answer | MOD-07 chain to the regional coordinator (V1) and a platform moderator acting for the centre (`OD-06`); the expected time reflects it (BR-23) |
| E-13 | Hospital not in the directory; department unknown | BR-5 path; "Not sure" department |
| E-14 | Hospital in a region where requests are not enabled | Refusal with the serving centre's phone (BR-3) |
| E-15 | Routing returns no centre | Refusal with the centre phone; TRS-02 Task (BR-6) |
| E-16 | Serving centre changes, or becomes `centre.suspended`, between draft and submit | Re-resolved at commit; S8 shows the new centre before the request is created (BR-6) |
| E-17 | Platelets or granulocytes at a centre without that serving type | Warning on S2; MOD-01 may transfer (BR-8) |
| E-18 | "Albumin", "immunoglobulin" or "his own blood" typed | Not requestable message (BR-8) |
| E-19 | Group typed as "B(III) Rh−", "uchinchi manfiy" or "4+" | Normalised by SHD-03 BR-21; unmapped text becomes "Don't know" and is kept for the centre (BR-9) |
| E-20 | RhD-negative patient needing red cells | Proposal holds RhD-negative groups only (BR-9) |
| E-21 | Hospital said "any group" while the patient's group is known | Replacement; the group is kept as a proposal input for the centre (BR-7, BR-9) |
| E-22 | Amount above the maximum, zero or fractional | Refused inline; above the maximum the centre-will-call note (BR-10) |
| E-23 | Component "Not sure" | No conversion; the centre confirms (BR-10) |
| E-24 | Granulocytes needed daily for longer than the maximum period | Period capped; extensions later (REQ-03) (BR-11) |
| E-25 | Phone number or link in the message | Explained before submit; held if submitted (BR-21) |
| E-26 | "Transport money", a card number or a bank name in the message | General rule shown; if submitted, held with the `auto_hold_bank_money_or_transport` or `auto_hold_phone_or_card_number` item (BR-21, SAF-01) |
| E-27 | Patient's name in the message of an anonymised request | Blocked until removed or the request is named (BR-21) |
| E-28 | Diagnosis written in the message | Not detectable; the hint warns; the centre moderator edits it out during the PII checklist (BR-15, MOD-01) |
| E-29 | Photo showing a child, a wristband or other people | Photo not offered for minor bands; the PII checklist removes it; reports use `minor_in_photo` (BR-16) |
| E-30 | Requester at level 0, or under identity review, wants to name the patient | ACC-03 step or continue anonymised (BR-16) |
| E-31 | Patient cannot receive the consent code (phone off, in surgery, no phone) | Another permitted basis, or keep the draft (BR-18, BR-19) |
| E-32 | Patient's number equals the requester's number, or is a landline | Refused for `patient_consent` (BR-19) |
| E-33 | A grandparent posts for a minor | Only `legal_representative` is allowed; S6 suggests a parent, a later delegation (REQ-03) or the desk (MOD-06) (BR-18) |
| E-34 | Guest who is 17 | No adult tick, no submission; pointers to an adult relative and the desk (BR-2) |
| E-35 | Contact person's number is a landline or foreign | Accepted for centre calls only (BR-20) |
| E-36 | Centre staff member posts for their own father | Allowed as a private requester; MOD-01 applies [00 §4.7 SG-2] (BR-1) |
| E-37 | Account suspended, banned, pending deletion or restricted for requests | Refused with the account notice (BR-1); a suspension after submission follows [02 §15.2] |
| E-38 | Live-request limit reached; SAF-03 throttles; CAPTCHA failed | Refused with what to do next; draft kept (BR-24, BR-25) |
| E-39 | Guest number blocklisted after a ban | Neutral refusal after the code, support route (BR-29) |
| E-40 | Guest number already holds an account | Still a guest request; the claim prompt at sign-in attaches it (BR-29, BR-30) |
| E-41 | Guest number outside +998 | Telegram-linked verification only (ACC-01 BR-4); claim link in the originating chat and on S9, no SMS unless the country is allowlisted (BR-30) |
| E-42 | SMS gateway down when the claim link is sent | Link and code on S9 with "Save this link"; NTF-01 retries; OPS-02 alerts (BR-30) |
| E-43 | Claim link forwarded to someone else | They see the status only; claiming needs a fresh code to the verified number (BR-30) |
| E-44 | Guest loses the phone before claiming | Cannot claim; the centre manages the request with the family; a new desk request is possible (MOD-06) (BR-32) |
| E-45 | Guest switch turned off while a guest fills the form | Refused at commit with "Please sign in to submit"; draft kept (BR-3) |
| E-46 | Upload too large, wrong type, infected or interrupted | That file refused with the reason; the request can be submitted without it (BR-22) |
| E-47 | Language switched mid-form | Answers kept (BR-36) |
| E-48 | Draft abandoned | Deleted after `request.draft_retention_days`, no message (BR-4) |
| E-49 | The patient dies before approval | The requester withdraws with `withdrawn_patient_died` in REQ-03; the compassionate wording of SHD-04 applies |
| E-50 | Patient objects after submission | Takedown under PRV-05 ([00 §2.12 Takedown]) |
| E-51 | Resubmission beyond the cap | Enters with `request.on_hold` for TRS-01 (BR-33) |
| E-52 | Chronic patient needing a new request every few weeks | Copy (BR-34); limits and duplicates apply, and a live request for the same need is reused rather than copied |
| E-53 | Surgery planned further ahead than `request.search_until_max_days` | Needed-by refused; S4 says to post closer to the date (BR-12) |
| E-54 | Forged requisition, another patient's document, or a message posing as a hospital or doctor | Not detectable here; the centre verifies with the hospital (MOD-01) and may cancel with `invalid_or_fraud`; the attestation states the consequences (BR-18) |
| E-55 | The same contact number appears on live requests for different patients | Submission proceeds; SAF-01 receives the inputs and may raise `pattern_phone_reuse` (BR-24) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** The form needs a connection; each step is saved, so a drop loses at most the current screen. Without a connection the family calls the centre (phone on every refusal) or goes to the desk, where MOD-06 creates the request; the request code on S9 and SMS works at the desk.
- **OL-2 No smartphone.** A feature phone cannot fill the form but receives the guest code, the claim link (opened later on any device) and status SMS. The desk path (MOD-06) needs no phone at all.
- **OL-3 Shared phone.** No SMS or bot message carries the patient's name, hospital, component or any health term (section 9); claiming always needs a fresh code; the PIN lock is ACC-05's.
- **OL-4 Low literacy.** One question per screen, plain words, icons with labels for components, "Not sure" wherever the hospital's words may be unfamiliar, and the centre filling gaps through `request.needs_changes`; plain-language variants from V1 (PUB-06) and voice from V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); free text in any script; SMS in GSM-7 Latin unless Cyrillic was chosen.
- **OL-6 Data cost.** No map or image loads except the requester's own uploads, which are downscaled on the device to a readable size; hospital search is text only.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Guest one-time code | "Continue without an account" (BR-29) | The number being verified ([00 §5.1] MS-5) | `personal` | T | Telegram Gateway, SMS (ACC-01 cascade) | Owner ACC-01, purpose `guest_request`; limits by SAF-03 |
| Patient consent code | Basis `patient_consent` (BR-19) | The patient's number being verified | `personal` | T | Telegram Gateway, SMS | Wording owned by PRV-05: requester's given name, what is asked, link to the explanation and takedown; no health term, hospital or component |
| Request received | `request: draft → pending_moderation` (account) | Requester | `personal` | T | Bot, SMS fallback (NTF-01); inbox from V1 (NTF-04) | Immediate; request code, centre name, expected time to decision, links to the request and the family link; the held variant says checks may take longer; no patient detail |
| Request received, guest variant | Same, guest request | Verified number; originating bot chat when submitted from the mini app | `personal` | T | SMS; bot chat | Immediate; request code, centre name and phone, expected time, claim link, scam warning; GSM-7 Latin unless Cyrillic chosen ([00 §5.1] MS-4) |
| Guest variants of later status messages | Messages of SHD-04, MOD-01 and REQ-03 to an unclaimed request's requester | Verified number; originating chat | `personal` | T | SMS; bot chat | Status, code, claim link, centre phone; content behind sign-in (BR-31) |

A resubmission sends the "Request received" message again; a claim sends no message. Messages to centre staff (new item, SLA breach, escalation) belong to MOD-01 and MOD-07; invitation messages to REQ-05. The cascades of [02 §15] override every message here ([00 §5.1] MS-6).

- **Calls:** ACC-01 (guest and patient consent codes, claim sign-in), ACC-03 (identity step), HOS-01 (picker, routing), SHD-01, SHD-03 (components, groups, proposals, conversion), SHD-04 (state machine), SAF-01 (fixed notices, pattern inputs), SAF-03 (limits, CAPTCHA), SAF-05 (auto-hold), PRV-05 (bases, attestation, publication consent), PRV-01 (consent log), PRA-01 (texts), REQ-05 (invitation link), MOD-01 (inbox, SLA), MOD-07 (expected time, escalation), CTR-05, CFG-06, CFG-07, NTF-01, NTF-03, LOC-01, LOC-02, LOC-03, PRV-03.
- **Called by:** PUB-01, PUB-04, REQ-04 (entry buttons), BOT-01 and BOT-04 (menus, claim links), REQ-03 (resubmit, copy, edit screens); from V1 BOT-05 (chat dialog with the same rules) and HOS-03 (department form built on these fields); from V2 TRS-05 (outside posts converted with these fields).

## 10. Permissions and privacy

- **Who may do what.** Submitting and claiming as BR-1, BR-2 and BR-29 to BR-32 set ([00 §4.6 M03]); hospital directory read only ([00 §4.6 M41]); the requester then manages the request in REQ-03 ([00 §4.6 M04]). Centre and platform roles act on submissions in MOD-01, TRS-01 and TRS-02 ([00 §4.6 M29, M44]). Nobody submits, consents or claims on another person's behalf ([00 §4.7 SG-9]).
- **Visibility.** The requester sees everything they entered. Centre-only fields (patient name for the centre, unlisted hospital and department text, relationship, basis, patient's phone, contact person, requisition, markers) are visible to the responsible centre's `centre_moderator` holders, to `centre_registrar` holders for contact details while working the request (MOD-02), and, while the request is with them, to the after-hours escalation steps (`regional_coordinator` from V1, `platform_moderator`; MOD-07) and to platform queues (TRS-01, TRS-02); otherwise `regional_coordinator` (V1) reads the viloyat's requests without centre-only fields ([00 §4.6] note M44). Invitees see the status and the anonymised card ([02 §1.4]). Donors and the public see only the approved card (REQ-04, PUB-04). Every read of centre-only fields is audited by its reading feature ([00 §4.7 SG-13]).
- **Personal and medical data.** The requester's, guest's and contact person's names and numbers are personal data. The patient reference, age band, hospital, component, group and need imply the patient's health status and are treated as health data (ZRU-547 Art. 25); the requisition is health data and may contain a diagnosis covered by medical secrecy (Health Law 265-I Art. 45). No field asks for a diagnosis (BR-15).
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Requester's or guest's own name, number and relationship | Ordinary-data consent (ZRU-547 Art. 21; PRV-01): the account consent of ACC-01, or the guest consent of BR-29 | Platform operator (`OD-14` default) | Telegram, SMS gateways |
| Patient reference, age band, hospital, group and need | The basis attested under PRV-05: the patient's own consent (`self`, or the code of BR-19, whose legal form is `OD-09`), the legal representative's consent, or `family_on_behalf`, which legal must confirm (OQ-1) | Platform operator | Hosting per `OD-14` |
| Name or photo on the card | Explicit publication consent of the patient or representative (ZRU-547 Art. 21; PRV-05) | Platform operator | Telegram when shared (REQ-04) |
| Contact person's name and number | The requester's statement that the contact person agreed; the article to be named by legal in the PRV-04 register at V1 (unverified) | Platform operator | None |
| Requisition upload | As the patient row, for verification only; read by the responsible centre (`OD-14`: the platform operates requests) | Platform operator | Hosting per `OD-14` |
| Patient's number | The patient's own request when giving the code; kept for takedown verification (PRV-05) | Platform operator | Telegram, SMS gateways |

- **Retention.** Drafts: deleted after `request.draft_retention_days`. Requisitions: deleted `request.requisition_delete_after_days` after the end state. Patient name, patient's number, contact person, guest name and number: anonymised when the request reaches `request.archived` after `request.archive_after_days` [02 §3.5]; a legal hold delays it (PRV-04). Consent and attestation records: kept as evidence under the PRV-04 schedule (V1). A guest who never enters a correct code leaves nothing on the server.
- **Audit** (PRV-03, [02 §1.6] R-2): submission (actor, role, channel, author kind, flags, markers); patient consent code sent, verified or failed (masked number); publication consent and attestation versions; requisition upload and deletion; claim (account, method); SAF-03 refusals (masked number); resubmission with its count.

## 11. Localization and regional notes

- The form, notices and messages are in uz-Latn, uz-Cyrl and ru at MVP (LOC-01); Karakalpak and donor English from V1 (LOC-04). Final strings go through LOC-03 and CFG-04 review; the Uzbek and Russian words in this PRD are working terms [00 §1.4].
- Names are accepted in any script with every apostrophe variant and stored as typed; LOC-02 transliterates them for duplicate matching and centre search ([03 §8] pitfalls such as Ўткир and Уткир). The centre-only name field asks for the order used at the hospital (Familiya Ism) [03 §8]; the display name uses the given name.
- Hospital, department, centre and region names come from HOS-01 and SHD-01 in the chosen script; search ignores script, case and apostrophe differences [03 §8]; regions use [03 §3] names, and the station is never inferred from a regional capital (routing is HOS-01's).
- Group notation follows SHD-03 §7.5 per locale ("B(III) Rh−"; "0(I) Rh−" in ru and uz-Cyrl); the unit word is "doza" or "доза" [00 §2.2 Units needed].
- Phone numbers follow [00 §5.6] WR-6 and are masked on S10 and in messages; landlines are valid contacts but never receive codes [03 §5].
- Dates are DD.MM.YYYY and times 24-hour in Asia/Tashkent [03 §9]; working hours and holidays for the expected time come from ONB-05 and CFG-03 [03 §10].
- Families keep illness private and often believe the patient gets no blood unless donors come [03 §11], [03 §13]: anonymity is the default, no diagnosis is asked, and S0 explains replacement in plain words. Copy is non-emotive ([00 §5.6] WR-10).
- SMS uses GSM-7 Latin with plain apostrophes unless the person chose Cyrillic, and never carries patient detail ([00 §5.1] MS-4, [03 §5]).

## 12. Analytics and success metrics

Events: `request_form_started` (entry point, channel, signed in or guest), `request_form_step` (step, seconds), `request_draft_resumed`, `request_draft_deleted` (discarded or expired), `request_text_check` (pattern family, edited or kept), `request_duplicate_found` (own or other), `request_submit_refused` (region, account state, limit, SAF-03, guest switch, no centre), `request_submitted` (channel, author kind, need type, component, urgency, named or anonymised, requisition attached, held, markers), `request_patient_consent_code` (sent, verified, failed), `request_guest_claimed` (hours since submission, new or existing account), `request_resubmitted` (count).

KPIs: the targets of section 2; share of submissions with `need_type_unclear` or component "Not sure" (watch for confusing wording); held submissions per 1,000 and the share cleared without change (auto-hold false positives, with SAF-05); share of requests with a requisition and its effect on time to decision (with MOD-01); refusals by reason per region, used to plan CFG-06 rollout.

## 13. Acceptance criteria

1. **AC-1 (BR-1, E-37)** Given an account in `account.suspended`, when its holder opens S8 and taps "Submit", then nothing is created and the account notice is shown; given the flag `restricted` blocking requests, the same.
2. **AC-2 (BR-1)** Given any submission from this form, then the request is created in `request.pending_moderation`, never in `request.active`.
3. **AC-3 (BR-2, E-34)** Given the guest path without the adult tick, then "Submit" is unavailable and S8 shows the adult-relative, centre-phone and desk pointers.
4. **AC-4 (BR-3, E-14)** Given a hospital in a region where CFG-06 has not enabled requests, when it is picked on S1, then S1 refuses and shows the serving centre's phone.
5. **AC-5 (BR-3, E-45)** Given the guest-submission switch turned off after a guest reached S8, when they submit, then nothing is created, "Please sign in to submit" is shown and the draft remains on the device.
6. **AC-6 (BR-4, E-48)** Given an account draft last edited `request.draft_retention_days` ago, then it is deleted and no message is sent; given an existing draft, when the form opens, then "Continue" and "Start again" are offered.
7. **AC-7 (BR-5, E-13)** Given "My hospital is not listed" with region and district, then the request routes to the district's serving centre and the typed name is visible only to that centre's moderators.
8. **AC-8 (BR-6)** Given the responsible centre shown on S1, then the requester cannot change it; ticking "The hospital told us donors should go to another centre" and naming one stores `other_centre_suggested` with that centre.
9. **AC-9 (BR-6, E-16)** Given the serving centre changed in HOS-01 after S1, when the requester submits, then S8 shows the new centre and the request is created only after the requester submits again.
10. **AC-10 (BR-6, E-15)** Given routing returns no centre, then the submit is refused with a centre phone and TRS-02 receives a Task.
11. **AC-11 (BR-7)** Given "Replace the blood used", then `request.replacement` is set; given "Not sure", then the request is submitted as replacement with `need_type_unclear`.
12. **AC-12 (BR-8, E-18)** Given "albumin" typed in the component search, then no component is selected and S2 says donors cannot be requested for it.
13. **AC-13 (BR-8, E-17)** Given platelets at a centre with no site offering a serving type, then S2 shows the warning and submission stays allowed.
14. **AC-14 (BR-9, E-20)** Given a group-specific red-cell request for an O Rh− patient, then the proposal contains O− only and the requester cannot add another group.
15. **AC-15 (BR-9, E-19)** Given "B(III) Rh−" typed, then `b_neg` is selected; given unmappable text, then "Don't know" is stored with the original text for the centre.
16. **AC-16 (BR-9, E-21)** Given a replacement request with patient group A+, then the proposed donor groups are "any" and the patient group is stored for the centre.
17. **AC-17 (BR-10, E-23)** Given red cells, 3 units and `matching.red_cells.units_per_donation_count` at 1, then S3 shows "3 units = 3 donors" and the request stores 3 units with the conversion version; given component "Not sure", then no conversion is shown.
18. **AC-18 (BR-10, E-22)** Given an amount above `request.target_max_units`, zero or 2,5, then S3 refuses it inline.
19. **AC-19 (BR-11)** Given granulocytes daily from 10.11.2026 08:00 to 14.11.2026 18:00 with 1 donor per occasion, then the target is 5 donor visits, needed-by is 10.11.2026 08:00, search-until is 14.11.2026 18:00 and multi-visit pledges are allowed.
20. **AC-20 (BR-11, E-24)** Given a last date later than `request.search_until_max_days` after today, then S2a refuses it and points to extensions.
21. **AC-21 (BR-12, E-9)** Given needed-by beyond `request.urgent_window_hours`, then "Urgent" is disabled with its reason; within it, choosing "Urgent" sets `request.urgent`.
22. **AC-22 (BR-12, E-8)** Given needed-by closer than `request.moderation_sla_urgent_minutes`, then S4 shows the stock message and submission stays allowed.
23. **AC-23 (BR-12, E-10)** Given a device clock five hours ahead, then the past-time check uses server time in Asia/Tashkent and the pickers say "Tashkent time".
24. **AC-24 (BR-13, E-7)** Given search-until today and an expected decision time after 23:59 today, then S4 and S8 warn and propose tomorrow, and the requester can keep today.
25. **AC-25 (BR-13)** Given a search-until earlier than the needed-by date, or later than `request.search_until_max_days` after today, then S4 refuses it.
26. **AC-26 (BR-14)** Given a centre open 08:00-16:00, when the requester narrows the window to 15:00-18:00, then the entry is refused.
27. **AC-27 (BR-15)** Given any submitted request, then no screen of the form asks for a diagnosis, and the patient name for the centre appears on no card preview, message, alert or share image.
28. **AC-28 (BR-16, E-30)** Given a requester at `identity_level.level_0` or `identity_level.under_review`, when they choose "Show the patient's name", then the ACC-03 step opens and naming stays unavailable until level 1.
29. **AC-29 (BR-16, E-29)** Given age band `12_17`, then the photo upload is not offered; given a named adult request, then the photo is cropped square before upload.
30. **AC-30 (BR-16)** Given a guest, then the named option is not offered and the request is anonymised.
31. **AC-31 (BR-17)** Given "Show on the public request board" switched off, then the request is created with `request.hidden_from_public`.
32. **AC-32 (BR-18, E-33)** Given age band `0_11` or `12_17`, then S6 offers only `legal_representative`; given `family_on_behalf`, then the named option is unavailable.
33. **AC-33 (BR-18)** Given S6, then neither the basis nor the attestation is pre-selected, and "Submit" stays unavailable until the attestation is ticked.
34. **AC-34 (BR-19, E-32)** Given basis `patient_consent` and a patient number equal to the requester's, or a landline, then no code is sent and S6a explains why.
35. **AC-35 (BR-19)** Given a correct `patient_consent` code, then the consent is logged with text version and scope, the patient's number is stored as a centre-only field, and the code message contained no health term, hospital or component.
36. **AC-36 (BR-19, E-31)** Given no code reaches the patient, when the requester leaves S6a, then the draft is kept and another permitted basis can be chosen.
37. **AC-37 (BR-20, E-35)** Given a contact person with a landline, then the request is created, the number is visible only to the centre and no automated message is ever addressed to it.
38. **AC-38 (BR-21, E-25)** Given "+998 90 123 45 67" in the message, then S7 explains that donors reach the family through Bedonor; if submitted unchanged, the request has `request.on_hold` and a `report` item with `auto_hold_phone_or_card_number`.
39. **AC-39 (BR-21, E-26)** Given money or travel-cost wording, then S7 shows the general rule without quoting the matched words; if submitted, approval in MOD-01 is blocked until a platform moderator clears the item.
40. **AC-40 (BR-21, E-27)** Given an anonymised request whose message contains the patient name for the centre in another script, then "Submit" is blocked until it is removed or the request is named.
41. **AC-41 (BR-22, E-46)** Given a 12 MB PDF or a file failing the malware check, then that file is refused with its reason and the request can still be submitted.
42. **AC-42 (BR-22)** Given a requisition, then only the responsible centre's moderators and, while the request is escalated to them or in their queue, the MOD-07 escalation steps and platform moderators can open it, and it is deleted `request.requisition_delete_after_days` after the end state.
43. **AC-43 (BR-23, E-11, E-12)** Given a standard request at 20:00 on the day before a public holiday at a centre with weekday moderation hours, then the expected time falls in the first moderation period after the holiday; given an urgent request at 02:00, then the expected time follows the MOD-07 chain.
44. **AC-44 (BR-24, BR-25, E-38)** Given `request.max_live_per_account` live requests on the account, when another is submitted, then nothing is created and the refusal links to the live requests; a guest number with the same count is refused the same way.
45. **AC-45 (BR-26, E-3, E-4)** Given the requester's own live request with the same hospital, component and patient name, then nothing is created and S8 offers "Open my request" and "This is a different patient"; the latter submits with `likely_duplicate`.
46. **AC-46 (BR-26, E-2, E-6)** Given another person's live request for the same hospital and component and the same patient name written in another script, then the submitter sees no sign of it and the new request carries `likely_duplicate`.
47. **AC-47 (BR-26, E-5)** Given the same patient name and component at another hospital, then no duplicate marker is set.
48. **AC-48 (BR-27, E-1)** Given two "Submit" taps from one draft, then exactly one request exists; it has an ID, short code, family invitation link and code, a MOD-01 inbox item and the received message, and nothing is on the board or sent to matched donors.
49. **AC-49 (BR-28)** Given S0 and S9, then both show the three fixed notices and S9 shows the scam warning.
50. **AC-50 (BR-29, E-40)** Given a guest whose number holds an account, when the correct `guest_request` code is entered, then the request is created bound to the number and not to the account, and the next sign-in on that number shows the claim prompt.
51. **AC-51 (BR-29, E-39)** Given a blocklisted number, when the correct code is entered, then nothing is created and a neutral message with the support route is shown.
52. **AC-52 (BR-30, E-43)** Given a claim link opened by someone holding another number, then S10 shows the status and the claim fails unless a fresh code to the verified number is entered.
53. **AC-53 (BR-30)** Given a guest without an account who claims, then ACC-01 creates `account.active` with source `guest_claim`, the account becomes the requester, and the link then shows "Already linked to an account".
54. **AC-54 (BR-30, E-41, E-42)** Given a guest on a non-+998 number in a non-allowlisted country who submitted from the mini app, then the claim link goes to the originating chat and S9 and no SMS is sent; given an SMS outage for a +998 guest, then S9 still shows the link and code.
55. **AC-55 (BR-31)** Given an unclaimed request moved to `request.needs_changes`, then the guest receives an SMS with the status in neutral words, the code, the claim link and the centre phone, and the question only after signing in.
56. **AC-56 (BR-32, E-44)** Given a claim attempt by an account in `account.banned`, then it is refused with the account notice and the request stays unclaimed; no support action can move it.
57. **AC-57 (BR-33, E-51)** Given a request rejected within `request.resubmit_window_days`, when it is resubmitted, then it returns to `request.pending_moderation` with the same ID and codes and a new attestation; a resubmission beyond `request.resubmission_cap` carries `request.on_hold` and a `capped_resubmission` item.
58. **AC-58 (BR-34, E-52)** Given "New request from this one", then the new draft has the patient reference, hospital, need, component, group, amount, relationship and contact copied, and dates, files, consents and attestation empty.
59. **AC-59 (BR-35)** Given an answer to `request.needs_changes` in REQ-03, then the same field validations of BR-5 to BR-22 apply.
60. **AC-60 (BR-36, E-47)** Given answers on S5, when the language changes from uz-Latn to ru, then the answers stay, free text is unchanged and the guest messages use the language at submission.
61. **AC-61 (section 9, OL-3)** Given any received message or guest variant, then it contains no patient name, hospital, component, group or health term, and the SMS uses GSM-7 Latin unless Cyrillic was chosen.
62. **AC-62 (BR-12, E-53)** Given a needed-by later than `request.search_until_max_days` from today, then S4 refuses it and says to post closer to the date.
63. **AC-63 (BR-24, E-55)** Given a contact number already on live requests for other patients, when the request is submitted, then it is created and SAF-01 receives the contact number and message text as pattern inputs.
64. **AC-64 (BR-15, BR-21, E-28)** Given S7, then its hint says not to write a diagnosis; given a submitted message that names one, then the request is in `request.pending_moderation`, no card exists and the text is public only if it survives the MOD-01 PII checklist.
65. **AC-65 (BR-1, E-36)** Given a requester who holds `centre_moderator` at the responsible centre, when they submit for a relative, then the request is created with their account as author, which MOD-01 uses to keep them from deciding it.
66. **AC-66 (BR-30, BR-31, E-49, E-50)** Given an unclaimed request that ended before approval, withdrawn with `withdrawn_patient_died` or closed by a PRV-05 takedown, then S10 shows the final state without the reason and no received message or guest variant names the reason.
67. **AC-67 (BR-18, E-54)** Given S8, then the attestation with the consequences of a false statement must be ticked; given the request is later cancelled with `invalid_or_fraud`, then its attestation record (text version and time) is still available as evidence.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Which basis lets a close relative post for an adult who cannot agree at the time (unconscious, in surgery), the commonest case of [00 P3]? | Adopt `family_on_behalf`: anonymised only, verified by the centre with the hospital, open to takedown by the patient or representative; if rejected, such relatives use `patient_consent` later or the desk (MOD-06) | PRV-05 with legal |
| OQ-2 | Is the patient's name for the centre required? | Yes, centre-only: the hospital confirms cases by name | RBTC with product (MOD-01) |
| OQ-3 | Which age bands appear on anonymised cards? | `0_11`, `12_17`, `18_39`, `40_59`, `60_plus`, keeping minors separate | PRV-05 |
| OQ-4 | Add `request.urgent_window_hours` (48) and `request.target_max_units` (20) to [02 §16.1]? | Adopt as proposed | Lead product manager (owner of `02-lifecycles`) |
| OQ-5 | Should the contact person's number be confirmed by a code? | No: it receives no automated messages; SAF-01 watches number reuse | Product with SAF-01 |
| OQ-6 | Should a guest be able to name the patient? | No: naming needs level 1, which needs an account | PRV-05 |
| OQ-7 | Should a requisition be required for urgent requests outside moderation hours? | No: optional, with a hint that it speeds the on-call decision | RBTC (MOD-07) |
| OQ-8 | Should the markers `likely_duplicate`, `need_type_unclear` and `other_centre_suggested` be listed in [02 §3.1]? | No: they are REQ-01 data read by MOD-01 and change no transition | Lead product manager |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-06` | Expected time for urgent requests outside moderation hours (BR-23) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | MOD-07 parameters and rota |
| `OD-07` | Requests from this form are never auto-approved (BR-1) | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | MOD-06 and HOS-03 settings only |
| `OD-08` | Units stored, donors needed shown (BR-10) | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | Ministry / RBTC with hospitals | `matching.<component>.units_per_donation_count` |
| `OD-09` | Patient consent by a one-time code for the patient's data (BR-19) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Basis list seeded by PRV-05 |
| `OD-14` | Operators and processors of section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| `OD-01` | S9 and REQ-05 tell families that relatives elsewhere may donate at their own centre | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / RBTC | REQ-05 copy |
| [02 §17 OI-01] | Request timers and limits read by BR-4, BR-12, BR-13, BR-25, BR-33 | [02 §16.1] values | REQ-03, MOD-01, MOD-07, RSP-05, SHD-04 | Parameters |
| [03 U13] | Replacement mechanics: quotas and any group (BR-7, BR-9) | As [03 §11] | RBTC | Need-type copy; [01 §10.6] M-01 |
| CNF-51 | Group proposals for platelets, granulocytes and cryoprecipitate (BR-9) | [01 §10] tables | RBTC | SHD-03 tables |
| [03 U5] | Number reissue and shared phones (BR-30, OL-3) | Fresh code at every claim; no patient detail in messages | Product | ACC-01 and ACC-05 rules |
