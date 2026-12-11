import DocumentClient from './DocumentClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Documents Required for a Free Government Phone in 2026 | FreePhoneWirelessZone';
const DESCRIPTION =
  'Find documents you may need for a Lifeline application, including proof of identity, address, income and program participation. Interactive preparation checklist.';
const PATH = '/document';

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
      { name: 'Required Documents', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <DocumentClient />
    </>
  );
}
