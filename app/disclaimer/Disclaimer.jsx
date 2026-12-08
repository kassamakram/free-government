'use client';

import { useEffect, useRef, useState } from 'react';
import './disclaimer.css';

const SIDE_LINKS = [
  { target: 'general', num: '01', label: 'General disclaimer' },
  { target: 'research', num: '02', label: 'Our research' },
  { target: 'non-affiliation', num: '03', label: 'Independence notice' },
  { target: 'programs', num: '04', label: 'Program changes' },
  { target: 'guarantees', num: '05', label: 'No guarantees' },
  { target: 'advertising', num: '06', label: 'Advertising & affiliates' },
  { target: 'external', num: '07', label: 'External websites' },
  { target: 'trademarks', num: '08', label: 'Trademarks' },
  { target: 'advice', num: '09', label: 'Informational advice' },
  { target: 'contact', num: '10', label: 'Contact us' },
];

const QUICK_ITEMS = [
  { icon: '⌂', title: 'Not a government agency', desc: 'Independent and privately operated' },
  { icon: '▣', title: 'No phone distribution', desc: "We don't supply devices or SIM cards" },
  { icon: '✓', title: 'No approval guarantees', desc: 'Providers control final decisions' },
  { icon: '↗', title: 'Verify before applying', desc: 'Confirm with the official provider' },
];

const NOTICE_CARDS = [
  { symbol: '⌕', title: 'Research & verification', desc: 'We review program documentation and available information from relevant agencies, organizations, and providers.' },
  { symbol: '▤', title: 'Independent reporting', desc: 'Our comparisons and guides aim to distinguish official rules from provider-specific offers.' },
  { symbol: '↻', title: 'Changing policies', desc: 'Regulations, plans, inventories, data allowances, and eligibility rules can change after publication.' },
];

const COMPARISONS = [
  { icon: '◎', title: 'Eligibility varies', desc: 'Requirements depend on the current program, household circumstances, and official verification process.' },
  { icon: '▥', title: 'Coverage and inventory vary', desc: 'Service areas, available phone models, and plan terms may vary by state and ZIP code.' },
];

const GUARANTEE_ITEMS = [
  'Eligibility and identity verification',
  'Household income or qualifying benefit participation',
  'Provider coverage, plans, and inventory',
  'Provider-specific application conditions',
];

const RULES = [
  { title: 'Advertising partners', desc: 'Advertisements may be served by third parties and selected based on their systems and policies.' },
  { title: 'Editorial independence', desc: 'Commercial compensation should not determine factual conclusions or guarantee favorable reviews.' },
];

const POLICY_LINKS = [
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/terms-and-conditions/', label: 'Terms & Conditions' },
  { href: '/about-us/', label: 'About Our Website' },
];

