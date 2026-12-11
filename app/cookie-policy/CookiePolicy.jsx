'use client';

import { useEffect, useRef, useState } from 'react';
import './cookie-policy.css';

/* ---------- Data ---------- */
const PURPOSES = [
  {
    icon: '⚙',
    title: 'Keeping the basics working.',
    desc: 'Certain technologies help support navigation, website functions, and security.',
    list: ['Support core site features', 'Help prevent misuse', 'Remember privacy choices'],
  },
  {
    icon: '▥',
    title: 'Learning what visitors find useful.',
    desc: 'Where analytics is enabled, usage data can help us understand which guides people read and where navigation can improve.',
    list: ['Measure page traffic', 'Understand navigation patterns', 'Identify performance issues'],
  },
  {
    icon: '◫',
    title: 'Remembering supported choices.',
    desc: 'Functional cookies may help make repeat visits easier when website preference features are available.',
    list: ['Remember website settings', 'Support selected interface preferences', 'Reduce repetitive setup'],
  },
  {
    icon: '◎',
    title: 'Supporting relevant advertising.',
    desc: 'If advertising partners are active, related technologies may help show and measure ads, subject to applicable controls.',
    list: ['Measure ad effectiveness', 'Reduce repetitive ads', 'Support personalized or non-personalized ads'],
  },
];

const TYPE_CARDS = [
  {
    icon: '⚙',
    title: 'Strictly necessary',
    text: 'Help essential navigation, site operations, security, and privacy-choice functions.',
    detail: 'These may be necessary to provide requested site functionality, and generally cannot be turned off in optional consent settings.',
  },
  {
    icon: '◫',
    title: 'Functional',
    text: 'May remember interface settings and visitor choices where supported.',
    detail: 'Examples include remembering previously selected options or preferred website settings where those features exist.',
  },
  {
    icon: '▥',
    title: 'Analytics & performance',
    text: 'May help measure page visits, traffic sources, interactions, and technical issues.',
    detail: 'If enabled, services such as Google Analytics may collect usage, device, and traffic data subject to their policies and applicable controls.',
  },
  {
    icon: '◎',
    title: 'Advertising',
    text: 'May help serve, measure, limit repetition, or personalize advertisements.',
    detail: 'If advertising services are active, partners may use their own cookies or similar technologies, subject to applicable settings and consent requirements.',
  },
];

const BROWSERS = {
  chrome: {
    name: 'Google Chrome',
    path: 'Settings → Privacy and security → Third-party cookies',
    url: 'https://support.google.com/chrome/answer/95647',
  },
  firefox: {
    name: 'Mozilla Firefox',
    path: 'Settings → Privacy & Security',
    url: 'https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox',
  },
  safari: {
    name: 'Apple Safari',
    path: 'Safari → Settings → Privacy',
    url: 'https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac',
  },
  edge: {
    name: 'Microsoft Edge',
    path: 'Settings → Cookies and site permissions',
    url: 'https://support.microsoft.com/en-us/microsoft-edge',
  },
};

const BROWSER_TABS = [
  { key: 'chrome', label: 'Chrome' },
  { key: 'firefox', label: 'Firefox' },
  { key: 'safari', label: 'Safari' },
  { key: 'edge', label: 'Edge' },
];

