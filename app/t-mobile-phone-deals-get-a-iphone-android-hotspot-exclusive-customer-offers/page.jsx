import TMobilePhoneDealsClient from './TMobilePhoneDealsClient';
import { FAQS } from './TMobilePhoneDealsArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'T-Mobile Free Phone Deals: How to Get a Free iPhone, Android, Hotspot & Exclusive Customer Offers';
const DESCRIPTION =
  'T-Mobile does not offer completely FREE phones under Lifeline like many other providers. They often run promotions of free phones but they are not completely';
const PATH =
  '/t-mobile-phone-deals-get-a-iphone-android-hotspot-exclusive-customer-offers';
const IMAGE =
  '/assets/T-Mobile-Free-Phone-Deals-How-to-Get-a-Free-iPhone-Android-Hotspot.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function TMobilePhoneDealsPage() {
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
      { name: 'T-Mobile Free Phone Deals', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <TMobilePhoneDealsClient />
    </>
  );
}
