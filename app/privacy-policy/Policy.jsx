'use client';

import { useEffect, useRef, useState } from 'react';
import './policy.css';

const PRIVACY_TOPICS = {
  info: {
    label: '01 / INFORMATION',
    title: 'Know what data may be collected.',
    text: 'Learn about the information you share with us and the technical information collected during a visit.',
    href: '#information',
  },
  cookies: {
    label: '02 / TRACKING',
    title: 'Understand cookies and third parties.',
    text: 'See how optional analytics, advertising and external services may interact with website information.',
    href: '#cookies',
  },
  rights: {
    label: '03 / YOUR CHOICES',
    title: 'Explore the choices available to you.',
    text: 'Read about applicable privacy rights, opt-out options and how to contact the team with a request.',
    href: '#rights',
  },
};

const PRIVACY_TABS = [
  { id: 'info', symbol: '01', name: 'What we collect' },
  { id: 'cookies', symbol: '02', name: 'Cookies & partners' },
  { id: 'rights', symbol: '03', name: 'Your privacy rights' },
];

const STUDIO_MODES = [
  { id: 'reading', count: '01', label: 'Reading an article' },
  { id: 'contact', count: '02', label: 'Contacting our team' },
  { id: 'features', count: '03', label: 'Using website features' },
];

const STUDIO_SCENES = {
  reading: {
    eyebrow: 'WHEN YOU BROWSE',
    title: 'Reading our guides',
    description:
      'You can read ordinary information pages without filling out a contact form. Website hosting, logs and any enabled analytics may still collect technical visit data.',
    list: [
      'IP address, device and browser information',
      'Pages viewed and website interactions',
      'Visit time and referring website',
      'General usage and performance data',
    ],
    note:
      'Simply browsing does not mean you have submitted your name or email address.',
    browserLabel: 'INFORMATIONAL ARTICLE',
    browserTitle: 'Explore your options',
    icon: '▤',
    bubbleOne: 'No contact form required',
    bubbleTwo: 'Technical visit data may be collected',
  },
  contact: {
    eyebrow: 'WHEN YOU REACH OUT',
    title: 'Information you choose to share',
    description:
      'If you contact us or submit an inquiry, you may voluntarily send details that help us understand and respond to your message.',
    list: [
      'Your name and email address',
      'Questions, feedback, or inquiry details',
      'Other information you voluntarily include',
      'Newsletter information, if that feature is offered',
    ],
    note:
      'Please do not include Social Security numbers, EBT PINs, passwords, or identity documents.',
    browserLabel: 'CONTACT FORM',
    browserTitle: 'Send us a message',
    icon: '✉',
    bubbleOne: 'Details you enter',
    bubbleTwo: 'Only share what is necessary',
  },
  features: {
    eyebrow: 'WHEN YOU USE A FEATURE',
    title: 'Features and website interactions',
    description:
      'Some optional website features and third-party technologies may process technical or preference information when they are enabled.',
    list: [
      'Selected preferences or feature interactions',
      'Usage and performance information',
      'Cookies or similar technologies, where used',
      'Other details disclosed by the individual feature',
    ],
    note:
      'Whether information is stored or transmitted depends on how a specific feature is implemented.',
    browserLabel: 'WEBSITE FEATURES',
    browserTitle: 'Explore useful tools',
    icon: '◫',
    bubbleOne: 'Feature settings may vary',
    bubbleTwo: 'Review each feature’s notice',
  },
};

const PROTECT_ITEMS = [
  'Social Security numbers',
  'Government ID numbers',
  'EBT card details or PINs',
  'Medicaid ID numbers',
  'Benefit account passwords',
  'Official application documents',
];

const USECASES = [
  { num: '01 / RESPOND', title: 'Answer questions and messages', desc: 'Review inquiries and provide responses where appropriate.' },
  { num: '02 / IMPROVE', title: 'Make guides more useful', desc: 'Understand which topics and pages visitors use.' },
  { num: '03 / OPERATE', title: 'Maintain performance', desc: 'Identify technical problems and improve reliability.' },
  { num: '04 / PROTECT', title: 'Help prevent abuse', desc: 'Detect spam, suspicious activity and unauthorized access.' },
];

