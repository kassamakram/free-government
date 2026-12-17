import AirtalkVsAssuranceClient from './AirtalkVsAssuranceClient';
import { FAQS } from './AirtalkVsAssuranceArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'AirTalk Wireless vs. Assurance Wireless: Who Has the Best Free Phone  - Free Phone Wireless Zone';
const DESCRIPTION =
  'We reached out to Esther Alexis (Customer Service Representative at Assurance Wireless), Trenneisha Reed (Marketing Representative at Assurance Wireless) and';
const PATH =
  '/airtalk-wireless-vs-assurance-wireless-who-has-the-best-phone';
const IMAGE =
  '/assets/AirTalk-Wireless-vs.-Assurance-Wireless-Who-Has-the-Best-Free-Phone-.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function AirtalkVsAssurancePage() {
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
      { name: 'AirTalk Wireless vs. Assurance Wireless', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <AirtalkVsAssuranceClient />
    </>
  );
}
