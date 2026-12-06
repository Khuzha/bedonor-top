# American Red Cross — redcrossblood.org and the Blood Donor App

Research target for Bedonor PRDs. Compiled October 2026 from primary Red Cross pages (fetched directly), the App Store and Google Play listings (including 30+ release notes), the scheduler's JavaScript bundle (UI strings), archived SleevesUp pages, and press coverage. Items not directly confirmed are marked "(inferred)".

## 1. Overview

The American Red Cross (ARC) supplies about 40% of the US blood supply and must collect roughly 14,000–15,000 blood and platelet donations a day for ~2,600–2,700 hospitals. One donor account ("Red Cross donor profile") serves three surfaces:

- **redcrossblood.org** — content (eligibility, process, hosting) plus an Angular single-page app at `/give.html` for drive search, scheduling, My Account, donation history, health screening results, donor card and rewards.
- **Blood Donor App** (iOS/Android, built by 3 Sided Cube, launched Sept 2014; 4.9★ from 140K ratings; 1M+ Android installs; 5M+ downloads and 19M+ appointments booked). Adds RapidPass QR, Blood Journey, badges, teams, Wallet donor card and push notifications.
- **Blood Program Leader portal** for organizations hosting drives, plus the **SleevesUp** virtual-blood-drive site.

The loop ARC optimizes: schedule (2014 baseline no-show rate: 50%) → RapidPass on donation day → donate → see vitals, points, badges and where the unit went → be reminded when next eligible.

## 2. Feature inventory

### 2.1 Donor account and profile
- Created with name, email, date of birth, ZIP code; optional photo (app). Legal name must match the donor card; a **Donor ID** printed "on the bottom right of your American Red Cross donor card" is used at registration.
- Sign-in with "Keep Me Signed in"; password reset link expires in 7 days; Face/Touch ID (v2.7, 2022); email verification with "Verified / Unverified Email" states (v2.20, 2025); one-time password; in-app account deletion (v2.9, 2022) and data-deletion requests.
- Profile holds blood type (shown once the first donation is typed: "The Red Cross will notify new donors of their blood type soon after they give"), up to 3 additional preferred locations (v2.25), preferred map/browser apps, communication preferences, notes.
- Age gating: 16-year-olds can create an account "in most states" (code constant `ZIPCODESTATE16YO`); DE, HI and NM are "16YO Non-Donor"; other states require a signed parental consent form downloaded per state and presented on donation day; eight states require it for 17-year-olds.
- Support lines by purpose: 1-866-236-3276 (eligibility, post-donation illness, deferrals), 855-210-1278 (app/portal), 1-800-RED CROSS (scheduling).

### 2.2 Communication preferences and messaging
- Web preference strings: "I want to receive monthly emails about upcoming donation opportunities", "Would you like to receive promotional emails once per month instead?", "No, opt me out of all promotional emails", with the rule "Opting down to once per month excludes transactional emails (appt reminders, cancellations, etc.)". SMS: "I want to receive SMS/Text messages", "A 10 digit phone number is required", "Please un-subscribe from the SMS service alerts before removing mobile number".
- Texting program: text BLOOD to 80880 (or a web form) for "appointment reminders, updates on the blood supply, local promotions"; reply STOP/HELP; a phone number given at sign-up or booking implies consent to appointment texts and "directions to claim rewards".
- App notifications: reminders "24 hours ahead of the scheduled donation time and another reminder an hour before" (ARC digital director, 2014); notice when ARC cancels an appointment (v2.8); a "Notification center" with 90 days of marketing notifications (v2.19); geo-targeted "Blood Alerts" push messages asking for a specific blood type, shareable to Facebook/Twitter; a thank-you email after every donation. Facebook's blood-donation feature also feeds ARC scheduling.
- Observed failure (2026 review): a donor deferred 3–6 weeks for a contaminated unit kept receiving promo texts and learned he was eligible again only by phoning.

### 2.3 Digital donor card
- Shows name, Donor ID, blood type, and recent vitals (app card showed "only the last three readings" per a 2019 review); "Blood Donor Card" / "Request Donor Card" / "Print Donor Card" on web ("Donor Card Request Already Received" guard); can be added to Apple Wallet (v2.5.1, Jan 2022) and Google Wallet; "improved donor card is now easier to use at your donation appointments" (v2.21). Used at check-in instead of photo ID.