const COOKIE_TABS = [
  { id: 'essential', label: 'Essential cookies' },
  { id: 'analytics', label: 'Analytics cookies' },
  { id: 'advertising', label: 'Advertising cookies' },
  { id: 'preferences', label: 'Preference cookies' },
];

const COOKIE_INFO = {
  essential: {
    label: 'COOKIE CATEGORY 01',
    title: 'Essential cookies',
    desc: 'These can support basic website functionality, security, and navigation. The specific essential cookies used depend on the website\u2019s installed features.',
  },
  analytics: {
    label: 'COOKIE CATEGORY 02',
    title: 'Analytics cookies',
    desc: 'Analytics technologies may help understand visits, popular pages, traffic sources and website performance. Google Analytics or similar tools may be used if enabled.',
  },
  advertising: {
    label: 'COOKIE CATEGORY 03',
    title: 'Advertising cookies',
    desc: 'Advertising networks may use cookies or similar technology to show and measure advertisements, including personalized ads where applicable and permitted.',
  },
  preferences: {
    label: 'COOKIE CATEGORY 04',
    title: 'Preference cookies',
    desc: 'Preference cookies can help remember choices or website settings, when those features are implemented.',
  },
};

const ARTICLES = [
  {
    kicker: 'A / ADVERTISING',
    title: 'Google AdSense & advertising partners',
    desc: 'We may display third-party advertisements. Advertising services may use cookies or similar technologies for delivery, measurement, and personalization, depending on applicable settings.',
    links: [
      { text: 'Google Privacy Policy ↗', href: 'https://policies.google.com/privacy' },
      { text: 'Google My Ad Center ↗', href: 'https://myadcenter.google.com/' },
    ],
  },
  {
    kicker: 'B / ANALYTICS',
    title: 'Google Analytics & website measurement',
    desc: 'We may use analytics services to understand traffic, popular pages and website performance. Analytics providers may process information under their own terms.',
    links: [],
  },
  {
    kicker: 'C / AFFILIATE LINKS',
    title: 'Referral and commercial links',
    desc: 'Some links may be affiliate links. A third-party partner may use referral tracking technologies when a visitor follows those links.',
    links: [],
  },
  {
    kicker: 'D / EXTERNAL PROVIDERS',
    title: 'Wireless providers and official resources',
    desc: "When you visit AirTalk Wireless, SafeLink, Assurance Wireless, or another provider, that provider's privacy policy applies to information you submit there. We do not control third-party collection practices.",
    links: [],
  },
];

const SECURITY_STEPS = [
  {
    index: '01 / SECURITY',
    title: 'Reasonable protection',
    desc: 'We take measures intended to reduce the risk of unauthorized access, misuse, alteration or disclosure of information submitted to us.',
  },
  {
    index: '02 / RETENTION',
    title: 'Only as long as needed',
    desc: 'Information may be kept for responding to inquiries, website operations, legal obligations, dispute resolution or other legitimate purposes.',
  },
  {
    index: '03 / REMOVAL',
    title: 'Appropriate handling',
    desc: 'When information is no longer required, we aim to delete or otherwise handle it appropriately, subject to applicable requirements.',
  },
];

const ACCORDIONS = [
  {
    title: 'California privacy rights (CCPA / CPRA)',
    answer:
      'Eligible California residents may have rights to know, access, correct, or delete certain personal information and to opt out of qualifying sales or sharing. Applicable exceptions and business-coverage requirements apply.',
  },
  {
    title: 'GDPR data protection rights',
    answer:
      'Where GDPR applies, individuals may have rights of access, rectification, erasure, restriction, portability, objection and withdrawal of consent when applicable. These rights depend on the circumstances and legal basis for processing.',
  },
  {
    title: 'Privacy rights in other locations',
    answer:
      'Other jurisdictions may provide additional privacy rights. We review qualifying requests according to the laws that apply to our website and activities.',
  },
  {
    title: 'How to request access, correction or deletion',
    answer:
      'Contact us using the privacy inquiry section below. Please describe your request clearly. We may need to verify your request before responding, as permitted or required by applicable law.',
  },
];