export default function Disclaimer() {
  const pageRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeTarget, setActiveTarget] = useState('general');
  const [tocOpen, setTocOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Enable smooth scrolling only while this page is mounted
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

  // Scroll spy + reading progress
  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return;

    const update = () => {
      // Active section
      let current = 'general';
      SIDE_LINKS.forEach(({ target }) => {
        const el = document.getElementById(target);
        if (el && el.getBoundingClientRect().top < 170) {
          current = target;
        }
      });
      setActiveTarget(current);

      // Progress bar
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 100;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${percent}%`;
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('dwz-show');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07 }
    );

    pageRef.current.querySelectorAll('.dwz-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSideLinkClick = (target) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    setTocOpen(false);
    setActiveTarget(target);
  };

  const handleCopyEmail = async () => {
    const email = 'contact@freephonewirelesszone.com';
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="dwz-page" ref={pageRef}>
      <main>
        {/* ==================== HERO ==================== */}
        <section className="dwz-hero">
          <div className="dwz-wrap dwz-hero-grid">
            <div>
              <div className="dwz-crumb">
                Home <span>›</span> Legal information <span>›</span> Disclaimer
              </div>
              <div className="dwz-eyebrow">Important website information</div>
              <h1>
                Our <em>Disclaimer.</em>
              </h1>
              <p className="dwz-lead">
                Clear information creates better decisions. Understand what
                FreePhoneWirelessZone does, what we don&apos;t do, and how to
                verify phone assistance information before you apply.
              </p>
              <div className="dwz-meta-row">
                <div className="dwz-meta">▣ Last updated: July 31, 2026</div>
                <div className="dwz-meta">
                  <span className="dwz-dot" /> Independent information website
                </div>
              </div>
              <div className="dwz-hero-btns">
                <a className="dwz-button" href="#disclaimer-content">
                  Read our disclaimer ↓
                </a>
                <a className="dwz-button dwz-button-ghost" href="#non-affiliation">
                  Our independence notice ↗
                </a>
              </div>
            </div>
            <div className="dwz-hero-art" aria-hidden="true">
              <div className="dwz-orbit" />
              <div className="dwz-orbit dwz-orbit-two" />
              <div className="dwz-doc">
                <div className="dwz-doc-icon">▤</div>
                <div className="dwz-doc-title">
                  Clarity before
                  <br />
                  you apply.
                </div>
                <div className="dwz-doc-sub">
                  Know the facts. Check the provider.
                  <br />
                  Understand the limitations.
                </div>
                <div className="dwz-skeleton" />
                <div className="dwz-skeleton dwz-skeleton-med" />
                <div className="dwz-skeleton dwz-skeleton-short" />
                <div className="dwz-doc-stamp">✓ Independent guidance only</div>
              </div>
              <div className="dwz-float-pill dwz-float-pill-one">
                <i>◇</i> Verify official sources
              </div>
              <div className="dwz-float-pill dwz-float-pill-two">
                <i>✓</i> No guaranteed devices
              </div>
            </div>
          </div>
        </section>

        {/* ==================== QUICK GRID ==================== */}
        <section className="dwz-quick">
          <div className="dwz-wrap dwz-quick-grid">
            {QUICK_ITEMS.map((item) => (
              <div key={item.title} className="dwz-quick-item">
                <div className="dwz-quick-icon">{item.icon}</div>
                <div>
                  <b>{item.title}</b>
                  <span>{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== MAIN DISCLAIMER ==================== */}
        <section className="dwz-section dwz-soft" id="disclaimer-content">
          <div className="dwz-wrap">
            <div className="dwz-center" style={{ marginBottom: 50 }}>
              <div className="dwz-eyebrow">Understand our role</div>
              <h2 className="dwz-h2">
                Important information,{' '}
                <span style={{ color: '#2167e9' }}>made easier to find.</span>
              </h2>
              <p className="dwz-sub">
                Browse the full disclaimer below. Use the interactive contents
                menu to move directly to the information most relevant to you.
              </p>
            </div>

            <div className="dwz-layout">
              {/* ----- Sidebar ----- */}
              <aside className="dwz-side">
                <button
                  type="button"
                  className="dwz-toc-toggle"
                  aria-expanded={tocOpen}
                  onClick={() => setTocOpen((v) => !v)}
                >
                  On this page <span>⌄</span>
                </button>
                <div className="dwz-side-title">On this page</div>
                <div className={`dwz-side-links${tocOpen ? ' dwz-open' : ''}`}>
                  {SIDE_LINKS.map(({ target, num, label }) => (
                    <button
                      key={target}
                      type="button"
                      className={activeTarget === target ? 'dwz-active' : undefined}
                      onClick={() => handleSideLinkClick(target)}
                    >
                      <span>{num}</span> {label}
                    </button>
                  ))}
                </div>
                <div className="dwz-progress-box">
                  <b>Reading progress</b>
                  <div className="dwz-progress-line">
                    <i ref={progressBarRef} />
                  </div>
                  <small>{/* JS-driven percent */}0% of page viewed</small>
                </div>
              </aside>

              {/* ----- Article ----- */}
              <div className="dwz-article">
                {/* 01 General */}
                <div className="dwz-content dwz-reveal" id="general">
                  <div className="dwz-article-intro">
                    <div className="dwz-big-no">01</div>
                    <div>
                      <div className="dwz-number-label">
                        GENERAL WEBSITE DISCLAIMER
                      </div>
                      <h2>Information to help you understand your options.</h2>
                      <p>
                        Our content is for general educational and informational
                        purposes only.
                      </p>
                    </div>
                  </div>
                  <p>
                    The information provided by Free Phone Wireless Zone
                    (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) on{' '}
                    <a
                      className="dwz-inline"
                      href="https://freephonewirelesszone.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      freephonewirelesszone.com
                    </a>{' '}
                    (the &ldquo;Site&rdquo;) is provided in good faith. We make no
                    representation or warranty of any kind, express or implied,
                    regarding the accuracy, adequacy, validity, reliability,
                    availability, or completeness of information on the Site.
                  </p>
                  <p>
                    To the extent permitted by applicable law, we are not liable
                    for losses or damages arising from use of the Site or
                    reliance on its content. Visitors should independently
                    verify important information before making decisions.
                  </p>
                </div>

                <div className="dwz-divider" />

                {/* 02 Research */}
                <div className="dwz-content dwz-reveal" id="research">
                  <div className="dwz-number-label">
                    02 / HOW INFORMATION IS RESEARCHED
                  </div>
                  <h3>Research, review, and recheck.</h3>
                  <p>
                    We research government assistance programs, wireless
                    providers, service plans, and application procedures to make
                    complex information easier to understand.
                  </p>
                  <div className="dwz-notices">
                    {NOTICE_CARDS.map((c) => (
                      <div key={c.title} className="dwz-notice-card">
                        <span className="dwz-symbol">{c.symbol}</span>
                        <b>{c.title}</b>
                        <p>{c.desc}</p>
                      </div>
                    ))}
                  </div>
                  <p>
                    If the team conducts direct outreach or meets agency and
                    provider representatives, those activities should be
                    accurately documented before making specific verification
                    claims. Readers should reconfirm current details with the
                    provider during the application process.
                  </p>
                </div>

                {/* 03 Non-affiliation */}
                <div className="dwz-statement dwz-reveal" id="non-affiliation">
                  <div className="dwz-shield">♢</div>
                  <div>
                    <span className="dwz-tag">Important independence notice</span>
                    <h3 style={{ marginTop: 11 }}>
                      We are not a government website.
                    </h3>
                    <p>
                      FreePhoneWirelessZone is an independent, privately operated
                      informational resource. We are not affiliated with,
                      authorized by, or endorsed by the U.S. government, FCC,
                      USAC, National Verifier, or any federal, state, or local
                      agency. We are not a telecommunications provider. We do not
                      process Lifeline applications, issue SIM cards, or
                      distribute government phones.
                    </p>
                    <div className="dwz-link-strip">
                      <a href="https://www.fcc.gov/" target="_blank" rel="noopener noreferrer">
                        Visit FCC.gov ↗
                      </a>
                      <a href="https://www.lifelinesupport.org/" target="_blank" rel="noopener noreferrer">
                        Official Lifeline support ↗
                      </a>
                    </div>
                  </div>
                </div>

                {/* 04 Programs */}
                <div className="dwz-content dwz-reveal" id="programs">
                  <div className="dwz-number-label">04 / ELIGIBILITY &amp; PLANS</div>
                  <h3>Program rules and device offers can change.</h3>
                  <p>
                    Eligibility thresholds (including applicable federal poverty
                    guidelines), monthly data allowances, phone models, and
                    inventory offered by Lifeline providers can change. We cannot
                    guarantee that every plan, device, or rule mentioned on this
                    website remains unchanged.
                  </p>
                  <div className="dwz-comparison">
                    {COMPARISONS.map((c) => (
                      <div key={c.title} className="dwz-cmp">
                        <span className="dwz-icon">{c.icon}</span>
                        <h4>{c.title}</h4>
                        <p>{c.desc}</p>
                      </div>
                    ))}
                  </div>
                  <p>
                    <strong>Before you apply:</strong> Confirm program
                    requirements, the device actually offered, and all charges
                    with the relevant official program administrator or
                    provider.
                  </p>
                </div>

                {/* 05 Guarantees */}
                <div className="dwz-blueband dwz-reveal dwz-content" id="guarantees">
                  <div className="dwz-number-label" style={{ color: '#91c2ff' }}>
                    05 / WHAT WE CANNOT PROMISE
                  </div>
                  <h3>No guaranteed application approvals or devices.</h3>
                  <p>
                    We do not guarantee that anyone will qualify, receive
                    approval, or obtain a particular smartphone, SIM card, or
                    wireless service.
                  </p>
                  <ul>
                    {GUARANTEE_ITEMS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p style={{ marginTop: 14 }}>
                    <strong>
                      Only the authorized program administrator or participating
                      provider can determine official eligibility and approve
                      applications.
                    </strong>
                  </p>
                </div>

                {/* 06 Advertising */}
                <div className="dwz-content dwz-reveal" id="advertising">
                  <div className="dwz-number-label">06 / ADVERTISING TRANSPARENCY</div>
                  <h3>How commercial relationships may work.</h3>
                  <p>
                    This website may contain third-party advertising, including
                    advertising networks such as Google AdSense, and affiliate
                    links. Where applicable, we may receive a commission or
                    referral payment if a visitor completes a qualifying action,
                    at no additional cost to the visitor.
                  </p>
                  <div className="dwz-rule-row">
                    {RULES.map((r) => (
                      <div key={r.title} className="dwz-rule">
                        <b>{r.title}</b>
                        <p>{r.desc}</p>
                      </div>
                    ))}
                  </div>
                  <p>
                    We aim to keep sponsored and affiliate relationships
                    transparent. Check the details and conditions of any
                    commercial offer before taking action.
                  </p>
                </div>

                <div className="dwz-divider" />

                {/* 07 External */}
                <div className="dwz-content dwz-reveal" id="external">
                  <div className="dwz-number-label">07 / THIRD-PARTY WEBSITES</div>
                  <h3>Outside links lead to outside organizations.</h3>
                  <p>
                    We may link to government agencies, nonprofit organizations,
                    wireless carriers, retailers, and other third-party websites.
                    Such links are provided for information and convenience. We
                    do not own, operate, or control those sites or guarantee their
                    accuracy, availability, privacy practices, or services.
                  </p>
                  <p>
                    Before sharing information or applying, independently verify
                    the website and review its privacy policy and terms.
                  </p>
                </div>

                <div className="dwz-divider" />

                {/* 08 Trademarks */}
                <div className="dwz-content dwz-reveal" id="trademarks">
                  <div className="dwz-number-label">08 / BRANDS AND OWNERSHIP</div>
                  <h3>Trademarks belong to their owners.</h3>
                  <p>
                    Carrier and product names, service marks, logos, and trade
                    names—including SafeLink Wireless, Assurance Wireless, AirTalk
                    Wireless, TruConnect, Verizon, AT&amp;T, T-Mobile, Apple, and
                    Samsung—belong to their respective owners.
                  </p>
                  <p>
                    References are for identification, comparison, and educational
                    discussion. Mentioning a brand does not imply that it
                    sponsors, endorses, or is affiliated with
                    FreePhoneWirelessZone.
                  </p>
                </div>

                <div className="dwz-divider" />

                {/* 09 Advice */}
                <div className="dwz-content dwz-reveal" id="advice">
                  <div className="dwz-number-label">09 / GUIDANCE LIMITATIONS</div>
                  <h3>Educational content, not an official decision.</h3>
                  <p>
                    Our guides explain phone assistance programs, eligibility
                    considerations, providers, and application processes. They
                    are not official government guidance, a benefits
                    determination, or a substitute for instructions from an
                    authorized provider or program administrator.
                  </p>
                  <p>
                    For official rules, case-specific questions, and application
                    outcomes, contact the responsible agency or wireless
                    provider.
                  </p>
                </div>

                <div className="dwz-divider" />

                {/* 10 Contact */}
                <div className="dwz-contact-card dwz-reveal dwz-content" id="contact">
                  <div>
                    <div className="dwz-eyebrow">10 / CONTACT US</div>
                    <h3>Have a question about this disclaimer?</h3>
                    <p>
                      Contact our team if you have questions, notice outdated
                      information, or would like to suggest a correction. We
                      welcome constructive feedback that helps us improve.
                    </p>
                    <a className="dwz-button" href="/#footer">
                      Visit Contact Us ↗
                    </a>
                  </div>
                  <div className="dwz-contact-tools">
                    <span className="dwz-email">
                      contact@freephonewirelesszone.com
                    </span>
                    <button className="dwz-copy" type="button" onClick={handleCopyEmail}>
                      {copied
                        ? '✓ Email copied'
                        : 'Copy disclaimer email address ↗'}
                    </button>
                    <small
                      style={{
                        color: '#6a809e',
                        fontSize: 10,
                        lineHeight: 1.7,
                      }}
                    >
                      Confirm the correct legal contact inbox before publishing.
                      Your Contact Us page currently lists
                      info@freephonewirelesszone.com.
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== BOTTOM / RELATED POLICIES ==================== */}
        <section className="dwz-bottom">
          <div className="dwz-wrap">
            <div className="dwz-bottom-header">
              <div>
                <div className="dwz-eyebrow">Keep exploring</div>
                <h2 className="dwz-h2">Related website policies.</h2>
                <p className="dwz-sub">
                  Find more information about how our website operates and how to
                  reach our team.
                </p>
              </div>
              <a href="mailto:info@freephonewirelesszone.com" className="dwz-button dwz-button-ghost">
                Contact our team ↗
              </a>
            </div>
            <div className="dwz-policy-grid">
              {POLICY_LINKS.map((p) => (
                <a key={p.href} href={p.href} className="dwz-policy-link">
                  {p.label} <span>↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}