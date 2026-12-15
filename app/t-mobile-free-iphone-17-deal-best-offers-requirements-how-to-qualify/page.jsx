import TMobileFreeIphone17DealBestOffersRequirementsHowToQualifyClient from './TMobileFreeIphone17DealBestOffersRequirementsHowToQualifyClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'T-Mobile Free iPhone 17 Deal: Best Offers, Requirements &amp; How to Qualify  - Free Phone Wireless Zone';
const DESCRIPTION =
  'T-Mobile is offering multiple iPhone deals for different models. However, they are not free like Lifeline but you have to meet a few hidden requirements to';
const PATH =
  '/t-mobile-free-iphone-17-deal-best-offers-requirements-how-to-qualify';
const IMAGE =
  '/assets/T-Mobile-Free-iPhone-17-Deal-Best-Offers-Requirements-How-to-Qualify.webp';

const FAQS = [
  {
    q: 'Can Existing T-Mobile Customers Get the Free iPhone 17?',
    a: 'Yes. Existing T-Mobile customers may qualify for some free iPhone 17 deals. The rules vary by plan and promotion. Some offers may also require a new line.',
  },
  {
    q: 'Can I Get the iPhone 17 Free by Switching From Verizon or AT&T?',
    a: 'Yes. Customers switching from Verizon or AT&T may qualify for T-Mobile’s iPhone 17 deals. You may need to bring your number, choose a qualifying plan and add a new line. Some deals may also require a trade-in.',
  },
  {
    q: 'How Long Do T-Mobile iPhone 17 Bill Credits Last?',
    a: 'The credit period depends on the deal. Some T-Mobile iPhone 17 offers provide credits for 24 months. Others may run for 36 months.',
  },
  {
    q: 'Can I Pay Off My iPhone 17 Early?',
    a: 'You may be able to pay off your iPhone 17 early. However, this can affect your remaining bill credits. You could lose future credits and still owe part of the phone’s cost. Check the deal terms before paying it off.',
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
      { name: 'T Mobile Free iPhone Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <TMobileFreeIphone17DealBestOffersRequirementsHowToQualifyClient />
    </>
  );
}
