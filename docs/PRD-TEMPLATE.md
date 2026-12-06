# <FEATURE-ID> — <Feature name>

| Field | Value |
|---|---|
| Feature ID | <AREA-NN> |
| Portal | Donor & Recipient Portal / Blood Center Portal / Admin Portal / Platform (cross-cutting) |
| Area | <Area name> |
| Priority | MVP / V1 / V2 |
| Status | Draft |
| Depends on | <feature IDs that must exist first> |
| Related | <feature IDs that interact with this one> |

## 1. Summary
One paragraph: what the feature is, who it is for, and the problem it solves. Mention which reference platforms do something similar (DonorSearch, NHS Give Blood, American Red Cross, DonorUA, etc.).

## 2. Goals and non-goals
- **Goals:** measurable outcomes where possible.
- **Non-goals:** what is explicitly out of scope for this feature (point to the feature that covers it instead).

## 3. Users and roles
Who interacts with this feature and what each role may do (donor, recipient/requester, center staff, center admin, platform admin, moderator, guest).

## 4. User stories
"As a <role>, I want <capability> so that <benefit>." Cover the main actors and the unhappy paths.

## 5. How it works
### 5.1 Entry points
Where the user starts (menu item, notification deep link, QR code, Telegram bot command, etc.).
### 5.2 Main flow
Numbered step-by-step description of the happy path, including what the system does at each step.
### 5.3 Alternative flows
Variants of the main flow (e.g. guest vs. logged-in, first-time vs. returning donor).
### 5.4 States and transitions
If the feature has a lifecycle, give a table: State | Meaning | Allowed transitions | Who/what triggers | Side effects.
### 5.5 Screens and key UI elements
Short description per screen: what is shown, what actions are available, empty/loading/error states. No visual design.

## 6. Business rules
Numbered, precise, testable rules: BR-1, BR-2, ... Include configurable parameters (name, default value, who can change it) in a table at the end of this section.

## 7. Data
Table of fields captured or displayed: Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?). List reference data (lookups) the feature needs.

## 8. Edge cases and error handling
Table: # | Scenario | Expected behaviour / business handling. Be exhaustive: concurrency, duplicates, timing, missing data, abuse, offline, partial failures, regional/linguistic cases.

## 9. Notifications and integrations
Table: Trigger | Recipient | Channel(s) (SMS, Telegram, push, email, in-app) | Message intent | Timing/throttling. List the other features this one calls or is called by.

## 10. Permissions and privacy
Who can see/do what; which fields are personal or medical data; consent requirements; retention/deletion behaviour; audit events to record.

## 11. Localization and regional notes
uz-Latn / uz-Cyrl / ru / en concerns: script transliteration, name formats, phone (+998), date/time (Asia/Tashkent), addresses/regions, cultural notes.

## 12. Analytics and success metrics
Events to track and the KPIs that tell us the feature works.

## 13. Acceptance criteria
Given / When / Then statements, each independently testable. Cover the main flow, every business rule, and the edge cases above.

## 14. Open questions
Decisions still needed from the product owner, with a recommended default.
