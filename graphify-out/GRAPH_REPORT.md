# Graph Report - bedonor  (2026-11-15)

## Corpus Check
- Large corpus: 537 files · ~10,037,053 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 1733 nodes · 2550 edges · 148 communities (114 shown, 34 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Lifecycle State Machines
- Glossary and Roles
- Referral and Team Admin
- Domain Entity Base
- Auth and Bot Flows
- Backend Package Manifest
- Telegram Bot Onboarding
- Eligibility Domain Rules
- User Use Cases
- Docker Compose Setup
- User Aggregate
- Gamification and Growth
- Value Object Base
- TypeScript Config
- Post-Visit Aftercare
- Unit of Work and DB
- Donor Status Tiers
- Centre Onboarding Approval
- REST Controllers
- App Config and Env
- Appointment Booking
- Blood Product Catalogue
- Donor Outreach
- Runtime Dependencies
- Anti-Scam Safeguards
- Request Moderation
- Donor Record Privacy
- Honorary Award Ceremonies
- Stock Expiry and Discard
- Aggregate Domain Events
- Events and Donor 360
- Exception Filter
- NPM Scripts
- Eligibility Wizard
- Urgent Appeals and Capacity
- DTO Validation
- Localization
- Typing Events and Claims
- Centre Registry
- Centre Public Page
- Stock Figures and Targets
- Need Level Publishing
- ESLint Config
- Notification Core
- Centre Reception Hours
- Planned Arrivals Monitor
- Verified Donation Ledger
- Public Request Page
- Research Reports
- Reliability Scoring
- Regular Donor Status
- Sites and Mobile Units
- Mobile Session Planning
- Role Permission Matrix
- Administrative Geography
- Consent Management
- Report and Block
- Donation Documents
- Community 58
- Community 59
- Community 60
- Community 61
- Community 62
- Community 63
- Community 64
- Community 65
- Community 66
- Community 67
- Community 68
- Community 69
- Community 70
- Community 71
- Community 72
- Community 73
- Community 74
- Community 75
- Community 76
- Community 77
- Community 78
- Community 79
- Community 80
- Community 81
- Community 82
- Community 83
- Community 84
- Community 85
- Community 86
- Community 87
- Community 88
- Community 89
- Community 90
- Community 91
- Community 92
- Community 93
- Community 94
- Community 95
- Community 96
- Community 97
- Community 98
- Community 99
- Community 100
- Community 101
- Community 102
- Community 103
- Community 104
- Community 105
- Community 106
- Community 107
- Community 108
- Community 109
- Community 110
- Community 111
- Community 112
- Community 113
- Community 114
- Community 115
- Community 117
- Community 118
- Community 119
- Community 120
- Community 121
- Community 122
- Community 123
- Community 124
- Community 125
- Community 126
- Community 127
- Community 128
- Community 129
- Community 130
- Community 131
- Community 132
- Community 133
- Community 134
- Community 135
- Community 136
- Community 137
- Community 138
- Community 139
- Community 140
- Community 141
- Community 142
- Community 143
- Community 144
- Community 145
- Community 146
- Community 147

## God Nodes (most connected - your core abstractions)
1. `Bedonor lifecycles: canonical state machines (02-lifecycles.md)` - 40 edges
2. `Identifier` - 30 edges
3. `User` - 28 edges
4. `STK-04 Expiry and shelf-life clocks` - 25 edges
5. `DNR-09 Staff donor record (360 view), flags and contact log` - 23 edges
6. `MOD-01 Request moderation: approve, reject, transfer` - 22 edges
7. `OUT-01 Centre outreach composer` - 22 edges
8. `compilerOptions` - 21 edges
9. `OUT-03 Urgent appeals and shortage alerts` - 21 edges
10. `STK-02 Need level publishing (traffic light)` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Identical final page for every unhappy ending` --semantically_similar_to--> `Permanent page addresses, slugs and redirects`  [INFERRED] [semantically similar]
  docs/prd/02-donor-and-recipient-portal/02-REQ-blood-requests-recipient-side/REQ-04-public-request-page-and-sharing.md → docs/prd/01-platform/08-PUB-public-pages-and-search/PUB-03-public-centre-and-city-pages.md
- `Four eyes safeguard` --semantically_similar_to--> `Interface string catalogue`  [INFERRED] [semantically similar]
  docs/prd/01-platform/01-ACC-accounts-identity-and-access/ACC-07-role-model-and-permission-matrix.md → docs/prd/01-platform/05-LOC-localization-and-multiscript-data/LOC-01-multilingual-interface-and-language-switching.md
- `Blood group conflict opened silently` --semantically_similar_to--> `Protected reason (deferral, illness, pregnancy never counts)`  [INFERRED] [semantically similar]
  docs/prd/02-donor-and-recipient-portal/01-DPR-donor-profile-and-home/DPR-01-donor-profile-and-medical-attributes.md → docs/prd/01-platform/07-SAF-trust-safety-and-abuse-prevention/SAF-04-reliability-scoring-and-sanction-ladder.md
- `Honour lists (faxriy_title, period_top, milestone)` --semantically_similar_to--> `First disclosure via DPR-05 reveal`  [INFERRED] [semantically similar]
  docs/prd/01-platform/08-PUB-public-pages-and-search/PUB-09-public-statistics-and-feature-voting.md → docs/prd/02-donor-and-recipient-portal/01-DPR-donor-profile-and-home/DPR-01-donor-profile-and-medical-attributes.md
- `Donor-visible reading excludes untold deferrals` --semantically_similar_to--> `Deferred-attendance document is health data`  [INFERRED] [semantically similar]
  docs/prd/02-donor-and-recipient-portal/01-DPR-donor-profile-and-home/DPR-02-status-driven-home-dashboard.md → docs/prd/02-donor-and-recipient-portal/01-DPR-donor-profile-and-home/DPR-06-benefits-and-legal-documents.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared PRD authoring conventions (sensitivity, channel matrix, degraded mode, legal citation, reference, wording rules)** — docs_foundations_00_glossary_and_roles_message_sensitivity_classes, docs_foundations_00_glossary_and_roles_channel_matrix, docs_foundations_00_glossary_and_roles_degraded_connection_paper_fallback, docs_foundations_00_glossary_and_roles_legal_citation_rules, docs_foundations_00_glossary_and_roles_reference_rules, docs_foundations_00_glossary_and_roles_wording_rules [EXTRACTED 1.00]
- **Role-based access model (role catalogue, permission matrix, segregation of duties, identity levels)** — docs_foundations_00_glossary_and_roles_role_catalogue, docs_foundations_00_glossary_and_roles_permission_matrix, docs_foundations_00_glossary_and_roles_segregation_of_duties, docs_foundations_00_glossary_and_roles_accounts_and_identity [EXTRACTED 1.00]
- **Bedonor portal structure (DON, BCP, ADM and shared PLT)** — docs_readme_donor_recipient_portal, docs_readme_blood_center_portal, docs_readme_admin_portal, docs_readme_platform_plt [EXTRACTED 1.00]
- **Deferral catalogue: temporary, permanent codes and confidentiality classes** — docs_foundations_01_domain_rules_temporary_deferrals, docs_foundations_01_domain_rules_permanent_deferrals, docs_foundations_01_domain_rules_confidentiality_classes [EXTRACTED 1.00]
- **Recognition rules: regular donor, Faxriy donor and ledger counting matrix** — docs_foundations_01_domain_rules_regular_donor, docs_foundations_01_domain_rules_faxriy_donor, docs_foundations_01_domain_rules_recognition_counting [EXTRACTED 1.00]
- **ACC-01 OTP login flow: code service, delivery cascade, account routing** — docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_01_phone_first_registration_and_otp_login_otp_service, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_01_phone_first_registration_and_otp_login_delivery_cascade, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_01_phone_first_registration_and_otp_login_one_account_per_number [EXTRACTED 1.00]
- **Maker-checker change control pattern** — docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_07_role_model_and_permission_matrix_four_eyes_safeguard, docs_prd_01_platform_02_shd_shared_domain_objects_and_reference_data_shd_01_administrative_geography_model_geography_config_change_maker_and_checker, docs_prd_01_platform_05_loc_localization_and_multiscript_data_loc_01_multilingual_interface_and_language_switching_interface_string_catalogue, docs_prd_01_platform_05_loc_localization_and_multiscript_data_loc_02_transliteration_dual_script_personal_data_and_content_script_transliteration_test_set [INFERRED 0.85]
- **Request ending withdraws pending messages and closes relays** — docs_prd_01_platform_02_shd_shared_domain_objects_and_reference_data_shd_04_blood_request_lifecycle_compassionate_closure, docs_prd_01_platform_04_ntf_notifications_and_messaging_ntf_01_notification_core_and_delivery_channels_re_check_before_every_attempt, docs_prd_01_platform_07_saf_trust_safety_and_abuse_prevention_saf_01_anti_scam_safeguards_and_contact_masking_relay_thread_closing_rules [INFERRED 0.85]
- **Health data kept off message bodies and gated by consent** — docs_prd_01_platform_06_prv_privacy_consent_and_audit_prv_01_consent_management_for_personal_and_health_data_health_data_consent, docs_prd_01_platform_04_ntf_notifications_and_messaging_ntf_01_notification_core_and_delivery_channels_health_class_neutral_notice, docs_prd_01_platform_02_shd_shared_domain_objects_and_reference_data_shd_03_blood_group_donation_type_and_product_catalogue_blood_group_value_sets_and_synonyms [INFERRED 0.75]
- **Health-class content kept neutral and behind step-up** — docs_prd_02_donor_and_recipient_portal_01_dpr_donor_profile_and_home_dpr_01_donor_profile_and_medical_attributes_group_conflict, docs_prd_02_donor_and_recipient_portal_01_dpr_donor_profile_and_home_dpr_02_status_driven_home_dashboard_health_step_up, docs_prd_02_donor_and_recipient_portal_01_dpr_donor_profile_and_home_dpr_03_digital_donor_card_with_qr_group_on_card, docs_prd_02_donor_and_recipient_portal_01_dpr_donor_profile_and_home_dpr_06_benefits_and_legal_documents_deferred_attendance_document, docs_prd_01_platform_07_saf_trust_safety_and_abuse_prevention_saf_04_reliability_scoring_and_sanction_ladder_protected_reason [INFERRED 0.75]
- **Public page frame: addresses, footer and indexing** — docs_prd_01_platform_08_pub_public_pages_and_search_pub_01_public_landing_and_information_architecture_path_registry, docs_prd_01_platform_08_pub_public_pages_and_search_pub_01_public_landing_and_information_architecture_shared_footer, docs_prd_01_platform_08_pub_public_pages_and_search_pub_03_public_centre_and_city_pages_page_addresses, docs_prd_01_platform_08_pub_public_pages_and_search_pub_01_public_landing_and_information_architecture_never_indexed [INFERRED 0.75]
- **Blood request surface: creation, card and sharing** — docs_prd_02_donor_and_recipient_portal_02_req_blood_requests_recipient_side_req_01_blood_request_creation_submission_pending_moderation, docs_prd_02_donor_and_recipient_portal_02_req_blood_requests_recipient_side_req_04_public_request_page_and_sharing_public_request_card, docs_prd_02_donor_and_recipient_portal_02_req_blood_requests_recipient_side_req_04_public_request_page_and_sharing_state_rendering, docs_prd_01_platform_08_pub_public_pages_and_search_pub_01_public_landing_and_information_architecture_open_requests_widget [INFERRED 0.75]
- **Venue page content computed from ONB, SCH, STK and CFG sources** — docs_prd_02_donor_and_recipient_portal_04_apt_appointments_walk_in_intent_and_preparation_apt_01_venue_finder_and_venue_pages_venue_page, docs_prd_02_donor_and_recipient_portal_04_apt_appointments_walk_in_intent_and_preparation_apt_01_venue_finder_and_venue_pages_open_status, docs_prd_02_donor_and_recipient_portal_04_apt_appointments_walk_in_intent_and_preparation_apt_01_venue_finder_and_venue_pages_need_block, docs_prd_02_donor_and_recipient_portal_04_apt_appointments_walk_in_intent_and_preparation_apt_01_venue_finder_and_venue_pages_walk_in_policy_action [INFERRED 0.75]
- **Self-deferral save, effects, removal and end** — docs_prd_02_donor_and_recipient_portal_05_elg_eligibility_and_donor_safety_elg_01_eligibility_self_check_wizard_self_deferral, docs_prd_02_donor_and_recipient_portal_05_elg_eligibility_and_donor_safety_elg_01_eligibility_self_check_wizard_recheck_prompt, docs_prd_02_donor_and_recipient_portal_05_elg_eligibility_and_donor_safety_elg_01_eligibility_self_check_wizard_consent_switch, docs_prd_02_donor_and_recipient_portal_05_elg_eligibility_and_donor_safety_elg_01_eligibility_self_check_wizard_untold_deferral_hidden [INFERRED 0.75]
- **LCY-02 message family (reminder, eligible again, interval end, correction)** — docs_prd_02_donor_and_recipient_portal_06_lcy_donor_lifecycle_and_retention_lcy_02_deferral_status_re_eligibility_and_interval_end_notices_deferral_end_reminder, docs_prd_02_donor_and_recipient_portal_06_lcy_donor_lifecycle_and_retention_lcy_02_deferral_status_re_eligibility_and_interval_end_notices_eligible_again_notice, docs_prd_02_donor_and_recipient_portal_06_lcy_donor_lifecycle_and_retention_lcy_02_deferral_status_re_eligibility_and_interval_end_notices_interval_end_notice, docs_prd_02_donor_and_recipient_portal_06_lcy_donor_lifecycle_and_retention_lcy_02_deferral_status_re_eligibility_and_interval_end_notices_correction_notice [EXTRACTED 1.00]
- **No plan dropped silently: impact check, keep or hand to SCH-04** — docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_02_centre_profile_and_public_page_management_hours_change_plan_check, docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_03_sites_branches_and_mobile_units_temporary_closure, docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_05_centre_settings_and_operational_policies_policy_changes_keep_plans, docs_prd_03_blood_center_portal_02_sch_scheduling_and_capacity_sch_01_slot_templates_capacity_modes_and_pools_impact_of_changes, docs_prd_03_blood_center_portal_02_sch_scheduling_and_capacity_sch_05_mobile_session_and_community_venue_planning_session_changes_after_publication [EXTRACTED 1.00]
- **Onboarding checklist items computed from owner features** — docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_01_blood_centre_onboarding_and_verification_onboarding_checklist, docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_02_centre_profile_and_public_page_management_completeness_cl4, docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_03_sites_branches_and_mobile_units_site_activation_checks, docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_05_centre_settings_and_operational_policies_settings_confirmation_cl6, docs_prd_03_blood_center_portal_01_onb_centre_onboarding_profile_and_staff_channels_onb_04_centre_staff_and_roles_site_coverage_checks, docs_prd_03_blood_center_portal_02_sch_scheduling_and_capacity_sch_01_slot_templates_capacity_modes_and_pools_capacity_readiness [EXTRACTED 1.00]
- **Channel actions gated by phone-binding state** — docs_prd_02_donor_and_recipient_portal_09_bot_telegram_bot_and_low_tech_channels_bot_01_telegram_bot_onboarding_and_linking_binding_check_linked_chat, docs_prd_02_donor_and_recipient_portal_09_bot_telegram_bot_and_low_tech_channels_bot_02_bot_notifications_with_quick_actions_number_binding_gate, docs_prd_02_donor_and_recipient_portal_09_bot_telegram_bot_and_low_tech_channels_bot_06_sms_and_ussd_low_tech_access_access_table_by_binding [INFERRED 0.85]
- **Stock count to need level to outreach/shortage pipeline** — docs_prd_03_blood_center_portal_07_stk_stock_and_needs_stk_01_stock_levels_by_group_and_component_stock_update, docs_prd_03_blood_center_portal_07_stk_stock_and_needs_stk_02_need_level_publishing_traffic_light_derived_level, docs_prd_03_blood_center_portal_07_stk_stock_and_needs_stk_02_need_level_publishing_traffic_light_critical_task, docs_prd_03_blood_center_portal_06_out_donor_outreach_appeals_and_recall_out_01_centre_outreach_composer_composer, docs_prd_03_blood_center_portal_06_out_donor_outreach_appeals_and_recall_out_03_urgent_appeals_and_shortage_alerts_shortage_declaration [INFERRED 0.85]
- **Second-person gating of live moderation and outbound messaging** — docs_prd_03_blood_center_portal_03_mod_request_moderation_and_replacement_cases_mod_01_request_moderation_approve_reject_transfer_approve_decision, docs_prd_03_blood_center_portal_06_out_donor_outreach_appeals_and_recall_out_01_centre_outreach_composer_approval_rule, docs_prd_03_blood_center_portal_06_out_donor_outreach_appeals_and_recall_out_03_urgent_appeals_and_shortage_alerts_second_person_approval [INFERRED 0.75]
- **Flags and conditions that suppress donor contact** — docs_prd_03_blood_center_portal_04_dnr_donor_record_intake_and_donation_recording_dnr_09_staff_donor_record_360_view_flags_and_contact_log_do_not_contact, docs_prd_03_blood_center_portal_04_dnr_donor_record_intake_and_donation_recording_dnr_09_staff_donor_record_360_view_flags_and_contact_log_death_report, docs_prd_03_blood_center_portal_06_out_donor_outreach_appeals_and_recall_out_01_centre_outreach_composer_audience_conditions, docs_prd_03_blood_center_portal_06_out_donor_outreach_appeals_and_recall_out_03_urgent_appeals_and_shortage_alerts_audience_rules [INFERRED 0.85]
- **Admin configuration editors sharing the config_change maker-checker machine** — docs_prd_04_admin_portal_03_cfg_rules_and_platform_configuration_cfg_01_rule_profile_editor_and_simulation, docs_prd_04_admin_portal_03_cfg_rules_and_platform_configuration_cfg_02_deferral_catalogue_and_questionnaire_editor, docs_prd_04_admin_portal_03_cfg_rules_and_platform_configuration_cfg_03_reference_data_and_legal_constants, docs_prd_04_admin_portal_03_cfg_rules_and_platform_configuration_cfg_05_notification_templates_and_channel_settings, docs_prd_04_admin_portal_03_cfg_rules_and_platform_configuration_cfg_07_operational_reason_code_catalogues, docs_prd_04_admin_portal_04_gma_gamification_administration_and_recognition_ops_gma_01_badge_and_achievement_definitions [EXTRACTED 1.00]
- **Identity merge lifecycle: evidence, survivor, dispute window, execution, reversal** — docs_prd_04_admin_portal_02_usr_user_administration_and_support_usr_02_identity_review_and_duplicate_merge_merge_evidence, docs_prd_04_admin_portal_02_usr_user_administration_and_support_usr_02_identity_review_and_duplicate_merge_survivor_selection, docs_prd_04_admin_portal_02_usr_user_administration_and_support_usr_02_identity_review_and_duplicate_merge_dispute_window, docs_prd_04_admin_portal_02_usr_user_administration_and_support_usr_02_identity_review_and_duplicate_merge_merge_execution, docs_prd_04_admin_portal_02_usr_user_administration_and_support_usr_02_identity_review_and_duplicate_merge_merge_reversal [EXTRACTED 1.00]
- **Points, souvenir order, item stock and transport budget flow** — docs_prd_04_admin_portal_04_gma_gamification_administration_and_recognition_ops_gma_05_partner_offers_points_and_souvenir_catalogue_points_credit, docs_prd_04_admin_portal_04_gma_gamification_administration_and_recognition_ops_gma_05_partner_offers_points_and_souvenir_catalogue_souvenir_order, docs_prd_04_admin_portal_04_gma_gamification_administration_and_recognition_ops_gma_05_partner_offers_points_and_souvenir_catalogue_item_stock, docs_prd_04_admin_portal_04_gma_gamification_administration_and_recognition_ops_gma_05_partner_offers_points_and_souvenir_catalogue_transport_budget [EXTRACTED 0.95]
- **Maker-checker (four-eyes) approval pattern across admin features** — docs_prd_04_admin_portal_05_cnt_content_and_communications_cnt_03_campaign_calendar_and_national_alerts_national_alert, docs_prd_04_admin_portal_07_pra_privacy_and_compliance_administration_pra_01_consent_texts_terms_and_privacy_notices_management_legal_text_keys, docs_prd_04_admin_portal_09_ops_operations_integrations_and_audit_ops_01_audit_log_viewer_and_compliance_reports_export_second_approver, docs_prd_04_admin_portal_04_gma_gamification_administration_and_recognition_ops_gma_08_donation_evidence_verification_platform_queue_second_approval [INFERRED 0.85]
- **Channel and integration outage detection, failover and out-of-band alerting** — docs_prd_04_admin_portal_09_ops_operations_integrations_and_audit_ops_02_notification_delivery_monitoring_channel_health, docs_prd_04_admin_portal_09_ops_operations_integrations_and_audit_ops_03_integration_management_sms_routing_order, docs_prd_04_admin_portal_09_ops_operations_integrations_and_audit_ops_03_integration_management_map_failover [EXTRACTED 1.00]
- **Public communications surface family (banner slot, calendar, knowledge base)** — docs_prd_04_admin_portal_05_cnt_content_and_communications_cnt_01_knowledge_base_and_public_content_cms, docs_prd_04_admin_portal_05_cnt_content_and_communications_cnt_02_banners_announcements_and_home_curation, docs_prd_04_admin_portal_05_cnt_content_and_communications_cnt_03_campaign_calendar_and_national_alerts [EXTRACTED 1.00]
- **Replacement donation request flow** — docs_research_00_feature_inventory_request_lifecycle, docs_research_00_feature_inventory_centre_moderation_gate, docs_research_00_feature_inventory_replacement_case, docs_research_uzbekistan_context_replacement_donation [INFERRED 0.85]
- **Recognition mechanics built on the verified ledger** — docs_research_00_feature_inventory_ledger, docs_research_gamification_tiers, docs_research_gamification_badges, docs_research_gamification_leaderboards, docs_research_gamification_honorary_tracking [INFERRED 0.85]
- **Stock traffic-light and need signalling pattern** — docs_research_donorsearch_traffic_light, docs_research_nhs_give_blood_stock_alert_levels, docs_research_medical_rules_stock_traffic_light_belarus, docs_research_center_operations_stock_days_alerts, docs_research_national_services_supply_signalling [INFERRED 0.85]
- **Derived recognition machines reading counted donations** — docs_foundations_02_lifecycles_counting_rules, docs_foundations_02_lifecycles_tier, docs_foundations_02_lifecycles_badge_award, docs_foundations_02_lifecycles_regular_donor_status, docs_foundations_02_lifecycles_faxriy_progress, docs_foundations_02_lifecycles_leaderboard_period [EXTRACTED 0.95]
- **Visit-to-ledger chain: pledge, appointment, attendance, donation** — docs_foundations_02_lifecycles_pledge, docs_foundations_02_lifecycles_appointment, docs_foundations_02_lifecycles_walk_in_intent, docs_foundations_02_lifecycles_attendance, docs_foundations_02_lifecycles_donation [EXTRACTED 0.95]
- **Account and its sub-lifecycles and gates** — docs_foundations_02_lifecycles_account, docs_foundations_02_lifecycles_phone_verification, docs_foundations_02_lifecycles_telegram_link, docs_foundations_02_lifecycles_identity_level, docs_foundations_02_lifecycles_role_assignment [EXTRACTED 0.90]
- **Account access state machines (telegram_link, phone_verification, identity_level)** — docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_02_telegram_link_machine, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_05_phone_verification_machine, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_03_identity_level_machine [INFERRED 0.85]
- **Number reissue defence flow** — docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_05_dormant_number_protection, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_05_marked_foreign, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_05_knowledge_check, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_02_broken_link_restore [INFERRED 0.85]
- **Identity collision to review flow** — docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_03_one_person_one_account, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_03_collision_review, docs_prd_01_platform_01_acc_accounts_identity_and_access_acc_03_desk_recording, usr_02 [INFERRED 0.85]

## Communities (148 total, 34 thin omitted)

### Community 0 - "Lifecycle State Machines"
Cohesion: 0.08
Nodes (61): Bedonor lifecycles: canonical state machines (02-lifecycles.md), account machine (ACC-01), Account cascades: suspension, ban, deletion, death, merge, adverse_reaction machine (DNR-05), Anti-gaming review (GMA-03, GMA-08), appeal machine (against a decision), appointment machine (APT-02), attendance machine (DNR-04) (+53 more)

### Community 1 - "Glossary and Roles"
Cohesion: 0.06
Nodes (58): Bedonor glossary, personas, roles and conventions (foundation doc 00), Accounts, identity levels and access (PINFL, OneID, MyID), Blood centre, facility types and capability policy, Blood request, Channel matrix for DON PRDs (web, bot, mini app, SMS, desk), Confidentiality class of a deferral reason (A/B/C), Contact budget, quiet hours and broadcast, Degraded connection and paper fallback for BCP PRDs (DP-1..DP-10) (+50 more)

### Community 2 - "Referral and Team Admin"
Cohesion: 0.05
Nodes (50): GMA-07 Referral, team and league administration, Integrity review, disqualification and appeal (single GMA-03 queue), prize_award machine (proposed lifecycle), Referral contest (leaderboard_period, non-cash capped prizes), Team merge and reversal, Team verification and protected names, GMA-08 Donation evidence verification (platform queue), Cross-account detection and pair review (+42 more)

### Community 3 - "Domain Entity Base"
Cohesion: 0.09
Nodes (17): Entity, EntityFactory, CreateWidgetInput, StubIdentifierFactory, Widget, WidgetFactory, WidgetFields, makeId() (+9 more)

### Community 4 - "Auth and Bot Flows"
Cohesion: 0.06
Nodes (42): ACC-01 (registration, codes, sessions), ACC-04 OneID/MyID state verification (V1), ACC-07 access decisions and tiers, ACC-08 staff invitations and role assignment, BOT-01 donor bot dialogue, BOT-04 mini app launch, DNR-01 desk lookup and check-in, Broken link, restore and clean-up (+34 more)

### Community 5 - "Backend Package Manifest"
Cohesion: 0.06
Nodes (44): author, description, devDependencies, eslint@^9.39.4, eslint-import-resolver-typescript@^4.4.4, husky@^9.1.7, lint-staged@^15.5.2, @nestjs/cli@^11.0.0 (+36 more)

### Community 6 - "Telegram Bot Onboarding"
Cohesion: 0.06
Nodes (40): Age gate on the donor path (legal hard stop), Binding check on a linked chat (dormant, marked_foreign, detached), BOT-01 Telegram bot onboarding and linking, In-chat registration (language, number, code, purpose, consent, questions), Linking an existing account (contact, code, web token), "This number is new to me" new-holder declaration, One official donor bot, private chats only, Own-contact check and proof of the number (+32 more)

### Community 7 - "Eligibility Domain Rules"
Cohesion: 0.06
Nodes (41): Domain rules: Uzbekistan default rule profile, Confirmation register CNF-01..CNF-65, Eligibility thresholds (age, weight, Hb, vitals, clearances), Faxriy (honorary) donor rules (40 whole blood / 60 component), Plasma quarantine and recall, What counts toward each recognition status (ledger matrix), Regular donor status and family entitlement (3 in 12 months), RU-1166n Russian MoH Order 1166n (reference values) (+33 more)

### Community 8 - "User Use Cases"
Cohesion: 0.20
Nodes (13): CreateUserInput, CreateUserUseCase, DeleteUserUseCase, GetUserUseCase, UpdateUserInput, UpdateUserUseCase, UserFields, UserRepository (+5 more)

### Community 9 - "Docker Compose Setup"
Cohesion: 0.07
Nodes (26): build, depends_on, environment, ports, postgres, DATABASE_URL, NODE_ENV, PORT (+18 more)

### Community 10 - "User Aggregate"
Cohesion: 0.13
Nodes (5): User, UserPersistenceModel, UsersPrismaRepository, createMockUser(), UserMapper

### Community 11 - "Gamification and Growth"
Cohesion: 0.10
Nodes (21): GAM-02 Donor status tiers, GAM-04 Milestone awards and physical recognition, GAM-06 Faxriy donor progress tracker, GAM-07 Regular donor status and family entitlement, Anti-fraud: shared-device signal, velocity hold, review queue, GRW-01 Referral programme, Late code entry for new accounts, Account cascades for referrals (+13 more)

### Community 12 - "Value Object Base"
Cohesion: 0.08
Nodes (11): Label, Money, MoneyFields, Name, NameFields, PricedItem, PricedItemFields, TagSet (+3 more)

### Community 13 - "TypeScript Config"
Cohesion: 0.08
Nodes (23): compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, experimentalDecorators, forceConsistentCasingInFileNames, incremental (+15 more)

### Community 14 - "Post-Visit Aftercare"
Cohesion: 0.10
Nodes (20): Day-3 reaction check How are you after your donation, Emergency number shown first, LCY-01 Post-visit thank-you, aftercare and reaction check, One thank-you and one check per attendance, Problem report becomes physician Task and medical contact-log entry, Thank-you with first-day aftercare and next date, V1 handover to ELG-04, DNR-05, DEF-07, Correction notice after a deferral cancelled in error (+12 more)

### Community 15 - "Unit of Work and DB"
Cohesion: 0.16
Nodes (6): UnitOfWork, UnitOfWorkFactory, PrismaService, PrismaUnitOfWorkFactory, PrismaUnitOfWork, @nestjs/common

### Community 16 - "Donor Status Tiers"
Cohesion: 0.10
Nodes (19): Public tier computed without records under anti-gaming review, Optional thresholds by sex (off at launch), Holds: only corrections and merges lower a tier, Nine-tier ladder from prospective to legendary, Ladder versions effective at 00:00 never retroactive, Tier-up message (one recognition message per ledger event), What counts list (counted or one reason), Seeded award ladder 10 to 200 donations (+11 more)

### Community 17 - "Centre Onboarding Approval"
Cohesion: 0.09
Nodes (21): Approval preconditions and independent verification call, Centre application with draft, submit, signatory, Verification decision clock in working days, Duplicate facility detection on application, Legacy registry flag and stance, ONB-01 Blood centre onboarding and verification, Authorised signatory acceptance of agreements, Stale onboarding tasks (+13 more)

### Community 18 - "REST Controllers"
Cohesion: 0.15
Nodes (3): UserController, UserPresenter, UserResponse

### Community 19 - "App Config and Env"
Cohesion: 0.10
Nodes (11): appConfig(), AppConfig, Environment, DEVELOPMENT, PRODUCTION, TEST, EnvironmentVariables, validate() (+3 more)

### Community 20 - "Appointment Booking"
Cohesion: 0.11
Nodes (21): APT-01 Venue finder and venue pages, Primary action by walk-in policy (walk_in_only, intent_and_walk_in, slots), appointment state machine (requested, booked, reminded, confirmed, cancelled, rescheduled), Approval-required type creates requested appointment, Booking confirmation message and calendar file, Booking flow (site, type, time, check, commit), Appointment snapshot stored at commit, Context codes (pledge visit, invitation, case code) (+13 more)

### Community 21 - "Blood Product Catalogue"
Cohesion: 0.11
Nodes (19): SHD-03 Blood group, donation-type and product catalogue, Compatible-group expansion, Donation type catalogue, Donation type offer check, Product catalogue and shelf life, Recognition family, Requestable components, Unit-to-donor conversion OD-08 (+11 more)

### Community 22 - "Donor Outreach"
Cohesion: 0.14
Nodes (21): Do-not-contact flag per centre (BR-24), Outreach card S7, Centre approval rule and loosening delay (BR-19, BR-20), Outreach approver designation and decisions (BR-21, BR-22), Frozen audience upper bound (BR-9), Automatic audience removal conditions (BR-8), Broadcast kinds: request call-up, group call-up, recall, information (BR-4), Outreach composer S2 (six steps) (+13 more)

### Community 23 - "Runtime Dependencies"
Cohesion: 0.10
Nodes (20): dependencies, class-transformer@^0.5.1, helmet@^8.1.0, @nestjs/common@^11.0.0, @nestjs/config@^4.0.0, @nestjs/core@^11.0.0, @nestjs/platform-express@^11.0.0, @nestjs/terminus@^11.0.0 (+12 more)

### Community 24 - "Anti-Scam Safeguards"
Cohesion: 0.12
Nodes (18): Mahalla suggestion review, Health consent withdrawal effects, SAF-01 Anti-scam safeguards and contact masking, Impersonation report handling, Masked contact relay, Official handles and verified mark, Pattern detectors, Relay message checks and holds (+10 more)

### Community 25 - "Request Moderation"
Cohesion: 0.13
Nodes (20): Appeals against moderation decisions (BR-27), Approve decision: pending_moderation to active (BR-18), Conflict declaration and No eligible colleague (BR-2), Duplicate and related request detection (BR-8), Escalated deciders on behalf of centre (BR-1), Moderation inbox (S1) and request view (S2), PII checklist against public preview (BR-12), MOD-01 Request moderation: approve, reject, transfer (+12 more)

### Community 26 - "Donor Record Privacy"
Cohesion: 0.15
Nodes (20): Cross-centre deferral visibility (BR-10), Needs interpreter flag (BR-25), Public figure and staff protection flag (BR-26), Suspected duplicate flag to USR-02 (BR-27), Unrelated opens by purpose prompt (BR-3, BR-7), Per-record results visible to medical roles only (BR-22), Shift-scoped desk volunteer assignment (BR-14), Today's list for desk volunteers (BR-15) (+12 more)

### Community 27 - "Honorary Award Ceremonies"
Cohesion: 0.13
Nodes (20): Related-centre relationship rule (BR-2), Escalation request and prompt (BR-32, BR-33), Authorised signatory submits (BR-23), Ceremonies with capacity, answers, marking (BR-9 to BR-15), Desk hand-over with identity check (BR-3, BR-4), Faxriy entries on award-day ceremony (BR-13), Award handling centre assignment (BR-1), Neutral holds on release (BR-5) (+12 more)

### Community 28 - "Stock Expiry and Discard"
Cohesion: 0.16
Nodes (19): Automatic discard after timer, staff confirm (BR-25, BR-26), Discard corrections, voids and finality (BR-27), Discard record with SHD-03 reason codes (BR-23), Expired, awaiting discard Task and reminder (BR-25), Expiry batch (batch mode), Daily staff-bot expiry summary (BR-33), Label expiry always wins over estimate (BR-6), Label recorded later (BR-20) (+11 more)

### Community 29 - "Aggregate Domain Events"
Cohesion: 0.18
Nodes (7): Aggregate, Customer, CustomerFields, makeCustomer(), makeId(), StubEvent, DomainEvent

### Community 30 - "Events and Donor 360"
Cohesion: 0.15
Nodes (18): Death report and verification (BR-21, BR-22), Staff donor record 360 view, Typing event (event type typing), Account and host cascades on sign-ups (BR-29), Volunteer-hours certificate (BR-27), Sign-up never reads donor status (BR-9), Hours proposal and approval, auto-approve (BR-18), No-shows never reliability events (BR-17) (+10 more)

### Community 31 - "Exception Filter"
Cohesion: 0.15
Nodes (8): reflect-metadata@^0.2.2, rxjs@^7.8.1, ErrorResponse, GlobalExceptionFilter, LoggingInterceptor, bootstrap(), reflect-metadata, rxjs

### Community 32 - "NPM Scripts"
Cohesion: 0.12
Nodes (17): scripts, build, lint, lint:fix, prepare, prisma:generate, prisma:migrate:deploy, prisma:migrate:dev (+9 more)

### Community 33 - "Eligibility Wizard"
Cohesion: 0.12
Nodes (12): Told centre deferral leads the result, Wording by confidentiality class A, B, C, For someone else runs as guest, Launch gate and CFG-06 flag after RBTC sign-off, Question set, catalogue and rule profile versions fixed at Start, Outcomes per type: age_limit, see_physician, not_before_date, eligible, Eligibility self-check (advisory L4), Medicine lookup (TD-04a, TD-04b, TS-07, TS-13) (+4 more)

### Community 34 - "Urgent Appeals and Capacity"
Cohesion: 0.14
Nodes (17): Broadcast lifecycle usage (draft to archived), Atomic activation commit (BR-17), Extra capacity proposals to SCH-01 (BR-11, BR-12), Correction after declared in error (BR-36), Need-level floor while declared (BR-19), Once per declaration and per overlap rule (BR-23), Outcome report (BR-37), OUT-03 Urgent appeals and shortage alerts (+9 more)

### Community 35 - "DTO Validation"
Cohesion: 0.12
Nodes (6): class-validator@^0.14.1, @nestjs/swagger@^11.0.0, CreateUserDto, UpdateUserDto, class-validator, @nestjs/swagger

### Community 36 - "Localization"
Cohesion: 0.14
Nodes (14): LOC-01 Multilingual interface and language switching, Fallback chain, Interface string catalogue, Language resolution and switching, Locales per surface, Revised alphabet display orthography, SMS letters setting, LOC-03 Multilingual content model (+6 more)

### Community 37 - "Typing Events and Claims"
Cohesion: 0.19
Nodes (16): Especially needed / also needed lists (BR-19), Identification by donor card scan and blind reading (BR-11), Claim by phone match or card code (BR-13, BR-14), Corrections, voids and kit-lot recall (BR-16, BR-17), Finalisation on Done triggers all effects (BR-9), Follow-up journey for prospective donors (BR-20), Typing funnel and conversion attribution (BR-21), No attendance, attribution or reliability from typing (BR-23) (+8 more)

### Community 38 - "Centre Registry"
Cohesion: 0.22
Nodes (16): Archiving with facility_status reason (BR-21), Duplicate matching by SHIF, INN, name (BR-7), Stable R-code never reused (BR-3), One registry entry per facility (BR-1), Facility type catalogue (BR-2), Four-eyes approvals for seed, leads, region changes (BR-24), Hand-over and locks during onboarding (BR-19, BR-20), Regional lead centre designation (BR-12) (+8 more)

### Community 39 - "Centre Public Page"
Cohesion: 0.14
Nodes (15): Dated centre notices, Contact rules: centre line vs personal number, Content checks and TRS-01 holds, Information updated and review-due tasks, Mobile-session notices before SCH-05, ONB-02 Centre profile and public page management, Consent of the holder before publishing a personal contact, Forwarded reports, removals and appeals (+7 more)

### Community 40 - "Stock Figures and Targets"
Cohesion: 0.21
Nodes (15): Target and progress counts, never public (BR-7, BR-27), Average daily issue per site, product, group (BR-7), Site stock baseline for onboarding CL-10 (BR-22), Stock buckets: untested, available, reserved, issued (BR-10), Corrections and voids in window (BR-19), Daily figures and stock days KPI (BR-24), Days of supply = available / average daily issue (BR-15), Stock file import, all or nothing (BR-20) (+7 more)

### Community 41 - "Need Level Publishing"
Cohesion: 0.21
Nodes (15): Freshness and stale flag (BR-14), Stock kept at another site (BR-6), Stock count reminders and Tasks (BR-23), Per-product, per-group bands in days of supply (BR-6), Derived level from stock and bands (BR-7, BR-8), Unknown instead of stale colour (BR-10, G2), Keep current levels one-tap action (BR-16), Level change history and audit (BR-24, BR-25) (+7 more)

### Community 42 - "ESLint Config"
Cohesion: 0.14
Nodes (12): importPlugin, tsParser, tsPlugin, unusedImports, eslint-plugin-import@^2.32.0, eslint-plugin-unused-imports@^4.4.1, @typescript-eslint/eslint-plugin@^8.58.0, @typescript-eslint/parser@^8.58.0 (+4 more)

### Community 43 - "Notification Core"
Cohesion: 0.14
Nodes (12): Access decision flow, Blood group value sets and synonyms, NTF-01 Notification core and delivery channels, Channel plan and fallback, Contact budget and quiet hours, Delivery log, Message deduplication, Notification message request (+4 more)

### Community 44 - "Centre Reception Hours"
Cohesion: 0.16
Nodes (14): Reception hours with last arrival and effective-from, Booking window and minimum lead time, Cancellation notice and late cancellation, Centre value proposal and physician approval, Public-holiday reception per site, Intake hours and donor texts, Moderation hours and SLA targets, Need profile for replacement donation (+6 more)

### Community 45 - "Planned Arrivals Monitor"
Cohesion: 0.14
Nodes (13): Daily intent cap and walk-in cap, Approval-required donation types, Arrival monitor, Moves and cancellations at the person's request, Day view of planned arrivals per site, "No record yet" plans for callers without an account, Staff no-show marking and corrections, Planned-arrivals printouts and contact sheet (+5 more)

### Community 46 - "Verified Donation Ledger"
Cohesion: 0.18
Nodes (14): GAM-06 Faxriy donor progress tracker, SHD-05 Verified donation ledger, Attendance outcome codes, Virtual badges with claim and pin, Joint donation with team badge, Manual certificate moderation (7 days), Referral and ambassador programme, Donor status tiers (0/1/5/10/20/60/100) (+6 more)

### Community 47 - "Public Request Page"
Cohesion: 0.18
Nodes (13): Open-requests widget, Open requests line, QR sheet generated on demand, Short link and centre_qr registration source, Venue code (M plus six look-alike-safe characters), Submission enters pending_moderation, never active, Identical final page for every unhappy ending, REQ-04 Public request page and sharing (+5 more)

### Community 48 - "Research Reports"
Cohesion: 0.41
Nodes (13): Bedonor feature inventory (226 features), Competitive research summary, American Red Cross research report, Blood centre operations research report, DonorSearch research report, Drives, events and organisations research report, Gamification and retention research report, Matching platforms research report (+5 more)

### Community 49 - "Reliability Scoring"
Cohesion: 0.18
Nodes (12): Amnesty and disruption exemption, Conduct track findings from report actions, Event disputes and single appeal entry, Late cancellation threshold, SAF-04 Reliability scoring and sanction ladder, Protected reason (deferral, illness, pregnancy never counts), Regional reliability_ladder mode (off, shadow, live), Reliability event (broken firm commitment) (+4 more)

### Community 50 - "Regular Donor Status"
Cohesion: 0.18
Nodes (7): Calendar-year alternative pending CNF-53, Family entitlement: free blood for donor and close relatives (PP-348 item 4(v)), S1 is not a document; proof arrives with DPR-06 in V1, regular_donor_status states (not_regular, regular, expiring, lapsed), includes_replacement flag (OD-02), Rolling 12-month window and end date E, Request-page teaser and family entitlement article

### Community 51 - "Sites and Mobile Units"
Cohesion: 0.17
Nodes (12): Relocation notice to donors with plans, Donation site of an approved request, Hospital blood department linked to a HOS-01 hospital, Mobile unit service status and decommissioning, ONB-03 Sites, branches and mobile units, Permanent closure and merger, Which site a centre-level plan belongs to, Primary site (+4 more)

### Community 52 - "Mobile Session Planning"
Cohesion: 0.18
Nodes (12): Designated site holding mobile-session records, Cancelling a date or a session, Stop taking walk-ins and End early, Designated site per session date, Incentive text with admin approval, Not-held date task, Publication checks, Readiness check Ready / At risk (+4 more)

### Community 53 - "Role Permission Matrix"
Cohesion: 0.18
Nodes (9): ACC-07 Role model and permission matrix, Break-glass assignment, Centre and site state caps, Conflict declaration, Minimum holders rule, Role tiers, Usable assignment, Working context (+1 more)

### Community 54 - "Administrative Geography"
Cohesion: 0.18
Nodes (7): SHD-01 Administrative geography model, Cross-script unit search, Geography reversal window, Structural change timing and locks, Successors and current equivalents, Name match levels, Transliteration test set

### Community 55 - "Consent Management"
Cohesion: 0.18
Nodes (9): Takedown by patient, PRV-01 Consent management, Consent log, Consent purpose catalogue, Desk recording of signed forms, Opt-in consents, Ordinary-data consent, Re-consent on changed text (+1 more)

### Community 56 - "Report and Block"
Cohesion: 0.20
Nodes (11): Blockable action catalogue, Cooling-off on blocked actions (pledge, book, post_request), Walking in to donate is never blocked, Path registry of first path words, PUB-01 Public landing and information architecture, View region resolution (never from network address), Permanent page addresses, slugs and redirects, PUB-03 Public centre and city pages (+3 more)

### Community 57 - "Donation Documents"
Cohesion: 0.20
Nodes (11): Donation confirmation issued via PUB-10, Confirmation ending and replacement rules, History and counted-donations exports, Documents need identity level 1 or 2, Deferred-attendance document is health data, document_request states (pending_centre, ready, completed), Donor guvohnomasi and regular-donor proof requests, Employer certificate delivered via DNR-06 (+3 more)

### Community 58 - "Community 58"
Cohesion: 0.18
Nodes (10): Conversion at 18th birthday to active account, LCY-05 Pre-member accounts for under-18s, In-person signed form at centre or school session (B1), Pre-members never enter donor_status or matching, Parent withdrawal starts deletion, Parental written consent (OneID or in person), Pre-member account (16 and 17 year olds), Application with code, link and QR for parent (+2 more)

### Community 59 - "Community 59"
Cohesion: 0.22
Nodes (11): Walk-in policy: walk_in_only, intent_and_walk_in, slots, Capacity modes: simple rows and chair-level template, First plasma donation longer chair hold, Over-capacity bookings kept, Evening and Ramadan evening sessions, SCH-01 Slot templates, capacity modes and pools, Rolling slot generation, Slot length per donation type (+3 more)

### Community 60 - "Community 60"
Cohesion: 0.25
Nodes (11): Per-open audit and health-detail re-auth (BR-4), Contact log, manual and automatic entries (BR-28 to BR-32), Operational and medical notes (BR-17, BR-18), DNR-09 Staff donor record (360 view), flags and contact log, Watermarked print summary (BR-34), Medical entry for phone-reported reaction/illness (BR-28, BR-29), Repeat-contact warning across centres (BR-32), Rolling view caps and admin lift (BR-5) (+3 more)

### Community 61 - "Community 61"
Cohesion: 0.31
Nodes (4): deepFreezeInstance(), replacer(), ValueObject, valuesEqual()

### Community 62 - "Community 62"
Cohesion: 0.20
Nodes (8): LOC-02 Transliteration and dual-script data, Comparison keys and variant rules, Derive Cyrillic for content, Dual-script person name forms, Transliteration conversion rules, View conversion of free text, Translation statuses, Staff referral

### Community 63 - "Community 63"
Cohesion: 0.22
Nodes (9): Administrative geography units, SHD-02 Maps, geocoding and distance search, Direction links, Geocoding and place search, Map provider selection OD-11, Radius presets and widening ladder, Straight-line distance and display rule, Typed coordinates and pasted map links (+1 more)

### Community 64 - "Community 64"
Cohesion: 0.24
Nodes (10): Two primary action cards: donate / request blood, Replacement-donation explainer, Duplicate and live-request limit checks, Guest submission and later claim, Guided request form (S0 to S9), Need type replacement vs group-specific, REQ-01 Blood request creation, Responsible centre routing via HOS-01 (+2 more)

### Community 65 - "Community 65"
Cohesion: 0.20
Nodes (10): Centre medical values need health-data consent, Self-declared group only while no centre value, Donor-visible reading excludes untold deferrals, Single primary action selection, Status card and per-type dates, Immune and autologous items need consent and protection, History lines read live from ledger and attendances, DPR-04 Donation history and confirmation documents (+2 more)

### Community 66 - "Community 66"
Cohesion: 0.24
Nodes (10): Go-live request and platform confirmation gate, Computed onboarding checklist (CL-1 to CL-14), Completeness and preview gate for CL-4, Mobile unit registry, Site activation checks, Last usable administrator rule, Site coverage checks and CL-8, Confirm settings (CL-6) and seeded defaults (+2 more)

### Community 67 - "Community 67"
Cohesion: 0.20
Nodes (10): Comment screening and review (BR-14, BR-15), NPS formula and display threshold (BR-18, BR-19), Post-visit, first-timer and periodic surveys, GMA-01 Badge and achievement definitions, Closed list of badge criterion types (BR-5), Seed badge catalogue v1 (section 7.3), Streaks measured against eligibility (BR-9), GMA-03 Leaderboard configuration and moderation (+2 more)

### Community 68 - "Community 68"
Cohesion: 0.20
Nodes (10): PRV-01 Consent management, Four portals: PLT, DON, BCP, ADM, ACC-03 Identity levels and PINFL binding, Implementation phases 0-6, Request critical chain (ACC-01 to RSP-04), Telegram-first bot and notifications (BOT, NTF), APT-07 Walk-in intent, Uzbekistan constraints and opportunities (+2 more)

### Community 69 - "Community 69"
Cohesion: 0.22
Nodes (10): DEF-01 Deferral management, RUL Eligibility rules engine (Regulation 2556 profile), RapidPass same-day questionnaire, Deferral management and eligibility date, Two questionnaire versions with DT codes, Temporary and permanent deferral catalogue, Jurisdiction rule profiles (UZ default), Digital donor card with barcode/QR (+2 more)

### Community 70 - "Community 70"
Cohesion: 0.22
Nodes (9): Shared footer with official handles, Accessibility statement and generated block, Barrier register with severities, Save data (low-bandwidth) mode and page budgets, Plain-language variants and approvals, PUB-06 Accessibility and low-bandwidth mode, Accessibility release gate, WCAG 2.1 AA plus six 2.2 criteria on donor-facing surfaces (+1 more)

### Community 71 - "Community 71"
Cohesion: 0.22
Nodes (9): Derived donor category and donor since, Donor profile (four-step setup), DPR-01 Donor profile and medical attributes, Regional gate and waitlist, Card never proof; identity document decides, Opt-in digital donor card, Donor number (10 digits, Luhn, permanent), DPR-03 Digital donor card with QR (+1 more)

### Community 72 - "Community 72"
Cohesion: 0.25
Nodes (9): self_check.save_requires_health_consent switch (OD-09), Re-check prompt after default-basis pause ends, Self-deferral (deferral.self_declared, TS-16), Save never shortens or narrows an existing pause, No budgeted message while deferred, In time check (next possible date, site, availability), Renewal nudge only when a donation on or before E is possible, Suppression by plan, deferral, self-deferral, age limit (+1 more)

### Community 73 - "Community 73"
Cohesion: 0.25
Nodes (9): USR-02 Identity review and duplicate merge, Identity case types and outcomes (BR-1, BR-10), Second approval for merges (BR-17), USR-03 Role assignment and access administration, Maker/checker authority matrix (BR-1), Coverage checks (BR-14), Grant proposal four-eyes item, CFG-03 Reference data and legal constants (+1 more)

### Community 74 - "Community 74"
Cohesion: 0.28
Nodes (8): USR-08 Feedback surveys and NPS, CFG-01 Rule profile editor and simulation, CFG-02 Deferral catalogue and questionnaire editor, config_change machine (proposed), Holiday calendar and working days (BR-20 to BR-24), CFG-04 Localisation workbench, Translator files and review sheets (BR-10 to BR-12), CFG-05 Notification templates and channel settings

### Community 75 - "Community 75"
Cohesion: 0.25
Nodes (9): Open decisions register (OD-01..OD-14), GAM-07 Regular donor status and family entitlement, SHD-06 Replacement case, Replicate, adapt, avoid lists, SleevesUp virtual blood drives and MatchUp, Virtual drives and MatchUp, MDA blood insurance for donor families, Donor scarcity (10 per 1,000 vs WHO 30) (+1 more)

### Community 77 - "Community 77"
Cohesion: 0.32
Nodes (7): Blood-group confirmation levels, ABO, RhD and Kell compatibility and matching rules, Deferral confidentiality classes A, B, C, Laboratory screening and result handling (R-01..R-14), Permanent deferrals PD and PL codes, Pre-donation questionnaire (official form and PQ pre-checks), Temporary deferrals TD and TS codes

### Community 78 - "Community 78"
Cohesion: 0.25
Nodes (8): Each widget fails alone, Needs widget (no merged region colour), Per-site need summaries without merged colour, Profile-only facility page, Lives impacted estimate (national, up to N), Daily public figures snapshot, Primary and complementary cell-size suppression, Needs near you card

### Community 79 - "Community 79"
Cohesion: 0.25
Nodes (8): Activation duties and donor notices, Integrity check before approval and activation, RUL-01 Jurisdiction rule profiles, Versioned UZ rule profile (UZ-n), Release with maker, checker and notice period, Upper-age thank-you message once per account, donor_status derivation (single owner), DPR-02 Status-driven home dashboard

### Community 80 - "Community 80"
Cohesion: 0.25
Nodes (7): Estimate that never assumes faster donating than allowed, faxriy_progress states (in_progress, application_ready, awarded), Paid counter never counts, Path badges via GAM-03, Threshold reached readiness notice, Separate whole-blood and component counters, Record a title already held (online or desk, two approvers)

### Community 81 - "Community 81"
Cohesion: 0.25
Nodes (7): Computed amounts from BRV and MROT (BR-14), Retroactivity and corrections (BR-8, BR-9), Reserved terms check (BR-20), GMA-05 Partner offers, points and souvenir catalogue, Recognition item stock (BR-36 to BR-40), Points credit lifecycle (BR-18 to BR-23), Souvenir order and fulfilment (BR-29 to BR-35)

### Community 82 - "Community 82"
Cohesion: 0.32
Nodes (8): MOD-01 Centre request moderation gate, SHD-04 Blood request lifecycle, Feature comparison matrix across platforms, Patient request moderation (Pending/Approved/Rejected), Recipient card (AddressNeed), Coordinator-mediated, self-service and directory models, eRaktKosh blood bank accept or reject, Missing rejection-reason taxonomy, appeal flow and request TTL

### Community 83 - "Community 83"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, tsConfigPath, $schema, sourceRoot

### Community 84 - "Community 84"
Cohesion: 0.29
Nodes (7): Never-indexed pages and indexed list, Fixed link previews, Honour list consent gate checked at every render, Dont list me notice and decline, Honour lists (faxriy_title, period_top, milestone), honour_list lifecycle (draft, scheduled, active, closed), Per-object card consent (consent.donor_card)

### Community 85 - "Community 85"
Cohesion: 0.29
Nodes (6): Favourites list of venues, Other places registry entries not yet connected, Request context pinning donation site, Soonest nearby suggestion, Venue finder (search by place, filters, list and map), venue_finder.* configurable parameters

### Community 86 - "Community 86"
Cohesion: 0.29
Nodes (7): Final page of a closed site, Hours of a date resolution order (closures, exceptions, holidays, weekly), Need block per blood group with freshness, Open status computed in Asia/Tashkent server time, Personal line and personal layer (never cached or shared), Report wrong information or missing place, Venue page (status, hours, need levels, actions)

### Community 87 - "Community 87"
Cohesion: 0.29
Nodes (7): Closure notices created with ONB-03 closures, Hours change checked against open plans, Temporary closure with plan cancellations via SCH-04, Policy changes keep existing plans, Dated exceptions (closed, changed hours, evening session, capacity change, paused), Impact check of capacity changes on existing plans, Changes after publication keep or hand over plans

### Community 88 - "Community 88"
Cohesion: 0.29
Nodes (7): content_version machine (proposed), Category review requirements (medical, legal, religious, editorial), Single-person takedown and restore with redirects, Rule values as tokens; deferral content generated, Effect floor (none, notify, reaccept) and effective dates, Legal text keys with immutable approved versions (fail closed), Locale and region readiness gate

### Community 89 - "Community 89"
Cohesion: 0.29
Nodes (7): SHD-07 Event object and attribution codes, Blood Drive Management sponsor portal, Unity organiser cabinet, Attribution codes (sponsor code, link, QR, 14-day rule), Coordinator portal, Host drive application owned by the centre, Mobile units and community sessions

### Community 90 - "Community 90"
Cohesion: 0.29
Nodes (7): Blood Journey unit tracking notifications, Impact feedback (hospital SMS, lives saved), Cash incentives backfire risk, Retention evidence: feedback, timing, identity, public honour, Ethics: voluntary unpaid donation (WHO), Reminder journey and WhatsApp confirm, Where your blood went messages

### Community 91 - "Community 91"
Cohesion: 0.33
Nodes (7): Honorary Donor progress tracking, National donor days (14 June, Uzbek campaigns), Honorary-donor progress tracking, Uzbekistan gamification adaptations (oila, mahalla teams), Donor guarantees: paid days, meal allowance, free blood, Faxriy donor programme (Resolution 202), Law 402-II, Regulation 2556, PP-348, PP-19

### Community 92 - "Community 92"
Cohesion: 0.33
Nodes (6): Centre values only stricter than national, Fact provenance hard, declared, soft, Physician decides, no override of L1 stop, Rule evaluation decisions clear/advisory/physician_decides/stop, Desk confirmation of identity at check-in, Identity field sources and locks (self, desk, centre_record, state)

### Community 93 - "Community 93"
Cohesion: 0.40
Nodes (6): First disclosure via DPR-05 reveal, Blood group conflict opened silently, Health content behind step-up, Group row behind health protection; never on copies, Offline read at desk, Signed QR payload readable only by staff readers

### Community 94 - "Community 94"
Cohesion: 0.40
Nodes (4): exclude, extends, include, ./tsconfig.json

### Community 95 - "Community 95"
Cohesion: 0.40
Nodes (5): Anonymised patient reference by default, Relationship, legal basis and attestation, Patient consent code, Anonymised by default, named card only with consent, Indexing only for live unhidden unnamed cards

### Community 96 - "Community 96"
Cohesion: 0.40
Nodes (3): Merge dispute window and proposal (BR-18, BR-19), Merge execution and record move (BR-21 to BR-28), Merge reversal (BR-29, BR-30)

### Community 97 - "Community 97"
Cohesion: 0.40
Nodes (4): USR-05 Organisation verification, CFG-07 Operational reason-code catalogues, Seeded reason-code families (section 7.2), Validation at commit of retired codes (BR-16)

### Community 98 - "Community 98"
Cohesion: 0.40
Nodes (4): Effects of losing verification, Verification permissions (host_drives, run_teams, manage_volunteers, author_requests), organisation_verification state machine, Verified mark and public card (BR-15, BR-17)

### Community 99 - "Community 99"
Cohesion: 0.40
Nodes (4): Heads-up and date-change donor notices (BR-18, BR-19), Legal floors and levels (BR-5), Simulation gate and impact counts (BR-8, BR-21 to BR-23), Sample answers library (BR-26)

### Community 100 - "Community 100"
Cohesion: 0.40
Nodes (5): Anti-gaming review queue and hold triggers (BR-18 to BR-21), Calendar-year leaderboard period (BR-11 to BR-13), Hide-on-request within 24 hours (BR-17), GMA-04 Honorary donor nomination management, National review checks and duplicates (BR-8 to BR-11)

### Community 101 - "Community 101"
Cohesion: 0.40
Nodes (5): SHD-08 Contact budget and fatigue rule, Matching filter: compatibility, radius, cooldown, availability, Donor fatigue controls (contact caps), Previous-to-next donation interval matrix, On-the-day eligibility thresholds

### Community 102 - "Community 102"
Cohesion: 0.50
Nodes (5): Stock as days of supply with Green to Red alerts, Donor traffic light per blood group, Belarus stock traffic light bands, Public supply signalling (days on hand, Blood Signal), Stock days and Green/Pre-Amber/Amber/Red alerts

### Community 103 - "Community 103"
Cohesion: 0.50
Nodes (3): config, jest@^30.3.0, jest

### Community 104 - "Community 104"
Cohesion: 0.50
Nodes (3): exclude, extends, ./tsconfig.json

### Community 105 - "Community 105"
Cohesion: 0.50
Nodes (4): No counts or patient data on public surfaces (G6, BR-8), Raw counts never leave staff surfaces (BR-3), Expiry data internal only (BR-5), No export, bulk list or copies (BR-7)

### Community 106 - "Community 106"
Cohesion: 0.50
Nodes (4): Corrections after delivery (BR-20), Minimised export, approval and delivery (BR-15 to BR-18), Nomination consent and honour-list option (BR-5, BR-6), Order recording and confirmation (BR-21, BR-22)

### Community 107 - "Community 107"
Cohesion: 0.50
Nodes (4): Blood Donor Rewards points formula, Partner bonus programme (180-day window), Points, partner rewards and merchandise, JRC points (donation, reservation, request)

### Community 108 - "Community 108"
Cohesion: 0.50
Nodes (4): Donor teams and leaderboard, Student and university programmes and leagues, Teams, corporate and university challenges, Lifeblood Teams and Partners for Life

### Community 109 - "Community 109"
Cohesion: 0.67
Nodes (3): Adverse reactions taxonomy and follow-up, DNR-04 Attendance outcome and donation recording, Request chain (ACC-01 to REQ-01 to MOD-01 to DNR-04 to RSP-04)

### Community 110 - "Community 110"
Cohesion: 0.67
Nodes (3): Annual maximums and plasma break counter, Donation-type catalogue and volumes, Minimum interval matrix between donation types

### Community 111 - "Community 111"
Cohesion: 0.67
Nodes (3): Donor categories and basis (free, paid, replacement), Recognition chain (ledger to tiers, badges, leaderboards, Faxriy), SHD-05 Verified donation ledger

### Community 113 - "Community 113"
Cohesion: 0.67
Nodes (3): DEF-04 / ELG-05 Plasma quarantine and recall, Laboratory testing and positive-result handling, Plasma quarantine and donor recall

### Community 114 - "Community 114"
Cohesion: 0.67
Nodes (3): Bedonor as donor system of record for stations without BECS, BECS regulated core vs donor-engagement layer, ISBT 128 unit identification

### Community 115 - "Community 115"
Cohesion: 1.00
Nodes (3): SAF Trust, safety and abuse prevention, Contact masking until acceptance, Travel-money scam and fake request abuse

## Knowledge Gaps
- **452 isolated node(s):** `DEVELOPMENT`, `PRODUCTION`, `TEST`, `./tsconfig.json`, `./tsconfig.json` (+447 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 649 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `Unit of Work and DB` to `Backend Package Manifest`, `User Use Cases`, `Community 76`, `App Config and Env`, `Runtime Dependencies`, `Exception Filter`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **What connects `DEVELOPMENT`, `PRODUCTION`, `TEST` to the rest of the system?**
  _452 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lifecycle State Machines` be split into smaller, more focused modules?**
  _Cohesion score 0.07704918032786885 - nodes in this community are weakly interconnected._
- **Why does `Identifier` connect `Domain Entity Base` to `User Use Cases`, `User Aggregate`, `Community 61`, `Aggregate Domain Events`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `Glossary and Roles` be split into smaller, more focused modules?**
  _Cohesion score 0.055051421657592255 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `NPM Scripts` to `Backend Package Manifest`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `Referral and Team Admin` be split into smaller, more focused modules?**
  _Cohesion score 0.053877551020408164 - nodes in this community are weakly interconnected._