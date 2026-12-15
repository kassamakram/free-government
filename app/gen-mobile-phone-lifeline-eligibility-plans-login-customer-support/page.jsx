import GenMobilePhoneLifelineEligibilityPlansLoginCustomerSupportClient from './GenMobilePhoneLifelineEligibilityPlansLoginCustomerSupportClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE =
  'Gen Mobile Free Phone: Lifeline Eligibility, Plans, Login &amp; Customer Support  - Free Phone Wireless Zone';
const DESCRIPTION =
  'Gen Mobile is another hope for people qualifying with Lifeline to stay connected with free or low-cost wireless service. While it&#039;s free, their name is less';
const PATH =
  '/gen-mobile-phone-lifeline-eligibility-plans-login-customer-support';
const IMAGE =
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85';

const FAQS = [
  {
    q: 'Can I buy extra data with Gen Mobile?',
    a: 'Yes. You can purchase additional data through your account or the MyGenMobile app if you use all of your monthly high-speed data.',
  },
  {
    q: 'Can I pay my Gen Mobile bill online?',
    a: 'Yes. You can pay your bill through your Gen Mobile online account or the MyGenMobile app.',
  },
  {
    q: 'Does Gen Mobile offer international calling?',
    a: 'Yes. Many Gen Mobile plans allow you to stay connected with family and friends in supported countries.',
  },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function GenMobilePhoneLifelineEligibilityPlansLoginCustomerSupportPage() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'Article',
    image: IMAGE,
    faqs: FAQS,
    dateModified: '2026-12-16',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Gen Mobile Free Phone Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <GenMobilePhoneLifelineEligibilityPlansLoginCustomerSupportClient />
    </>
  );
}
