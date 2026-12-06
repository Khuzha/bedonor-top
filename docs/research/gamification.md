# Gamification and donor-retention mechanics in blood-donation products

Research target: catalogue the mechanics used by donor products (DonorSearch, American Red Cross, NHS Give Blood, DonorUA, Lifeblood, Japanese Red Cross, Türk Kızılay, Vitalant, OneBlood, Canadian Blood Services, DRK, Singapore/Hong Kong services), summarise what retention research says works and backfires, and propose Uzbekistan adaptations for Bedonor. Facts come from the sources in section 5; anything inferred is marked "(inferred)". Where a primary page was unreachable (403) and the detail comes from a sibling report in this folder, that is stated.

## 1. Overview

Every mature donor product sits on the same foundation: a ledger of **verified donations** (confirmed by the blood centre, or by a certificate reviewed by moderators) that feeds four layers of motivation.

1. **Status and progress**: donor tiers, milestone "paths", honorary-donor progress (Russia/Ukraine/Uzbekistan: 40 blood or 60 plasma/component donations), digital badges.
2. **Social proof**: leaderboards (person, team, city, football club), team tallies, annual awards and ceremonies on 14 June (World Blood Donor Day), media stories about record donors.
3. **Tangible but non-monetary appreciation**: pins, cards, medals, mugs, T-shirts, partner discounts, points redeemable for gifts, and a few programmes (US) with e-gift cards.
4. **Impact feedback and timing**: "your blood went to hospital X" messages, lives-saved counters, next-eligible-date countdowns, deferral-end reminders.

Voluntary non-remunerated systems (NHS, Lifeblood, JRC, Kızılay, DRK, CBS, DonorSearch, DonorUA) use symbolic recognition and modest tokens (WHO: 80 countries collect over 90% of supply from unpaid donors; 59 still rely mostly on family/replacement or paid donors). US systems (Red Cross, Vitalant, OneBlood) add points convertible to e-gift cards. The evidence (4.3) favours symbolic, public, identity-building recognition and well-timed messages, and is cautious about cash.

## 2. Feature inventory

### 2.1 Verified-donation ledger and anti-gaming rules (foundation)
- What: every mechanic keys off donations that a centre or moderator confirmed. DonorSearch: a donation can be saved without a certificate but "Донация без справки не будет учитываться для пути почетного донора"; statuses "На модерации", "Без справки", confirmed (sibling donorsearch.md). DonorUA: "обов'язково після донації слід прикріпити довідку в особистому кабінеті".
- Paid vs free flag: DonorSearch's donation form has "Безвозмездно" (counts toward honorary donor) vs "Платно" ("Не учитывается при получении звания почетного донора"); Russian law: "Донации, совершенные лицом за плату, не учитываются".
- One account per person: Vitalant "one account per individual only; non-transferable"; "no points awarded for donations before program enrollment". DonorSearch stores previous last names so certificates under a maiden name still match (sibling).
- Donation-type weighting: NHS credits (whole blood 1, plasma 2, double platelets 2, triple platelets 3, platelets+plasma 3); DonorUA points (plasma 50, whole blood 100, platelets 150, granulocytes 300); Vitalant points (whole blood 200, Power Red 400, plasma 400, platelets 775 max; attempted donation with appointment 100); Red Cross base 100 + procedure/blood-type/need bonuses (sibling american-red-cross.md; primary page 403).
- Caps mirror safe frequency: Red Cross yearly earning caps (3 Power Red, 5 whole blood, 13 plasma, 24 platelets) and capped credit for deferred attempts (sibling). Kızılay intervals: men every 90 days, women every 120 days.
- Opt-outs: NHS and CBS let donors decline physical gifts; DonorSearch `is_invisible` hides a donor from the Top; leaving Vitalant's programme expires all points.

### 2.2 Donor status tiers / levels
- DonorSearch `donor_status` (API field with name, donations_count, colours): Потенциальный 0 → Начинающий 1 → Ответственный 5 → Регулярный 10 → Опытный 20 → Неуёмный 60 → Легендарный 100 (sibling; live API shows "Легендарный донор" and "Неуёмный донор" chips in the Top). Status is shown as a coloured chip on profiles and rating rows.
- DonorSearch bonus-programme levels (2018): registration level; "beginner" (a donation within 90 days); "active donor" ("сдать не менее двух раз цельную кровь, компоненты или не менее пяти раз плазму в течение 180 дней"); partner offers open by level.
- DonorUA Awards nominations act as public tiers (Амбасадор, Регулярний, Почесний, Заслужений донор); a named in-app level ladder was not found (unverified).
- Japan: pre-member tier for people under donation age with a countdown to the eligible age, quizzes and events.

