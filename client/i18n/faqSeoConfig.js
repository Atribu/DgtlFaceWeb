/**
 * İngilizce SSS sayfalarının SEO başlık ve açıklamaları.
 * Türkçe sayfalar bu bilgiyi app/[locale]/(faq)/faqJsonLdMap.js'ten alıyor,
 * o dosyada İngilizce kayıt olmadığı için EN metinleri burada tutulur.
 *
 * Anahtarlar app/[locale]/(faq)/faqMap.js içindeki namespace adlarıdır.
 * Başlığın sonuna "| DGTLFACE" layout.js tarafından eklenir.
 */
export const faqSeoConfigEn = {
  // Genel
  FaqGeneral: {
    title: "FAQ – Digital Marketing, Web and Hotel Technology",
    description: "Answers to common questions about DGTLFACE services: SEO, advertising, social media, web development, PMS & OTA management and call center.",
  },
  FaqServices: {
    title: "Our Services FAQ – Which Service Fits Your Business?",
    description: "Find out which DGTLFACE service suits your business and when, from SEO and ads to web, social media and OTA & PMS integration.",
  },

  // SEM
  FaqSem: {
    title: "SEM FAQ – Google Ads and Digital Advertising",
    description: "Common questions about search, YouTube, display and remarketing campaigns, with answers on budget, management and conversion optimization.",
  },
  FaqGoogleAds: {
    title: "Google Ads Management FAQ",
    description: "How are Google Ads campaigns built for hotels and brands? Answers on search, brand and generic campaigns, bidding strategies and conversion tracking.",
  },
  FaqYoutube: {
    title: "YouTube Ads Management FAQ",
    description: "Answers on YouTube ad formats, targeting and funnel strategy, and on turning video ads into measurable brand awareness and booking demand.",
  },
  FaqRemarketingDisplay: {
    title: "Remarketing & Display Ads FAQ",
    description: "Learn how remarketing and display ads bring back visitors who left your website without booking or buying, using the right banner at the right time.",
  },
  FaqTagManager: {
    title: "Conversion Tracking & Google Tag Manager FAQ",
    description: "Answers on GA4 and Google Tag Manager setup, events and conversions, and on seeing which campaigns and channels bring reservations and revenue.",
  },
  FaqAdsReporting: {
    title: "Ad Performance Reporting FAQ",
    description: "How do you combine Google Ads, Meta, YouTube, OTA and PMS data in one dashboard? Answers on revenue, ROAS and channel-based ad reporting.",
  },

  // SEO
  FaqSeo: {
    title: "SEO Services FAQ – Technical, Content and Local SEO",
    description: "Common questions about SEO services for hotels and brands: technical SEO, content SEO, local SEO, timelines and the effect on direct bookings.",
  },
  FaqTechnicalSeo: {
    title: "Technical SEO FAQ – Speed, Crawling and Indexing",
    description: "Answers on Core Web Vitals, site speed, crawling and index management, redirects, sitemaps, robots.txt and common technical SEO errors.",
  },
  FaqLocalSeo: {
    title: "Local SEO FAQ – Google Maps and Business Profile",
    description: "What is local SEO? Answers on Google Business Profile optimization, review strategy, NAP consistency and destination-based content.",
  },
  FaqContentSeo: {
    title: "Content SEO FAQ – Search Intent and Blog Structure",
    description: "Answers on content architecture by search intent, page and blog structure for hotels, and strategies for updating and merging existing content.",
  },
  FaqBacklink: {
    title: "Backlink Management FAQ",
    description: "What do backlinks do? Answers on harmful link risks, safe link sources for hotel and corporate websites, and backlink performance reporting.",
  },
  FaqSeoReporting: {
    title: "SEO Reporting FAQ – Search Console and GA4",
    description: "How should an SEO report be read? Answers on tracking traffic, conversions and revenue, and on combining Search Console and GA4 in one dashboard.",
  },

  // SMM
  FaqSmm: {
    title: "Social Media Management FAQ",
    description: "Common questions about social media management for hotels and brands: content production, planning, community management and ad performance.",
  },
  FaqSocialMediaContentProduction: {
    title: "Social Media Content Production FAQ",
    description: "Answers on monthly content calendars, the balance of posts, Reels and Stories, and how content production differs from social media management.",
  },
  FaqSocialMediaPlanningStrategy: {
    title: "Social Media Planning & Strategy FAQ",
    description: "Which channels should you be on? Answers on building a 30-day plan, linking content with ads and campaigns, and choosing KPIs to track.",
  },
  FaqReelsShortVideo: {
    title: "Reels & Short Video Production FAQ",
    description: "Answers on vertical video strategy, hooks and calls to action, content themes for hotel and lifestyle brands, and measuring performance.",
  },
  FaqSocialMediaAds: {
    title: "Social Media Ads FAQ – Meta and TikTok",
    description: "How do you set up and measure Meta and TikTok campaigns? Answers on targeting, remarketing and ads focused on sales and bookings.",
  },
  FaqSocialMediaAnalysisReporting: {
    title: "Social Media Analytics & Reporting FAQ",
    description: "Answers on measuring reach, engagement, clicks and conversions, choosing the right KPIs and turning social media reports into action.",
  },

  // Yazılım
  FaqSoftware: {
    title: "Web & Software Services FAQ",
    description: "Common questions about corporate websites, booking integration and custom software, covering performance, security and easy management.",
  },
  FaqWebDevelopment: {
    title: "Website Development FAQ",
    description: "Answers on site architecture, speed and SEO, booking and PMS integration, and maintenance after launch for corporate and hotel websites.",
  },
  FaqCMSIntegration: {
    title: "CMS Integration FAQ – WordPress and Headless CMS",
    description: "Answers on connecting WordPress or a headless CMS to your website, multilingual content, user roles, approval flows and PMS & CRM integrations.",
  },
  FaqKVKKCompliance: {
    title: "KVKK Compliance Service FAQ",
    description: "Answers on cookie management, access control, logging, storage and data deletion for KVKK (Turkish data protection law) compliance on your website.",
  },
  FaqServerSecurity: {
    title: "Server Security FAQ – SSL, Firewall and Backup",
    description: "Answers on SSL, firewall and WAF, DDoS protection, access management, backups and logging to make your website more resistant to attacks.",
  },
  FaqMaintenanceSupport: {
    title: "Website Maintenance & Support FAQ",
    description: "Answers on updates, security, uptime monitoring, error tracking and performance optimization to keep your website safe, fast and online.",
  },

  // Creative
  FaqCreative: {
    title: "Creative & Design Services FAQ",
    description: "Common questions about graphic design, video production and brand identity work for consistent visuals across social media, web and ads.",
  },
  FaqGraphicMotion: {
    title: "Graphic & Motion Design FAQ",
    description: "Answers on building a consistent visual world across social media, web and advertising, and on using static design with motion graphics.",
  },
  FaqUiUxDesign: {
    title: "UI/UX Design FAQ",
    description: "What does UI/UX design do? Answers on usability, lower abandonment, higher conversion and why UX matters in the hotel booking flow.",
  },
  FaqVideoProduction: {
    title: "Video Production FAQ",
    description: "Answers on planning, shooting and editing promotional and advertising videos, and on choosing the right formats for social media, web and OTAs.",
  },
  FaqEventProduction: {
    title: "Event Production FAQ",
    description: "Answers on stage, sound, lighting and recording for hotel and corporate events, budget and time planning, and post-event video and photos.",
  },
  FaqCorporateGift: {
    title: "Corporate Gift Design FAQ",
    description: "Answers on planning branded gift sets for guests, employees and business partners: concept, product choice, personalization and packaging.",
  },

  // Çağrı merkezi
  FaqCallcenter: {
    title: "Call Center Services FAQ",
    description: "Common questions about managing phone, WhatsApp, web chat, OTA and social media requests in a multilingual, sales-oriented call center.",
  },
  Faq4LangCallCenter: {
    title: "4-Language Call Center FAQ – TR, EN, DE, RU",
    description: "How does a four-language call center work? Answers on handling phone, WhatsApp and OTA requests in Turkish, English, German and Russian.",
  },
  FaqReservationSupport: {
    title: "Reservation Support Service FAQ",
    description: "Answers on handling phone, email, WhatsApp, chat and OTA booking requests, recording them in the PMS and reducing missed reservations.",
  },
  FaqMessageManagement: {
    title: "Message Management FAQ – WhatsApp, DM and Chat",
    description: "Answers on managing WhatsApp, social media DMs, web chat and OTA messages from one center, with faster replies and better guest satisfaction.",
  },
  FaqAfterSalesSupport: {
    title: "After-Sales Support FAQ",
    description: "Answers on managing complaints and requests by WhatsApp, phone, DM and OTA messages, measuring satisfaction and increasing guest loyalty.",
  },
  FaqCallCenterPerformanceAnalysis: {
    title: "Call Center Performance Analysis FAQ",
    description: "Which KPIs matter in a call center? Answers on response rate, waiting time, service level, reservation conversion and quality reporting.",
  },

  // PMS & OTA
  FaqPmsOta: {
    title: "PMS & OTA Management FAQ",
    description: "Common questions about running PMS, OTAs and channel manager together to manage rates, inventory and reservations and reduce overbooking.",
  },
  FaqPmsSetupService: {
    title: "Hotel PMS Setup FAQ",
    description: "Answers on choosing a hotel PMS, installation and configuration, data migration, staff training and preparing OTA and channel manager integration.",
  },
  FaqOtaIntegration: {
    title: "OTA Integration FAQ",
    description: "Answers on syncing rooms, rates, availability and reservations between PMS, channel manager and OTAs, and on avoiding overbooking and rate errors.",
  },
  FaqChannelManagement: {
    title: "Channel Management FAQ",
    description: "Answers on combining OTA, web and call center sales in one strategy, balancing rates, inventory and commission, and growing direct bookings.",
  },
  FaqOnlineSales: {
    title: "Hotel Online Sales FAQ",
    description: "Answers on managing web, OTA, metasearch and call center sales together, lowering commission costs and increasing website conversion.",
  },
  FaqReservationManagement: {
    title: "Reservation Management FAQ",
    description: "Answers on collecting web, OTA and call center reservations on one PMS screen, reducing overbooking and keeping guest data in order.",
  },

  // Raporlama
  FaqReport: {
    title: "Data Analysis & Reporting FAQ",
    description: "Common questions about reading campaign and revenue performance with GA4, Looker Studio and multi-source dashboards instead of Excel files.",
  },
  FaqLookerStudioReporting: {
    title: "Looker Studio Reporting FAQ",
    description: "Answers on collecting PMS, OTA, GA4, advertising and call center data in one Looker Studio dashboard to read revenue and performance quickly.",
  },
  FaqBenchmarkAnalysis: {
    title: "Benchmark Analysis FAQ for Hotels",
    description: "How does your hotel compare? Answers on competitor sets, market and OTA rate data, and using benchmarks for channel and campaign decisions.",
  },
  FaqSalesConversionReporting: {
    title: "Sales & Conversion Reporting FAQ",
    description: "Answers on viewing web, OTA and call center sales in one funnel, finding where conversions are lost and which channel adds to net income.",
  },
  FaqKvkkDataSecurity: {
    title: "KVKK & Data Security FAQ for Hotels",
    description: "Answers on protecting guest data in hotels: unauthorized access, logging, storage, and the risks of sharing data by WhatsApp or Excel.",
  },

  // Otel
  FaqHotel: {
    title: "Hotel Digital Marketing FAQ",
    description: "Common questions about combining SEO, ads, social media, website, OTA & PMS and call center in one strategy to grow direct hotel bookings.",
  },
  FaqHotelSEO: {
    title: "Hotel SEO FAQ",
    description: "How can hotels compete with OTAs on Google? Answers on location and concept searches, hotel website SEO and gaining direct reservations.",
  },
  FaqHotelSocialMedia: {
    title: "Hotel Social Media Management FAQ",
    description: "Answers on Instagram, TikTok and other channels for hotels: brand consistency, content and campaigns that support booking requests.",
  },
  FaqHotelAdsManagement: {
    title: "Hotel Advertising Management FAQ",
    description: "Answers on reaching the right guest at the right time with digital ads, and on turning hotel ad campaigns into reservations.",
  },
  FaqHotelOtaManagement: {
    title: "Hotel OTA Management FAQ",
    description: "Answers on managing your hotel on Booking, Expedia and other OTAs: rates, availability, visibility and the balance with direct bookings.",
  },
  FaqHotelPmsIntegration: {
    title: "Hotel PMS Integration FAQ",
    description: "Answers on connecting your hotel PMS with OTAs, channel manager, website and call center so that rates and reservations stay in sync.",
  },
  FaqHotelCallCenterReservation: {
    title: "Hotel Call Center & Reservation FAQ",
    description: "Answers on running a hotel reservation call center: multilingual support, phone and WhatsApp requests, and turning calls into bookings.",
  },
};
