# DonorSearch (donorsearch.org, Russia) — research report for Bedonor

Research date: 13 Oct 2026. Sources: live site, its public API and OpenAPI schema (api2.donorsearch.org), the DonorSearch journal, app-store listings, press and case studies (35 sources, listed in section 5). Russian terms are kept in parentheses. Anything not directly observed is marked "(inferred)".

## 1. Overview

DonorSearch ("Мотивируем сдавать кровь" — "We motivate people to donate blood") is Russia's largest non-governmental blood-donor community. It started in November 2010 as a VKontakte group in Kazan (founder Ruslan Shekurov, a chemist) whose idea was to add a "blood group" field to profiles so that "Need blood!" requests could be targeted instead of spammed. By 2012 it was a VK app with 4,800 users; in 2013 it became a legal entity (Association "Донор-Сёрч", Kazan; today АНО "Донор-Сёрч (Поиск доноров)"); in 2017 the site was relaunched on a modern stack after a near-death episode. In 2014 the Russian Blood Service (Служба крови) advised the team to pivot from emergency donor search to building regular donorship and "managing donor flows" (управление потоками доноров) — which is what the product is today.

Traction (from the live API on 13 Oct 2026 and recent publications):
- 494,457 registered users (`total_users`), of which 44,726 in Moscow; the VK community has ~300,000 followers.
- 1,073 blood centres (центры крови) in the directory across 17 countries (Russia, Ukraine, Belarus, Kazakhstan, Uzbekistan, etc.), 405 regions, 53,068 cities.
- 1,697 donor events, 666 organisations in the organiser service (Unity), 736 joint donations, 93 badge definitions, 30 active fundraising campaigns.
- A 2025 journal article cites 290,000 users of whom 45,000 have confirmed donor activity with 340,000+ verified donations. In 2017 the project reported 60,000 donors, 1,500 new donors/month, 6,000+ donor-search requests cumulatively and ~50 per week.
- Satisfaction surveys 2024: CSI 69% → 82%, NPS +64 (528 and 464 respondents).
- Budget ~10 million RUB/year, <10 staff, funded by Presidential Grants (~3 M RUB/yr), partners and user donations (90k RUB in 2022 → 1.5 M RUB in 2024 thanks to gamification).

The product is a Next.js web app over a Django REST API (`https://api2.donorsearch.org/api/`, OpenAPI at `/api/schema/`), plus a thin Android wrapper. Key modules: donor personal account with verified donation history; blood-centre directory with a "donor traffic light"; "Find a donor" recipient cards; donation planning and joint donations; Top-100 rating, badges, souvenirs and partner bonuses; referral/ambassador programme; Unity cabinet for event organisers; fundraising; the journal.

## 2. Feature inventory

### 2.1 Registration and authentication
- Register with phone or email + password + first name (`PhoneRegistrationRequest`: phone, password, first_name, tag, source_tag). Phone is confirmed by code ("Код СМС подтверждения"; the login page also says "Введите последние 4 цифры" — the last 4 digits of an incoming call, a cheap alternative to SMS). Email is confirmed by code; codes can be resent; password recovery by phone/email.
- Social login providers: VK, Yandex, Google, Apple, Telegram, Odnoklassniki, Facebook, Twitter (`ProviderEnum`). At least one "quick login" (VK or Yandex) must be linked to earn the "Первая кровь" badge — a deliberate nudge to bind a social identity.
- Users can log in via phone or email ("Телефон или Email"), change phone/email/password; `login_via_phone` flag.
- Registration carries acquisition tags (`tag`, `source_tag`) — the team tracks "which specific actions brought a person to the blood centre".

### 2.2 Donor profile (Личный кабинет / Профиль донора)
User fields observed in the API (`User`): username, first/last/middle name, **previous last names** (`previous_last_names`, so certificates issued under a maiden name still match), birth date, gender, email, phone, `about` (130 chars), city, photo with selectable frame styles (`profile_config.photo_style`: default, DonorSearch red circle, "10 percent" circle), blood group, `first_donation_at`, `start_donor_year`, how many donations the donor had at registration, `next_donation_date` (computed), donor status tier, referral code and referral link, `parent_user` (who invited me) and `invited_users`, joined events/organisations, managed organisations, `donor_certificate` (honorary-donor certificate verified), `is_invisible` (hide from public lists), notification preferences (channel: Telegram, on/off), `email_in_sendsay_stoplist` (unsubscribed from email), linked socials.
- Aggregates (`donation_agg`): total count, counts per component (blood, plasma, platelets, erythrocytes, leukocytes/granulocytes), per-year counts, `unconfirmed_donations`, first and last donation dates.
- Dashboard widgets: planned donations, next-possible-date calculator, progress to Honorary Donor, blood-centre needs, journal articles, badges, "Вклад" (contribution/referral section), bonuses.
- Phenotype/Kell: the top-100 rating can be filtered by `kell`, and the 2017 relaunch note says the account stores blood group, Rh and phenotype; the exact profile UI for Kell was not observed (inferred: Kell stored as a profile attribute).

