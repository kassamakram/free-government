import XfinityPhoneDealsClient from './XfinityPhoneDealsClient';
import { FAQS } from './XfinityPhoneDealsArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Xfinity Free Phone Deals: How to Get a Free Phone, iPhone Offers & Mobile Promotions - Free Phone Wireless Zone';
const DESCRIPTION =
  'Getting a free phone from Xfinity Mobile seems easy but every carrier offer has rules. Some deals need a trade-in. Some offers need a new mobile line, a';
const PATH =
  '/xfinity-phone-deals-how-to-get-a-phone-iphone-offers-mobile-promotions';
const IMAGE =
  '/assets/Xfinity-Free-Phone-Deals-How-to-Get-a-Free-Phone-iPhone-Offers-Mobile-Promotions.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function XfinityPhoneDealsPage() {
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
      { name: 'Xfinity Free Phone Deals', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <XfinityPhoneDealsClient />
    </>
  );
}
