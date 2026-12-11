'use client';

import { useEffect } from 'react';

export default function InternalLinkBehavior() {
  useEffect(() => {
    const applyExternalNofollow = () => {
      document.querySelectorAll('a[href]').forEach((anchor) => {
        const rawHref = anchor.getAttribute('href');
        if (!rawHref || !/^https?:\/\//i.test(rawHref)) return;
        try {
          const url = new URL(rawHref, window.location.href);
          const isOwnDomain =
            url.origin === window.location.origin ||
            url.hostname === 'freephonewirelesszone.com' ||
            url.hostname.endsWith('.freephonewirelesszone.com');
          if (isOwnDomain) return;

          const existingRel = (anchor.getAttribute('rel') || '')
            .split(/\s+/)
            .filter(Boolean);
          const nextRel = Array.from(
            new Set([...existingRel, 'nofollow', 'noopener', 'noreferrer'])
          ).join(' ');
          anchor.setAttribute('rel', nextRel);
        } catch {
          // ignore malformed href
        }
      });
    };

    applyExternalNofollow();
    const observer = new MutationObserver(applyExternalNofollow);
    observer.observe(document.body, { childList: true, subtree: true });

    const handleInternalLink = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const targetElement =
        event.target instanceof Element ? event.target : null;
      const link = targetElement?.closest('a[href]');
      if (!link) return;

      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref === '#') return;

      let url;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash ||
        url.hash === '#'
      ) {
        return;
      }

      let targetId;
      try {
        targetId = decodeURIComponent(url.hash.slice(1));
      } catch {
        targetId = url.hash.slice(1);
      }

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });

      const cleanUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(window.history.state, '', cleanUrl);
    };

    document.addEventListener('click', handleInternalLink, true);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleInternalLink, true);
    };
  }, []);

  return null;
}
