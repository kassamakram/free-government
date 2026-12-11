import BlogClient from './BlogClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'All Articles & Guides | FreePhoneWirelessZone';
const DESCRIPTION =
  'Browse all FreePhoneWirelessZone guides about Lifeline eligibility, free government phone programs, applications, providers and online safety.';
const PATH = '/blog';
const IMAGE =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: IMAGE,
});

export default function Page() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'CollectionPage',
    image: IMAGE,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <BlogClient />
    </>
  );
}
