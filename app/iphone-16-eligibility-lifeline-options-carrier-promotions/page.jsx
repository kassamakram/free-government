import Iphone16EligibilityClient from './Iphone16EligibilityClient';
import { FAQS } from './Iphone16EligibilityArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Free Government iPhone 16: Eligibility, Lifeline Options & Carrier Promotions - Free Phone Wireless Zone';
const DESCRIPTION =
  'People usually want a free Government iPhone 16 but finding the right information is not easy. You have seen ads that promise a free iPhone.They are often';
const PATH =
  '/iphone-16-eligibility-lifeline-options-carrier-promotions';
const IMAGE =
  '/assets/Free-Government-iPhone-16-Eligibility-Lifeline-Options-Carrier-Promotions.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function Iphone16EligibilityPage() {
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
      { name: 'Free Government iPhone 16', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <Iphone16EligibilityClient />
    </>
  );
}
