import TermOfServiceClient from './TermsOfServiceClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Terms of Service | FreePhoneWirelessZone';
const DESCRIPTION =
  'Understand the Terms of Service for FreePhoneWirelessZone, including information use, providers, privacy, and important limitations.';
const PATH = '/terms-of-service';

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
      { name: 'Terms of Service', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <TermOfServiceClient />
    </>
  );
}
