import CookiePolicyClient from './CookiePolicyClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Cookie Policy – FreePhoneWirelessZone';
const DESCRIPTION =
  'Learn how FreePhoneWirelessZone uses cookies and similar technologies for website functionality, analytics, advertising, and visitor preferences.';
const PATH = '/cookie-policy';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function CookiePolicyPage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Cookie Policy', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <CookiePolicyClient />
    </>
  );
}
