import HowToGetIphone17ProMaxClient from './HowToGetIphone17ProMaxClient';
import { FAQS } from './HowToGetIphone17ProMaxArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'How to Get a Free iPhone 17 Pro Max: Verizon, T-Mobile, AT&T, Xfinity & Government Offers  - Free Phone Wireless Zone';
const DESCRIPTION =
  'Getting a free iPhone 17 Pro Max is exciting but many offers come with important conditions. Some wireless carriers offer the phone through trade-in deals,';
const PATH =
  '/how-to-get-an-iphone-17-pro-max-verizon-t-mobile-att-xfinity-government-offers';
const IMAGE =
  '/assets/How-to-Get-a-Free-iPhone-17-Pro-Max-Verizon-T-Mobile-ATT-Xfinity-Government-Offers-.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function HowToGetIphone17ProMaxPage() {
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
      { name: 'How to Get a Free iPhone 17 Pro Max', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <HowToGetIphone17ProMaxClient />
    </>
  );
}
