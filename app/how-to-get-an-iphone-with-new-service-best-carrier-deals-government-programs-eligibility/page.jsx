import FreeIphoneWithNewServiceClient from './FreeIphoneWithNewServiceClient';
import { FAQS } from './FreeIphoneWithNewServiceArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'How to Get a Free iPhone With The New Service: Best Carrier Deals, Government Programs & Eligibility - Free Phone Wireless Zone';
const DESCRIPTION =
  'Getting a free iPhone with the new service is possible. The right choice depends on your needs and eligibility. Carrier deals can help you get newer iPhone';
const PATH =
  '/how-to-get-an-iphone-with-new-service-best-carrier-deals-government-programs-eligibility';
const IMAGE =
  '/assets/How-to-Get-a-Free-iPhone-With-New-Service-Best-Carrier-Deals-Government-Programs-Eligibility.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function FreeIphoneWithNewServicePage() {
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
      { name: 'Free iPhone With New Service', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <FreeIphoneWithNewServiceClient />
    </>
  );
}