### 2.3 Achievements / virtual badges
DonorSearch (93 definitions; catalogue from journal + API `/api/achievements/`): a badge has `progress_type` (percent/pieces), `progress_limit`, `current_progress`, `received_date`, `claimed_date`; the donor must press "Получить достижение" to claim, can pin up to 4 on the profile, and a daily feed of new badges runs on the home page. Catalogue:
- "Путь донора" at 5/10/20/30/50/75/100/150/200/300 confirmed donations.
- "Первая кровь": first confirmed donation, complete profile, VK or Yandex login linked.
- "Активный донор <year>": 3 donations in the calendar year, certificates uploaded by 31 January; unlocks a free bracelet.
- "Регулярный донор": at least 2 donations a year for 3/5/10/15/20/25 consecutive years (an annual streak).
- "Юбилей в донорстве": 1/3/5/10/15/20/30/50 years since first donation.
- "Частый гость": ≥2 donations/year at the same centre for 3/5/10 years (bronze/silver/gold); shown on the centre page.
- "Почётный донор России/Москвы/Санкт-Петербурга": after honorary certificate verification.
- Seasonal: "Донация на каникулах" (1 Jul–31 Aug, claim by mid-September), New-Year donation (23 Dec–17 Jan).
- Ambassador: "Наставник" (3/5/10/15/20/50 referred donors each with ≥2 confirmed donations after registration; requires 5 own donations), "Просветитель" (lectures), "Марафонец"/"Чемпион донорства" (sport events), "Супер команда" (joint donation; bronze 3, silver 6, gold 10 participants, awarded after all donations confirmed).
- Money badges ("Проводник добрых дел", "Доброе сердце", "Донор не только крови", "Дважды донор") reward fundraising for the NGO; "пожертвования в свои сборы не учитываются".
- Results 2024: 77,264 users received 176,335 badges; 18% activated them (claim conversion 19.8%); physical badges are mailed at 20/75/100/150 donations.
Other services: Red Cross "Earn badges for special donation milestones" plus "Hatrick" (three sessions), "Summertime Hope", "#BloodSelfie" and gallon/platelet/plasma/Power Red families (sibling). NHS digital badges (30 Sep 2022) at 1, 2, 3, 4, 5, 10, 25, 50, 75 and 100 credits, visible in the account/app and shareable "to inspire your friends and family". Lifeblood app: "A new section to celebrate your milestones, because some things deserve a humble brag", "Watch your donation tally grow", donation countdown.

### 2.4 Milestone awards and physical recognition
Count-based ladders with gifts, delivered on site, by post or at a ceremony:
- NHS (credits): 1 welcome + digital donor card; 5 bronze card; 10 badge + certificate; 25 silver card; 50 gold; 75 emerald; 100 ruby card + commemorative medal; 150 certificate; 250 medal; 500/750/1000 framed certificate. Donors can opt out "for financial or environmental reasons".
- Canadian Blood Services: 1, 10, 25, 50, 75, 100, 125, 150, 175, 200, 250 and every 50 after; pin at the centre, card/certificate mailed in 4–8 weeks; stem-cell and cord-blood donors also get certificates.
- DRK Blutspendeehrennadel: 10, 25, 50, 75, 100 … 300 since 1999; Bavaria 3, 10, 25 …; Hamburg 50/100/150/200 at city hall; North/East replaced pins with artist mugs ("Heldenpott"); certificates (Urkunden) via local Red Cross or mayors.
- Türk Kızılay: 10th donation bronze medal, 25th silver, 35th gold, 45th plaque, "hatıra ve onur nişanı" of moral value, handed out from 14 June of the following year; app tab "Ödül Kriterleri" tracks progress.
- Japanese Red Cross: gifts at 10/30/50; letters of gratitude for 50+ donors at ages 60 and 68; 銀色有功章 at 70+, 金色有功章 at 100+, a letter every 100 after 200.
- Singapore Red Cross (gender-adjusted): 5th and 10th tokens; Youthphoria 20 (ages 16–25); Bronze 25; Silver 50 men / 35 women; Ruby 75/50; Champion of Champions 150/125; Medal for Life 200/150; engraved medals at an annual ceremony; HOPE/Birthday tokens for donating in the birthday month, 3+ times a year or at the 1st/5th/10th donation.
- Hong Kong: ceremony for every 25th donation and multiples (4,081 awardees in 2024/25); Elite Partnership Awards for companies, schools, universities.
- OneBlood: "At every gallon, you'll receive a window cling recognizing your achievement, plus a special gift at every 5-gallon milestone". Lifeblood: 2022 had 27,810 donors pass milestones over 25 and 2,703 reach 100; only 32 donors ever reached 700.

