import FreeGooglePixelPhoneClient from './FreeGooglePixelPhoneClient';
import JsonLd from '../../components/JsonLd';
import { buildMetadata, buildPageSchema } from '../../lib/seo';

const TITLE = 'Free Google Pixel Phone: Government Programs, Eligibility, Providers &amp; How to Apply - Free Phone Wireless Zone';
const DESCRIPTION =
  'There is no government program that gives away free Google Pixel phones. The US government does not hand out Pixel devices directly. The only active federal';
const PATH = '/google-pixel-phone-government-programs-eligibility-providers-how-to-apply';
const IMAGE =
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85';

const FAQS = [
  {
    q: 'Does the government give out Google Pixel phones directly?',
    a: 'No. The government funds the Lifeline service discount. Approved providers supply the actual phones, and Pixel is offered as a promotional device when available.',
  },
  {
    q: 'Do Google employees get free Pixel phones?',
    a: 'Google employees do not universally receive free Pixel phones to keep for personal use. Many employees are issued current-generation Pixel or iPhone devices with paid cellular plans for work purposes.',
  },
  {
    q: 'Do Google employees receive a discount on Pixel phones?',
    a: 'They sometimes get 20% discount on hardware Google products including Pixel phones. The exact benefits vary depending on the employee’s role, team and location.',
  },
  {
    q: 'Do I need good credit to apply for Lifeline?',
    a: 'No. Lifeline applications do not require a credit check. Approval is based on income or program eligibility.',
  },
  {
    q: 'Can I get free Pixel offers on multiple lines?',
    a: 'Sometimes yes. If it’s a multi-line eligible promo then each line may qualify. But some offers are limited to one per account.',
  },
];

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: 'article',
  image: IMAGE,
});

export default function Page() {
  const schema = buildPageSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: 'Article',
    image: IMAGE,
    faqs: FAQS,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Free Google Pixel Phone Guide', path: PATH },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <FreeGooglePixelPhoneClient />
    </>
  );
}
