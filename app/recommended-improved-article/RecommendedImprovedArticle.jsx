'use client';

import { useEffect, useState } from 'react';
import './recommended-improved-article.css';

const OPTIONS = [
  {
    icon: '◈',
    title: 'Wireless provider promotions',
    text: 'Some providers advertise tablet offers tied to qualifying service plans, a new line or financing. These offers are commercial promotions, not federally issued iPads.',
    link: '#carrier',
    linkText: 'Understand the full cost →',
  },
  {
    icon: '✳',
    title: 'Nonprofit technology programs',
    text: 'Local and national nonprofits may provide donated devices or reduced-cost refurbished technology. Verify coverage areas, program availability and whether the inventory includes Apple iPads.',
    link: '#nonprofits',
    linkText: 'Explore nonprofits →',
  },
  {
    icon: '▣',
    title: 'Education & assistive technology',
    text: 'Schools and accessibility programs may offer a device loan, reuse program or targeted support. Ask whether the device is an iPad and whether it must be returned.',
    link: '#education',
    linkText: 'See education resources →',
  },
  {
    icon: '↗',
    title: 'Carrier deals and installment offers',
    text: 'Carriers may advertise devices with monthly bill credits, service plans or installment agreements. Calculate total costs and early cancellation consequences.',
    link: '#carrier',
    linkText: 'Compare offer conditions →',
  },
];

const BENEFITS = {
  SNAP: {
    name: 'SNAP / EBT',
    sub: 'SNAP participation is a federal qualifying route for Lifeline service assistance.',
    yes: 'Qualifying for a Lifeline phone or internet discount, subject to program verification.',
    no: 'A guaranteed Apple iPad, specific device model, or approval for an unrelated nonprofit device program.',
  },
  Medicaid: {
    name: 'Medicaid',
    sub: 'Medicaid participation is also a qualifying program route under federal Lifeline rules.',
    yes: 'Establishing a program-based pathway to a Lifeline service discount after verification.',
    no: 'A free tablet, a specific provider deal, or automatic eligibility for every local technology initiative.',
  },
  SSI: {
    name: 'SSI',
    sub: 'Supplemental Security Income participation is a federal Lifeline qualifying pathway.',
    yes: 'Meeting one of the program participation routes for Lifeline service support.',
    no: 'A new Apple iPad or automatic eligibility for every nonprofit and provider device offer.',
  },
};

const JUMP_LINKS = [
  { href: '#answer', label: 'Quick answer' },
  { href: '#options', label: 'Your options' },
  { href: '#lifeline', label: 'Lifeline' },
  { href: '#nonprofits', label: 'Nonprofits' },
  { href: '#carrier', label: 'Carrier costs' },
  { href: '#apply', label: 'Apply safely' },
  { href: '#faq', label: 'FAQs' },
];

