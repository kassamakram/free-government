import AirtalkWirelessFreeIphoneEligibleIphoneModelsRequirementsHowToApplyClient from './AirtalkWirelessFreeIphoneEligibleIphoneModelsRequirementsHowToApplyClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'AirTalk Wireless Free iPhone: Eligible iPhone Models, Requirements &amp; How to Apply  - Free Phone Wireless Zone';
const DESCRIPTION =
  'Yes, AirTalk Wireless currently lists some iPhone and Android models at a $0 price for eligible customers. The free phone section includes older iPhones such.';
const PATH =
  '/airtalk-wireless-free-iphone-eligible-iphone-models-requirements-how-to-apply';
const IMAGE =
  '/assets/AirTalk-Wireless-Free-iPhone-Eligible-iPhone-Models-Requirements-How-to-Apply-.webp';

const FAQS = [
  {
    q: 'Are AirTalk Wireless free iPhones new?',
    a: 'Not necessarily. The current list includes older iPhone models and the listing does not mean every device is a brand new phone.',
  },
  {
    q: 'Can everyone who qualifies get a free iPhone?',
    a: 'No, qualifying for AirTalk Wireless service does not guarantee a particular phone. The devices available depend on the customer’s offer and current inventory.',
  },
  {
    q: 'Which iPhones are free from AirTalk Wireless?',
    a: 'The current free phone list includes the iPhone 7, iPhone 6 Plus, iPhone 6s and iPhone 6. Availability can change, so check the current offer when applying.',
  },
  
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function TotalWirelessGuidePage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'Article',
    image: IMAGE,
    faqs: FAQS,
    dateModified: '2026-12-15',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Airtalk Wireless Free Iphone Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <AirtalkWirelessFreeIphoneEligibleIphoneModelsRequirementsHowToApplyClient />
    </>
  );
}
