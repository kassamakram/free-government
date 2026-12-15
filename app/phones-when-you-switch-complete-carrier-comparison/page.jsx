import WhoOffersFreeClient from './WhoOffersFreeClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Who Offers Free Phones When You Switch? Complete Carrier Comparison  - Free Phone Wireless Zone';
const DESCRIPTION =
  'There are several carriers that offer free phones when you switch but the best deal depends on how you plan to use your service. Major postpaid carriers like';
const PATH = '/phones-when-you-switch-complete-carrier-comparison';
const IMAGE =
  '/assets/Who-Offers-Free-Phones-When-You-Switch-Complete-Carrier-Comparison.webp';

const FAQS = [
  {
    q: 'How do you switch phones on Metro by T-Mobile for free?',
    a: 'Eligibility, trade-in rules and promotion details change often. Always confirm the current terms on the carrier’s official website or at a store before you switch.',
  },
  {
    q: 'Can you switch phones online on Metro by T-Mobile for free?',
    a: 'Many carriers allow online port-in switching when you bring an eligible number and activate a qualifying plan, though activation fees or taxes may still apply.',
  },
  {
    q: 'Which carriers give you a free phone when you switch?',
    a: 'Major postpaid carriers (AT&T, T-Mobile, Verizon) and prepaid carriers (Metro, Cricket, Boost Mobile, Total Wireless) offer promotional free or discounted phones with qualifying plans or port-ins.',
  },
  {
    q: 'How do you switch Cricket phones manually for free?',
    a: 'Check device compatibility and unlock status, then follow the carrier’s BYOD or SIM activation steps on their official portal.',
  },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function WhoOffersFreePage() {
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
      { name: 'Carrier Switching Comparison', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <WhoOffersFreeClient />
    </>
  );
}