### 2.5 Honorary-donor progress tracking
- Russia: 40 blood/components, or 60 plasma, or 25 blood + 40 total, or <25 blood + 60 total; free donations only; annual payment 19,497.68 RUB in 2026; leave at any time; priority care. Moscow: more than 20 blood or 30 plasma donations in city centres, kept by ≥3 blood or ≥7 plasma donations a year; free transit, dental, 50% utilities and medicines. DonorSearch shows progress to the title, a separate honorary-certificate upload (`donations/honor`), a `honor_donor` flag and a badge; the `for_moscow` centre flag decides which donations count (sibling).
- Ukraine: law 931-IX, 40 doses of blood, 60 plasma or 40 apheresis components; certificate and badge; DonorUA FAQ: "Якщо у вас уже є 40 чи більше донацій в особистому кабінеті ДонорUA, ви можете отримати нагороду"; "Заслужений донор" sits above it.
- Uzbekistan: Law art. 21 and Cabinet Resolution 202 (23.07.2014): at least 40 free blood donations or 60 component donations; non-citizens eligible; Ministry of Health nominates, the Minister signs, badge presented on 14 June with a certificate; "as a rule once" per person; one-time reward raised from 5 to 15 BRV from 1 Jan 2023 (PP-348); annual leave at a convenient time; free urban transport except route taxis; priority sanatorium vouchers; 26 holders in 2015–2022, 129 by 2024.

### 2.6 Leaderboards / top lists
- DonorSearch "Топ доноров" (`GET /api/users_top/`): modes `by_year` (last 12 months) or all-time; scope by centre (`blood_station_id`), city, region, country; filters blood group, components, gender, age range, Kell, organisation (team rating). Row: photo, name, city, status chip, donation_agg per component, blood group, up to 4 pinned badges. Copy: "Я занимаю N место в топе по выбранным фильтрам", "Вы не участвуете в рейтинге, т.к. город, указанный в профиле, отличается от города, выбранного в фильтре", "Сдайте кровь, загрузите справку и ищите себя в топе!" Only verified donations count; `is_invisible` opt-out.
- Red Cross: "view rankings on the Blood Donor Teams Leaderboard"; teams rank by cumulative lives (1,385 groups in 2014).
- Kızılay "Kan Bağış Ligi": fans donate in a football club's name; public tallies (Galatasaray 19,696; Fenerbahçe 17,693); stated aim "birlik algısını mücadele duygusunun önüne geçirmek" (unity before rivalry).
- DonorUA for Teams: "переглядати топ-контриб'юторів", sub-teams "які можуть змагатися".

### 2.7 Teams, corporate/university challenges and pledges
- Lifeblood Teams: types "For someone" (recipient teams such as "Bleed4Brent"), workplace, community; creator becomes a Champion; anyone can check "the tally results by entering your team name"; champions see monthly/year-to-date tallies under "My Team"; "every donation counts towards your team's tally"; online booking for up to 7 people, phone for 8+; national blood-drive windows (e.g. Tertiary 14 Feb–14 May) credit automatically (sibling).
- Canadian Blood Services Partners for Life: organisations pledge annually (Jan 1–Dec 31, counted retroactively per sibling), group bookings, "adopt a donor centre", Lifebus transport, team progress tracking, "a token of appreciation" at milestones, champion code of conduct; >8,000 teams, >225,000 donations/year (sibling).
- DonorUA for Teams (teams.donor.ua): company communities, unlimited sub-teams that compete, public/private events, participant and donation counts, Corporate Awards; free basic, Pro/Premium paid or free at 20+/100+ members.
- DonorSearch Unity: organiser cabinet (Russian Red Cross + DonorSearch) with organisation pages, events with slots, statistics, checklists; organisation badges ("Славное начало" first event with ≥10 participants, "Мастер донорского дела" 100-person event, "1000 сердец"); organisation filter in the Top (sibling).
- Red Cross SleevesUp virtual drives: pledge goal ("13/175 Donors Pledged"), countdown, sharing, "MatchUp" campaign-vs-campaign (sibling).
- Kızılay "Okulumda KANpanya Var" (schools since 2006; 20,632 teams, 890,292 units in 2014–16) and "Mahallenin Gücü Kan Bağışıyla Büyüyor" (neighbourhoods).

