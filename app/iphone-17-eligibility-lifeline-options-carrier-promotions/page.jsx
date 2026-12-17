import Iphone17EligibilityClient from './Iphone17EligibilityClient';
import { FAQS } from './Iphone17EligibilityArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Free Government iPhone 17: Eligibility, Lifeline Options & Carrier Promotions - Free Phone Wireless Zone';
const DESCRIPTION =
  "You may get a free iPhone 17 but it's not always free. Lifeline and carrier deals are two ways of free iPhone 17 in 2026. But Lifeline usually offers old";
const PATH =
  '/iphone-17-eligibility-lifeline-options-carrier-promotions';
const IMAGE =
  '/assets/Free-Government-iPhone-17-Eligibility-Lifeline-Options-Carrier-Promotions.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function Iphone17EligibilityPage() {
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
      { name: 'Free Government iPhone 17', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <Iphone17EligibilityClient />
    </>
  );
}