### 2.3 Donation records and certificate verification (Добавить донацию)
- Form (journal guide + UI strings): donation type (цельная кровь / плазма / тромбоциты / эритроциты / гранулоциты), date (dd.mm.yyyy), payment type — "Безвозмездно" ("Питание или компенсация питания (5% МРОТ порядка 700-1500 ₽). Учитывается при получении звания Почетного донора") or "Платно" ("Деньги или социальная поддержка. Не учитывается при получении звания почетного донора"), place — stationary centre (city + blood centre) or mobile drive (выездная акция), certificate image (jpg/gif/png up to 8 MB; multi-page PDF support is "at work" on the crowdboard).
- A donation can be saved without a certificate: "Справку можно будет загрузить позже. Донация без справки не будет учитываться для пути почетного донора." Statuses seen: "На модерации", "Без справки", confirmed.
- Accepted proof: certificate from the centre, official forms 402/у, 405-05/у or 448-05/у (a full donation history form a centre can issue), or **screenshots of each donation from Gosuslugi** showing full name, date, type and donation number.
- Moderation by DonorSearch staff within 7 days. Rejection reasons are codified: "ФИО на справке и в профиле не совпадает", "Расставьте верно даты донаций в профиле", "Создайте нужное число донаций с датами согласно приложенной справке". Duplicate check endpoint (`donations/is-exists`).
- Only verified donations count for bonuses, badges, rating and souvenirs. Because the Blood Service refused to open an API, manual verification is the only method — the founder calls this the project's biggest operational burden.
- Separate upload for the Honorary Donor certificate (`donations/honor`, `profile/honor`).
- After a donation the user gets "info after donation" content, can leave feedback (`donation_feedback`) and answer a post-donation survey (`survey_after_donation`).

### 2.4 Donor status tiers and Honorary Donor progress
Tiers (`DonorStatus`, by confirmed donations, each with a colour chip): Потенциальный донор 0, Начинающий 1, Ответственный 5, Регулярный 10, Опытный 20, Неуёмный 60, Легендарный 100.
Honorary Donor of Russia (Почётный донор России): 40+ whole blood/components, or 60+ plasma, or 25+ blood plus 40 total with plasma, or <25 blood plus 60 total; paid donations never count; annual payment 19,497.68 RUB in 2026, leave at any time, priority healthcare. Regional titles (Почётный донор Москвы / Санкт-Петербурга): 20 blood or 30 plasma, maintained by 3 blood or 7 plasma per year; only donations at city-level centres count (`for_moscow` flag on centres). The profile shows progress to the title and a badge is granted after 40–60 confirmed donations and certificate verification.

### 2.5 Planning a donation, calendar and reminders (Планирование донации)
- "Запланировать донацию" in the profile (`/profile/planning`, `donation_plan`, `profile/planned-donation`): pick a centre, date and component; the centre page then lists you among "latest plans" (donors who planned to come). Plan statuses seen: `done`, `widget_abort`; linked donation status `accepted`.
- Donor calendar computes the next allowed date from the last donation and component: whole blood → 60 days; plasma/platelets → 14 days; whole blood → plasma 30 days; erythrocytes max 2/year; granulocytes max 3/year with 60 days between (30 days from other donations); men max 5 and women max 4 whole-blood donations per year; plasma up to 16 L/year.
- Email reminder 3 days before the planned date ("Письмо от DonorSearch за 3 дня до донации") with preparation tips; Telegram channel notifications can be toggled.
- Booking itself is external: DonorSearch tells donors to book a slot through Gosuslugi or the centre's own system, then add the plan on DonorSearch. Users can also store favourite centres (`favorite_blood_stations`).
- Year-in-review features: `user-results/results-of-the-year`, "time capsules" and playful "predictions" ("Этот год запомнится вам как время исполнения заветных желаний").

### 2.6 Joint donation (Совместная донация)
- Any donor can create a joint donation: date/time, city, centre, component, free/paid, number of free slots (`slots_available`), private (link-only) or public; the system generates a share link; friends join and each gets their own plan. Statuses: `active` (planned), `abort` (cancelled), `done`. Participant count and each participant's plan/donation status are shown.
- Badge "Супер команда": bronze for 3 participants incl. organiser, silver 6, gold 10 — awarded to all participants only after all donations are confirmed.
- Organiser is responsible for logistics and encouragement only; medical eligibility stays with the centre.