/* ---------- Component ---------- */
export default function CookiePolicy() {
  const [purpose, setPurpose] = useState(0);
  const [expandedCards, setExpandedCards] = useState([]);
  const [browser, setBrowser] = useState('chrome');

  /* Preferences demo */
  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const [prefStatus, setPrefStatus] = useState('Demo only');
  const [prefMessage, setPrefMessage] = useState(
    'Demo only: A production consent manager must enforce these choices by controlling real scripts and record appropriate consent where required.'
  );

  /* Copy email */
  const [emailBtnText, setEmailBtnText] = useState('Copy info@freephonewirelesszone.com ⧉');

  const revealObserver = useRef(null);

  /* Reveal on scroll */
  useEffect(() => {
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('fcp-visible');
            revealObserver.current.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.fcp-reveal').forEach((el) => revealObserver.current.observe(el));
    return () => revealObserver.current?.disconnect();
  }, []);

  const toggleCard = (idx) => {
    setExpandedCards((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const setAllToggles = (val) => {
    setFunctional(val);
    setAnalytics(val);
    setAds(val);
    setPrefStatus('Unsaved demo choices');
  };

  const savePrefs = () => {
    setPrefStatus('Demo selections recorded');
    setPrefMessage(
      'Preview saved on this page only. This does NOT block analytics or advertising cookies on any live site. A connected consent management platform is required.'
    );
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('info@freephonewirelesszone.com');
      setEmailBtnText('Email copied ✓');
    } catch {
      setEmailBtnText('Email: info@freephonewirelesszone.com');
    }
    setTimeout(() => setEmailBtnText('Copy info@freephonewirelesszone.com ⧉'), 2500);
  };

  const currentPurpose = PURPOSES[purpose];
  const currentBrowser = BROWSERS[browser];

  /* Render */
  return (
    <div className="fcp-body">
      <main>
        {/* ===== HERO ===== */}
        <section className="fcp-hero">
          <div className="fcp-wrap fcp-hero-inner">
            <div>
              <div className="fcp-eyebrow">Your privacy &amp; website experience</div>
              <h1>Cookie<br /><span>Policy.</span></h1>
              <p>
                Small files. Clear choices. Learn how cookies may support your experience on
                FreePhoneWirelessZone—and how to manage them.
              </p>
              <div className="fcp-hero-actions">
                <a className="fcp-btn" href="#fcp-preferences">Explore cookie preferences ↗</a>
                <a className="fcp-btn fcp-btn-outline" href="#fcp-types">See cookie types ↓</a>
              </div>
              <div className="fcp-hero-date">
                <span className="fcp-dot" /> Last updated: November 27, 2026
              </div>
            </div>

            <div className="fcp-hero-art" aria-label="Decorative browser illustration showing cookie categories">
              <div className="fcp-browser">
                <div className="fcp-browser-top">
                  <i /><i /><i />
                  <span className="fcp-urlbar">freephonewirelesszone.com · Privacy center</span>
                </div>
                <div className="fcp-browser-content">
                  <h3>Your visit, explained.</h3>
                  <p>See the different ways website technology can work.</p>
                  <div className="fcp-cookie-stack">
                    <div className="fcp-cookie-row">
                      <span className="fcp-cookie-symbol">⚙</span>
                      <div>
                        <strong>Essential features</strong>
                        <small>Helps the website operate</small>
                      </div>
                      <div className="fcp-switch fcp-on" />
                    </div>
                    <div className="fcp-cookie-row">
                      <span className="fcp-cookie-symbol">◫</span>
                      <div>
                        <strong>Preferences</strong>
                        <small>Remembers supported choices</small>
                      </div>
                      <div className="fcp-switch fcp-on" />
                    </div>
                    <div className="fcp-cookie-row">
                      <span className="fcp-cookie-symbol">▥</span>
                      <div>
                        <strong>Analytics &amp; advertising</strong>
                        <small>Optional technologies, where active</small>
                      </div>
                      <div className="fcp-switch" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="fcp-floating fcp-f1"><b>✓</b> Clear information</div>
              <div className="fcp-floating fcp-f2"><b>◈</b> More control, less confusion</div>
            </div>
          </div>
        </section>

        {/* ===== QUICKBAR ===== */}
        <div className="fcp-quickbar">
          <div className="fcp-wrap fcp-quickbar-inner">
            <strong>Explore the policy</strong>
            <div className="fcp-quicklinks">
              <a href="#fcp-what">What are cookies?</a>
              <a href="#fcp-types">Cookie types</a>
              <a href="#fcp-browser">Browser controls</a>
              <a href="#fcp-preferences">Preference preview</a>
              <a href="#fcp-contact">Contact</a>
            </div>
          </div>
        </div>

        {/* ===== WHAT ===== */}
        <section className="fcp-section" id="fcp-what">
          <div className="fcp-wrap fcp-introgrid">
            <div className="fcp-reveal">
              <div className="fcp-eyebrow">01 / A simple explanation</div>
              <h2 className="fcp-title">What are <em>cookies</em>, exactly?</h2>
              <p className="fcp-lead">
                Cookies are small text files that websites store on your computer, smartphone, tablet, or other
                internet-connected device when you visit.
              </p>
              <p className="fcp-muted fcp-small">
                They can help remember settings, support essential features, understand page visits, measure traffic,
                and support advertising. Some expire when you close your browser; others remain until they expire or
                you remove them.
              </p>
            </div>
            <div className="fcp-cookie-demo fcp-reveal">
              <div className="fcp-bigcookie" aria-label="Illustrated cookie">🍪</div>
              <div className="fcp-cookie-tags">
                <span>Remember preferences</span>
                <span>Website functionality</span>
                <span>Usage insights</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== WHY / PURPOSES ===== */}
        <section className="fcp-section fcp-alt" id="fcp-why">
          <div className="fcp-wrap fcp-purpose-layout">
            <div className="fcp-reveal">
              <div className="fcp-eyebrow">02 / The purpose</div>
              <h2 className="fcp-title">Why we may use <em>cookies.</em></h2>
              <p className="fcp-lead">
                Our website covers Lifeline, wireless providers, eligibility, applications, and connectivity
                assistance. Choose a purpose to learn how website technologies may help.
              </p>
              <div className="fcp-purpose-menu" role="tablist" aria-label="Cookie purposes">
                {['Website functionality', 'Website analytics', 'User preferences', 'Advertising support'].map(
                  (label, i) => (
                    <button
                      key={label}
                      className="fcp-purpose-item"
                      role="tab"
                      aria-selected={purpose === i}
                      onClick={() => setPurpose(i)}
                    >
                      <span className="fcp-num">{String(i + 1).padStart(2, '0')}</span>
                      <span>{label}</span>
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="fcp-purpose-feature fcp-reveal" role="tabpanel" aria-live="polite">
              <div className="fcp-feature-icon">{currentPurpose.icon}</div>
              <h3>{currentPurpose.title}</h3>
              <p>{currentPurpose.desc}</p>
              <div className="fcp-feature-list">
                {currentPurpose.list.map((item) => <div key={item}>{item}</div>)}
              </div>
            </div>
          </div>
        </section>

        {/* ===== TYPES ===== */}
        <section className="fcp-section" id="fcp-types">
          <div className="fcp-wrap">
            <div className="fcp-types-head fcp-reveal">
              <div className="fcp-eyebrow">03 / The categories</div>
              <h2 className="fcp-title">Different cookies. <em>Different purposes.</em></h2>
              <p className="fcp-lead">
                The categories below describe technologies we may use depending on which website features and
                third-party services are implemented. Select “Learn more” for additional information.
              </p>
            </div>
            <div className="fcp-types-grid">
              {TYPE_CARDS.map((c, i) => {
                const isExpanded = expandedCards.includes(i);
                return (
                  <article className={`fcp-type-card fcp-reveal${isExpanded ? ' fcp-expanded' : ''}`} key={c.title}>
                    <div className="fcp-type-icon">{c.icon}</div>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleCard(i)}
                    >
                      {isExpanded ? 'Show less −' : 'Learn more +'}
                    </button>
                    <div className="fcp-detail">{c.detail}</div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===== THIRD-PARTY ===== */}
        <section className="fcp-section fcp-alt" id="fcp-third-party">
          <div className="fcp-wrap">
            <div className="fcp-eyebrow">04 / Third-party technology</div>
            <h2 className="fcp-title">Who else may use <em>cookies?</em></h2>
            <div className="fcp-third-grid">
              <div className="fcp-third-panel fcp-light fcp-reveal">
                <span className="fcp-pill">Analytics, if implemented</span>
                <h3 style={{ marginTop: 22,color:'#1675de' }}>Google Analytics</h3>
                <p>
                  May help us understand page views, traffic sources, interactions, and website performance. Only
                  applicable if this service has been installed and configured.
                </p>
                <a href="https://policies.google.com/privacy" target="_blank" rel="nofollow noopener noreferrer">
                  Review Google&apos;s privacy policy ↗
                </a>
              </div>
              <div className="fcp-third-panel fcp-dark fcp-reveal">
                <span className="fcp-pill">Advertising, if active</span>
                <h3 style={{ marginTop: 22 }}>Google AdSense &amp; partners</h3>
                <p>
                  May use cookies or similar technologies to deliver, measure, and personalize ads where permitted.
                  Advertising partners have their own policies and controls.
                </p>
                <a href="https://policies.google.com/technologies/ads" target="_blank" rel="nofollow noopener noreferrer">
                  Google advertising technologies ↗
                </a>
              </div>
            </div>
            <p className="fcp-small fcp-muted" style={{ marginTop: 24 }}>
              Hosting, security, embedded media, social sharing, or other services may also use relevant technologies.
              External websites operate under their own privacy policies. References here do not confirm that any
              particular service is installed on this website.
            </p>
          </div>
        </section>

        {/* ===== ADVERTISING ===== */}
        <section className="fcp-section" id="fcp-advertising">
          <div className="fcp-wrap fcp-adline">
            <div className="fcp-reveal">
              <div className="fcp-eyebrow">05 / Advertising and choice</div>
              <h2 className="fcp-title">Understand <em>personalized ads.</em></h2>
              <p className="fcp-lead">
                If ads are displayed, advertising partners may use cookies to show relevant or non-personalized ads,
                measure interactions, and reduce repeated ads, depending on your location, settings, and applicable
                requirements.
              </p>
              <p className="fcp-muted fcp-small">
                FreePhoneWirelessZone does not control the complete operation of third-party ad networks. You can review
                the controls provided by the advertiser.
              </p>
              <a
                href="https://adssettings.google.com/"
                className="fcp-btn"
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                Visit Google Ads Settings ↗
              </a>
            </div>

            <div className="fcp-ad-visual fcp-reveal" aria-label="Illustration of website advertising placements">
              <div className="fcp-ad-sim">
                <div>
                  <div className="fcp-block" />
                  <div className="fcp-stroke" />
                  <div className="fcp-stroke" style={{ width: '50%' }} />
                  <span className="fcp-pill">Website content</span>
                </div>
                <div>
                  <div className="fcp-block" style={{ background: 'linear-gradient(100deg,#e3ebff,#c6d2ff)' }} />
                  <div className="fcp-stroke" />
                  <div className="fcp-stroke" style={{ width: '60%' }} />
                  <span className="fcp-pill">Advertising</span>
                </div>
              </div>
              <p className="fcp-small fcp-muted" style={{ marginBottom: 0 }}>
                Illustrative placements only · No ad tracking is running in this demo
              </p>
            </div>
          </div>
        </section>

        {/* ===== BROWSER ===== */}
        <section className="fcp-section fcp-alt" id="fcp-browser">
          <div className="fcp-wrap">
            <div className="fcp-eyebrow">06 / Browser controls</div>
            <h2 className="fcp-title">Manage cookies in <em>your browser.</em></h2>
            <p className="fcp-lead">
              Most modern browsers let you view, block, or remove cookies. Choose your browser for a quick starting
              point.
            </p>
            <div className="fcp-browser-tabs" role="tablist" aria-label="Choose browser">
              {BROWSER_TABS.map((t) => (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={browser === t.key}
                  onClick={() => setBrowser(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="fcp-browser-guide" role="tabpanel">
              <div>
                <h3>{currentBrowser.name}</h3>
                <p className="fcp-muted fcp-small">
                  Open the browser&apos;s privacy settings to manage cookies and site data.
                </p>
                <div className="fcp-path">{currentBrowser.path}</div>
                <a
                  className="fcp-btn"
                  style={{ marginTop: 18 }}
                  href={currentBrowser.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  View official browser instructions ↗
                </a>
              </div>
              <div className="fcp-tips">
                <strong>What happens when cookies are disabled?</strong>
                <p>
                  Some settings and interactive features may not work as expected. Analytics, personalization, and ads
                  may also behave differently. Necessary site functions may still need certain technologies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PREFERENCES DEMO ===== */}
        <section className="fcp-section" id="fcp-preferences">
          <div className="fcp-wrap fcp-preferences">
            <div className="fcp-pref-intro fcp-reveal">
              <div className="fcp-eyebrow">07 / Explore your choices</div>
              <h2 className="fcp-title">A clearer way to <em>set preferences.</em></h2>
              <p className="fcp-lead">
                Try this interactive preference preview to understand the difference between necessary and optional
                cookie categories.
              </p>
              <p className="fcp-muted fcp-small">
                This is a visual demonstration. Saving choices here changes only this demo interface and does not
                configure the actual site&apos;s analytics, advertising tags, or consent management system.
              </p>
            </div>

            <div className="fcp-pref-console fcp-reveal">
              <div className="fcp-pref-header">
                <strong>Cookie preference preview</strong>
                <span className="fcp-pref-status">{prefStatus}</span>
              </div>

              <div className="fcp-pref-row">
                <span className="fcp-ico">⚙</span>
                <div className="fcp-content">
                  <b>Strictly necessary</b>
                  <p>Essential site functions and privacy choices.</p>
                </div>
                <input
                  className="fcp-toggle"
                  aria-label="Necessary cookies always on"
                  type="checkbox"
                  checked
                  disabled
                />
              </div>
              <div className="fcp-pref-row">
                <span className="fcp-ico">◫</span>
                <div className="fcp-content">
                  <b>Functional</b>
                  <p>Remember preferences where supported.</p>
                </div>
                <input
                  className="fcp-toggle"
                  aria-label="Functional cookies demo choice"
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => { setFunctional(e.target.checked); setPrefStatus('Unsaved demo choices'); }}
                />
              </div>
              <div className="fcp-pref-row">
                <span className="fcp-ico">▥</span>
                <div className="fcp-content">
                  <b>Analytics</b>
                  <p>Understand traffic and site performance.</p>
                </div>
                <input
                  className="fcp-toggle"
                  aria-label="Analytics cookies demo choice"
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => { setAnalytics(e.target.checked); setPrefStatus('Unsaved demo choices'); }}
                />
              </div>
              <div className="fcp-pref-row">
                <span className="fcp-ico">◎</span>
                <div className="fcp-content">
                  <b>Advertising</b>
                  <p>Support advertising where applicable.</p>
                </div>
                <input
                  className="fcp-toggle"
                  aria-label="Advertising cookies demo choice"
                  type="checkbox"
                  checked={ads}
                  onChange={(e) => { setAds(e.target.checked); setPrefStatus('Unsaved demo choices'); }}
                />
              </div>

              <div className="fcp-pref-buttons">
                <button className="fcp-btn fcp-btn-outline" type="button" onClick={() => setAllToggles(false)}>
                  Reject optional
                </button>
                <button className="fcp-btn fcp-btn-outline" type="button" onClick={() => setAllToggles(true)}>
                  Accept all
                </button>
                <button className="fcp-btn" type="button" onClick={savePrefs}>
                  Save demo choices
                </button>
              </div>
              <div className="fcp-pref-note" role="status">{prefMessage}</div>
            </div>
          </div>
        </section>

        {/* ===== RETENTION ===== */}
        <section className="fcp-section fcp-ret-section" id="fcp-retention">
          <div className="fcp-wrap">
            <div className="fcp-ret-head fcp-reveal">
              <div className="fcp-eyebrow fcp-ret-eyebrow">At a glance</div>
              <h2 className="fcp-title fcp-ret-title">How long do cookies <em>last?</em></h2>
              <p className="fcp-ret-sub">
                Cookies can last for a browser session or remain on a device for a longer period,
                depending on their purpose.
              </p>
            </div>

            <div className="fcp-ret-cards fcp-reveal">
              {/* Session card */}
              <article className="fcp-ret-card fcp-ret-card-active">
                <span className="fcp-ret-blob" aria-hidden="true" />
                <div className="fcp-ret-top">
                  <div className="fcp-ret-illus" aria-hidden="true">
                    <svg viewBox="0 0 150 110" width="150" height="110">
                      <defs>
                        <linearGradient id="fcpWin" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#4d90ff" />
                          <stop offset="1" stopColor="#2a6df0" />
                        </linearGradient>
                      </defs>
                      <rect x="6" y="14" width="118" height="82" rx="9" fill="#fff" stroke="#bcd3f7" strokeWidth="1.5" />
                      <path d="M6 23a9 9 0 0 1 9-9h100a9 9 0 0 1 9 9v7H6z" fill="url(#fcpWin)" />
                      <circle cx="17" cy="22" r="2.4" fill="#fff" />
                      <circle cx="26" cy="22" r="2.4" fill="#fff" />
                      <circle cx="35" cy="22" r="2.4" fill="#fff" />
                      <rect x="16" y="40" width="50" height="9" rx="4.5" fill="#cfe0fb" />
                      <rect x="16" y="55" width="38" height="9" rx="4.5" fill="#dde9fc" />
                      <rect x="16" y="70" width="46" height="9" rx="4.5" fill="#dde9fc" />
                      <rect x="72" y="40" width="42" height="40" rx="6" fill="#eef4ff" />
                      <path d="M96 62l18 6-7 3 6 8-4 3-6-8-5 5z" fill="#2a6df0" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M112 52l4-4M118 58l5-1M108 48l1-5" stroke="#4d90ff" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="fcp-ret-copy">
                    <span className="fcp-ret-pill">
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="#1763ce"><path d="M13 2L4 14h6l-1 8 9-12h-6z" /></svg>
                      Session cookies
                    </span>
                    <h3>Session cookies</h3>
                    <p>Temporary cookies that exist only while your browser is open.</p>
                  </div>
                </div>

                <div className="fcp-ret-timeline fcp-ret-tl-session">
                  <span className="fcp-ret-tip fcp-ret-tip-session">Ends on browser close</span>
                  <div className="fcp-ret-track">
                    <span className="fcp-ret-fill" style={{ width: '76%' }} />
                  </div>
                  <span className="fcp-ret-play">
                    <svg viewBox="0 0 24 24" width="10" height="10" fill="#fff"><path d="M8 5l11 7-11 7z" /></svg>
                  </span>
                  <span className="fcp-ret-node" style={{ left: '76%' }} />
                  <span className="fcp-ret-label" style={{ left: 0 }}>Browser opens</span>
                  <span className="fcp-ret-label fcp-ret-label-c" style={{ left: '76%' }}>Browser closes</span>
                </div>
              </article>

              <span className="fcp-ret-vs" aria-hidden="true">VS</span>

              {/* Persistent card */}
              <article className="fcp-ret-card">
                <div className="fcp-ret-top">
                  <div className="fcp-ret-illus" aria-hidden="true">
                    <svg viewBox="0 0 150 110" width="150" height="110">
                      <defs>
                        <linearGradient id="fcpDb" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0" stopColor="#1e57d8" />
                          <stop offset="0.5" stopColor="#3f86ff" />
                          <stop offset="1" stopColor="#1e57d8" />
                        </linearGradient>
                      </defs>
                      <path d="M20 26v52c0 9 20 16 45 16s45-7 45-16V26z" fill="url(#fcpDb)" />
                      <ellipse cx="65" cy="26" rx="45" ry="15" fill="#cfe2ff" />
                      <ellipse cx="65" cy="26" rx="45" ry="15" fill="none" stroke="#fff" strokeWidth="2" />
                      <path d="M20 44c0 9 20 16 45 16s45-7 45-16" fill="none" stroke="#fff" strokeWidth="2.5" />
                      <path d="M20 62c0 9 20 16 45 16s45-7 45-16" fill="none" stroke="#fff" strokeWidth="2.5" />
                      <ellipse cx="65" cy="26" rx="30" ry="8" fill="#e8f1ff" />
                      <circle cx="108" cy="78" r="24" fill="#fff" stroke="#2a6df0" strokeWidth="5" />
                      <circle cx="108" cy="78" r="17" fill="#eef4ff" />
                      <path d="M108 66v12l9 5" fill="none" stroke="#1e57d8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="fcp-ret-copy">
                    <span className="fcp-ret-pill">
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#1763ce" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
                      Persistent cookies
                    </span>
                    <h3>Persistent cookies</h3>
                    <p>Cookies that are stored on your device for a longer period, such as days, months, or years.</p>
                  </div>
                </div>

                <div className="fcp-ret-timeline fcp-ret-tl-persist">
                  <span className="fcp-ret-tip fcp-ret-tip-persist">May remain longer</span>
                  <div className="fcp-ret-track">
                    <span className="fcp-ret-fill" style={{ width: '100%' }} />
                  </div>
                  <span className="fcp-ret-play">
                    <svg viewBox="0 0 24 24" width="10" height="10" fill="#fff"><path d="M8 5l11 7-11 7z" /></svg>
                  </span>
                  <span className="fcp-ret-node" style={{ left: '34%' }} />
                  <span className="fcp-ret-node" style={{ left: '67%' }} />
                  <span className="fcp-ret-node fcp-ret-node-end" style={{ left: '100%' }} />
                  <span className="fcp-ret-label" style={{ left: 0 }}>Stored</span>
                  <span className="fcp-ret-label fcp-ret-label-c" style={{ left: '34%' }}>Days</span>
                  <span className="fcp-ret-label fcp-ret-label-c" style={{ left: '67%' }}>Months</span>
                  <span className="fcp-ret-label fcp-ret-label-r" style={{ right: 0 }}>Years</span>
                </div>
              </article>
            </div>

            <div className="fcp-ret-glance fcp-reveal">
              <span className="fcp-ret-glance-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#2a6df0" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3l9 5-9 5-9-5z" fill="#cfe0fb" /><path d="M3 13l9 5 9-5" /><path d="M3 17.5l9 5 9-5" opacity=".5" /></svg>
              </span>
              <strong>Cookie duration at a glance</strong>
              <div className="fcp-ret-bar">
                <span className="fcp-ret-bar-s">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="#1763ce"><path d="M13 2L4 14h6l-1 8 9-12h-6z" /></svg>
                  Session: until you close the browser
                </span>
                <span className="fcp-ret-bar-p">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
                  Persistent: days, months, or years
                </span>
              </div>
            </div>

            <p className="fcp-ret-note fcp-reveal">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#2a6df0" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></svg>
              Retention depends on the cookie&apos;s purpose, your browser settings, and the application design.
            </p>
          </div>
        </section>

        {/* ===== SIGNALS ===== */}
        <section className="fcp-section" id="fcp-signals">
          <div className="fcp-wrap fcp-signal fcp-reveal">
            <div>
              <div className="fcp-eyebrow" style={{ color: '#8bcbff' }}>09 / Privacy signals</div>
              <h2>Browser privacy signals &amp; your choices</h2>
              <p>
                Some browsers offer tracking preference signals, including Global Privacy Control (GPC). How such
                signals are handled depends on applicable law and implemented technologies. Where required, recognized
                opt-out signals must be honored for relevant processing.
              </p>
              <p>Review your browser settings to understand available controls.</p>
            </div>
            <div className="fcp-signal-icon" aria-hidden="true">🛡️</div>
          </div>
        </section>

        {/* ===== CHILDREN / UPDATES ===== */}
        <section className="fcp-section fcp-alt" id="fcp-updates">
          <div className="fcp-wrap fcp-endgrid">
            <div className="fcp-endcard fcp-reveal">
              <div className="fcp-eyebrow"   style={{marginBottom: '20px' }}
>10 / Children&apos;s privacy</div>
              <h3>A general-audience website.</h3>
              <p className="fcp-small fcp-muted">
                FreePhoneWirelessZone is intended for a general audience. We do not knowingly use cookies to collect
                personal information directly from children in violation of applicable privacy laws. Contact us if you
                believe children&apos;s information was collected inappropriately.
              </p>
            </div>
            <div className="fcp-endcard fcp-reveal">
              <div className="fcp-eyebrow"  style={{marginBottom: '20px' }}>11 / Policy updates</div>
              <h3>Clear information as things change.</h3>
              <p className="fcp-small fcp-muted">
                We may update this policy as website technologies, partners, legal requirements, or practices change.
                When updated, the &quot;Last Updated&quot; date will be revised. Please review this page periodically.
              </p>
            </div>
          </div>
        </section>

        {/* ===== CLOSING ===== */}
        <section className="fcp-closing" id="fcp-contact">
          <div className="fcp-wrap fcp-closing-inner">
            <div>
              <div className="fcp-eyebrow">12 / Need further information?</div>
              <h2>Questions about cookies or your privacy?</h2>
              <p className="fcp-small fcp-muted">
                Contact us about this policy or the technologies used on FreePhoneWirelessZone.
              </p>
            </div>
            <div>
              <button className="fcp-emailcopy" type="button" onClick={copyEmail}>
                {emailBtnText}
              </button>
              <p className="fcp-small fcp-muted">
                <a href="mailto:info@freephonewirelesszone.com">Or contact us by email ↗</a>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}