export default function PolicyClient() {
  const pageRef = useRef(null);
  const progressRef = useRef(null);

  const [privacyTopic, setPrivacyTopic] = useState('info');
  const [studioMode, setStudioMode] = useState('reading');
  const [activeCookie, setActiveCookie] = useState('essential');
  const [openAccordions, setOpenAccordions] = useState(() =>
    ACCORDIONS.map((_, i) => i === 0)
  );
  const [readingMode, setReadingMode] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form state
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [request, setRequest] = useState('General privacy question');
  const [details, setDetails] = useState('');

  // Enable smooth scroll while mounted
  useEffect(() => {
    const root = document.documentElement;
    const prevBehavior = root.style.scrollBehavior;
    const prevPadding = root.style.scrollPaddingTop;
    root.style.scrollBehavior = 'smooth';
    root.style.scrollPaddingTop = '24px';
    return () => {
      root.style.scrollBehavior = prevBehavior;
      root.style.scrollPaddingTop = prevPadding;
    };
  }, []);

  // Reading-progress bar
  useEffect(() => {
    const update = () => {
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - h.clientHeight);
      const pct = (100 * h.scrollTop) / max;
      if (progressRef.current) {
        progressRef.current.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Fade-in on scroll
  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return;
    if (!('IntersectionObserver' in window)) {
      pageRef.current
        .querySelectorAll('.fwz-fadein')
        .forEach((el) => el.classList.add('fwz-seen'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fwz-seen');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    pageRef.current
      .querySelectorAll('.fwz-fadein')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (index) => {
    setOpenAccordions((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const handleCopyEmail = async () => {
    const addr = 'info@freephonewirelesszone.com';
    try {
      await navigator.clipboard.writeText(addr);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Fallback: do nothing special
    }
  };

  const handlePrivacySubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.reportValidity && !form.reportValidity()) return;

    const subject = encodeURIComponent(`[Privacy request] ${request}`);
    const body = encodeURIComponent(
      `Name: ${fullname}\nEmail: ${email}\nRequest: ${request}\n\n${details}`
    );
    window.location.href = `mailto:info@freephonewirelesszone.com?subject=${subject}&body=${body}`;
  };

  const activeScene = STUDIO_SCENES[studioMode];
  const activeCookieInfo = COOKIE_INFO[activeCookie];
  const activeTopic = PRIVACY_TOPICS[privacyTopic];

  return (
    <div
      className={'fwz-page' + (readingMode ? ' fwz-reader' : '')}
      ref={pageRef}
    >
      {/* Progress bar */}
      <div className="fwz-bar" ref={progressRef} aria-hidden="true" />

      <main>
        {/* ==================== HERO ==================== */}
        <section className="fwz-hero fwz-hero-v2" aria-labelledby="privacy-heading">
          <div className="fwz-glow fwz-glow-one" />
          <div className="fwz-glow fwz-glow-two" />
          <div className="fwz-wrap fwz-hero-inner">
            <div className="fwz-crumb">
              HOME <span> / </span> LEGAL CENTER <span> / </span> PRIVACY POLICY
            </div>
            <div className="fwz-hero-topline">
              <span className="fwz-pulse" />
              OUR PRIVACY COMMITMENT
              <span className="fwz-topline-rule" />
              EFFECTIVE FEBRUARY 2026
            </div>
            <h1 id="privacy-heading">
              Your information.
              <br />
              <span>Your right to know.</span>
            </h1>
            <p className="fwz-hero-desc"style={{ color: '#ffffff' }}>
              A clear, straightforward guide to what information
              FreePhoneWirelessZone may collect, why it&apos;s used, and the
              privacy choices available to you.
            </p>
            <div className="fwz-hero-ctas">
              <a href="#information" className="fwz-cta-primary">
                Read the policy <span>↘</span>
              </a>
              <a href="#contact" className="fwz-cta-secondary">
                Contact our privacy team <span>↗</span>
              </a>
            </div>

            <div className="fwz-explorer" aria-label="Explore privacy topics">
              <div className="fwz-explorer-header">
                <span>EXPLORE THE POLICY</span>
                <span className="fwz-explorer-hint">
                  Choose a topic to preview <span aria-hidden="true">↓</span>
                </span>
              </div>
              <div
                className="fwz-explorer-grid"
                role="tablist"
                aria-label="Privacy topics"
              >
                {PRIVACY_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={
                      'fwz-topic' +
                      (privacyTopic === t.id ? ' fwz-is-active' : '')
                    }
                    role="tab"
                    aria-selected={privacyTopic === t.id}
                    onClick={() => setPrivacyTopic(t.id)}
                  >
                    <span className="fwz-topic-symbol">{t.symbol}</span>
                    <span className="fwz-topic-name">{t.name}</span>
                    <span className="fwz-topic-arrow">↗</span>
                  </button>
                ))}
              </div>
              <div className="fwz-topic-panel" role="tabpanel" tabIndex={0}>
                <div>
                  <span className="fwz-panel-label">{activeTopic.label}</span>
                  <h2>{activeTopic.title}</h2>
                  <p>{activeTopic.text}</p>
                </div>
                <a href={activeTopic.href}>
                  Explore this topic <span>↗</span>
                </a>
              </div>
            </div>

            <div className="fwz-hero-foot">
              <span className="fwz-foot-mark">ⓘ</span>
              <p>
                Independent informational website. We do not process government
                applications or approve benefits.
              </p>
              <span className="fwz-foot-right">
                CLEAR INFORMATION • INFORMED CHOICES
              </span>
            </div>
          </div>
        </section>

        {/* ==================== JUMPBAR ==================== */}
        <div className="fwz-jumpbar">
          <div className="fwz-wrap fwz-jump-inner">
            <label>QUICKLY EXPLORE</label>
            <div className="fwz-jump-pills">
              <a href="#information">Information</a>
              <a href="#sensitive">Sensitive details</a>
              <a href="#usage">How we use data</a>
              <a href="#cookies">Cookies</a>
              <a href="#partners">Third parties</a>
              <a href="#security">Security</a>
              <a href="#rights">Your rights</a>
              <a href="#choices">Your choices</a>
              <a href="#contact">Contact</a>
            </div>
            <button
              className="fwz-btn fwz-btn-alt fwz-btn-small"
              type="button"
              aria-pressed={readingMode}
              onClick={() => setReadingMode((v) => !v)}
            >
              {readingMode ? 'Aa Standard text' : 'Aa Reading mode'}
            </button>
          </div>
        </div>

        {/* ==================== DATA STUDIO ==================== */}
        <section
          className="fwz-section fwz-data-studio"
          id="information"
          aria-labelledby="data-studio-heading"
        >
          <div className="fwz-wrap">
            <div className="fwz-studio-top fwz-fadein">
              <div>
                <div className="fwz-eyebrow">01 / INFORMATION WE COLLECT</div>
                <h2 id="data-studio-heading">
                  Your visit. <span>Different interactions.</span>
                  <br />
                  Different information.
                </h2>
              </div>
              <p>
                What may be collected depends on how you use FreePhoneWirelessZone.
                Explore common situations to understand the difference.
              </p>
            </div>

            <div
              className="fwz-studio-switch"
              role="tablist"
              aria-label="Explore information collection situations"
            >
              {STUDIO_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={studioMode === m.id}
                  className={
                    'fwz-studio-mode' +
                    (studioMode === m.id ? ' fwz-studio-active' : '')
                  }
                  onClick={() => setStudioMode(m.id)}
                >
                  <span className="fwz-studio-count">{m.count}</span>
                  <span>{m.label}</span>
                  <span className="fwz-studio-mode-arrow">↗</span>
                </button>
              ))}
            </div>

            <div className="fwz-studio-stage" role="tabpanel" tabIndex={0}>
              <div className="fwz-studio-visual" aria-hidden="true">
                <div className="fwz-studio-visual-glow" />
                <div className="fwz-studio-browser">
                  <div className="fwz-studio-browser-top">
                    <span className="fwz-browser-dots">● ● ●</span>
                    <span>freephonewirelesszone.com</span>
                    <span>⌕</span>
                  </div>
                  <div className="fwz-browser-inner">
                    <div className="fwz-browser-mini-label">
                      {activeScene.browserLabel}
                    </div>
                    <div className="fwz-browser-title">
                      {activeScene.browserTitle}
                    </div>
                    <div className="fwz-browser-line fwz-browser-line-long" />
                    <div className="fwz-browser-line fwz-browser-line-medium" />
                    <div className="fwz-browser-line fwz-browser-line-short" />
                    <div className="fwz-browser-graphic">
                      <div className="fwz-graphic-icon">{activeScene.icon}</div>
                      <div>
                        <div className="fwz-browser-line fwz-browser-line-medium" />
                        <div className="fwz-browser-line fwz-browser-line-short" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="fwz-studio-bubble fwz-bubble-one">
                  {activeScene.bubbleOne}
                </div>
                <div className="fwz-studio-bubble fwz-bubble-two">
                  {activeScene.bubbleTwo}
                </div>
              </div>
              <div className="fwz-studio-content">
                <div className="fwz-studio-content-eyebrow">
                  {activeScene.eyebrow}
                </div>
                <h3>{activeScene.title}</h3>
                <p>{activeScene.description}</p>
                <div className="fwz-studio-details-label">
                  INFORMATION THAT MAY BE INVOLVED
                </div>
                <ul className="fwz-studio-details">
                  {activeScene.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="fwz-studio-bottom">
                  <span className="fwz-studio-bottom-icon">ⓘ</span>
                  <span>{activeScene.note}</span>
                </div>
              </div>
            </div>

            <div className="fwz-studio-privacy-note">
              <span className="fwz-studio-privacy-symbol">◈</span>
              <p>
                <strong>Good to know:</strong> These are examples of information
                that may be involved—not a claim that every feature or tracking
                tool is currently enabled. Our website does not require you to
                submit an application to read our guides.
              </p>
              <a href="#sensitive">
                How to protect sensitive details <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* ==================== SENSITIVE INFO ==================== */}
        <section className="fwz-section fwz-safe" id="sensitive">
          <div className="fwz-wrap fwz-safe-layout">
            <div className="fwz-fadein">
              <div className="fwz-eyebrow" style={{ color: '#83d8ff' }}>
                02 / Sensitive information
              </div>
              <h2>
                Some details should
                <br />
                stay with you.
              </h2>
              <p>
                Our informational eligibility tools should not ask you to upload
                government application documents or reveal sensitive
                credentials. Use official agency or provider websites when
                sensitive verification is required.
              </p>
              <div className="fwz-warning">
                <strong>Important:</strong> Please do not send sensitive
                personal information through our general contact forms or email.
              </div>
            </div>
            <div className="fwz-protect-list fwz-fadein">
              {PROTECT_ITEMS.map((item) => (
                <div key={item}>
                  <span>✕</span> {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== USAGE ==================== */}
        <section className="fwz-section" id="usage">
          <div className="fwz-wrap">
            <div className="fwz-head fwz-fadein">
              <div className="fwz-eyebrow">03 / Why information is used</div>
              <h2>
                Useful information.
                <br />
                Specific purposes.
              </h2>
              <p>
                Information collected through the website may support these
                activities. We do not use contact-form submissions to approve
                Lifeline applications or determine government eligibility.
              </p>
            </div>
            <div className="fwz-usecases fwz-fadein">
              {USECASES.map((u) => (
                <div key={u.num} className="fwz-usecase">
                  <div className="fwz-usecase-num">{u.num}</div>
                  <strong>{u.title}</strong>
                  <p>{u.desc}</p>
                </div>
              ))}
            </div>
            <div className="fwz-note">
              We may also use information to manage requested updates or
              communications when visitors have subscribed or consented to them.
            </div>
          </div>
        </section>

        {/* ==================== COOKIES ==================== */}
        <section className="fwz-section fwz-section-soft" id="cookies">
          <div className="fwz-wrap">
            <div className="fwz-head fwz-fadein">
              <div className="fwz-eyebrow">04 / Cookies &amp; tracking</div>
              <h2>
                Cookies, explained
                <br />
                without the jargon.
              </h2>
              <p>
                Select a type below to see how cookies and related technologies
                may be used. This explainer does not change your browser&apos;s
                actual cookie settings.
              </p>
            </div>
            <div className="fwz-cookies-shell fwz-fadein">
              <div
                className="fwz-cookie-nav"
                role="tablist"
                aria-label="Cookie categories"
              >
                {COOKIE_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCookie === t.id}
                    className="fwz-cookie-tab"
                    onClick={() => setActiveCookie(t.id)}
                  >
                    {t.label} <span>↗</span>
                  </button>
                ))}
              </div>
              <div
                className="fwz-cookie-content"
                role="tabpanel"
                aria-live="polite"
              >
                <div className="fwz-cookie-label">
                  {activeCookieInfo.label}
                </div>
                <h3>{activeCookieInfo.title}</h3>
                <p>{activeCookieInfo.desc}</p>
                <p className="fwz-mini">
                  You can manage cookies using browser settings and, where
                  installed, the website&apos;s consent controls.
                </p>
                <a
                  href="https://support.google.com/chrome/answer/95647"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn about browser cookie settings ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PARTNERS ==================== */}
        <section className="fwz-section" id="partners">
          <div className="fwz-wrap fwz-editorial">
            <div className="fwz-fadein">
              <div className="fwz-eyebrow">
                05 / Advertising &amp; outside services
              </div>
              <h2>When another website or service is involved.</h2>
              <p>
                Our pages may include advertisements, analytics technologies,
                affiliate links, and links to providers. Their privacy rules can
                differ from ours.
              </p>
              <div className="fwz-external-note">
                <span>↗</span>
                <div>
                  <strong>When you leave our website</strong>
                  <p style={{ margin: '6px 0 0' }}>
                    Review the external organization&apos;s privacy policy
                    before applying or providing personal details.
                  </p>
                </div>
              </div>
            </div>
            <div className="fwz-article-stack fwz-fadein">
              {ARTICLES.map((a) => (
                <article key={a.kicker} className="fwz-article">
                  <div className="fwz-kicker">{a.kicker}</div>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                  {a.links.map((l, i) => (
                    <span key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {l.text}
                      </a>
                      {i < a.links.length - 1 ? ' \u00a0 ' : ''}
                    </span>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== SECURITY ==================== */}
        <section className="fwz-section fwz-section-soft" id="security">
          <div className="fwz-wrap">
            <div className="fwz-eyebrow fwz-fadein">
              06 / Security &amp; retention
            </div>
            <h2 className="fwz-fadein">Keeping information responsible.</h2>
            <p className="fwz-lead fwz-fadein">
              We aim to use reasonable safeguards, while recognizing that no
              method of online transmission or electronic storage is completely
              risk-free.
            </p>
            <div className="fwz-security-row fwz-fadein">
              {SECURITY_STEPS.map((s) => (
                <div key={s.index} className="fwz-security-step">
                  <div className="fwz-security-index">{s.index}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== RIGHTS ==================== */}
        <section className="fwz-section" id="rights">
          <div className="fwz-wrap fwz-rights-layout">
            <aside className="fwz-fadein">
              <div className="fwz-eyebrow">07 / Your privacy rights</div>
              <h3>You have choices about your information.</h3>
              <p>
                Privacy rights depend on where you live, which laws apply, and
                the nature of the information being processed.
              </p>
              <a className="fwz-btn" href="#contact">
                Make a privacy request ↗
              </a>
            </aside>
            <div className="fwz-fadein">
              {ACCORDIONS.map((a, i) => {
                const isOpen = openAccordions[i];
                return (
                  <div
                    key={a.title}
                    className={
                      'fwz-accordion' +
                      (isOpen ? ' fwz-accordion-open' : '')
                    }
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleAccordion(i)}
                    >
                      <span>{a.title}</span>
                      <span aria-hidden="true">+</span>
                    </button>
                    <div className="fwz-accordion-answer">
                      <p style={{ margin: 0 }}>{a.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== CHOICES ==================== */}
        <section className="fwz-section fwz-section-soft" id="choices">
          <div className="fwz-wrap">
            <div className="fwz-head fwz-fadein">
              <div className="fwz-eyebrow">08 / Other information</div>
              <h2>More details worth knowing.</h2>
            </div>
            <div className="fwz-choices fwz-fadein">
              <div className="fwz-choice-box">
                <h3>Manage your privacy preferences</h3>
                <ul>
                  <li>Block or remove cookies through your browser controls.</li>
                  <li>
                    Use a website cookie-preference tool if one is implemented.
                  </li>
                  <li>
                    Unsubscribe using instructions in optional marketing emails.
                  </li>
                  <li>Contact us about qualifying privacy requests.</li>
                </ul>
                <h3 style={{ marginTop: 28 }}>Children&apos;s privacy</h3>
                <p>
                  Our website is intended for a general audience and does not
                  knowingly collect personal information from children under 13.
                  Parents or guardians may contact us if they believe a child
                  has shared information.
                </p>
              </div>
              <div className="fwz-choice-box fwz-choice-box-dark">
                <div className="fwz-eyebrow" style={{ color: '#87d5ff' }}>
                  09 / Policy updates
                </div>
                <h3 style={{ fontSize: 28, color: '#fff', marginTop: 16 }}>
                  Privacy practices can evolve.
                </h3>
                <p>
                  We may update this policy to reflect changes in website
                  functionality, technology, service providers, or applicable
                  requirements.
                </p>
                <p>
                  When updates are made, the effective date at the top of this
                  page will be revised.
                </p>
                <div
                  style={{
                    borderTop: '1px solid #ffffff32',
                    marginTop: 33,
                    paddingTop: 17,
                    fontSize: 12,
                    color: '#d6eaff',
                  }}
                >
                  Current effective date: February 2026
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CONTACT ==================== */}
        <section className="fwz-contactband" id="contact">
          <div className="fwz-wrap fwz-contact-grid">
            <div className="fwz-fadein">
              <div className="fwz-eyebrow">10 / Contact us</div>
              <h2>
                Questions about
                <br />
                your privacy?
              </h2>
              <p>
                Contact our team if you have a question, concern, or request
                regarding personal information you provided to
                FreePhoneWirelessZone.
              </p>
              <p>
                <strong>Privacy contact:</strong>
                <br />
                <a
                  href="mailto:info@freephonewirelesszone.com"
                  style={{ color: 'var(--blue)', fontWeight: 800 }}
                >
                  info@freephonewirelesszone.com
                </a>
              </p>
              <button
                className="fwz-btn fwz-btn-alt"
                type="button"
                onClick={handleCopyEmail}
              >
                {copied ? 'Copied ✓' : 'Copy email address ⧉'}
              </button>
              <p className="fwz-mini" style={{ marginTop: 12 }}>
                We do not need your Social Security number, EBT PIN, passwords,
                or identity documents through this form.
              </p>
            </div>
            <div className="fwz-contactform fwz-fadein">
              <div className="fwz-eyebrow">Privacy inquiry</div>
              <h3 style={{ fontSize: 24, margin: '12px 0 8px' }}>
                Prepare a privacy request
              </h3>
              <p style={{ fontSize: 12 }}>
                This preview opens your email application with a prepared
                message. It does not submit data to a website server.
              </p>
              <form onSubmit={handlePrivacySubmit}>
                <div className="fwz-fields">
                  <div className="fwz-field">
                    <label htmlFor="fwz-fullname">Your name</label>
                    <input
                      id="fwz-fullname"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                    />
                  </div>
                  <div className="fwz-field">
                    <label htmlFor="fwz-email">Email address *</label>
                    <input
                      id="fwz-email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="fwz-field fwz-field-full">
                    <label htmlFor="fwz-request">Request type *</label>
                    <select
                      id="fwz-request"
                      required
                      value={request}
                      onChange={(e) => setRequest(e.target.value)}
                    >
                      <option value="General privacy question">
                        General privacy question
                      </option>
                      <option value="Access request">Access request</option>
                      <option value="Correction request">
                        Correction request
                      </option>
                      <option value="Deletion request">Deletion request</option>
                      <option value="Other privacy request">
                        Other privacy request
                      </option>
                    </select>
                  </div>
                  <div className="fwz-field fwz-field-full">
                    <label htmlFor="fwz-details">Details *</label>
                    <textarea
                      id="fwz-details"
                      required
                      placeholder="Briefly describe your privacy question or request. Do not enter sensitive identity information."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                    />
                  </div>
                </div>
                <button className="fwz-btn" type="submit">
                  Open email request ↗
                </button>
              </form>
              <p className="fwz-form-hint">
                Production setup: connect a secure privacy-request workflow
                before publishing an on-site submission form.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}