### 2.4 Find a drive and schedule / manage appointments
- Search by "Zip/Sponsor Code" (a sponsor code, e.g. "WABI", steers a host's donors to its drive). Results show drives and centers with distance, date, "Sponsor:" name plus drive notes (v2.24.1), a bus icon for bloodmobiles, "At this drive, you can give" + procedures offered, "Appointments Remaining:" per procedure when fewer than 10 (v2.4.1), "DRIVE FULL" with "Hide Full Drives / Show All Drives", "Alternate Drives", "More Upcoming Drives at this Location", time slots inline (v2.10), sponsor codes searchable by date range (v2.13).
- Eligibility gates the procedure choice: per-procedure eligible dates (`powerRedEligibleDate`, `plateletsEligibleDate`, `plasmaEligibleDate`) appear in the flow as "Next eligible date:"; AB plasma is bookable "only to confirmed AB blood types", with a blood-type warning otherwise.
- Actions: Confirm, Change Appointment / Time, Choose a Different Drive, Cancel, "Keep Appointment", "Conflicting Appointment" detection, several future bookings ("My Appointments"), "Schedule another appointment at this location".
- After booking: "Thanks For Scheduling", celebratory confirmation (v2.13) showing promotion terms (v2.14), "Add to Calendar", "Share Your Drive" with prefilled "I scheduled a Red Cross blood donation. Join me to help save lives:", invite friends, a scheduling-experience rating (v2.16), "Next appointment countdown" on the home screen (v2.14), eligible promotions in Manage Appointment. Walk-ins and phone booking remain; platelets/plasma need center appointments.

### 2.5 RapidPass (online pre-reading and health history, donation day only)
- Completes the pre-donation reading and the FDA/AABB donor history questionnaire before arrival; 10–15 minutes; ARC reports 75% of users finish the visit 5–15 minutes faster; 1M uses and 90,000 hours saved in year one (2015–16).
- Acknowledgements that must all be ticked before "Start" activates: "RapidPass® may only be completed on the day of your donation" ("I acknowledge that I am donating today"); "You must answer the questions honestly and without assistance or influence from anyone else" ("I acknowledge that I am in a private setting"); eligibility "will be determined at the blood drive or blood donation center"; "I have access to a printer or mobile device".
- Flow: schedule first → enter full legal name → reading materials are "embedded directly within the questionnaire" beside each question → answer everything to generate a "RapidPass receipt" → print (laser recommended) or email the PDF; the app shows a QR code that can be saved to the photo library for offline use (v2.19). Staff scan the pass, review answers and finish the mini-physical. Valid for blood and platelet donations; incompatible devices answer on site.

### 2.6 Eligibility rules (donor-facing)
- By type: **Whole blood** every 56 days, up to 6/yr, 16–17+ by state, ≥110 lb. **Power Red** every 112 days, up to 3/yr; male 17+, ≥5'1", ≥130 lb; female 19–74, ≥5'3", ≥150 lb; hemoglobin ≥13.3 g/dL; types O, A−, B−. **Platelets** every 7 days, up to 24/yr, 17+, ≥110 lb, no aspirin for 2 full days; "platelets with concurrent plasma" once per 28 days. **AB Elite plasma** every 28 days, up to 13/yr, type AB only. Mixed procedures lower the yearly caps (red-cell/plasma loss limits); final eligibility is decided on site.
- Mini-physical limits: hemoglobin ≥12.5 (women) / ≥13.0 (men), ≤20.0 g/dL; BP ≤180/100 and ≥90/50; pulse 50–100; temperature ≤99.5 °F. Donors ≤18 must meet height/weight charts (girls <5'6", boys <5'); ferritin is tested at 16–18 and a low result means a 12-month wait. No upper age limit.
- A–Z criteria with numeric waits, e.g. tattoo 3 months unless done in a regulated state; piercing 3 months if reusable instrument; transfusion or transplant 3 months; pregnancy ineligible, 6 weeks postpartum; malaria travel 3 months, residence >5 years 3 years; cancer 12 months after treatment (blood cancers permanent); hepatitis B/C permanent; incarceration ≥72 h → 12 months; new/multiple partners plus anal sex in 3 months → 3 months (gender-neutral assessment since Aug 2023); oral PrEP 3 months, injectable 2 years; blood thinners excluded; live vaccines 2–4 weeks; cold/flu: cancel and return "24 hours after your symptoms pass". Keyword search over criteria; a travel form and an eligibility specialist line.
- Deferral UX: "I was told I couldn't donate today. What now?" (information sheet, hotline); "Even if you were deferred in the past, you may be eligible to donate now." 

### 2.7 Donation process and donation types
- On site: registration (scan ID or enter details; primary photo ID or two secondary IDs from a long list; teen drives may verify via yearbook or parent), demographics confirmation, mini-physical on automated devices, private health-history interview, donation (whole blood 8–10 min; Power Red and plasma ~45 min; platelets ~2 h, both arms), ~15 min refreshments, post-donation instructions, "Take a selfie, or simply share your good deed".
- Types: whole blood (~1 h, all types), Power Red (1.5 h, double red cells, "contacted less often"), platelets (2.5–3 h, centers only, transfused within ~3 days, 5-day shelf life, up to three patient doses; new female platelet donors are HLA-antibody tested if ever pregnant), AB Elite plasma (1 h 15, up to 4 units). Each page lists "Who it helps / Time it takes / Ideal blood types / Donation frequency" and three ways to schedule.

### 2.8 Health vitals, Health Charts and added screenings
- Every attempt records temperature, pulse, blood pressure and hemoglobin; results appear "within a few days" in the app ("Health Charts": trend tab for BP and hemoglobin plus A1C, "health history" tab by visit) and on the web ("My Health Screening", and a "+" under each appointment in history). Disclaimer: not medical advice; "Vitals information may not be available for all appointments".
- Lab testing after donation: blood type/Rh; infectious-disease panel (positive → unit discarded, donor notified confidentially); **sickle cell trait screening** for self-identified Black/multiracial donors (tested once, results in 1–2 weeks, positives also by letter, an "inconsistent" status exists, opt-out only via the race question); **A1C** in designated periods (one result per calendar year, successful donations only, 1–2 weeks, letter if ≥5.7%, no opt-out except timing, home-screen card when ready); COVID-19 antibody testing (2020–21, retired); ferritin for teens. ARC notes ~20% of donors show possible hypertension.

### 2.9 Blood Journey (unit tracking notifications)
- "Get notified when your blood is on its way to a patient": the app follows the unit from drive to lab, storage and shipment and notifies when it reaches a hospital; destination notifications "contain up to 3 locations" with a map (v2.8, v2.12); journeys also exist for appointments booked outside the app; the list is reverse-chronological. Donors see e.g. "the V.A. Hospital in Louisville" or "the region, not the person". Weaknesses: lagging updates ("doesn't have the info from my donation of over 3 months ago"), "often inoperative" per a Harvard case study; back-end fixes shipped in 2025. Platelet count per donation appears in history (v2.12).

### 2.10 Donation history and impact statistics
- Home screen shows total donations, lives impacted (ARC uses "each donation can help save up to three lives"), next appointment countdown, rewards points, donor recognition status; history lists type, date, location, vitals, notes ("Notes linked to donations", v2.13), platelet count; "Print donation history" and export of a PDF for the last 36 months with a chosen timeframe (v2.24). The 2020 press piece notes the app "shows how much blood users give compared with other donors".

### 2.11 Badges / achievements
- "Earn badges for special donation milestones"; "unlock special badges as they interact with the app, make donations and spread the word"; shareable "via social media, text or email whether you're a first-timer or a gallon donor". Documented names: **Hatrick** (three donation sessions), **Summertime Hope** (donating in summer), **#BloodSelfie** (take and share a selfie with the in-app tool, which has filters). Web asset names reveal badge families: Donor Badge, Gallon Donor Badge, Platelet Donor Badge, Plasma Donor Badge, Power Red Badge, Tracker Badge. A platelet donor says he aims for "20 out of 24 badges" and "they give me a goal to achieve"; a critic calls them "lame".

### 2.12 Teams and leaderboard
- "Join or create a lifesaving team, recruit other blood donors and view rankings on the Blood Donor Teams Leaderboard." Teams track cumulative lives saved; in 2014 a reviewer found New York Times/Mets/Knicks teams and saw his "team rank out of the 1,385 groups". Invite friends to a team from the app.

### 2.13 Blood Donor Rewards (points) and recognition tiers
- Since Jan 1 2024 every presenting donor who completes health history is auto-enrolled; an account is needed to view/redeem. **Points = Base 100 + Procedure bonus (Power Red 100, Platelets 100, AB Elite 100) + Blood-type bonus (type O whole blood 100, type O Power Red 200; Sickle Cell Fighter 400/800; Rare 100) + Need-based bonus (limited periods, e.g. +500 for platelets Oct 19–Nov 22 2026).** Yearly earning caps follow safe frequencies (3 Power Red, 5 whole blood, 13 plasma, 24 platelets); deferred attempts still earn, capped at 2 WB, 2 PR, 3 plasma, 5 platelet per rolling year. Balance visible within 7 days; posting date may differ from donation date.
- Expiry 12 months after the last day of the earning month (earned Jan 1 2024 → expires Jan 31 2025); "Point Earning History" and expiring-points views; points can be donated back in 100-point increments.
- Redemption: up to ten $10 e-gift cards per 365 days at 500 points each, merchant of choice, emailed within 48 hours with the card's own expiry; one exclusive merchandise item when the store opens each January (2026: beanie 400, bento box 800, crewneck 1,200, tote 2,400 points; confirmation within 5 days, shipping email); non-returnable; "Current Reward / Next Reward / You've surpassed this reward" progress UI.
- Segment recognition programs with their own pages and home-screen/donor-card tracking: Universal Hero (O−), O+ Powerful, AB Elite, Platelet Donor (plaque in the local center for 18+ platelet donations/yr), Sickle Cell Fighters, Rare Blood Donor (<1 in 1,000), Hero for Babies (CMV-negative); "we will track your donations and send you updates throughout the year."
- Promotions on top: seasonal e-gift cards ($10–$20, e.g. "$15 e-gift card to the merchant of your choice" Sept 21–Oct 18 2026), "$40 for your first-ever platelet donation", T-shirts; a donor qualifying for several offers "will only receive the higher offer"; redemption instructions are emailed ~30 days after the attempted donation.

### 2.14 Referral / invite friends
- In-app: invite friends after scheduling, share to Facebook/Twitter, recruit to a team. "Refer a Friend" campaigns: the referred donor fills a form (same email as the account) and books; both parties get a $5 or $10 e-gift card (Amazon or TangoCard) ~30 days after the attempted donation; qualified = new to ARC or lapsed 12/24 months; the youth version (16–24) caps the referrer at five cards. "Sickle Cell Connections" rewards staff/volunteers for recruiting drive sponsors.

### 2.15 SleevesUp virtual blood drives and MatchUp challenges
- Anyone creates a campaign in three steps: account (or social login) → name/occasion (birthday, memorial, company event) → promote via a dedicated URL, email, Facebook, Twitter, LinkedIn. Hosts are "notified as people pledge" and can post updates and thanks.
- Campaign page (archived examples): title, tagline, story, hashtag, "52 / 62 Days" countdown, "13 /175 Donors Pledged" progress, "Pledge to give Blood", "SHARE THIS CAMPAIGN", Instagram/Twitter feed by hashtag, a financial donation form ($5 minimum, tax-deductible) and "Comments for the host".
- Pledge form: First Name, Last Name, Email, "ZIP Code (or Sponsor Code)", comments → "We will locate the best donation opportunities near you"; the pledger then books a real appointment (goals framed as pledges and lives, e.g. 100 donors = 300 lives). Employees can pledge via Benevity; a searchable public directory lists campaigns ("Found 61 Results").
- MatchUp: "Put your virtual blood drive campaign against one or even multiple other campaigns to see who can recruit more blood donors"; the preview shows "# VS #", "0 Donations Pledged" per side, "Support this Campaign" and an updates feed.

### 2.16 Hosting a blood drive (sponsor / Blood Program Leader tools)
- Apply via web form → an account representative calls. Host provides a large private room, volunteers and donors; ARC provides planning, recruitment tools including online scheduling for the host's donors, equipment, snacks and staff. Checklists at 12 weeks, 2 weeks, the week before and the day before; staff arrive up to 2 hours early; the host chases no-shows on the day; afterwards the rep reports units collected vs goal. Incentives must go to all participants (FDA volunteer-donor rule) and be approved.
- **Online Blood Drive Management portal** (roles: Blood Program Leader, Account Manager; "Switch Sponsor Group"): schedule/reschedule/cancel appointments for donors, create donors and edit profiles, add/remove donors from the schedule, filter donor lists by name and blood type, send recruiting emails from templates, print the drive schedule, view scheduled donors, statistics, past drives and "total impact of your organization's donations". Access requires donor-confidentiality terms (recruiting use only, no export, shred printouts).
- Toolkit: email templates, scripts, posters, thank-you notes, monthly Sponsor Bulletins. Recognition: Premier Blood Partners (≥50 donations/yr, min 30-unit drives; certificate, pin, 10% store discount, bonus gift at +30 units), Leaders Save Lives student program (25–59 pints = $100 gift card + $1,000 scholarship draw; 60–99 = $250/$1,500; 100+ = $500/$2,500; summer and winter windows), Sickle Cell Fighter scholarship, Future Blood Donor (K–8).

### 2.17 Content, education and support
- Eligibility A–Z with search, FAQ engine (135 Q&As across process, platelets, A1C, sickle cell, hosting), blood-type compatibility guide with "donate and find out", iron guide with supplement dosing, first-time and student pages with state consent forms, LGBTQ+ page, a full Spanish site, videos and recipient stories.

## 3. Entities and statuses observed
- **Donor account**: email verified/unverified; SMS registered/not; monthly and promo email opt-ins; blood type known/unknown; recognition brand (Universal Hero, O+ Powerful, AB Elite, Platelet, Sickle Cell Fighter, Rare, Hero for Babies); preferred locations.
- **Drive / center**: sponsor, sponsor code, drive notes, bloodmobile vs facility, procedures offered, slots and remaining appointments per procedure, DRIVE FULL.
- **Appointment**: requested → upcoming (countdown) → changed / cancelled by donor / cancelled by Red Cross / conflicting → kept; several per donor; procedure WB, DR (Power Red), PL, plasma.
- **Donation attempt**: successful / unsuccessful (deferral at health history, low hemoglobin, contaminated unit); "Next eligible date" per procedure; temporary vs permanent deferral; reinstatement.
- **RapidPass**: not started → completed today (receipt/QR) → scanned; expires end of day.
- **Unit / Blood Journey**: collected → processed → tested (≤24 h; positive → discarded, donor notified) → stored (red cells 42 days, platelets 5 days, plasma 1 year) → shipped (notification, up to 3 destinations) → transfused.
- **Test results**: blood type/Rh; infectious disease; sickle cell trait positive/negative/inconsistent; A1C normal (<5.7) / prediabetes (5.7–6.4) / diabetes (≥6.5), one per year; ferritin low → 12-month wait.
- **Rewards**: points pending (≤7 days) → redeemable → expiring → expired/donated; e-gift card (sent ≤48 h) or merchandise (confirmed ≤5 days → shipped); recognition: current reward, next reward, surpassed; plaque eligibility.
- **Badge**: locked/unlocked. **Team**: member, rank, cumulative lives.
- **SleevesUp campaign**: active (days left, pledges/goal) → ended; pledge; financial gift; MatchUp with per-side counts.
- **Hosted drive**: applied → planned → scheduled → day-of → results (units vs goal) → recognized (Premier, scholarship tiers); portal roles Blood Program Leader, Account Manager, sponsor group.

## 4. Lessons and ideas for Bedonor

**Replicate**
- Same-day pre-questionnaire with explicit acknowledgements, embedded reading and an offline QR receipt tied to the appointment that center staff scan; keep the "only on the day of donation" rule.
- An eligibility engine storing a per-procedure "next eligible date" that drives the scheduler (hide procedures the donor cannot book, warn on blood-type-restricted ones), a searchable A–Z criteria base with numeric waits, and a "deferred — what now" path with a hotline and automatic "you are eligible again" notifications (the gap ARC donors complain about).
- Drive/center search by location and sponsor code with capacity per procedure, "full" states, inline time slots, calendar add, share text and multiple future bookings.
- Reminders 24 h and 1 h before, center cancellation notices, a thank-you after every donation, a 90-day notification inbox.
- Health benefit loop: record BP, pulse, hemoglobin and temperature per attempt; show trends; publish lab results (blood type first) with "not a diagnosis" disclaimers and letters/calls for positive results.
- Blood Journey notifications ("your donation was sent to X hospital") scoped to region or hospital, never the patient, with an explicit status pipeline so it never looks "inoperative".
- Points with a transparent formula (base + procedure + blood-type + need bonus), caps mirroring safe frequencies, credit for deferred attempts, monthly expiry, small frequent rewards plus one annual merchandise item, and "donate your points". Segment recognition by blood type/need (universal donors, platelet donors, rare types) with progress trackers.
- Badges for milestones (3rd donation, seasonal, selfie/share, volume, procedure families) and team leaderboards (companies, universities, mahallas) with invite links.
- SleevesUp virtual drives are the closest analogue to Bedonor's recipient requests: a page per cause with pledge and days-left counters, share tools, host notifications per pledge, comments to the host, and MatchUp competitions. A patient request can be the "campaign" relatives share; pledges become appointments at the approving center.
- Sponsor portal: booking on behalf of donors, donor lists filterable by blood type, message templates, printable schedules, results and trends, sponsor codes, confidentiality terms, and recognition tiers for organizations and student organizers.

**Avoid / fix**
- Stale journey data; app/web inconsistencies (card shows 3 readings, site shows all).
- Promotional messages to deferred donors, no proactive "eligible again" notice, over-calling donors (three calls a week in one complaint).
- Points posting 7 days later without a "pending" state; badges with no meaning or tiering; confusing incentive stacking ("only the higher offer").
- Do not copy US state-specific age/consent or tattoo rules; encode Uzbek regulations.

**Uzbekistan adaptations**
- Identity: +998 phone with OTP as primary login, optional OneID/MyID/PINFL verification replacing the US "two forms of ID" check-in and backing a digital donor card with a printed Donor ID and QR.
- Channels: Telegram bot/deep links for reminders, the donation-day questionnaire link, blood-type and journey notifications, and urgent-need alerts by blood type and region; SMS fallback; email optional; transactional vs promotional preferences kept separate.
- Languages: Uzbek Latin and Cyrillic, Russian and English for all donor copy, consent forms and sponsor bulletins (ARC keeps a Spanish mirror).
- Replacement donation: model it as a request campaign with pledges, center approval and a "credited to patient" status; show relatives a pledge counter and let the center mark accepted units; reward replacement donors with the same points and badges.
- Eligibility content: start from Uzbek Ministry of Health intervals and thresholds (verify in a local-regulation PRD) using ARC's structure. Rewards: local merchant e-vouchers or honorary recognition if paid incentives conflict with voluntary-donation policy (inferred).

## 5. Sources
1. https://www.redcrossblood.org/donate-blood/manage-my-donations/rapidpass.html — RapidPass rules
2. https://www.redcrossblood.org/donate-blood/how-to-donate/eligibility-requirements.html — requirements by type
3. https://www.redcrossblood.org/donate-blood/how-to-donate/eligibility-requirements/eligibility-criteria-alphabetical.html — A–Z criteria
4. https://www.redcrossblood.org/donate-blood/how-to-donate/info-for-student-donors.html — teen charts, consent, IDs
5. https://www.redcrossblood.org/donate-blood/how-to-donate/types-of-blood-donations.html (+ power-red, platelet, plasma, whole-blood subpages) — donation types
6. https://www.redcrossblood.org/donate-blood/blood-donation-process/donation-process-overview.html — on-site process
7. https://www.redcrossblood.org/donate-blood/blood-donation-process/before-during-after.html — prep, automated vitals
8. https://www.redcrossblood.org/donate-blood/blood-donation-process/what-happens-to-donated-blood.html — unit pipeline
9. https://www.redcrossblood.org/donate-blood/dlp/health-assessment.html — Health Charts, screenings
10. https://www.redcrossblood.org/donate-blood/dlp/blood-pressure-donors.html — vitals locations
11. https://www.redcrossblood.org/donate-blood/dlp/health-assessment/diabetes.html and https://www.redcrossblood.org/faq.html — A1C and 135-item FAQ
12. https://www.redcrossblood.org/donate-blood/blood-types/diversity/african-american-blood-donors/sickle-cell-trait-screening.html — trait screening
13. https://www.redcrossblood.org/rewards (+ /donate-blood/dlp/donor-rewards/* tier pages) — rewards terms and formula
14. https://www.redcrossblood.org/giveplatelets.html and /local-homepage/events/fall.html — promotion mechanics
15. https://www.redcrossblood.org/donate-blood/dlp/refer-a-friend.html, refer-a-friend-youth.html, refer-a-friend-our-blood-saves-lives.html — referral programs
16. https://www.redcrossblood.org/blood-donor-app.html — app marketing
17. https://apps.apple.com/us/app/blood-donor-american-red-cross/id911428916 — App Store description, release notes, reviews
18. https://play.google.com/store/apps/details?id=com.cube.arc.blood — Play description
19. https://www.redcrossblood.org/etc/clientlibs/redcross/rcbblooddrive.min.js — scheduler UI strings
20. https://www.redcrossblood.org/account-login and https://prod-www.redcrossblood.org/texting.html — login roles, SMS terms
21. https://www.redcross.org/privacy-policy — privacy policy
22. https://www.redcrossblood.org/hosting-a-blood-drive/learn-about-hosting/how-hosting-a-blood-drive-works.html (+ why-host, apply) — host duties
23. https://www.redcrossblood.org/hosting-a-blood-drive/manage-my-blood-drive/blood-drive-coordinator-toolkit/drive-management-system-overview.html (+ /bdc.html, terms page, tips-and-tools, current-programs-promotions, premier-blood-partners) — sponsor portal, toolkit, recognition
24. https://www.redcrossblood.org/hosting-a-blood-drive/learn-about-hosting/why-host-a-blood-drive/leaders-save-lives.html — student organizer rewards
25. https://web.archive.org/web/2024id_/https://sleevesup.redcrossblood.org/how-it-works/ and archived campaign/pledge/matchup pages — SleevesUp mechanics
26. https://3sidedcube.com/projects/saving-lives-with-the-worlds-first-blood-tracking-app — developer case study
27. https://www.tomsguide.com/us/red-cross-blood-donor-hands-on,news-19509.html — 2014 hands-on (badges, teams)
28. https://www.retaildive.com/ex/mobilecommercedaily/red-cross-launches-app-for-blood-donors — reminder cadence, alerts
29. https://richmondfamilymagazine.com/community/press/new-red-cross-blood-donor-app/ and https://nohredcross.org/tag/apps/page/2/ — 2014 launch feature list
30. https://www.redcross.org/about-us/news-and-events/press-release/RapidPass-Helps-Save-90000-Hours-for-Blood-Donors-in-First-Year.html — RapidPass metrics
31. https://www.redcross.org/about-us/news-and-events/press-release/2025/red-cross-to-provide-free-a1c-testing-for-blood-donors-.html — A1C program
32. https://www.redcross.org/local/texas/north-texas/about-us/news-and-events/news/red-cross-blood-app-allows-achiever-to-set-high-goals.html — donor on badges
33. https://www.redcross.org/about-us/news-and-events/news/2019/new-facebook-feature-schedules-hundreds-of-blood-donations.html — Facebook integration
34. https://d3.harvard.edu/platform-rctom/submission/blood-donations-in-a-digital-age/ — Blood Journey critique
35. https://www.newstribune.com/news/2020/jan/04/american-red-cross-donation-machine-phone-app-enha/ and https://www.wabi.tv/content/news/Donating-blood-is-as-easy-as-tapping-an-app-566049691.html — press on journey and card
