import LifeWirelessFreePhoneClient from './LifeWirelessFreePhoneClient';
import { FAQS } from './LifeWirelessFreePhoneArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Life Wireless Free Phone: Eligibility, Plans, BYOD, Activation & Customer Support  - Free Phone Wireless Zone';
const DESCRIPTION =
  'Life Wireless is one of your options in 2026 if you need a free government phone. The company takes part in the Lifeline program and offers free monthly phone ';
const PATH =
  '/life-wireless-free-phone-eligibility-plans-byod-activation-customer-support';
const IMAGE =
  '/assets/Life-Wireless-Free-Phone-Eligibility-Plans-BYOD-Activation-Customer-Support-.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function LifeWirelessFreePhonePage() {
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
      { name: 'Life Wireless Free Phone', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <LifeWirelessFreePhoneClient />
    </>
  );
}
