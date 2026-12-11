export const SITE_URL = "https://freephonewirelesszone.com";
export const SITE_NAME = "FreePhoneWirelessZone";
export const DEFAULT_OG_IMAGE =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85";

/**
 * Builds Next.js Metadata including OpenGraph, Twitter Card, and canonical URL.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  type = "website",
  image = DEFAULT_OG_IMAGE,
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/**
 * Builds a dynamic JSON-LD @graph with Organization, WebSite, WebPage/Article,
 * BreadcrumbList, and optional FAQPage schema.
 */
export function buildPageSchema({
  title,
  description,
  path = "/",
  type = "WebPage",
  image = DEFAULT_OG_IMAGE,
  faqs = [],
  breadcrumbs = [],
  datePublished = "2026-01-15",
  dateModified = "2026-12-11",
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      email: "info@freephonewirelesszone.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "97 Holt Street",
        addressLocality: "Miramar",
        addressRegion: "FL",
        postalCode: "33025",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": type,
      "@id": `${url}#primary`,
      url,
      name: title,
      headline: title,
      description,
      image,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
      ...(type === "Article"
        ? {
            author: { "@id": `${SITE_URL}/#organization` },
            datePublished,
            dateModified,
            mainEntityOfPage: url,
          }
        : {}),
    },
  ];

  if (breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: `${SITE_URL}${b.path === "/" ? "" : b.path}`,
      })),
    });
  }

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
