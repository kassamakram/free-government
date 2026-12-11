import PolicyClient from './PolicyClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Privacy Policy – FreePhoneWirelessZone';
const DESCRIPTION =
  'Read the FreePhoneWirelessZone Privacy Policy to learn how visitor information, cookies, advertising, and privacy requests are handled.';
const PATH = '/privacy-policy';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function Page() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <PolicyClient />
    </>
  );
}
