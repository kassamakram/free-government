import GovernmentCellPhoneClient from './GovernmentCellPhoneClient';
import { FAQS } from './GovernmentCellPhoneArticle';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Free Government Cell Phone: Lifeline Eligibility & Providers';
const DESCRIPTION =
  'Learn how to get a free government cell phone through Lifeline. Check eligibility, compare top providers, explore available plans, and apply today.';
const PATH =
  '/government-cell-phone-lifeline-eligibility-best-providers-how-to-apply';
const IMAGE = '/assets/Free-Government-Cell-Phone-Lifeline-Eligibility-Best.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function GovernmentCellPhonePage() {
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
      { name: 'Free Government Cell Phone', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <GovernmentCellPhoneClient />
    </>
  );
}
