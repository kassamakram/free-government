import VerizonFreeIphone16DealEligibilityTradeInOffersHowToGetYoursClient from './VerizonFreeIphone16DealEligibilityTradeInOffersHowToGetYoursClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Verizon Free iPhone 16 Deal: Eligibility, Trade-In Offers &amp; How to Get Yours  - Free Phone Wireless Zone';
const DESCRIPTION =
  'Verizon offers iPhone 16 deals that make the phone more affordable. Most offers require a qualifying Verizon plan. The device payments and credits run for';
const PATH =
  '/verizon-free-iphone-16-deal-eligibility-trade-in-offers-how-to-get-yours';
const IMAGE =
  '/assets/Verizon-Free-iPhone-16-Deal-Eligibility-Trade-In-Offers-How-to-Get-Yours.webp';

const FAQS = [
  {
    q: 'Can I trade in a phone from another carrier?',
    a: 'Yes, Verizon accepts eligible phones from other wireless carriers.',
  },
  {
    q: 'Can I change my Verizon plan after getting the iPhone 16?',
    a: 'Changing to a plan that does not qualify will cause you to lose future promotional credits.',
  },
  {
    q: 'Can I use my Verizon promotional credits with other discounts?',
    a: 'Some Verizon offers can be combined while others cannot. Check the terms of each promotion to see if multiple discounts can apply to your account.',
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
      { name: 'Verizon Free Iphone 16 Deal Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <VerizonFreeIphone16DealEligibilityTradeInOffersHowToGetYoursClient />
    </>
  );
}
