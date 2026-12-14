'use client';

import { usePathname } from 'next/navigation';

const TRAILS = {
  '/about': [
    { name: 'Home', href: '/' },
    { name: 'About Us' },
  ],
  '/document': [
    { name: 'Home', href: '/' },
    { name: 'Required Documents' },
  ],
  '/how-to-apply': [
    { name: 'Home', href: '/' },
    { name: 'How to Apply' },
  ],
  '/blog': [
    { name: 'Home', href: '/' },
    { name: 'Blog' },
  ],
  '/contact': [
    { name: 'Home', href: '/' },
    { name: 'Contact Us' },
  ],
  '/check-eligibility': [
    { name: 'Home', href: '/' },
    { name: 'Check Eligibility' },
  ],
  '/privacy-policy': [
    { name: 'Home', href: '/' },
    { name: 'Privacy Policy' },
  ],
  '/cookie-policy': [
    { name: 'Home', href: '/' },
    { name: 'Cookie Policy' },
  ],
  '/disclaimer': [
    { name: 'Home', href: '/' },
    { name: 'Disclaimer' },
  ],
  '/terms-of-service': [
    { name: 'Home', href: '/' },
    { name: 'Terms of Service' },
  ],
  '/can-you-get-a-government-apple-ipad': [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Free Government Apple iPad Guide' },
  ],
  '/phones-when-you-switch-complete-carrier-comparison': [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Carrier Switching Comparison' },
  ],
  '/government-hotspot-device-guide-top-providers-eligibility': [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Government Hotspot Device Guide' },
  ],
  '/google-pixel-phone-government-programs-eligibility-providers-how-to-apply': [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Free Google Pixel Phone Guide' },
  ],
  '/total-wireless-guide-plans-free-phones-iphone-deals-coverage-and-costs': [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Total Wireless Guide' },
  ],
  '/cintex-wireless-free-iphone-eligibility-available-models-reviews-how-to-apply': [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'Cintex Wireless Free iPhone' },
  ],
};

function titleFromSlug(slug) {
  return decodeURIComponent(slug)
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function trailForPath(path) {
  if (TRAILS[path]) return TRAILS[path];

  const segments = path.split('/').filter(Boolean);
  if (segments.length === 0) return null;

  const items = [{ name: 'Home', href: '/' }];
  let acc = '';

  segments.forEach((segment, index) => {
    acc += `/${segment}`;
    const isLast = index === segments.length - 1;
    const known = TRAILS[acc];
    const name = known ? known[known.length - 1].name : titleFromSlug(segment);
    items.push(isLast ? { name } : { name, href: acc });
  });

  return items;
}

export default function Breadcrumbs() {
  const pathname = usePathname() || '/';
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const items = path === '/' ? null : trailForPath(path);

  if (!items || items.length < 2) return null;

  return (
    <nav className="site-breadcrumbs" aria-label="Breadcrumb">
      <ol className="wrap">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`}>
              {isCurrent || !item.href ? (
                <span aria-current={isCurrent ? 'page' : undefined}>{item.name}</span>
              ) : (
                <a href={item.href}>{item.name}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
