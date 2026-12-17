import UnlockedAppleIphone17ProRedPocketClient from './UnlockedAppleIphone17ProRedPocketClient';
import { FAQS } from './UnlockedAppleIphone17ProRedPocketArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  "Unlocked Apple iPhone 17 Pro by RedPocket Mobile: Deals, Plans, eSIM, Activation & Complete Buyer's Guide  - Free Phone Wireless Zone";
const DESCRIPTION =
  'Buying an unlocked iPhone 17 Pro gives you the freedom to choose your carrier, switch networks whenever you want and avoid being tied to long term contracts.';
const PATH =
  '/unlocked-apple-iphone-17-pro-by-redpocket-mobile-deals-plans-esim-activation-complete-buyers-guide';
const IMAGE =
  '/assets/Unlocked-Apple-iPhone-17-Pro-by-RedPocket-Mobile-Deals-Plans-eSIM-1024x768.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function UnlockedAppleIphone17ProRedPocketPage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'Article',
    image: IMAGE,
    faqs: FAQS,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Unlocked Apple iPhone 17 Pro by RedPocket Mobile', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <UnlockedAppleIphone17ProRedPocketClient />
    </>
  );
}