export default function RecommendedImprovedArticle() {
  const [activeOption, setActiveOption] = useState(0);
  const [activeBenefit, setActiveBenefit] = useState('SNAP');
  const [activeJump, setActiveJump] = useState('');
  const [readProgress, setReadProgress] = useState(0);

  const [costInputs, setCostInputs] = useState({
    upfront: 0,
    monthly: 25,
    months: 24,
    fees: 35,
  });


  // Reveal animations
  useEffect(() => {
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('ip-visible');
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      document.querySelectorAll('.ip-reveal').forEach((el) => obs.observe(el));
      return () => obs.disconnect();
    } else {
      document.querySelectorAll('.ip-reveal').forEach((el) => el.classList.add('ip-visible'));
    }
  }, []);

  // Scroll spy for jump links
  useEffect(() => {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              setActiveJump('#' + e.target.id);
            }
          });
        },
        { rootMargin: '-15% 0px -65% 0px' }
      );
      JUMP_LINKS.forEach((link) => {
        const target = document.querySelector(link.href);
        if (target) io.observe(target);
      });
      return () => io.disconnect();
    }
  }, []);

  // Calculator logic
  const handleCostChange = (e) => {
    const { id, value } = e.target;
    setCostInputs((prev) => ({ ...prev, [id]: Number(value) }));
  };

  const getCostTotal = () => {
    const up = Math.max(0, Math.min(100000, Number(costInputs.upfront) || 0));
    const mo = Math.max(1, Math.min(120, Number(costInputs.months) || 1));
    const mon = Math.max(0, Math.min(100000, Number(costInputs.monthly) || 0));
    const fe = Math.max(0, Math.min(100000, Number(costInputs.fees) || 0));
    const amount = up + mon * mo + fe;
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  };

  const opt = OPTIONS[activeOption];
  const bene = BENEFITS[activeBenefit];

  return (
    <main>

      {/* Hero Section */}
      <section className="ip-hero" id="top">
        <div className="ip-container">
          <div className="ip-breadcrumbs">
            <a href="/">Home</a> / <span>Tablet resources</span> / <span>Apple iPad guide</span>
          </div>
          <div className="ip-hero-center">
            <div className="ip-tag ip-eyebrow-line">THE APPLE IPAD RESOURCE GUIDE</div>
            <h1>
              Can you get a <em>free government Apple iPad?</em>
            </h1>
            <p className="ip-hero-desc">
              There is no nationwide federal program guaranteeing a free Apple iPad. But nonprofits,
              schools, community programs and wireless promotions may offer free or affordable
              tablets. Here's how to explore your options with confidence.
            </p>
            <div className="ip-btn-row">
              <a className="ip-btn ip-primary" href="/government-tablet-complete-guide-to-eligibility-programs-providers-how-to-apply/">
                Explore tablet programs ↗
              </a>
              <a className="ip-btn ip-outline" href="/check-eligibility/">
                Check Lifeline eligibility →
              </a>
            </div>
            <div className="ip-byline">
              <span className="ip-avatar">F</span>
              <strong>FreePhoneWirelessZone Editorial Guide</strong>
              <i></i>
              <span>2026 resource guide</span>
              <i></i>
              <span>Approx. 10 minute read</span>
            </div>
          </div>

          <div className="ip-hero-art" aria-label="Decorative tablet illustration">
            <div className="ip-float-pill ip-f-left">
              <b>✓</b>
              <span>Explore real options</span>
            </div>
            <div className="ip-tablet">
              <div className="ip-tablet-screen">
                <div className="ip-screen-caption">
                  <span>MAKE AN INFORMED CHOICE</span>
                  <strong>
                    Find a better
                    <br />
                    way to connect.
                  </strong>
                </div>
              </div>
            </div>
            <div className="ip-float-pill ip-f-right">
              <b>↗</b>
              <span>Compare the full costs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Disclosure */}
      <div className="ip-disclosure">
        <strong>Independent website:</strong> We do not distribute iPads, process applications, or
        approve government benefits.
      </div>

      {/* Jump Navigation */}
      <div className="ip-jump">
        <div className="ip-container ip-jump-inner">
          <strong>Jump to:</strong>
          {JUMP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeJump === link.href ? 'ip-active' : ''}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Answer Section */}
      <section className="ip-section ip-alt" id="answer">
        <div className="ip-container ip-answer-layout">
          <div className="ip-reveal">
            <div className="ip-tag ip-eyebrow-line">01 / THE SHORT ANSWER</div>
            <h2 className="ip-heading">
              Does the government give away <span>free Apple iPads?</span>
            </h2>
            <p>
              There is no nationwide federal program that guarantees an Apple iPad. Lifeline helps
              eligible households lower the cost of qualifying phone or internet service—it does
              not guarantee any device.
            </p>
            <div className="ip-answer-quote">
              A better starting point is to identify the organization offering the tablet, then
              check its eligibility rules and actual costs.
            </div>
            <p className="ip-mini-note">
              Some local nonprofits, schools, assistive technology initiatives and commercial
              promotions may have options worth exploring.
            </p>
          </div>
          <div className="ip-answer-mini ip-reveal">
            <div className="ip-answer-tile">
              <div className="ip-symbol">✳</div>
              <h3>Options worth checking</h3>
              <p>
                Community programs, school device loans, nonprofit technology assistance and
                independent promotions.
              </p>
            </div>
            <div className="ip-answer-tile">
              <div className="ip-symbol">✕</div>
              <h3>Not guaranteed</h3>
              <p>A new Apple iPad through a single nationwide federal application or by receiving EBT alone.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Options Section */}
      <section className="ip-section" id="options">
        <div className="ip-container">
          <div className="ip-tag ip-eyebrow-line">02 / EXPLORE YOUR OPTIONS</div>
          <h2 className="ip-heading">
            Four paths to a more <span>affordable iPad.</span>
          </h2>
          <p className="ip-lead">
            Choose an option to see what it can offer—and what to verify before you commit.
          </p>
          <div className="ip-options-wrap ip-reveal">
            <div className="ip-option-tabs" role="tablist" aria-label="Tablet assistance options">
              {OPTIONS.map((o, i) => (
                <button
                  key={i}
                  className={`ip-option-tab ${activeOption === i ? 'ip-on' : ''}`}
                  role="tab"
                  aria-selected={activeOption === i}
                  onClick={() => setActiveOption(i)}
                >
                  <span className="ip-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <strong >{o.title}</strong>
                    <small>
                      {i === 0 && 'Service plans and device offers'}
                      {i === 1 && 'Donated or refurbished technology'}
                      {i === 2 && 'Learning and assistive technology'}
                      {i === 3 && 'Discounts, bill credits and financing'}
                    </small>
                  </span>
                </button>
              ))}
            </div>
            <div className="ip-option-display" role="tabpanel" aria-live="polite">
              <div className="ip-bigicon">{opt.icon}</div>
              <div className="ip-tag" style={{ color: '#80d5ff' }}>
                OPTION {String(activeOption + 1).padStart(2, '0')}
              </div>
              <h3 style={{ color: '#ffffff' }}>{opt.title}</h3>
              <p>{opt.text}</p>
              <a href={opt.link}>{opt.linkText}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Lifeline Compare Section */}
      <section className="ip-section ip-lifeline" id="lifeline">
        <div className="ip-container">
          <div className="ip-tag ip-eyebrow-line">03 / LIFELINE EXPLAINED</div>
          <h2 className="ip-heading">
            Lifeline service support is <span>not an iPad giveaway.</span>
          </h2>
          <p className="ip-lead">
            One important distinction can save you time and prevent unrealistic expectations.
          </p>
          <div className="ip-compare ip-reveal">
            <div>
              <div className="ip-compare-label">Federal benefit</div>
              <h3>Lifeline service discount</h3>
              <div className="ip-tickline">
                <span>✓</span> Helps reduce qualifying phone or internet service costs
              </div>
              <div className="ip-tickline">
                <span>✓</span> Uses federal eligibility and verification rules
              </div>
              <div className="ip-tickline">
                <span>✓</span> May be available through participating providers
              </div>
              <div className="ip-tickline">
                <span>✕</span> Does not guarantee an Apple iPad
              </div>
            </div>
            <div>
              <div className="ip-compare-label">Independent company offer</div>
              <h3>Separate device promotion</h3>
              <div className="ip-tickline">
                <span>↗</span> May advertise a discounted or promotional tablet
              </div>
              <div className="ip-tickline">
                <span>↗</span> May require a specific plan or activation
              </div>
              <div className="ip-tickline">
                <span>↗</span> Financing, stock and model can vary
              </div>
              <div className="ip-tickline">
                <span>↗</span> Separate terms determine the real cost
              </div>
            </div>
          </div>
          <div className="ip-inline-note">
            <strong>Verify officially:</strong>{' '}
            <a
              href="https://www.lifelinesupport.org/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#1158d1', fontWeight: 800 }}
            >
              Lifeline Support ↗
            </a>{' '}
            ·{' '}
            <a href="/how-to-apply/" style={{ color: '#1158d1', fontWeight: 800 }}>
              How to apply for Lifeline ↗
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="ip-section" id="benefits">
        <div className="ip-container ip-benefit-split">
          <div className="ip-reveal">
            <div className="ip-tag ip-eyebrow-line">04 / BENEFITS & DEVICE OFFERS</div>
            <h2 className="ip-heading">
              Have SNAP, Medicaid or SSI? <span>Know the difference.</span>
            </h2>
            <p className="ip-lead">
              Receiving a qualifying benefit can help with Lifeline service eligibility. It does
              not automatically mean a free Apple device.
            </p>
            <div className="ip-benefit-tabs">
              {['SNAP', 'Medicaid', 'SSI'].map((b) => (
                <button
                  key={b}
                  className={`ip-benefit-btn ${activeBenefit === b ? 'ip-on' : ''}`}
                  onClick={() => setActiveBenefit(b)}
                >
                  <span className="ip-chip" >
                    {b === 'SNAP' ? '▣' : b === 'Medicaid' ? '✚' : '◎'}
                  </span>
                  {b === 'SNAP' ? 'SNAP / EBT' : b}
                </button>
              ))}
            </div>
          </div>
          <div className="ip-benefit-report ip-reveal" aria-live="polite">
            <div className="ip-report-top">
              <span>ELIGIBILITY RELATIONSHIP</span>
              <h3 style={{ color: '#ffffff' }}>{bene.name}</h3>
              <p style={{ margin: 0, fontSize: 12, color: '#d1e4ff' }}>{bene.sub}</p>
            </div>
            <div className="ip-report-bottom">
              <h4>What it may help with</h4>
              <p>{bene.yes}</p>
              <h4>What it does not guarantee</h4>
              <p>{bene.no}</p>
              <div className="ip-report-status">
                Next step: Confirm your program status and check any separate provider's actual
                device terms.
              </div>
              <a className="ip-btn ip-outline" href="/check-eligibility/" style={{ marginTop: 22 }}>
                Check eligibility requirements →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Nonprofits Section */}
      <section className="ip-section ip-alt" id="nonprofits">
        <div className="ip-container">
          <div className="ip-tag ip-eyebrow-line">05 / COMMUNITY TECHNOLOGY</div>
          <h2 className="ip-heading">
            Nonprofits worth <span>researching.</span>
          </h2>
          <p className="ip-lead">
            These organizations work in technology access or digital inclusion. Their programs
            differ, and none should be assumed to offer free iPads or have open applications at all
            times.
          </p>
          <div className="ip-org-list ip-reveal">
            <div className="ip-org-row">
              <div className="ip-org-initial">P</div>
              <div>
                <h3>PCs for People</h3>
                <p>Refurbished technology and affordable computer access.</p>
                <small>Device type and inventory must be confirmed</small>
              </div>
              <a href="https://www.pcsforpeople.org/" target="_blank" rel="noopener noreferrer">
                Official website ↗
              </a>
            </div>
            <div className="ip-org-row">
              <div className="ip-org-initial">C</div>
              <div>
                <h3>Computers with Causes</h3>
                <p>Donation requests and case-by-case technology assistance.</p>
                <small>Device type and inventory must be confirmed</small>
              </div>
              <a href="https://www.computerswithcauses.org/" target="_blank" rel="noopener noreferrer">
                Official website ↗
              </a>
            </div>
            <div className="ip-org-row">
              <div className="ip-org-initial">C</div>
              <div>
                <h3>Compudopt</h3>
                <p>Technology access initiatives for eligible families and communities.</p>
                <small>Device type and inventory must be confirmed</small>
              </div>
              <a href="https://www.compudopt.org/" target="_blank" rel="noopener noreferrer">
                Official website ↗
              </a>
            </div>
            <div className="ip-org-row">
              <div className="ip-org-initial">i</div>
              <div>
                <h3>iFoster</h3>
                <p>Support and resources for young people in foster care.</p>
                <small>Device type and inventory must be confirmed</small>
              </div>
              <a href="https://www.ifoster.org/" target="_blank" rel="noopener noreferrer">
                Official website ↗
              </a>
            </div>
            <div className="ip-org-row">
              <div className="ip-org-initial">H</div>
              <div>
                <h3>Human-I-T</h3>
                <p>Affordable technology and digital-inclusion resources.</p>
                <small>Device type and inventory must be confirmed</small>
              </div>
              <a href="https://www.human-i-t.org/" target="_blank" rel="noopener noreferrer">
                Official website ↗
              </a>
            </div>
          </div>
          <p className="ip-mini-note" style={{ marginTop: 20 }}>
            Check each organization's service area, application status, device inventory,
            eligibility requirements and any fees directly on its official site.
          </p>
        </div>
      </section>

      {/* Education Section */}
      <section className="ip-section" id="education">
        <div className="ip-container">
          <div className="ip-tag ip-eyebrow-line">06 / EDUCATION & ACCESSIBILITY</div>
          <h2 className="ip-heading">
            Technology support for <span>different needs.</span>
          </h2>
          <div className="ip-edu-grid ip-reveal">
            <article className="ip-edu-feature">
              <div className="ip-tag" style={{ color: '#8ad9ff' }}>
                FOR STUDENTS & LEARNERS
              </div>
              <h3 style={{ color: '#ffffff' }}>Ask your school about device lending.</h3>
              <p>
                Schools and colleges may offer iPads or other tablets for classes or temporary use.
                Some devices must be returned.
              </p>
              <a
                href="/government-tablet-complete-guide-to-eligibility-programs-providers-how-to-apply/"
                style={{ color: '#91e6ff', fontWeight: 800, fontSize: 12 }}
              >
                Explore tablet assistance →
              </a>
            </article>
            <div className="ip-edu-side">
              <article className="ip-edu-small">
                <div className="ip-iconbox">✧</div>
                <h3>Children with medical or developmental needs</h3>
                <p>
                  Some charities support communication devices or assistive technology. Each
                  program has its own criteria.
                </p>
              </article>
              <article className="ip-edu-small">
                <div className="ip-iconbox">◉</div>
                <h3>People with disabilities</h3>
                <p>
                  State assistive-technology programs may offer demonstrations, short-term loans,
                  device reuse or other support.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Carrier Cost Section */}
      <section className="ip-section ip-alt" id="carrier">
        <div className="ip-container">
          <div className="ip-tag ip-eyebrow-line">07 / LOOK BEYOND THE AD</div>
          <h2 className="ip-heading">
            A promotional iPad can still <span>have a price.</span>
          </h2>
          <p className="ip-lead">
            Before accepting a Verizon, T-Mobile or AT&T tablet offer, understand the full
            agreement. This calculator is a cost illustration, not a live carrier quote.
          </p>
          <div className="ip-carrier-layout ip-reveal">
            <div>
              <div className="ip-carrier-table">
                <div className="ip-tr">
                  <strong>Upfront cost</strong>
                  <span>What must you pay at checkout?</span>
                </div>
                <div className="ip-tr">
                  <strong>Monthly service</strong>
                  <span>Is an additional tablet line required?</span>
                </div>
                <div className="ip-tr">
                  <strong>Installments</strong>
                  <span>Is the device financed over time?</span>
                </div>
                <div className="ip-tr">
                  <strong>Promotional credits</strong>
                  <span>Are credits conditional on continuing service?</span>
                </div>
                <div className="ip-tr">
                  <strong>Cancellation</strong>
                  <span>Does stopping service trigger a remaining balance?</span>
                </div>
                <div className="ip-tr">
                  <strong>Taxes and fees</strong>
                  <span>Are activation, shipping and other charges extra?</span>
                </div>
              </div>
              <div className="ip-carrier-links">
                <a target="_blank" rel="noopener noreferrer" href="https://www.verizon.com/">
                  Verizon ↗
                </a>
                <a target="_blank" rel="noopener noreferrer" href="https://www.t-mobile.com/">
                  T-Mobile ↗
                </a>
                <a target="_blank" rel="noopener noreferrer" href="https://www.att.com/">
                  AT&amp;T ↗
                </a>
              </div>
            </div>
            <div className="ip-cost-tool">
              <div className="ip-tag" style={{ color: '#88e1ff' }}>
                INTERACTIVE COST EXAMPLE
              </div>
              <h3>Estimate the full commitment</h3>
              <p>Enter a hypothetical offer. Costs are not sourced from or tied to any carrier.</p>
              <label htmlFor="upfront">Upfront device cost ($)</label>
              <input
                type="number"
                id="upfront"
                value={costInputs.upfront}
                onChange={handleCostChange}
                min="0"
                max="100000"
                step="1"
              />
              <label htmlFor="monthly">Monthly plan cost ($)</label>
              <input
                type="number"
                id="monthly"
                value={costInputs.monthly}
                onChange={handleCostChange}
                min="0"
                max="100000"
                step="1"
              />
              <label htmlFor="months">Plan duration (months)</label>
              <input
                type="number"
                id="months"
                value={costInputs.months}
                onChange={handleCostChange}
                min="1"
                max="120"
                step="1"
              />
              <label htmlFor="fees">Other one-time taxes and fees ($)</label>
              <input
                type="number"
                id="fees"
                value={costInputs.fees}
                onChange={handleCostChange}
                min="0"
                max="100000"
                step="1"
              />
              <div className="ip-cost-value">
                <small>Illustrative total over selected period</small>
                <br />
                <strong>{getCostTotal()}</strong>
              </div>
              <small>Excludes unentered installment balances, promotions and credits. Check carrier terms.</small>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="ip-section" id="apply">
        <div className="ip-container">
          <div className="ip-tag ip-eyebrow-line">08 / A SAFER APPLICATION PATH</div>
          <h2 className="ip-heading">
            Five steps before you <span>apply.</span>
          </h2>
          <div className="ip-steps ip-reveal">
            <article className="ip-step">
              <b>01</b>
              <h3>Find your kind of help</h3>
              <p>Choose a nonprofit, school, community resource or carrier offer.</p>
            </article>
            <article className="ip-step">
              <b>02</b>
              <h3>Check the requirements</h3>
              <p>Review eligibility, location, funding and program terms.</p>
            </article>
            <article className="ip-step">
              <b>03</b>
              <h3>Confirm the device</h3>
              <p>Ask whether an Apple iPad is available, not just any tablet.</p>
            </article>
            <article className="ip-step">
              <b>04</b>
              <h3>Prepare what is needed</h3>
              <p>Collect only documents the verified provider requests.</p>
            </article>
            <article className="ip-step">
              <b>05</b>
              <h3>Apply officially</h3>
              <p>Use the organization's verified website or approved process.</p>
            </article>
          </div>
          <div className="ip-btn-row" style={{ marginTop: 25 }}>
            <a className="ip-btn ip-outline" href="/how-to-apply/">
              Read our application guide →
            </a>
            <a className="ip-btn ip-outline" href="/documents-required/">
              Documents for Lifeline →
            </a>
          </div>
        </div>
      </section>

      {/* Scams Section */}
      <section className="ip-section ip-alt" id="scams">
        <div className="ip-container ip-scam-layout">
          <div className="ip-scam-mark ip-reveal">
            <div className="ip-shield">✓</div>
            <h3>Verify before you apply.</h3>
            <p className="ip-mini-note">
              Never send your SSN, EBT PIN, passwords or identity documents to an unverified
              website.
            </p>
          </div>
          <div className="ip-reveal">
            <div className="ip-tag ip-eyebrow-line">09 / STAY SAFE ONLINE</div>
            <h2 className="ip-heading">
              Spot a misleading <span>free iPad offer.</span>
            </h2>
            <p className="ip-lead">
              Not every discounted tablet offer is a scam. These signs mean you should investigate
              further before sharing information or money.
            </p>
            <div className="ip-warning-list">
              <div className="ip-warning-item">
                A website guarantees a new Apple iPad to every visitor.
              </div>
              <div className="ip-warning-item">
                A payment is demanded before the provider or terms can be verified.
              </div>
              <div className="ip-warning-item">
                Government branding appears without a verifiable agency connection.
              </div>
              <div className="ip-warning-item">
                The company will not explain plans, financing or cancellation charges.
              </div>
              <div className="ip-warning-item">
                Sensitive personal information is requested through an unknown application page.
              </div>
            </div>
            <p className="ip-mini-note" style={{ marginTop: 16 }}>
              For suspected scams, review advice at{' '}
              <a
                href="https://reportfraud.ftc.gov/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--ip-blue)', fontWeight: 800 }}
              >
                ReportFraud.ftc.gov ↗
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="ip-section" id="faq">
        <div className="ip-container ip-faq-layout">
          <div className="ip-faq-side">
            <div className="ip-tag ip-eyebrow-line">10 / YOUR QUESTIONS</div>
            <h2 className="ip-heading">
              Questions about <span>free Apple iPads?</span>
            </h2>
            <p className="ip-lead">
              Get the simple answer before spending time on a program or offer.
            </p>
            <div className="ip-faq-graphic" aria-hidden="true">
              ?
            </div>
          </div>
          <div>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">01</span>
                <span>Can I get a free Apple iPad from the government?</span>
                <b>+</b>
              </summary>
              <p>
                There is no nationwide federal program that guarantees a free Apple iPad. Check
                local nonprofits, educational institutions, assistive technology organizations and
                independent provider offers.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">02</span>
                <span>Can I get a free iPad with EBT?</span>
                <b>+</b>
              </summary>
              <p>
                SNAP/EBT may help establish Lifeline service eligibility, but it does not
                automatically provide a free iPad. Some separate organizations may consider
                benefits participation.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">03</span>
                <span>Does Lifeline provide free iPads?</span>
                <b>+</b>
              </summary>
              <p>
                No. Lifeline reduces qualifying phone or internet service costs. Any tablet
                promotion is separate and depends on the provider's offer.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">04</span>
                <span>Can I get an iPad with Medicaid?</span>
                <b>+</b>
              </summary>
              <p>
                Medicaid participation may establish eligibility for Lifeline service assistance,
                not a guaranteed Apple iPad. Check individual technology programs for their own
                requirements.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">05</span>
                <span>Are free iPads available for students?</span>
                <b>+</b>
              </summary>
              <p>
                Some schools and colleges offer device lending or technology support. Ask your
                institution which devices are available and whether they must be returned.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">06</span>
                <span>Can nonprofits provide free Apple iPads?</span>
                <b>+</b>
              </summary>
              <p>
                Some nonprofits provide donated or discounted technology. Device brands, inventory,
                fees and eligibility vary and should be verified directly.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">07</span>
                <span>Are Verizon and T-Mobile free iPad deals really free?</span>
                <b>+</b>
              </summary>
              <p>
                An advertised promotion may require service plans, installments, bill credits or
                taxes. Check total cost, cancellation terms and device ownership before accepting.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">08</span>
                <span>Can I get a refurbished iPad for free?</span>
                <b>+</b>
              </summary>
              <p>
                Possibly through a local donation or assistance program when stock and eligibility
                permit. Many refurbished devices instead have a reduced purchase price.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">09</span>
                <span>What should I check before accepting an iPad promotion?</span>
                <b>+</b>
              </summary>
              <p>
                Verify the provider, exact model, upfront cost, service plan, financing, bill
                credits, fees and what happens if you cancel early.
              </p>
            </details>
            <details className="ip-faq">
              <summary>
                <span className="ip-fq-num">10</span>
                <span>Is the Affordable Connectivity Program still offering free tablets?</span>
                <b>+</b>
              </summary>
              <p>
                No. The Affordable Connectivity Program ended on June 1, 2024. Be cautious of sites
                claiming to accept new ACP applications.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Finish Section */}
      <section className="ip-finish" id="next">
        <div className="ip-container">
          <div>
            <div className="ip-tag" style={{ color: '#91e2ff' }}>
              11 / YOUR NEXT STEP
            </div>
            <h2 className="ip-heading">
              Find an affordable iPad option <span style={{ color: '#77e7ff' }}>without the guesswork.</span>
            </h2>
            <p>
              Start with verified organizations, confirm the exact device and understand every fee
              or condition. Our guides can help you explore, but applications and decisions belong
              to the actual provider.
            </p>
          </div>
          <div className="ip-finish-action">
            <h3 style={{ color: '#ffffff' }}>Explore your options</h3>
            <p>Research tablet assistance resources and review Lifeline separately where relevant.</p>
            <div className="ip-btn-row">
              <a
                className="ip-btn ip-light"
                href="/government-tablet-complete-guide-to-eligibility-programs-providers-how-to-apply/"
              >
                Browse tablet resources ↗
              </a>
              <a className="ip-btn ip-ghost" href="/check-eligibility/">
                Check Lifeline →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}