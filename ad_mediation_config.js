/**
 * HashGANG StrangerChat - Dynamic Ad Waterfall Mediation Configuration
 * File Location: omegle/ad_mediation_config.js
 *
 * NOTE: This is a JavaScript file, so you can freely use comments
 * to disable/comment out specific providers or settings without syntax errors!
 */
window.AD_MEDIATION_CONFIG = {
  settings: {
    universalBannerWidth: 300,
    universalBannerHeight: 250,
    skipOnLocalhost: true, // Automatically skip paid third-party ads on localhost/dev mode
    viewabilityThresholdSeconds: 4.2, // Safety buffer for dwell time
    hourlyCapPerUser: 4, // Max 4 Adsterra impressions per rolling 60 minutes
    minAdIntervalMs: 40000, // 40 seconds minimum deduplication interval
  },

  /**
   * Google AdSense Switch
   * Set to true once Google approves the site!
   */
  adsenseEnabled: false,
  adsenseConfig: {
    client: "ca-pub-6927010746708408",
    slot: "6484121987",
    width: 300,
    height: 250,
  },

  /**
   * Dynamic N-Providers Waterfall Array
   * Engine checks providers sequentially.
   */
  providers: [
    {
      id: "adsterra_300x250",
      name: "Adsterra",
      enabled: true,
      dailyCapPerUser: 10,
      hourlyCapPerUser: 4, // Fixed 4 impressions per user/IP per hour
      type: "script",
      scriptUrl:
        "https://bicea.org/22/ede40fc4ab13bf9c6140311ae9860f4f",
      invokeKey: "ede40fc4ab13bf9c6140311ae9860f4f",
      width: 300,
      height: 250,
    },
    {
      id: "aads_300x250",
      name: "A-ADS",
      enabled: true,
      dailyCapPerUser: 1,
      windowMs: 86400000, // 1 globally unique impression per 24h
      type: "iframe",
      unitId: "2467526",
      iframeUrl: "https://acceptable.a-ads.com/2467526/?size=300x250",
      width: 300,
      height: 250,
    },
    {
      id: "ezmob_300x250",
      name: "EZMob",
      enabled: true,
      hourlyCapPerUser: 6, // Balanced 6/hr cap to protect eCPM & fill rate
      windowMs: 3600000,
      type: "script_iframe",
      zoneId: "438811",
      subId: "DP438811",
      width: 300,
      height: 250,
    },
    {
      id: "clickadu_300x250",
      name: "Clickadu",
      enabled: true,
      hourlyCapPerUser: 6, // Balanced 6/hr cap per Clickadu viewability/IVT best practices
      windowMs: 3600000,
      type: "script_iframe",
      spotId: "2181932",
      scriptUrl: "https://guidepaparazzisurface.com/bn.js",
      width: 300,
      height: 250,
    },
  ],

  /**
   * Dynamic House / Partner Deals Rotation (Zero Wasted Space Fallback)
   * Rotates across EarnKaro Top Retailer Deals for high consumer CTR
   */
  houseAds: [
    {
      id: "earnkaro_flipkart",
      brandName: "Flipkart",
      title: "Big Savings on Electronics & Fashion",
      desc: "Top deals on mobiles, gadgets & daily essentials.",
      linkUrl: "https://fktr.in/0qo6kDq",
      ctaText: "Shop Now",
      tagText: "flipkart.com",
      badgeText: "Ad",
      brandColor: "#2874F0",
      brandAccent: "#FFE500",
      brandCtaTextColor: "#FFFFFF",
      brandLogoSvg: '<svg viewBox="0 0 36 36" width="36" height="36" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="8" fill="#2874F0"/><path d="M12 10h12l1.5 16h-15L12 10z" fill="#FFE500"/><path d="M15 10a3 3 0 0 1 6 0" fill="none" stroke="#FFFFFF" stroke-width="1.8"/><text x="18" y="23" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="12" font-style="italic" fill="#2874F0">f</text></svg>',
      typeClass: "hashgang",
      iconClass: "fa-solid fa-bag-shopping",
    },
    {
      id: "earnkaro_myntra",
      brandName: "Myntra",
      title: "Trending Streetwear & Sneakers",
      desc: "Fresh styles from top fashion brands at great prices.",
      linkUrl: "https://myntr.it/T7rDd1Y",
      ctaText: "Shop Now",
      tagText: "myntra.com",
      badgeText: "Ad",
      brandColor: "#FF3F6C",
      brandAccent: "#F5A623",
      brandCtaTextColor: "#FFFFFF",
      brandLogoSvg: '<svg viewBox="0 0 36 36" width="36" height="36" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="8" fill="#FFFFFF" stroke="#F1F5F9"/><path d="M7 25V12l5.5 6.5L18 12l5.5 6.5L29 12v13h-4v-7l-4.5 5-2.5-3-2.5 3L11 18v7H7z" fill="#FF3F6C"/></svg>',
      typeClass: "myleader",
      iconClass: "fa-solid fa-shirt",
    },
    {
      id: "earnkaro_ajio",
      brandName: "AJIO",
      title: "Exclusive Brand Drops & Casuals",
      desc: "Curated fashion trends & seasonal offers.",
      linkUrl: "https://ajiio.in/7K91BYs",
      ctaText: "Shop Now",
      tagText: "ajio.com",
      badgeText: "Ad",
      brandColor: "#2C4152",
      brandAccent: "#D5A249",
      brandCtaTextColor: "#FFFFFF",
      brandLogoSvg: '<svg viewBox="0 0 36 36" width="36" height="36" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="8" fill="#2C4152"/><text x="18" y="22" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="11" letter-spacing="0.8" fill="#FFFFFF">AJIO</text></svg>',
      typeClass: "hashgang",
      iconClass: "fa-solid fa-tags",
    },
    {
      id: "earnkaro_nykaa",
      brandName: "Nykaa",
      title: "Top Skincare, Grooming & Beauty",
      desc: "100% authentic beauty & personal care picks.",
      linkUrl: "https://bitli.in/hgghv0z",
      ctaText: "Shop Now",
      tagText: "nykaa.com",
      badgeText: "Ad",
      brandColor: "#FC2779",
      brandAccent: "#FFB8D2",
      brandCtaTextColor: "#FFFFFF",
      brandLogoSvg: '<svg viewBox="0 0 36 36" width="36" height="36" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="8" fill="#FC2779"/><text x="18" y="21.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="8.5" letter-spacing="0.5" fill="#FFFFFF">NYKAA</text></svg>',
      typeClass: "myleader",
      iconClass: "fa-solid fa-wand-magic-sparkles",
    },
    {
      id: "earnkaro_dotandkey",
      brandName: "Dot & Key",
      title: "Clean Skincare & Sunscreens",
      desc: "Dermatologically tested daily glow essentials.",
      linkUrl: "https://bitli.in/y1W21qv",
      ctaText: "Shop Now",
      tagText: "dotandkey.com",
      badgeText: "Ad",
      brandColor: "#111827",
      brandAccent: "#FDE68A",
      brandCtaTextColor: "#FFFFFF",
      brandLogoSvg: '<svg viewBox="0 0 36 36" width="36" height="36" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="8" fill="#FEF3C7"/><circle cx="18" cy="14" r="5" fill="#111827"/><text x="18" y="28" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="7" fill="#111827">D&amp;K</text></svg>',
      typeClass: "hashgang",
      iconClass: "fa-solid fa-droplet",
    },
  ],

  /**
   * Fallback Self-Brand Promotion Banner
   */
  selfBrandFallback: {
    enabled: true,
    id: "earnkaro_flipkart",
    brandName: "Flipkart",
    title: "Big Savings on Electronics & Fashion",
    desc: "Top deals on mobiles, gadgets & daily essentials.",
    linkUrl: "https://fktr.in/0qo6kDq",
    ctaText: "Shop Now",
    badgeText: "Ad",
  },
};
