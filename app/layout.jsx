import './globals.css';
import InternalLinkBehavior from '../components/InternalLinkBehavior';
import CookieConsent from '../components/CookieConsent';
import BackToTop from '../components/BackToTop';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'FreePhoneWirelessZone — Free Government Phone 2026 Lifeline Eligibility & Application',
  description: 'Free Government Phone 2026 - Comprehensive information about checking eligibility, Lifeline program rules, supported phone models, and applying online.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'FreePhoneWirelessZone — Free Government Phone 2026 Lifeline Eligibility & Application',
    description: 'Free Government Phone 2026 - Comprehensive information about checking eligibility, Lifeline program rules, supported phone models, and applying online.',
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FreePhoneWirelessZone — Free Government Phone 2026 Lifeline Eligibility & Application',
    description: 'Free Government Phone 2026 - Comprehensive information about checking eligibility, Lifeline program rules, supported phone models, and applying online.',
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: false,
  },
};

export const viewport = {
  themeColor: '#142b4c',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <InternalLinkBehavior />
        {children}
        <CookieConsent />
        <BackToTop />
      </body>
    </html>
  );
}
