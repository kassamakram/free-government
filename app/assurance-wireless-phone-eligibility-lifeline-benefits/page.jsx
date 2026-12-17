import AssuranceWirelessFreePhoneClient from './AssuranceWirelessFreePhoneClient';
import { FAQS } from './AssuranceWirelessFreePhoneArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Assurance Wireless Free Phone: Eligibility, Lifeline Benefits, Application & Customer Support  - Free Phone Wireless Zone';
const DESCRIPTION =
  'Applying for an Assurance Wireless free phone is quick and easy.';
const PATH =
  '/assurance-wireless-phone-eligibility-lifeline-benefits';
const IMAGE =
  '/assets/Assurance-Wireless-Free-Phone-Eligibility-Lifeline-Benefits-Application-Customer-Support-.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function AssuranceWirelessFreePhonePage() {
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
      { name: 'Assurance Wireless Free Phone', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <AssuranceWirelessFreePhoneClient />
    </>
  );
}
