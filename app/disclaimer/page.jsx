import DisclaimerClient from './DisclaimerClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Disclaimer – FreePhoneWirelessZone';
const DESCRIPTION =
  'Read the FreePhoneWirelessZone disclaimer covering independent research, government non-affiliation, Lifeline eligibility, advertising, affiliate links, and third-party information.';
const PATH = '/disclaimer';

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
      { name: 'Disclaimer', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <DisclaimerClient />
    </>
  );
}