### 2.8 Points, partner rewards and merchandise
- Vitalant Donor Rewards: points per procedure (2.1); expire "rolling 15 months from the date of their last donation"; redeem e-gift cards, apparel by mail, or donate points back; tax alert above $600 of gift cards per calendar year.
- Red Cross Blood Donor Rewards (from v2.14, auto-enrolment since 1 Jan 2024): 500 points = $10 e-gift card, max ten per 365 days; one merchandise item when the store opens each January (beanie 400 … tote 2,400 points); points expire 12 months after the end of the earning month; "Current Reward / Next Reward" progress; promotions stack as "only the higher offer" (sibling).
- OneBlood: eGift card per promotion ("Donate blood in October and get … a Halloween T-shirt and a $20 eGift Card"), "Bonus Bucks" for donor-type challenges, Reward Store with 90–100+ brands, wallet balances with expiry dates, "One offer per donor, per donation".
- Japanese Red Cross ラブラッド: 献血ポイント (donation), 予約ポイント (kept the reserved date/venue), 応諾ポイント (answered a blood request); "20ポイントで記念品と交換"; points expire 396 days after the last donation; no cash.
- Hong Kong "GIFT·OF·LIFE" (app v2.0, Aug 2024): points after donation redeemable for limited souvenirs, with expiry reminders.
- DonorSearch bonuses: partner offers with promo code, validity date, city restrictions, limits (`bonus_confines`), "Бонус взят"; ~15 partners in 2018. Кошелёк wallet integration: donor card in the "Здоровье" category, offers unlocked for 180 days after the last confirmed donation; 20,000+ participants since Aug 2021, 10% of new DonorSearch users.
- DonorUA: 50+ partners, 5–50% discounts, redeemed in the cabinet; lifecell "Гігапоміч" 10 GB packs (sibling).
- Lifeblood gifts programme (from 28 Nov 2022, opt-in): limited-edition T-shirts, mugs, socks "for every donation goal reached"; >70% of donors wanted more recognition; "tokens of appreciation" that "don't impact the primary motivations".
- Uzbekistan PP-348 names theatre tickets, café cards, sport passes and merchandise as donor rewards, plus free blood for regular donors (≥3/year) and close relatives.

### 2.9 Referral and ambassador programmes
- DonorSearch: every user has a referral link/QR; a referral counts after registration, certificate upload and 2 confirmed donations; 2025 contest winners brought 56, 53 and 30 donors and received badges, bracelets, partner bonuses and a running T-shirt; ambassador tracks (lectures, meetups of 5+, fundraising, one-to-one mentoring, content tagged @DonorSearch reposted to 300k followers, sport events); 2025: 95 ambassadors, 650 active referrers, 1,603 new donors.
- Red Cross: "Share Your Drive" prefilled text, invite to team, Refer-a-Friend $5–$10 e-gift to both parties when a new or lapsed (12/24 months) donor attempts a donation; youth referrers capped at five (sibling).
- Paid-plasma apps (BioLife "Buddy Bonus", Grifols) pay referrers; not a template for a voluntary system.

### 2.10 Impact feedback: lives saved, Blood Journey, hospital messages
- NHS texts donors "the name of the hospital where their blood has been sent"; no registration, any donor with a mobile number; donor quote: "I was so excited and proud that I texted my family".
- Red Cross Blood Journey: notification "when your blood is on its way to a patient", up to 3 destinations with a map; home screen shows total donations and "lives impacted" at up to three per donation (sibling).
- Kızılay: "Bağışladıkları kan bir ihtiyaç sahibi tarafından kullanıldığında bir SMS gönderilir"; tagline "Her kan bağışıyla 3 kişiye umut, doğaya 3 fidanla nefes" (a sapling per donation).
- Lifeblood "each donation saves up to three lives"; Red Cross teams count lives.

### 2.11 Reminders, eligibility countdowns and deferral-end notices
- DonorSearch calendar: "за несколько дней до донации будут приходить напоминания", component-specific intervals; DonorUA "розумний календар вирахує для вас дату наступної процедури автоматично"; Lifeblood "donation countdown"; JRC notifications (email/LINE/push) for next eligible date, events, and "献血のお願い" when platelets, red cells, Rh(−) or HLA donors are short or weather cuts attendance; Red Cross "blood shortage alert messages".
- Evidence-backed variants: deferral-end reminder, best sent 1 week before the deferral ends (section 4.3).