### 2.7 Blood-centre directory (Где сдать кровь / Центры крови)
- Search "Город или центр крови"; filters: без прописки (accepts donors without local registration), типирование (bone-marrow registry typing), works Saturday, Sunday, evening (after 15:00), "Почётный донор Москвы", and by component. The component filter is data-driven: it shows centres "where in the last 60 days at least 5 unique donors of this component were recorded" (`accepted_components` is computed from users' donations, not declared by the centre).
- Centre page (`BloodStationWithNeeds`): name, city, address, map with "Проложить маршрут", weekly schedule (day, start, end), phones with comments (e.g. "Текстовое сообщение в WhatsApp, Telegram, Viber"), site, email, flags (`without_registration`, `with_typing`, `for_moscow`, `closed`), the donor traffic light for 8 groups, components accepted (accept / no_accept / unknown), donors who planned a visit, "Частый гость" loyalty badges (bronze/silver/gold for ≥2 donations/year at this centre over the last 3/5/10 years), centre notices (`BloodStationNotice`: title, text, valid_to, is_published), a per-centre Top-100 and events, and a "report an error and we will update the centre" link.
- Donor traffic light (донорский светофор): per group/Rh level `critical` ("очень нужна"), `need` ("нужна"), `no_need`, `unknown`. Most Russian centres are parsed nightly from the state portal yadonor.ru (`parser_url`, `is_get_from_parser` — "data is updated every day at 1 a.m."); otherwise edited manually. Colour semantics on yadonor: red = stock at critical minimum, come urgently; yellow = insufficient; green = sufficient, you may wait.
- City landing pages (SEO) "Центры крови в <city> — где сдать кровь: адреса, расписание приёма доноров и актуальные потребности".

### 2.8 "Urgently needed" centre list (Срочно нужны доноры)
`/api/needs/` lists centres with current shortages (`blood_group` array of needed groups, computed `blood_status`), city-aware (`has_user_city`, Moscow filter `msk`), with the latest donors who planned to go there — a social-proof nudge. The home page shows these cards for the user's city.

### 2.9 Find a donor / recipient cards (Найти донора, "карточка реципиента")
This is the "Нужна кровь" feature. The `/helpme/` page explains replacement donation: "Очень часто, когда речь идёт о поиске донора для конкретного пациента, кровь идёт на пополнение запасов банка взамен той, что была/будет использована" and that the patient is transfused "по жизненным показаниям вне зависимости от того, были найдены доноры на замену или нет"; whole blood is split into components so the patient gets what they need. CTA: "Создайте карточку реципиента и найдите необходимое количество доноров как можно скорее!"
- Request fields (`AddressNeed`): patient first/last/middle name (written in dative in practice, e.g. "Богдану Суховию"), birth date, photo (min 190×190, cropped), blood centre where to donate (`blood_station_id`; the centre's own address, schedule and phones are then shown), needed groups as 8 flags (`o_plus`…`ab_minus` = need / no_need; UI shows "Любая группа крови" when none), component (`blood_class`: whole blood, plasma, platelets, erythrocytes, granulocytes or any — "Например, тромбоциты или гранулоциты"), `required_donors_count`, `last_date` (search until), rich-text `search_reason` (story, instructions for donors, what to say at the registry, contact phones), `time_by_blood_station` (time slots follow the centre's schedule). Author is a user or an organisation (`content_type`/`object_id`); organisations have a `can_create_address_needs` permission.
- Creation rule: "If the user is authenticated, it is associated with their account. Otherwise, it is created with a status of on moderation." Statuses: `on_moderation` ("На модерации"), `rejected` ("Отклонена"), `search_in_progress` ("Поиск доноров продолжается до <date>"), `donors_found` ("Доноры найдены"), `search_completed` ("Поиск завершен").
- Donor side: card shows days left, "Доноров найдено: N" against the required count, time slots per date with `joined_count`, lists "Кто уже идёт" / "Кто ходил", buttons "Откликнуться" (respond: pick a date slot), "Изменить запись", "Помочь" (share/donate), "Сдать кровь для реципиента". Joined donors are shown with status tier and donation stats.
- Real example (id 1687, Aug 2025): a 2-year-old with AML at the Blokhin cancer centre, granulocytes, B(III) Rh−, 15 donors required, 12 daily slots over two weeks, 3 responded; text explains the three visits a granulocyte donor must make. The St Petersburg foundation AdVita posts weekly batches (one card per blood group, 7 or 24 donors each, valid for a week; "updated every Monday").
- Distribution: cards appear on the home page for the user's city; the 2017 relaunch promised a weekly "intelligent" mailing matched by blood group (smart-рассылка); the original VK version matched by group + city and DM. In 2014 third-party sites could embed a widget of open requests (colours, with/without recipient photos) and an API. Verification: the service was paused and relaunched (with ImpactHub support) around foundation-vetted requests; the model today is NGO/hospital-authored or moderated private cards, not centre approval.
- "Waiting donor now" (`WaitingDonorNow`): a small banner on a centre page — who is looking (≤20 chars, e.g. "Фонд"), detail (≤90 chars, "БФ «Адвита»"), link, component, group or any, valid until.

### 2.10 Top-100 donors rating (Топ доноров)
- "100 активных доноров за год и за всё время": two modes — donations in the last 12 months (`by_year`) and all-time. Scope "По центру крови / По городу / По региону / По стране". Filters: blood group, components, gender, age range, Kell, organisation (team rating), centre.
- Row: photo, name, city, status chip, counts per component, blood group, up to 4 pinned badges. The viewer sees "Я занимаю N место в топе по выбранным фильтрам" and a warning "Вы не участвуете в рейтинге, т.к. город, указанный в профиле, отличается от города, выбранного в фильтре". Only certificate-verified donations count: "Сдайте кровь, загрузите справку и ищите себя в топе!" Users can opt out via `is_invisible`.
- A daily feed of newly earned badges runs on the home page and in the journal.

### 2.11 Achievements / virtual badges (Виртуальные бейджи, ачивки)
93 definitions; badges have `progress_type` (percent or pieces), `progress_limit`, `current_progress`, `received_date` and `claimed_date` — the user must press "Получить достижение" to claim; up to 4 can be pinned to the profile; a crowdboard task adds hiding archived ones. Catalogue:
- Donor path (Путь донора): 5, 10, 20, 30, 50, 75, 100, 150, 200, 300 confirmed donations.
- Первая кровь: first confirmed donation with complete profile (name, phone, email, city, blood group, donations at registration, a quick login linked).
- Активный донор <year>: 3 donations in the calendar year, claimable until 31 Jan; unlocks a free bracelet. Regular donor club: ≥2 donations/year for 3/5/10/15/20/25 consecutive years. Юбилей в донорстве: 1/3/5/10/15/20/30/50 years since first donation. Почётный донор России/Москвы/Санкт-Петербурга after certificate verification. Частый гость bronze/silver/gold (one centre, 3/5/10 years). Seasonal: Донация на каникулах (1 Jul–31 Aug, claim by mid-Sep), Новогодняя донация (mid-Dec–mid-Jan, claim by 1 Feb).
- Ambassador: Наставник (referrals with ≥2 confirmed donations made after their registration: 3/5/10/15/20/50; requires 5 own donations), Проводник добрых дел (fundraiser with 10/50/100 donations ≥100 RUB), Доброе сердце (support 5/15/30 other people's fundraisers per year), Супер команда (joint donation), Просветитель, Марафонец, Чемпион донорства (lectures/sport, issued manually).
- Project support: Донор не только крови (recurring ≥30 RUB/month: 1…120 payments), Дважды донор (blood donation and money donation on the same day: 1…50 matches), 15 лет DonorSearch (≥150 RUB subscription).
- Special projects: VK quests/quizzes/games (require VK subscription and VK auth), partner campaigns (Flowwow).
- Organisation badges (Unity): Готов на все 100 (complete profile), Славное начало (first event with ≥10 participants), Опытный (50-person event), Мастер донорского дела (100), Деятель (5 events/year), 100 друзей по крови, 1000 сердец (participants collected).
- Results 2024: 77,264 users received 176,335 badges; 14,253 activated 40,196 (18% activation); "Double donor" produced 158 donations in its first month; "Donor not only of blood" produced 530 recurring donors.

### 2.12 Souvenirs (Сувениры за донации)
Physical pins for 20, 30, 75, 100 and 150 confirmed donations and a bracelet for 3 donations in a calendar year ("Значок 20… Браслет"). Rules: order from the profile once the condition is met; a donation made after registration must be uploaded; phone and email verified and email not unsubscribed; one souvenir per year ("Второй раз в течение года заказать сувенир не получится"); delivery paid by the recipient except promotions; shipped via Russian Post (2025+), earlier CDEK; Gosuslugi screenshots accepted as proof; 3,000+ pins shipped in the first year; extra pins (e.g. "50") sold on marketplaces. Also engraved silver blood-group bracelets and a charity shop with merch.

### 2.13 Bonus programme (Бонусы донорам / Программа привилегий)
- Partners (≈50 at launch in 2018; e.g. Skyeng, Netology, LinguaLeo, MEDSI, Qlean; today Подружка 25%, Flowwow 15%, Магнит Аптека 10% from 1,000 RUB, Юрент 500 bonus points, DonorSearch running T-shirt for marathon participants) publish offers with validity date, city restrictions, description, limits (`bonus_confines`), a promo code revealed on click and a partner link; the user sees "Бонус взят" / `is_taken`, availability, expiry, and can leave feedback.
- 2018 tiers: level 1 — registration; level 2 — any donation in the last 90 days; level 3 — 2 whole-blood or 5 plasma donations in 180 days. Current rule: offers are available for 180 days after a confirmed donation and require phone and email in the profile ("…указать в личном кабинете почту, телефон и иметь подтверждённую донацию за последние 180 дней").
- Distribution partner "Кошелёк" wallet app issued a DonorSearch donor card (3,000 cards/month, 20,000 new participants, 10% of new donors); push/SMS/email segmented by partner preferences.
- The founder frames bonuses as "pleasant attention from business for a good deed", explicitly not an incentive that could make donors hide contraindications. A survey found regional limitations of bonuses to be a loyalty drag.

### 2.14 Referral, mentoring and ambassador programme (Амбассадонорство)
- Every user has a referral link/QR; a referral counts when the invitee registers, uploads a certificate and reaches 2 confirmed donations after registration. Contests reward the top recruiters (2025 winners brought 56, 53 and 30 donors) with badges, pins, bracelets, merch and partner bonuses.
- Ambassador module (2025, trademark "Амбассадонор"): six tracks — lectures at universities/companies (methodology, slides), offline meetups of 5+ donors created as events, volunteer fundraising, one-to-one mentoring of first-timers, content creation (reposted to 300k followers), sports events under the DonorSearch banner (free race slots, running T-shirts). Entry requires launching your own initiative first; monthly meetings; community manager support. 2025 results: 95 ambassadors, 650 active users, 1,603 new donors, 311 fundraisers raising 270,351 RUB. An ambassador feed lists referrals, events and amounts collected per ambassador.

### 2.15 Events and organisations — Unity organiser cabinet (Донорские акции, unity.donorsearch.org)
Built jointly with the Russian Red Cross (2022).
- Organisation page: logo, type (Студенческая организация, Благотворительная организация, Бизнес, Инициативная группа, Региональное отделение РКК, НКО), city, description, address, email, website, phone, team (name, position, photo), social links, partners, counters (events, donors, blood units, lives), member donors who "joined" the organisation, upcoming/past events, organisation badges; registration by request form (name, phone, city, site, email). Organisations with permission may publish recipient cards.
- Event: name, rich description, category (В центре крови / Выездная акция / Офлайн мероприятие без сдачи крови / Онлайн), start/end datetime, address (optional for online), linked blood centre, contact email/site/phone, time slots (date, start, end, capacity `count`, `joined_count`; `available_slots`), donor requirements checklist (e.g. "Паспорт", "СНИЛС", "Маска"), partners, social links, private flag ("доступно только по прямой ссылке"), post-event report (photos, video links, media coverage), participants list. Donor UI: "Присоединиться" → "Вы записаны", "Изменить запись", "Добавить донацию". Checklists for organisers (mobile drive, awareness event, drive at a centre). Blood centres themselves appear as organisers (e.g. Kamchatka regional station).
- Corporate programme: a corporate partner cabinet with unified data across branches and impact metrics (participation rate, lives helped, geography), corporate donor days, lectures, health days, online marathons; an awards application with nominations (best information campaign, best corporate donor day, best motivational programme, best employee story, joint project, donor-movement leader, best state organisation).

### 2.16 Fundraising, donations and crowdboard
- Users create fundraisers for the project ("Сборы"): reason (birthday, special case, just like that, event), description ≤2,000 chars, target amount, end date, optional cap, content unlocked for contributors; statuses active / on moderation / finished; donors appear in a list; badges reward organisers and supporters. One-off and monthly donations (300/500/1,000/3,000 RUB) via card; "supported us this month" wall.
- Crowdboard ("Управляйте развитием DonorSearch"): "Предлагайте идеи, голосуйте рублём за самые нужные функции" — feature proposals with statuses backlog / at work / completed. In progress: Telegram web-app and chat bot (login, upload certificates, get badges), multi-page PDF certificates, evening-hours filter, pinned badges in the Top, hiding archived badges. Backlog: calendar counting days since last donation, dynamic component filter from statistics, downloadable documents (leave application template), "N people donated in your city this week" widget on the planning page, achievement serial numbers, free-text comment on a donation, a "digital museum of donation".

### 2.17 Content and communication
- Journal (journal.donorsearch.org): eligibility rules (Order 1166n), intervals, phenotypes, honorary-donor law and payments, preparation guides, country guides, donor and recipient stories; "interesting for you" cards with read time; community "advices" from donors to first-timers (≤400 chars); thank-you letters from recipients (special project); infographic "Сложно ли быть донором?".
- Channels: email (Sendsay, with stop-list sync), SMS (SMSC), Telegram channel toggle in notification preferences, push via the Кошелёк card, VK community, Telegram donor chat; home-page banners (title ≤21, text ≤40, button ≤21 chars) managed from the admin.

### 2.18 Mobile app
Launched 2018 on iOS and Android ("track donations, plan, find where blood is needed, bonuses from partners"). Today the RuStore listing (v3.1.0, Jan 2025, 3,000+ downloads, 330 KB, "uploaded from an external source") is a web wrapper — a reviewer writes "Копия сайта, а сайт работает отлично". Google Play and App Store pages returned 404 during this research (inferred: delisted). The team is now building a Telegram web-app instead.

### 2.19 Blood-centre-side tooling and integrations
No product named "DonorSearch PRO" exists. What centres get: a directory page they can ask to correct, nightly import of their traffic light from yadonor.ru, notices with expiry, an organiser cabinet for drives with time slots, participants and reports, recipient cards (with permission), per-centre top donors and loyalty badges, and the "latest plans" list of donors intending to come. The state Blood Service does not share donation data; DonorSearch therefore verifies certificates manually and asks for Gosuslugi screenshots. Public API (OpenAPI 3) and embeddable widgets exist; the Кошелёк card integration verifies name/gender/phone/email with consent.

### 2.20 Special projects
COVID-19 free taxi to centres with Yandex.Taxi and Citymobil (25,000 trips, 100 cities, Apr–Jun 2020); bone-marrow registry drive (WMDD) and `with_typing` centres; "10% for life"; "Хочешь стать донором с 18 лет?" youth landing; thank-you-donor letters; charity shop.

## 3. Entities and statuses observed

- **User / Donor**: tiers Потенциальный (0) → Начинающий (1) → Ответственный (5) → Регулярный (10) → Опытный (20) → Неуёмный (60) → Легендарный (100); flags verified email/phone, honorary certificate, invisible, Telegram notifications.
- **Donation**: type ∈ {blood, plasma, platelets, erythrocytes, leukocytes}; payment ∈ {free, payed}; place ∈ {stationary centre, mobile drive}; certificate ∈ {none, pending moderation, confirmed, rejected (reason)}.
- **Donation plan**: planned → done / abort (`widget_abort`); donation status `accepted`.
- **Blood group**: o_plus, o_minus, a_plus, a_minus, b_plus, b_minus, ab_plus, ab_minus (+ `any`). Need level per group: critical / need / no_need / unknown (centres); need / no_need (recipient cards). Component acceptance: accept / no_accept / unknown.
- **Blood centre**: schedule, phones, flags (without_registration, with_typing, for_moscow, closed), parser source, notices, favourites, priority.
- **Recipient card (AddressNeed)**: on_moderation → search_in_progress → donors_found → search_completed; or rejected. Has time slots and joined users; author = user or organisation.
- **Waiting donor banner**: published/unpublished, valid-until.
- **Joint donation**: active / abort / done; free or paid; public or private.
- **Event**: categories (at centre, mobile drive, offline without donation, online); type past/upcoming; private; slots with capacity; requirements; reports. Ambassador event types: lecture, sport, meeting, collective donation, collect; status active/finished.
- **Organisation**: 6 types; counters; membership; permission to create recipient cards; voting contests.
- **Achievement**: progress type percent/pcs, limit, progress, received vs claimed, archived; organisation vs donor badges; pinned (max 4).
- **Bonus**: published, validity date, cities, taken/available/expired, promo code, partner link, feedback.
- **Souvenir request**: eligibility checks, once per year, delivery.
- **Fundraiser (Collect)**: active / moderation / finished; reasons birthday / special_case / just_like_that / event; currency RUB/USD/EUR.
- **Suggested task (crowdboard)**: backlog / at_work / completed.
- **Referral**: invitee with donation aggregate and tier; counts after 2 confirmed donations.

## 4. Lessons and ideas for Bedonor

What to replicate
1. **Verified-donation ledger as the core currency.** Everything (tiers, badges, rating, bonuses, souvenirs, referrals) keys off confirmed donations. Bedonor should make the blood-centre portal the verifier (the centre confirms a donation in one click after the visit) instead of DonorSearch's manual certificate moderation — their biggest cost and their users' third-largest complaint ("document automation"). Keep certificate/photo upload and an "unconfirmed" state as a fallback for historical donations, with codified rejection reasons and a name-mismatch check that tolerates previous surnames.
2. **Recipient card model.** Copy the field set: patient (name as it should appear, age/birth date, photo), hospital/centre, components incl. granulocytes and "any", per-group need flags, number of donors required, search-until date, daily time slots, rich instructions ("what to say at the registry", visit sequence for apheresis), responses with chosen date, counters "found/required", statuses on moderation → in progress → donors found → completed/rejected. Add what DonorSearch lacks and the owner wants: centre approval as a formal step, auto-expiry, closing reasons, duplicate detection, notification of responders when the request closes.
3. **Replacement-donation explanation** on the request page (blood goes to replenish the bank; the patient is transfused regardless) — this matches Uzbek hospital practice and reduces misunderstanding.
4. **Traffic light with 4 levels and daily update discipline**, plus centre notices with expiry, flags for "no local registration needed", weekend/evening filters, and a data-driven "components actually collected here" filter.
5. **Planning + reminders + calendar** with component-specific intervals, and joint donations with slots and a team badge.
6. **Gamification mechanics**: tier chips, milestone path, yearly "active donor" badge with a claim deadline, seasonal badges for low-supply periods (summer, New Year), loyalty-to-one-centre badges, claim button, pinned badges, public daily feed, Top-100 by period/scope/filters with "your place", opt-out visibility, physical souvenirs once a year, bracelet for 3 donations/year.
7. **Organiser cabinet** (universities, companies, Red Crescent, initiative groups): events with slots, requirements, reports, organisation badges and team ratings; corporate cabinet with impact metrics.
8. **Referral with a quality gate** (2 confirmed donations) and an ambassador track; a public crowdboard for feature voting.

What to avoid or adapt
- Do not mix money-donation badges into the donor path (DonorSearch does this because it must fundraise); keep platform support separate from blood achievements.
- Do not rely on an external government portal for booking; DonorSearch cannot book slots and only "plans". Bedonor's centre portal should own slots and confirmations.
- Avoid a web-wrapper app; DonorSearch's native apps were abandoned and the team is moving to a Telegram web-app — do that from day one in Uzbekistan.
- Bonuses limited to big cities hurt loyalty; design the partner programme to be regional from the start or make it optional.

Uzbekistan adaptations
- Identity: use OneID/MyID/PINFL at registration so donations can be matched to the person without certificate photos; let centres confirm donations against PINFL.
- Channels: Telegram bot/web-app for notifications, request broadcasts by group and city, reminders and claims; SMS to +998 as fallback; phone-call code verification as DonorSearch does.
- Languages: Uzbek Latin and Cyrillic, Russian, English for all UI copy and badge names.
- Map Russian legal concepts (Honorary Donor thresholds, 5%-of-minimum-wage meal compensation, two days off, Order 1166n deferrals) to Uzbek rules; keep the "paid vs free" flag because paid donations may not count toward honorary titles.
- Replacement donation is routine in Uzbek hospitals: let hospitals (not only NGOs) author requests, let relatives respond "for patient X", and let the centre mark a response as fulfilled.

## 5. Sources

1. https://donorsearch.org/ — home: navigation, sections, meta copy.
2. https://api2.donorsearch.org/api/schema/ — OpenAPI schema (209 models, enums, statuses, filters).
3. https://api2.donorsearch.org/api/ (address_needs, needs, blood_stations, events, organizations, collective_donations, collects, bonuses, achievements, users_top, users_count, waiting_donor, events_categories, organizations-type, countries) — live data, counts and field values.
4. https://donorsearch.org/recipient/1687/ — real recipient card (granulocytes, B− child, Blokhin centre).
5. https://donorsearch.org/helpme/ — "Find a donor" page copy (replacement donation explanation).
6. https://donorsearch.org/bloodstations/ and /bloodstations/658/ — directory filters and a centre page (St Petersburg city station).
7. https://donorsearch.org/top/ — Top-100 rating UI strings and filters.
8. https://donorsearch.org/souvenir/ — souvenir rules (pins 20/30/75/100/150, bracelet, once per year).
9. https://donorsearch.org/crowdboard/ — feature voting board with statuses and backlog items.
10. https://donorsearch.org/events/1363/ and https://unity.donorsearch.org/events/449 — event pages (slots, requirements, categories).
11. https://unity.donorsearch.org/ and /organizations/532 — Unity organiser service description and organisation page.
12. https://journal.donorsearch.org/virtualnye-bejdzhi-donorseach-obzor/ — full badge catalogue with conditions.
13. https://www.gamification-now.ru/cases/donorsearch-virtualnye-beydzhi-kak-sposob-motivacii-pooshchreniya-i-razvitiya-donorstva — gamification case with 2024 metrics.
14. https://journal.donorsearch.org/zachem-vam-donorsearch-10-zaprosov-donorov-kotorye-reshaet-nash-it-servis/ — 10 donor needs the service solves (calendar, reminders, badges, souvenirs).
15. https://journal.donorsearch.org/kak_dobavit_donaciy/ — how to add a donation (form fields, 8 MB, 7-day moderation, form 448-05/у).
16. https://journal.donorsearch.org/obnovlenie_kabineta/ and https://journal.donorsearch.org/vstrechajte-obnovlennyj-donorsearch-org/ — personal-account update and 2017 relaunch roadmap.
17. https://journal.donorsearch.org/sovmestnaya-donacziya-na-donorsearch-lichnyj-opyt/ — joint donation flow.
18. https://journal.donorsearch.org/kak-donorsearch-pomogaet-stat-regulyarnym-donorom/ and https://journal.donorsearch.org/kak-vybrat-den-dlya-donaczii-esli-vsyo-vremya-nekogda/ — planning, reminders, Gosuslugi booking.
19. https://journal.donorsearch.org/intervaly_mezhdy_donaciami/ and https://journal.donorsearch.org/obzor-prikaza-1166n/ — intervals and contraindications (Order 1166n).
20. https://journal.donorsearch.org/kak-podgotovitsya-k-pervoj-donaczii/ and https://infografika.donorsearch.org/ — first-donation guide and eligibility numbers.
21. https://journal.donorsearch.org/pochyotnyj-donor-s-platnymi-donacziyami/ and https://journal.donorsearch.org/kakie-lgoty-poluchayut-pochetnye-donor/ — honorary-donor rules and benefits.
22. https://journal.donorsearch.org/human-blood-fenotype/ — phenotype and Kell explanation.
23. https://journal.donorsearch.org/6-sposobov-byt-ambassadorom-donorsearch/ and https://journal.donorsearch.org/kak-vovlekat-lyudej-v-donorstvo-opyt-pobeditelej-referalnoj-programmy-donorsearch/ — ambassador and referral programmes with 2025 results.
24. https://journal.donorsearch.org/donorsearch-vozobnovlyaet-rabotu-servisa-po-poisku-donorov-krovi/ — relaunch of donor search with AdVita.
25. https://journal.donorsearch.org/ruslan-shekurov-i-proekt-donorsearch/ and https://habr.com/ru/post/418137/ — history, funding, Blood Service API refusal.
26. https://journal.donorsearch.org/chto-vy-dumaete-o-donorsearch/ — 2024 user survey (CSI, NPS, requested features).
27. https://journal.donorsearch.org/modilnoe_prilojenie_donorsearch/, https://asi.org.ru/news/2018/07/31/donors-bonusy/, https://www.rustore.ru/catalog/app/org.donorsearch — mobile app and 2018 bonus tiers.
28. https://partnership.donorsearch.org/ (+ /business-hr/, /gratitude/) — partner programme, 180-day rule, corporate cabinet, logistics partners.
29. https://blog.cardsmobile.ru/donorsearch-o-partnerstve-s-koshelkom and https://www.sostav.ru/publication/kak-populyarizirovat-bezvozmezdnoe-donorstvo-kejs-prilozheniya-koshel-k-i-donorsearch-54112.html — Кошелёк card case and demographics.
30. https://www.techinsider.ru/science/1736513-karta-centrov-napominaniya-i-lichnaya-istoriya-donacii-kak-cifrovye-servisy-pomogayut-donoram/ — digital services overview.
31. https://www.miloserdie.ru/article/piar-i-donory/ — 2017 metrics and recipient-card "smart mailing".
32. https://spb.te-st.org/2012/04/30/donorsearch/ and https://te-st.org/2014/06/20/donorsearch-widgets/ — early VK app and widgets/API.
33. https://asi.org.ru/ngoprofile/donor-syorch/ and https://tenchat.ru/DonorSearch — organisation profile, budget, awards.
34. https://podari-zhizn.ru/ru/publications/donorskie-svetofory-chto-eto-takoe-i-zachem and yadonor.ru search results — traffic-light semantics.
35. https://covid.donorsearch.org/ — COVID free-taxi special project.
