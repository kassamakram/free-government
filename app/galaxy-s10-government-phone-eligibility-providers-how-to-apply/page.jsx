import GalaxyS10Client from './GalaxyS10Client';
import { FAQS } from './GalaxyS10Article';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Free Galaxy S10 Government Phone 2026: Eligibility & How to Apply';
const DESCRIPTION =
  'Get a free or low-cost refurbished Galaxy S10 through Lifeline in 2026. Check eligibility (SNAP, Medicaid, low income), best providers like AirTalk Wireless, available models & simple application steps.';
const PATH = '/galaxy-s10-government-phone-eligibility-providers-how-to-apply';
const IMAGE = '/assets/Free-Galaxy-S10-Government-Phone-Eligibility.webp';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function GalaxyS10Page() {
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
      { name: 'Free Galaxy S10 Government Phone', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <GalaxyS10Client />
    </>
  );
}
