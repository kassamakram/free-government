import CintexWirelessFreeIphoneClient from './CintexWirelessFreeIphoneClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Cintex Wireless Free iPhone: Eligibility, Available Models, Reviews & How to Apply | FreePhoneWirelessZone';
const DESCRIPTION =
  'See who can get a free Cintex Wireless iPhone through Lifeline, which models are listed, upgrade prices, reviews, and how new customers apply through AirTalk.';
const PATH =
  '/cintex-wireless-free-iphone-eligibility-available-models-reviews-how-to-apply';
const IMAGE =
  'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1200&q=85';

const FAQS = [
  {
    q: 'Is Cintex Wireless now AirTalk Wireless?',
    a: 'Cintex says it is merging with AirTalk Wireless. New customers are currently directed to AirTalk to complete the sign-up process and access the new offers.',
  },
  {
    q: 'Can I get an iPhone without qualifying for Lifeline?',
    a: 'The free phone offer requires eligibility. If you do not qualify for the free offer, a paid phone or upgrade may be available instead.',
  },
  {
    q: 'Can I keep my current phone number with Cintex Wireless?',
    a: 'Yes, you may be able to transfer your current number to Cintex Wireless when you switch service. You will need to provide your existing account details during the application.',
  },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function CintexWirelessFreeIphonePage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'Article',
    image: IMAGE,
    faqs: FAQS,
    dateModified: '2026-12-14',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Cintex Wireless Free iPhone', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <CintexWirelessFreeIphoneClient />
    </>
  );
}
