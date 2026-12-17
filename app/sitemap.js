const BASE_URL = "https://freephonewirelesszone.com";

const ROUTES = [
  {
    path: "/safelink-wireless-phone-eligibility-application-phone-models-lifeline-benefits",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/galaxy-s10-government-phone-eligibility-providers-how-to-apply",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/government-cell-phone-lifeline-eligibility-best-providers-how-to-apply",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/t-mobile-phone-deals-get-a-iphone-android-hotspot-exclusive-customer-offers",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
  { path: "/check-eligibility", changeFrequency: "weekly", priority: 0.9 },
  { path: "/how-to-apply", changeFrequency: "weekly", priority: 0.9 },
  { path: "/document", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/google-pixel-phone-government-programs-eligibility-providers-how-to-apply",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/government-hotspot-device-guide-top-providers-eligibility",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/phones-when-you-switch-complete-carrier-comparison",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/can-you-get-a-government-apple-ipad",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/total-wireless-guide-plans-free-phones-iphone-deals-coverage-and-costs",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/cintex-wireless-free-iphone-eligibility-available-models-reviews-how-to-apply",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/assurance-wireless-vs-life-wireless-which-government-phone-provider-is-better",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/unlocked-apple-iphone-17-pro-by-redpocket-mobile-deals-plans-esim-activation-complete-buyers-guide",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/how-to-get-an-iphone-17-pro-max-verizon-t-mobile-att-xfinity-government-offers",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/life-wireless-free-phone-eligibility-plans-byod-activation-customer-support",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/xfinity-phone-deals-how-to-get-a-phone-iphone-offers-mobile-promotions",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/iphone-17-eligibility-lifeline-options-carrier-promotions",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/airtalk-wireless-vs-assurance-wireless-who-has-the-best-phone",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/iphone-16-eligibility-lifeline-options-carrier-promotions",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/assurance-wireless-phone-eligibility-lifeline-benefits",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/how-to-get-an-iphone-with-new-service-best-carrier-deals-government-programs-eligibility",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/gen-mobile-phone-lifeline-eligibility-plans-login-customer-support",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/assurance-wireless-vs-standup-wireless-which-government-phone-provider-is-better",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/t-mobile-free-iphone-17-deal-best-offers-requirements-how-to-qualify",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/airtalk-wireless-vs-truconnect-which-free-government-phone-provider-is-better",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/airtalk-wireless-free-iphone-eligible-iphone-models-requirements-how-to-apply",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/verizon-free-iphone-16-deal-eligibility-trade-in-offers-how-to-get-yours",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/motorola-phone",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.4 },
  { path: "/disclaimer", changeFrequency: "yearly", priority: 0.4 },
  { path: "/cookie-policy", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap() {
  const lastModified = new Date();

  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
