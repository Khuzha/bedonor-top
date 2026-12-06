# Bedonor — product requirements workspace

Bedonor is a planned national blood-donation platform for Uzbekistan: a donor and recipient portal (web, mobile and Telegram), a portal for blood transfusion centres and hospital blood departments, and an administration portal for the platform operator. This workspace holds the complete product definition before any architecture work: research into existing services, the shared foundations every document relies on, and one Product Requirement Document (PRD) per feature, written so that each feature can be implemented on its own.

| Fact | Value |
|---|---|
| Status | Product definition complete; architecture is a separate task |
| Last revision | 13 October 2026 |
| Features | 226 in 36 areas across 4 portals |
| Priorities | 125 MVP, 85 V1, 16 V2 |
| Foundation documents | 6, plus the PRD template |
| Research reports | 11 |
| Open policy decisions | 14 (OD-01 to OD-14) and a confirmation register (CNF rows) for rule values |

## How the workspace is organised

| Section | What it holds | Start with |
|---|---|---|
| [01 Foundations](foundations/README.md) | The shared vocabulary, personas, roles and permission matrix; the medical and legal rule profile; the canonical lifecycles (state machines); the Uzbekistan context; the open decisions register; the feature inventory; the PRD template | The feature inventory, then the glossary |
| [02 Research](research/README.md) | What DonorSearch, NHS Give Blood, the American Red Cross, other national services and peer-to-peer matching platforms do, how blood centres operate, how gamification and drives work, and the Uzbekistan legal and operational context | The competitive research summary |
| [03 Platform (PLT)](prd/01-platform/README.md) | 57 cross-cutting capabilities the three sites share: accounts and identity, shared domain objects, hospitals, notifications, localisation, privacy, trust and safety, public pages, the eligibility rules engine | The portal overview |
| [04 Donor and Recipient Portal (DON)](prd/02-donor-and-recipient-portal/README.md) | 60 features: donor profile and home, blood requests, donor response, appointments, eligibility, donor lifecycle, recognition and gamification, growth, the Telegram bot | The portal overview |
| [05 Blood Center Portal (BCP)](prd/03-blood-center-portal/README.md) | 56 features: centre onboarding, scheduling, request moderation and replacement cases, donor records and donation recording, deferrals and laboratory, outreach, stock, drives, reports | The portal overview |
| [06 Admin Portal (ADM)](prd/04-admin-portal/README.md) | 53 features: centre network, user administration, rules and configuration, gamification administration, content, trust and moderation, privacy and compliance, analytics, operations | The portal overview |

The three top-level sites the product owner asked for are the Donor and Recipient Portal, the Blood Center Portal and the Admin Portal. The Platform section exists so that capabilities all three share (an account, a notification, a rule) are specified once and built once.

## Feature IDs, priorities and dependencies

- Every feature has a stable ID of the form `AREA-NN`, for example `REQ-01` (Blood requests, feature 1). Area codes are listed on each portal page. IDs never change; names may.
- **MVP** features form the first public release. **V1** features complete the service in the first year. **V2** features are later extensions. The release sequence is on each portal page and in the feature inventory.
- Each PRD names the features it depends on. Build dependencies first; the dependency graph is acyclic.
- Each PRD cites the foundation documents by section (for example `[02 §7.1]` is section 7.1 of the lifecycles document) instead of restating them. Rule values are dotted parameter names (`interval.whole_blood_to_whole_blood_days`) defined in the domain rules.
- Policy unknowns are rows of the open decisions register (`OD-nn`) and of the confirmation register in the domain rules (`CNF-nn`). Each PRD assumes the stated default until the owner decides.

## Anatomy of a PRD

Every feature page follows the [PRD template](PRD-TEMPLATE.md): a metadata table (ID, portal, area, priority, dependencies, sources), then 14 numbered sections: summary; goals and non-goals; users and roles; user stories; how it works (main flow, alternative flows, states, screens and messages, channels); business rules with numbered rules `BR-n` and a table of configurable parameters; data; edge cases and how business logic handles each; notifications and integrations; permissions and privacy; localisation; analytics; acceptance criteria in Given/When/Then form; open questions with recommended defaults.

Donor-facing PRDs carry a channel matrix (web, Telegram bot, Telegram mini app, SMS, desk) and an offline and low-literacy note. Blood-centre PRDs carry a degraded-connection and paper-fallback plan. Every outbound message states its sensitivity class, and every personal or medical data item states its legal basis.

## Implementing a feature with Claude Code

1. Pick the next task from the [implementation plan](implementation-plan.md): the highest-ranked open task of the Jira project `BEDONOR`, once every task it depends on is done. Tasks follow the feature inventory's suggested implementation order, after the engineering foundations.
2. Open the feature's PRD and the PRDs it depends on. Read the foundation sections the PRD cites: the lifecycle machine it uses, the rule parameters, the roles and permission rows. If the task is labelled `prd-missing`, write the PRD from the template first.
3. Before any code, Claude Code grills you on the task (/grill-me): the PRD's open questions, the open decisions that apply, assumptions inherited from dependency PRDs, UX and tech choices.
4. Record the answers so the next feature inherits them: in the PRD, in the open decisions register, or as an ADR under `docs/architecture/`, and summarise them in a comment on the Jira task.
5. Give Claude Code the PRD file (the local copy under `docs/prd/`) and the cited foundation sections. Business rules `BR-n` and the Given/When/Then acceptance criteria are written to become tests.

## Local folder structure

The Confluence space and this folder mirror each other one to one. Every folder README is also the overview page of the matching Confluence section.

```text
docs/
├── README.md                      this page (the Bedonor landing page)
├── PRD-TEMPLATE.md                the 14-section template every PRD follows
├── implementation-plan.md         epics and tasks of the Jira project BEDONOR (generated by tools/plan/plan.js)
├── foundations/                   01 Foundations
│   ├── README.md
│   ├── 00-glossary-and-roles.md   terms, personas, roles, permission matrix, shared conventions, index of names
│   ├── 01-domain-rules.md         medical and legal rule profile (parameters, deferrals, questionnaire, laboratory)
│   ├── 02-lifecycles.md           canonical state machines, timers, cascades
│   ├── 03-uzbekistan-context.md   law, blood service, regions, identity, phones, Telegram, language, calendar
│   ├── 04-open-decisions-register.md
│   └── 05-feature-inventory.md    all 226 features with priorities and dependencies
├── research/                      02 Research: 11 reports plus the master inventory and feature-inventory.json
├── prd/
│   ├── plan.json                  machine-readable map of portals, areas, features and file paths
│   ├── 01-platform/               03 Platform (PLT): README.md + one folder per area
│   │   └── 01-ACC-accounts-identity-and-access/
│   │       ├── README.md          area overview
│   │       └── ACC-01-phone-first-registration-and-otp-login.md
│   ├── 02-donor-and-recipient-portal/   04 DON
│   ├── 03-blood-center-portal/          05 BCP
│   └── 04-admin-portal/                 06 ADM
└── .confluence-ids.json           Confluence page map used by the publishing tools
```

Feature files are named `<ID>-<slug>.md` and area folders `<NN>-<CODE>-<slug>`, so a directory listing reads in the same order as the Confluence tree. The `tools/` folder at the repository root holds the scripts that convert these Markdown files to Confluence pages and republish them.
