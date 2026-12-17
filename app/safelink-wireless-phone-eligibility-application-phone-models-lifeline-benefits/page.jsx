import SafeLinkWirelessClient from './SafeLinkWirelessClient';
import { FAQS } from './SafeLinkWirelessArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'SafeLink Wireless Free Phone: Eligibility, Application, Phone Models & Lifeline Benefits (2026) - Free Phone Wireless Zone';
const DESCRIPTION =
  'SafeLink Wireless does offer free phones to qualifying customers through the Lifeline program. You have to qualify the Lifeline requirements to get this free';
const PATH =
  '/safelink-wireless-phone-eligibility-application-phone-models-lifeline-benefits';
const IMAGE =
  '/assets/SafeLink-Wireless-Free-Phone-Eligibility-Application-Phone-Models-Lifeline-Benefits.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function SafeLinkWirelessPage() {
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
      { name: 'SafeLink Wireless Free Phone', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <SafeLinkWirelessClient />
    </>
  );
}