### 2.12 Seasonal campaigns and events
DonorSearch holiday badges for low-supply windows (summer, New Year) with claim deadlines; Red Cross "Summertime Hope" badge and need-based bonus points in date windows; Lifeblood sector drive windows; OneBlood monthly themed gifts; JRC winter–spring shortage requests; ceremonies on 14 June; Uzbekistan's "Неделя донорства крови" in the second week of every month (PP-348).

### 2.13 Public recognition: ceremonies, awards, media, sharing
- DonorUA Awards (annually since 2020, around 14 June): 2023 47 donors from 16 regions; 2024 88 donors (72 Почесних, 16 Заслужених), 46 at the Kyiv ceremony; Corporate Awards for teams.
- Kızılay medals from 14 June; Hamburg city hall ceremonies; Singapore and HK annual ceremonies; Lifeblood media releases naming top donors (901 and 900 donations); DonorSearch daily badge feed and corporate award nominations.
- Shareable assets: NHS "share your milestone online"; Red Cross badges "shareable via social media, text or email" and #BloodSelfie; DonorSearch profile photo frames. Israeli donors prefer WhatsApp at all ages (Instagram 18–30, Facebook 31+) and marketing stimuli raise willingness to recruit others (Moshe 2025).

## 3. Entities and statuses observed
- **Donor**: tier/status (DonorSearch 0/1/5/10/20/60/100), honorary flag and certificate, paid vs free counters, `is_invisible`, referral code/link, parent referrer, pinned badges, team memberships, consent for texts.
- **Donation**: type (whole blood, plasma, platelets, red cells, granulocytes), date, centre or mobile session, payment type (free/paid), certificate, status (без справки → на модерации → confirmed / rejected), credits/points earned, counts toward honorary (yes/no), team tag.
- **Achievement**: definition (name, type, descriptions, archived), progress (percent/pieces, limit, current), received → claimed, pinned; organisation badges separate from donor badges.
- **Milestone award**: threshold, item (badge, card tier, certificate, medal, mug, cling), delivery state (earned → to collect at centre → mailed 4–8 weeks → ceremony), opt-out.
- **Points**: pending (≤7 days) → redeemable → expiring (12 months / 15 months / 396 days) → expired or donated back; redemption (e-gift ≤48 h, merchandise, souvenir); annual caps; tax threshold.
- **Leaderboard**: period (12 months/all-time/calendar year), scope (centre/city/region/country/organisation/club), filters, "my place", visibility opt-out.
- **Team/organisation**: champion with code of conduct, members, sub-teams, pledge per calendar year, tally (public), drive window, tier (free/Pro/Premium), awards.
- **Referral**: invitee → registered → first confirmed donation → 2 confirmed donations (counted); contest period and prizes.
- **Partner offer**: partner, discount, promo code, validity, cities, limits, level required, taken/expired.
- **Message**: appointment reminder, next-eligible, deferral-end, shortage alert, "blood dispatched to hospital X", badge notification; channel (SMS, email, push, LINE/Telegram).

## 4. Lessons and ideas for Bedonor

### 4.1 Replicate
1. **Centre-confirmed ledger as the single currency.** Everything (tiers, badges, Top, bonuses, team tallies, honorary progress) counts only confirmed donations; keep certificate upload with "на модерации" as a fallback for history; store paid/free and donation type on each record.
2. **A milestone path plus an annual "active donor" badge** (3 donations/year with a claim deadline) and a multi-year "regular donor" streak; claim buttons and pinned badges create measurable engagement (DonorSearch 18–20% activation).
3. **Tier chips** (DonorSearch ladder) on profiles, Top rows and team pages, named in Uzbek Latin/Cyrillic, Russian and English.
4. **Top lists with period, scope and filters, "my place", and opt-out visibility**; add per-centre and per-organisation tops.
5. **Teams with a champion, public tally, calendar-year pledge, sub-teams and drive windows** (Lifeblood/CBS/DonorUA) and recipient teams ("donate for a patient") that convert replacement donors into regular ones.
6. **Impact messages**: "your donation was sent to <hospital/city> on <date>" (NHS/Kızılay/TEXT study) and a lives-impacted counter.
7. **Timed reminders**: next-eligible date per component, a reminder one week before a deferral ends, non-emotive wording, SMS/Telegram/email parity.
8. **Physical recognition ladder with delivery states** (pin at centre, certificate by post, medal on 14 June), gender-aware thresholds as an option (Singapore), opt-out of gifts.
9. **Referral with a quality gate** (2 confirmed donations) and an ambassador track with its own badges.
10. **Partner perks gated by activity window** (offers valid 180 days after the last confirmed donation; JRC 396-day point expiry) and points for behaviours centres need (kept appointment, answered shortage request).
11. **Public ceremonies and media**: annual awards per region, mahalla and university; honorary-donor lists on 14 June.

