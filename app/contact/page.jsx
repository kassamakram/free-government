import ContactClient from './ContactClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Contact Us – FreePhoneWirelessZone';
const DESCRIPTION =
  'Contact FreePhoneWirelessZone with questions, content corrections, partnership inquiries, or feedback about our wireless assistance guides.';
const PATH = '/contact';
const IMAGE =
  'https://images.unsplash.com/photo-1766066014237-00645c74e9c6?auto=format&fit=crop&w=1200&q=85';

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
    type: 'ContactPage',
    image: IMAGE,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <ContactClient />
    </>
  );
}
