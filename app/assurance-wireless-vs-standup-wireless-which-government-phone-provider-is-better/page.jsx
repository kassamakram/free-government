import AssuranceWirelessVsStandupWirelessWhichGovernmentPhoneProviderIsBetterClient from './AssuranceWirelessVsStandupWirelessWhichGovernmentPhoneProviderIsBetterClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Assurance Wireless vs StandUp Wireless: Which Free Government Phone Provider Is Better? - Free Phone Wireless Zone';
const DESCRIPTION =
  'Assurance Wireless and StandUp Wireless both offer Lifeline service to eligible customers. But picking the right provider feels tough. Their phone choices.';
const PATH =
  '/assurance-wireless-vs-standup-wireless-which-government-phone-provider-is-better';
const IMAGE =
  '/assets/Assurance-Wireless-vs-StandUp-Wireless-Which-Free-Government-Phone-Provider-Is-Better.webp';

const FAQS = [
  {
    q: 'Which provider is better if you use a lot of mobile data?',
    a: 'Assurance Wireless is better because it offers up to 10GB of high-speed data.',
  },
  {
    q: 'Which provider is easier to switch to?',
    a: 'StandUp Wireless is easier based on your phone and local service options.',
  },
  {
    q: 'Does Assurance Wireless or StandUp Wireless offer free international calling?',
    a: 'No, free international calling is not part of either provider basic Lifeline service.',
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
      { name: 'Assurance Wireless Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <AssuranceWirelessVsStandupWirelessWhichGovernmentPhoneProviderIsBetterClient />
    </>
  );
}