### 4.2 Avoid
- Cash or cash-like rewards as the default (section 4.3); if any voucher is used, keep it small, universal per the drive, and offer a "donate it to charity" option.
- Badges unrelated to donation behaviour (DonorSearch's fundraising badges, HK's "blood villagers" which were removed); keep platform-support achievements out of the donor path.
- Points that post days later without a pending state, confusing promotion stacking ("only the higher offer"), and incentives that merely move donors between nearby drives.
- Leaderboards that expose health data without consent; make ranking opt-in and anonymisable.
- Web-wrapper apps; DonorSearch is moving to a Telegram web-app (sibling).

### 4.3 What the evidence says
- **Impact feedback works and is cheap.** Personalised post-donation SMS naming the hospital/town: return 70.3% vs 62.6%, adjusted OR 1.49 (2,605 Australian whole-blood donors; no effect on experienced donors) (Gemelli 2018). Thailand RCT: text "your blood has been used for patients on the date …" raised return from 16.9 to 22.4 per 100 donor-years, IRR 1.31, NNT 22 (Pongsananurak 2020).
- **Reminders at the right moment.** Notifying donors their deferral is ending doubled the odds of a return attempt within 3 months (OR 2.01); one week before the end was best; non-emotive wording beat emotive (OR 1.38); email = SMS (Gemelli 2021). Phone calls reactivate more lapsed donors than SMS, but SMS is more cost-effective and prompts faster return (Ou-Yang 2020, 11,880 donors).
- **Identity and warm glow.** Donors are driven by warm glow rather than reciprocity (Ferguson 2012); a "warm-glow-plus-identity" message increased cooperation among "cool cooperators" in a field test (n=5,821) and an implementation with 270,353 vs 170,317 donors (Ferguson 2023); psychological ownership of the agency predicts donor identity and intentions (Edwards 2023). First-time retention is predicted by intention, attitude and perceived control; anxiety, adverse events and deferrals deter; individual support had the strongest effect while generic reminders/incentives were modest (Bagot 2016). Service quality drives anticipated emotions and loyalty (30,621 Spanish donors; Martín-Santana 2022).
- **Symbolic awards work when public.** Italian donors bunched donations just before medal thresholds, but only where medals were announced in newspapers and ceremonies (Lacetera & Macis 2010). China's switch from gifts to an "honour card" (free bus, outpatient consultations) raised donations 3.55% at year 2 and 7.70% at year 5 with quality maintained (Liu 2026, BMJ).
- **Money is risky.** SEK 50 cut women's supply by almost half; a charity option fully offset it (Mellström & Johannesson 2008). Incentives raise turnout in proportion to value but part of the gain is displacement from nearby drives (Lacetera, Macis & Slonim 2012); lottery tickets added 5.6 points on a 46% base among less motivated donors with no post-experiment drop (Goette & Stutzer 2020); in Argentina only higher-value vouchers worked (Iajya 2013). The 71-paper review found no incentive that all segments accept, behaves positively and leaves safety untouched; discounts, tickets, gifts and paid time off are the strongest candidates (Chell 2018).
- **Gamification evidence is thin.** Only 8.8% of app studies target retention, though 73% of under-40s are receptive (Li 2023); a deferral-support game relied too much on extrinsic elements (Espinoza Chamorro 2024); LMIC communication trials show gains but weak quality (Appiah 2025). Build on the proven levers (feedback, timing, identity, public honour) and measure.

