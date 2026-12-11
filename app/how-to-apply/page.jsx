import FreeGovernmentPhoneClient from './FreeGovernmentPhoneClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'How to Apply for a Free Government Phone in 2026 | FreePhoneWirelessZone';
const DESCRIPTION =
  'Learn how to apply for a free government phone through Lifeline. Check eligibility, prepare documents, choose a provider, and follow the official application process.';
const PATH = '/how-to-apply';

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
      { name: 'How to Apply', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <FreeGovernmentPhoneClient />
    </>
  );
}
