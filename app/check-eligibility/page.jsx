import CheckEligibilityClient from './CheckEligibilityClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Free Government Phone Eligibility Checker – 2026 | FreePhoneWirelessZone';
const DESCRIPTION =
  'Check potential Lifeline eligibility through qualifying programs or the 2026 income guidelines. Use our independent educational checker and find official next steps.';
const PATH = '/check-eligibility';

const FAQS = [
  {
    q: 'How do I know if I qualify for a free government phone?',
    a: 'You may qualify for Lifeline through a standard qualifying program or household income at or below 135% of the applicable federal poverty guideline. A free device depends on the provider and is not guaranteed.',
  },
  {
    q: 'Can I qualify with SNAP or an EBT card?',
    a: 'SNAP participation is a qualifying route. An EBT card alone may not provide the documentation required for official verification.',
  },
  {
    q: 'Can I qualify with Medicaid?',
    a: 'Yes. Medicaid is a standard federal qualifying program, subject to verification and other Lifeline rules.',
  },
  {
    q: 'Does SSI qualify for Lifeline?',
    a: 'Yes. Supplemental Security Income (SSI) is a standard qualifying program.',
  },
  {
    q: 'Does SSDI automatically qualify me?',
    a: 'No. SSDI by itself is not a standard federal qualifying program. Income or another qualifying program may provide a route.',
  },
  {
    q: 'Does WIC automatically qualify me?',
    a: 'No. WIC alone is not a standard federal qualifying program for Lifeline.',
  },
  {
    q: 'Do retirement benefits automatically qualify me?',
    a: 'No. Social Security retirement benefits alone are not a standard qualifying program.',
  },
  {
    q: 'Can two people at the same address receive Lifeline?',
    a: 'Generally only one Lifeline benefit is permitted per economic household. Separate economic households at one address may require a household worksheet.',
  },
  {
    q: 'Does your checker guarantee an approval?',
    a: 'No. This is an independent, educational screening tool, not an official Lifeline approval.',
  },
  {
    q: 'What if my income is above the limit?',
    a: 'Review your household definition and whether you receive a qualifying program benefit. Special Tribal rules or survivor support may be relevant in some cases.',
  },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function CheckEligibilityPage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    faqs: FAQS,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Check Eligibility', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <CheckEligibilityClient />
    </>
  );
}
