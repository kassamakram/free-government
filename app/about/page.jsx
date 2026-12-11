import AboutClient from './AboutClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'About Us | FreePhoneWirelessZone';
const DESCRIPTION =
  'Learn about FreePhoneWirelessZone, our mission, editorial approach, provider research, and commitment to clear information about Lifeline and affordable phone resources.';
const PATH = '/about';
const IMAGE =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: IMAGE,
});

export default function AboutPage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'AboutPage',
    image: IMAGE,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <AboutClient />
    </>
  );
}