### 4.4 Uzbekistan adaptations
- **Faxriy donor path**: counters for free whole-blood (target 40) and free component (target 60) donations as defined by Resolution 202; paid and immune-plasma donations in a separate counter; projected date at current pace; milestone badges at 10/20/30 toward the title; an "application-ready" state that the centre and Ministry can use for the 14 June order; show the 15 BRV reward, leave, transport and sanatorium rights; mark the title "awarded once".
- **Regular donor status (3+ free donations in 12 months)** with the PP-348 entitlement (free blood for the donor's close relatives) as a visible, MDA-style "family protection" benefit; expiry countdown keeps the habit.
- **Family and mahalla teams**: team types "oila" (family), "mahalla", "ish joyi" (workplace), "universitet", "bemor uchun" (for a patient); mahalla and district tops; Red Crescent (Qizil Yarim Oy) and Association of Mahallas as organisers (inferred from PP-348 and the Lifeblood/CBS models).
- **University and company leagues** aligned to the monthly "donor week" (second week of each month) and the 50% mobile-team target; football-club league like Kızılay for Pakhtakor/Bunyodkor fans (inferred).
- **Telegram-first sharing**: badge cards, milestone certificates and team tallies rendered as images for Telegram channels and stories (Telegram reaches 76% of the internet audience per sibling); WhatsApp-style preference data suggests chat sharing beats social feeds.
- **Identity and anti-gaming**: one account per PINFL/MyID-verified person; leaderboards opt-in because health data is special-category; centre-side confirmation replaces certificate moderation.
- **Language and symbols**: badge names in Uzbek Latin ("Birinchi qon", "Doimiy donor"), Cyrillic and Russian; reserve the official "FAXRIY DONOR" design for the real title; no cash rewards, use PP-348's tickets, sport passes and merchandise as partner perks; Ramadan/Navruz shortage badges (inferred).

## 5. Sources
1. https://donorsearch.org/ — navigation: /achievements/, /top/?by_year=true, /bonus/, /souvenir/, /ambassadonorstvo/.
2. https://journal.donorsearch.org/virtualnye-bejdzhi-donorseach-obzor/ — full badge catalogue with thresholds and claim rules.
3. https://www.gamification-now.ru/cases/donorsearch-virtualnye-beydzhi-kak-sposob-motivacii-pooshchreniya-i-razvitiya-donorstva — 2024 badge metrics, physical badges, progress bar.
4. https://api2.donorsearch.org/api/schema/ , https://api2.donorsearch.org/api/users_top/?by_year=true , https://api2.donorsearch.org/api/achievements/ — Top filters/fields, donor_status, achievement fields, is_invisible.
5. https://journal.donorsearch.org/kak-vovlekat-lyudej-v-donorstvo-opyt-pobeditelej-referalnoj-programmy-donorsearch/ — referral contest 2025.
6. https://journal.donorsearch.org/6-sposobov-byt-ambassadorom-donorsearch/ — ambassador tracks and 2025 results.
7. https://asi.org.ru/news/2018/07/31/donors-bonusy/ — bonus programme levels (90/180-day rules), partners.
8. https://www.sostav.ru/publication/kak-populyarizirovat-bezvozmezdnoe-donorstvo-kejs-prilozheniya-koshel-k-i-donorsearch-54112.html — Кошелёк partnership numbers, 180-day window.
9. https://unity.donorsearch.org/ — organiser service.
10. https://journal.donorsearch.org/pochyotnyj-donor-s-platnymi-donacziyami/ and https://journal.donorsearch.org/kakie-lgoty-poluchayut-pochetnye-donor/ — paid donations excluded; Moscow 20/30 and maintenance 3/7.
11. https://journal.donorsearch.org/kak-donorsearch-pomogaet-stat-regulyarnym-donorom/ — reminders, calendar, yearly stats.
12. https://ru.wikipedia.org/wiki/Почётный_донор_России — thresholds, payments 2024–2026, badge.
13. https://apps.apple.com/us/app/blood-donor-american-red-cross/id911428916 — badges, teams leaderboard, Blood Journey, Rewards v2.14.
14. docs/research/american-red-cross.md (sibling report; redcrossblood.org returned 403) — rewards formula, caps, expiry, referral, SleevesUp.
15. https://www.blood.co.uk/the-donation-process/recognising-donors/ — credits per type and milestone items.
16. https://www.blood.co.uk/news-and-campaigns/news-and-statements/new-digital-badges-for-donation-milestones — digital badges.
17. https://www.blood.co.uk/news-and-campaigns/news-and-statements/blood-donors-texted-when-their-blood-goes-to-hospitals/ — hospital texts.
18. https://donor.ua/ , https://www.donor.ua/faq , https://donor.ua/business/bonus-program , https://teams.donor.ua/ , https://donor.ua/projects/awards — points, verification, awards, teams.
19. https://uk.wikipedia.org/wiki/Почесний_донор_України — 40/60/40 thresholds.
20. https://www.lifeblood.com.au/donors/other-ways-to-help/lifeblood-teams , https://www.lifeblood.com.au/faq/donating-group , https://www.lifeblood.com.au/contact/donate-blood-app , https://apps.apple.com/au/app/lifeblood/id1438603103 — teams, tallies, milestones section, countdown.
21. https://www.lifeblood.com.au/news-and-stories/media-centre/media-releases/lifeblood-gifts-program-boost-donations , https://www.lifeblood.com.au/news-and-stories/vital-reads/2022-stats-and-snacks , https://www.lifeblood.com.au/news-and-stories/media-centre/media-release/bloody-legends-australias-top-donors-reach-mega-milestone — gifts, milestone stats, top donors.
22. https://www.blood.ca/en/blood/recognition-programs , https://www.blood.ca/en/ways-donate/partners-life — CBS milestones and Partners for Life.
23. https://de.wikipedia.org/wiki/Blutspendeehrennadel — DRK pin thresholds and regional variants.
24. https://kenketsumap.com/guide/point , https://kenketsumap.com/guide/kinenhin , https://kenketsumap.com/guide/loveblood , https://www.jrc.or.jp/donation/club/ — JRC points, commendation thresholds, notifications.
25. https://www.kanver.org/ , https://www.kanver.org/KanHizmetleri/KanLigi , https://www.kanver.org/EKutuphane/sss , https://www.kanver.org/sayfa/ana-sayfa/okulumda-kanpanya-var/247 , https://www.iletisim.gov.tr/turkce/yerel_basin/detay/kizilay-gonullu-kan-bagiscilarini-onurlandiriyor , https://apps.apple.com/tr/app/id1570115004 — league, medals, SMS, school campaign, app.
26. https://www.vitalant.org/rewards — Donor Rewards rules.
27. https://www.oneblood.org/ , https://www.oneblood.org/donor-portal/rewards.html , https://www.oneblood.org/promotions/ways-to-earn.html , iTunes Search API (OneBlood, Vitalant, NYBC Donor Plus) — rewards store, gallon clings, app features.
28. https://www.redcross.sg/give-blood/recognising-my-efforts/ , https://www.hsa.gov.sg/announcements/national-blood-programme-honours-outstanding-donors-on-world-blood-donor-day/ — Singapore tiers and ceremony.
29. https://www.info.gov.hk/gia/general/202506/14/P2025061400681.htm , https://apps.apple.com/hk/app/id1387423207 — HK awards and GIFT·OF·LIFE points.
30. https://www.dam.org.il/qa/ — MDA family blood insurance.
31. https://lex.uz/acts/49695 , https://lex.uz/docs/2434762 , https://lex.uz/ru/docs/6148392 , https://www.gazeta.uz/ru/2025/02/26/blood-donor/ , https://uz.wikipedia.org/wiki/Oʻzbekiston_Respublikasi_faxriy_donori — Uzbek law, Resolution 202, PP-348, honorary-donor numbers and badge.
32. Europe PMC records: Gemelli 2018 (PMID 29282742), Gemelli 2021 (34352927), Pongsananurak 2020 (32978984), Ou-Yang 2020 (32276613), Bagot 2016 (26971186), Chell 2018 (29106732), Iajya 2013 (24331901), Ferguson 2012 (22321338), Ferguson 2019 (31213077), Ferguson 2023 (37710031), Edwards 2023 (37288715), Liu 2026 (41565311), Martín-Santana 2022 (35841450), Espinoza Chamorro 2024 (38875005), Domingos 2016 (28269530), Li 2023 (37822963), Appiah 2025 (39904378), Moshe 2025 (40047192).
33. https://ideas.repec.org/a/tpr/jeurec/v6y2008i4p845-863.html (Mellström & Johannesson 2008), https://ideas.repec.org/a/eee/jeborg/v76y2010i2p225-237.html (Lacetera & Macis 2010), https://ideas.repec.org/a/aea/aejpol/v4y2012i1p186-223.html (Lacetera, Macis & Slonim 2012), https://ideas.repec.org/a/eee/jeborg/v170y2020icp52-74.html (Goette & Stutzer 2020).
34. https://www.who.int/news-room/fact-sheets/detail/blood-safety-and-availability — VNRBD statistics and WHA63.12.
35. docs/research/national-services.md, docs/research/donorsearch.md, docs/research/uzbekistan-context.md (sibling reports) — cross-checked details noted inline.
