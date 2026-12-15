import AirtalkWirelessVsTruconnectWhichFreeGovernmentPhoneProviderIsBetterClient from './AirtalkWirelessVsTruconnectWhichFreeGovernmentPhoneProviderIsBetterClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'AirTalk Wireless vs TruConnect: Which Free Government Phone Provider Is Better?  - Free Phone Wireless Zone';
const DESCRIPTION =
  'AirTalk Wireless and TruConnect are government supported phone providers. Both offer Lifeline benefits to people who meet the program rules. Eligible';
const PATH =
  '/airtalk-wireless-vs-truconnect-which-free-government-phone-provider-is-better';
const IMAGE =
  '/assets/AirTalk-Wireless-vs-TruConnect-Which-Free-Government-Phone-Provider-Is-Better-.webp';

const FAQS = [
  {
    q: 'What to do if you are denied?',
    a: 'Check the reason, fix any issue and apply again if you still qualify.',
  },
  {
    q: 'Which provider has better phone options?',
    a: 'AirTalk Wireless offers more phone and upgrade choices depending on your area.',
  },
  {
    q: 'How fast can I receive a free government phone?',
    a: 'Delivery time varies but your phone arrives after your application is approved.',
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
      { name: 'Airtalk Wireless Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <AirtalkWirelessVsTruconnectWhichFreeGovernmentPhoneProviderIsBetterClient />
    </>
  );
}
