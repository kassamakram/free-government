import TotalWirelessGuideClient from './TotalWirelessGuideClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Total Wireless Guide: Plans, Free Phones, iPhone Deals, Coverage, and Costs - Free Phone Wireless Zone';
const DESCRIPTION =
  'A free phone can help you save today. The monthly bill decides how much you save over time. Before you choose Total Wireless, compare the device offer.';
const PATH =
  '/total-wireless-guide-plans-free-phones-iphone-deals-coverage-and-costs';
const IMAGE =
  '/assets/Total-Wireless-Guide-Plans-Free-Phones-iPhone-Deals-Coverage-and-Costs.webp';

const FAQS = [
  {
    q: 'Is Total Wireless the same as Verizon?',
    a: 'It is part of Verizon’s prepaid business and uses Verizon’s network. Its plans, billing, device offers, and customer support are handled through Total Wireless.',
  },
  {
    q: 'Can existing customers get free phones?',
    a: 'Check the specific upgrade or device offer. A promotion for new customers who switch is not automatically available to an existing line.',
  },
  {
    q: 'Can I keep my current phone number?',
    a: 'You can request a transfer of an eligible number. Keep your old line active and use the correct account details and transfer PIN.',
  },
  {
    q: 'Is a free Total Wireless phone a government phone?',
    a: 'A carrier’s device promotion is separate from Lifeline eligibility. Confirm the phone offer and any benefit discount as separate parts of the order.',
  },
  {
    q: 'Does prepaid mean no credit check for phone financing?',
    a: 'No. Device financing has its own application and approval terms. Review them before accepting a loan.',
  },
  {
    q: 'Is the cheapest advertised price guaranteed for everyone?',
    a: 'No. It may require a new account, an eligible phone, Auto Pay, or a specific sales channel. Use the final written order to confirm your price.',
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
    dateModified: '2026-12-14',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Total Wireless Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <TotalWirelessGuideClient />
    </>
  );
}
