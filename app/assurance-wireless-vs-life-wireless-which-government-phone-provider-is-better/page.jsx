import AssuranceWirelessVsLifeWirelessWhichGovernmentPhoneProviderIsBetterClient from './AssuranceWirelessVsLifeWirelessWhichGovernmentPhoneProviderIsBetterClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Assurance Wireless vs Life Wireless: Which Free Government Phone Provider Is Better?  - Free Phone Wireless Zone';
const DESCRIPTION =
  'Both Assurance Wireless and Life Wireless offer free Lifeline phone service to eligible users but they are not the same. The phones, monthly data, network';
const PATH =
  '/assurance-wireless-vs-life-wireless-which-government-phone-provider-is-better';
const IMAGE =
  '/assets/Assurance-Wireless-vs-Life-Wireless-Which-Free-Government-Phone-Provider-Is-Better.webp';

const FAQS = [
  {
    q: 'What happens if my free phone is lost or damaged?',
    a: 'Contact your provider as soon as possible. Replacement phone options and fees depend on the provider\'s policies and your account status.',
  },
  {
    q: 'Can I use my phone while traveling in the United States?',
    a: 'Yes. Your phone works anywhere your provider\'s network has coverage.',
  },
  {
    q: 'Does either provider offer 5G service?',
    a: 'Yes. Both providers support 5G on compatible phones in areas where 5G coverage is available.',
  },
  {
    q: 'Do I have to renew my Lifeline benefits every year?',
    a: 'Yes. Lifeline customers must complete annual recertification to keep receiving free monthly service. If you do not recertify on time then your benefits may end.',
  },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function AssuranceWirelessVsLifeWirelessWhichGovernmentPhoneProviderIsBetterPage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'Article',
    image: IMAGE,
    faqs: FAQS,
    dateModified: '2026-12-16',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Assurance Wireless vs Life Wireless', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <AssuranceWirelessVsLifeWirelessWhichGovernmentPhoneProviderIsBetterClient />
    </>
  );
}
