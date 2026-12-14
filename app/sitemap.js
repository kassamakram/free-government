const BASE_URL = "https://freephonewirelesszone.com";

const ROUTES = [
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
