'use client';

import { useEffect, useState } from 'react';
import './free-government-phone.css';

const JOURNEY_STEPS = [
  {
    title: 'Confirm your eligibility',
    desc: 'Check whether you qualify through SNAP, Medicaid, SSI, another accepted program, or household income.',
    url: '/check-eligibility/',
    cta: 'Check eligibility',
  },
  {
    title: 'Prepare supporting documents',
    desc: 'Have identity, address, benefit participation or income records ready if verification is requested.',
    url: '/documents-required/',
    cta: 'Document guide',
  },
  {
    title: 'Explore nearby providers',
    desc: 'Compare Lifeline companies serving your ZIP code, network coverage, plan allowances and device terms.',
    url: '/government-cell-phone-lifeline-eligibility-best-providers-how-to-apply/',
    cta: 'Compare providers',
  },
  {
    title: 'Apply through an official channel',
    desc: 'Use the Lifeline consumer application, official paper form, or an approved provider process.',
    url: 'https://www.lifelinesupport.org/how-to-apply/',
    cta: 'Official application',
  },
  {
    title: 'Review your decision and enroll',
    desc: 'Respond to requests for more information. Once eligible, contact a participating provider to enroll.',
    url: 'https://www.lifelinesupport.org/get-help/',
    cta: 'Application help',
  },
];

const QUALIFY_ROUTES = {
  program: {
    tag: 'QUALIFYING PROGRAMS',
    title: 'Already receiving certain assistance?',
    body: 'SNAP, Medicaid or SSI participation may provide a qualifying route to Lifeline, subject to verification and program rules.',
  },
  income: {
    tag: 'HOUSEHOLD INCOME',
    title: 'Check the income-based pathway.',
    body: 'Household income at or below 135% of the applicable federal poverty guideline may meet the general income pathway. Alaska, Hawaii, and Tribal rules can differ.',
  },
};

export default function FreeGovernmentPhone() {
  const [currentStep, setCurrentStep] = useState(0);
  const [qualifyRoute, setQualifyRoute] = useState('program');

  // Scroll Reveal Observer
  useEffect(() => {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('fg-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      
      const elements = document.querySelectorAll('.fg-reveal');
      elements.forEach((el) => observer.observe(el));
      
      return () => observer.disconnect();
    } else {
      document.querySelectorAll('.fg-reveal').forEach((el) => el.classList.add('fg-visible'));
    }
  }, []);

  const renderStep = (index) => {
    setCurrentStep((prev) => {
      const next = (index + JOURNEY_STEPS.length) % JOURNEY_STEPS.length;
      return next;
    });
  };

  const step = JOURNEY_STEPS[currentStep];
  const route = QUALIFY_ROUTES[qualifyRoute];
  const isExternalLink = step.url.startsWith('https:');

  return (
    <main>
      <div className="fg-kickerline"></div>

      {/* Hero Section */}
      <section className="fg-hero">
        <div className="fg-wrap fg-hero-inner">
          <div className="fg-crumb">
            Home &nbsp; / &nbsp; Lifeline resources &nbsp; / &nbsp; <b>How to apply</b>
          </div>
          <div className="fg-hero-top">
            <div className="fg-eyebrow">Free government phone application guide</div>
            <h1>
              From eligibility to <em>connected.</em>
            </h1>
            <p className="fg-lead">
              <strong>How to Apply for a Free Government Phone.</strong> Learn how the Lifeline
              application works, which documents you may need, and how to find a participating
              service provider.
            </p>
            <div className="fg-hero-buttons">
              <a className="fg-btn" href="/check-eligibility/">
                Check Your Eligibility ↗
              </a>
              <a className="fg-btn fg-secondary" href="/documents-required/">
                View Required Documents ↓
              </a>
            </div>
          </div>
          <div className="fg-hero-stage">
            <article className="fg-stage">
              <div className="fg-num">PHASE 01</div>
              <span className="fg-ico">✓</span>
              <h3>Check eligibility</h3>
              <p>Review income and program-based qualification routes.</p>
            </article>
            <article className="fg-stage fg-middle">
              <div className="fg-num">PHASE 02</div>
              <span className="fg-ico">↗</span>
              <h3 style={{ color: '#fff' }}>Submit an application</h3>
              <p>Apply through the official Lifeline channels or with an authorized provider.</p>
            </article>
            <article className="fg-stage">
              <div className="fg-num">PHASE 03</div>
              <span className="fg-ico">◉</span>
              <h3>Enroll with a provider</h3>
              <p>Choose a participating company and review its phone and service options.</p>
            </article>
          </div>
          <div className="fg-hero-note">
            ⓘ This is an independent information guide. The National Verifier or applicable state
            authority determines eligibility; no free phone is guaranteed.
          </div>
        </div>
      </section>

      {/* Qualify Section */}
      <section className="fg-section" id="eligibility">
        <div className="fg-wrap fg-qualify">
          <div className="fg-reveal">
            <div className="fg-eyebrow">01 / Before you apply</div>
            <h2>
              First, see if you <span style={{ color: 'var(--fg-blue)' }}>may qualify.</span>
            </h2>
            <p>
              There are two main ways to meet Lifeline's basic eligibility requirements. The exact
              verification process can vary by state and Tribal area.
            </p>
            <a href="/check-eligibility/" className="fg-btn fg-dark">
              Check Your Eligibility ↗
            </a>
          </div>
          <div className="fg-qualification-panel fg-reveal">
            <div className="fg-qualify-tabs">
              <button
                type="button"
                className={qualifyRoute === 'program' ? 'fg-active' : ''}
                onClick={() => setQualifyRoute('program')}
              >
                Through another program
              </button>
              <button
                type="button"
                className={qualifyRoute === 'income' ? 'fg-active' : ''}
                onClick={() => setQualifyRoute('income')}
              >
                Through household income
              </button>
            </div>
            <div className="fg-qualify-result" aria-live="polite">
              <span className="fg-chip">{route.tag}</span>
              <h3>{route.title}</h3>
              <p>{route.body}</p>
              <a
                href="https://www.usac.org/lifeline/consumer-eligibility/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--fg-blue)', fontWeight: 800, fontSize: 12 }}
              >
                Review official eligibility ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Methods Section */}
      <section className="fg-section fg-soft" id="apply-methods">
        <div className="fg-wrap">
          <div className="fg-sectionhead fg-reveal">
            <div className="fg-eyebrow">02 / Choose your application route</div>
            <h2>
              Three ways to <span style={{ color: 'var(--fg-blue)' }}>apply.</span>
            </h2>
            <p>
              Choose the method that feels most comfortable. The application is handled through the
              official Lifeline process, not this website.
            </p>
          </div>
          <div className="fg-methods">
            <article className="fg-method fg-reveal">
              <div className="fg-icon">▣</div>
              <h3>Apply online</h3>
              <p>
                Use the official Lifeline portal. Follow the instructions and provide additional
                documentation only when requested.
              </p>
              <a href="https://www.lifelinesupport.org/how-to-apply/" target="_blank" rel="noopener noreferrer">
                Visit the official portal ↗
              </a>
            </article>
            <article className="fg-method fg-reveal">
              <div className="fg-icon">✉</div>
              <h3>Apply by mail</h3>
              <p>
                Complete the official paper application and mail it to the address shown on the
                form, with documents if required.
              </p>
              <a href="https://www.usac.org/lifeline/rules-and-requirements/forms/" target="_blank" rel="noopener noreferrer">
                Get official forms ↗
              </a>
            </article>
            <article className="fg-method fg-reveal">
              <div className="fg-icon">♙</div>
              <h3>Apply with a provider</h3>
              <p>
                A participating Lifeline company may help you through an authorized application
                process.
              </p>
              <a href="https://www.usac.org/lifeline/national-verifier/how-to-use-nv/" target="_blank" rel="noopener noreferrer">
                Learn how it works ↗
              </a>
            </article>
          </div>
          <div className="fg-state-note">
            <strong>Special note for Oregon and Texas:</strong> These states use their own Lifeline
            eligibility application processes. Follow the official state instructions rather than
            the standard online National Verifier route.
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="fg-section" id="steps">
        <div className="fg-wrap fg-journey-layout">
          <div className="fg-journey-intro fg-reveal">
            <div className="fg-eyebrow">03 / Interactive application journey</div>
            <h2>
              One step at a time.
              <br />
              <span style={{ color: 'var(--fg-blue)' }}>No guesswork.</span>
            </h2>
            <p>
              Select any step to see what to do next. This is an informational guide, not an
              application form.
            </p>
            <div className="fg-step-chips">
              {JOURNEY_STEPS.map((s, i) => (
                <button
                  key={i}
                  className={`fg-step-chip ${currentStep === i ? 'fg-active' : ''}`}
                  type="button"
                  onClick={() => renderStep(i)}
                  aria-pressed={currentStep === i}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span> {s.title}
                </button>
              ))}
            </div>
          </div>
          <div className="fg-reveal">
            <div className="fg-journey-view">
              <div className="fg-counter">
                STEP {String(currentStep + 1).padStart(2, '0')} OF 05
              </div>
              <h3 style={{ color: '#fff' }}>{step.title}</h3>
              <p>{step.desc}</p>
              <a
                href={step.url}
                {...(isExternalLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {step.cta} ↗
              </a>
              <div className="fg-journey-progress">
                <span style={{ width: `${((currentStep + 1) / JOURNEY_STEPS.length) * 100}%` }}></span>
              </div>
              <div className="fg-viewcontrols">
                <button
                  type="button"
                  aria-label="Previous step"
                  onClick={() => renderStep(currentStep - 1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next step"
                  onClick={() => renderStep(currentStep + 1)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="fg-section fg-soft" id="documents">
        <div className="fg-wrap">
          <div className="fg-sectionhead fg-reveal">
            <div className="fg-eyebrow">04 / Documents, made simpler</div>
            <h2>
              Prepare only what <span style={{ color: 'var(--fg-blue)' }}>is requested.</span>
            </h2>
            <p>
              Your application may be verified automatically. If additional proof is needed, you
              could be asked for one of these types of documents.
            </p>
          </div>
          <div className="fg-doc-row">
            <article className="fg-doc-tile fg-reveal">
              <div className="fg-paper">
                <i></i><i></i><i></i>
              </div>
              <h3>Identity and address</h3>
              <p>
                Government-issued ID or another accepted document showing identity or residency.
              </p>
            </article>
            <article className="fg-doc-tile fg-reveal">
              <div className="fg-paper">
                <i></i><i></i><i></i>
              </div>
              <h3>Program participation</h3>
              <p>
                Current verification for SNAP, Medicaid, SSI or another qualifying assistance
                program.
              </p>
            </article>
            <article className="fg-doc-tile fg-reveal">
              <div className="fg-paper">
                <i></i><i></i><i></i>
              </div>
              <h3>Household income</h3>
              <p>
                Pay stubs, benefit statements, tax records or other proof that the program accepts.
              </p>
            </article>
          </div>
          <div style={{ marginTop: '26px' }}>
            <a href="/documents-required/" className="fg-btn">
              View Complete Document Guide ↗
            </a>{' '}
            <span style={{ color: '#7e91ad', fontSize: '12px', marginLeft: '12px' }}>
              A benefits card alone might not provide sufficient verification.
            </span>
          </div>
        </div>
      </section>

      {/* Providers Section */}
      <section className="fg-section" id="providers">
        <div className="fg-wrap fg-provider">
          <div className="fg-reveal">
            <div className="fg-eyebrow">05 / Find the right service company</div>
            <h2>
              Approved? Now choose your <span style={{ color: 'var(--fg-blue)' }}>provider.</span>
            </h2>
            <p>
              Lifeline is a service discount. A participating provider determines its offered plans
              and device options. Availability, coverage, phone models, and additional charges vary.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                margin: '20px 0 24px',
              }}
            >
              <span className="fg-chip">Check your ZIP code</span>
              <span className="fg-chip">Compare coverage</span>
              <span className="fg-chip">Review device fees</span>
            </div>
            <a
              href="https://cnm.universalservice.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="fg-btn fg-dark"
            >
              Official Provider Finder ↗
            </a>
          </div>
          <div className="fg-provider-preview fg-reveal">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '17px',
              }}
            >
              <strong>Provider guides</strong>
              <span className="fg-chip">Explore and compare</span>
            </div>
            <div className="fg-provider-list">
              <div className="fg-provider-item">
                <div>
                  <strong>Assurance Wireless</strong>
                  <small>Review eligibility, plans and devices</small>
                </div>
                <a href="https://freephonewirelesszone.com/assurance-wireless-phone-eligibility-lifeline-benefits/">
                  View guide ↗
                </a>
              </div>
              <div className="fg-provider-item">
                <div>
                  <strong>Life Wireless</strong>
                  <small>Plans, BYOD and activation</small>
                </div>
                <a href="https://freephonewirelesszone.com/life-wireless-free-phone-eligibility-plans-byod-activation-customer-support/">
                  View guide ↗
                </a>
              </div>
              <div className="fg-provider-item">
                <div>
                  <strong>Compare providers</strong>
                  <small>Assurance Wireless vs. Life Wireless</small>
                </div>
                <a href="https://freephonewirelesszone.com/assurance-wireless-vs-life-wireless-which-government-phone-provider-is-better/">
                  Compare ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* After Apply Section */}
      <section className="fg-section fg-soft" id="after-apply">
        <div className="fg-wrap fg-after-grid">
          <div className="fg-reveal">
            <div className="fg-eyebrow">06 / After submission</div>
            <h2>
              What happens <span style={{ color: 'var(--fg-blue)' }}>after you apply?</span>
            </h2>
            <p>
              Approval and enrollment are different stages. Your application may need manual
              verification, and processing time can vary.
            </p>
            <a
              href="https://www.lifelinesupport.org/get-help/"
              target="_blank"
              rel="noopener noreferrer"
              className="fg-btn fg-secondary"
            >
              Official Lifeline Help ↗
            </a>
          </div>
          <div className="fg-status-shell fg-reveal">
            <div className="fg-status-row">
              <b>1</b>Application submitted
            </div>
            <div className="fg-status-row">
              <b>2</b>Identity and eligibility checked
            </div>
            <div className="fg-status-row">
              <b>3</b>Additional documents requested, if needed
            </div>
            <div className="fg-status-row">
              <b>4</b>Official eligibility decision
            </div>
            <div className="fg-status-row">
              <b>5</b>Provider enrollment and activation
            </div>
          </div>
        </div>
      </section>

      {/* Mistakes Section */}
      <section className="fg-section">
        <div className="fg-wrap fg-mistake-grid">
          <div className="fg-reveal">
            <div className="fg-eyebrow">07 / Avoid preventable issues</div>
            <h2>
              Small mistakes can <span style={{ color: 'var(--fg-blue)' }}>slow things down.</span>
            </h2>
            <p>
              Click an issue for practical guidance. If an application is denied or paused,
              carefully follow the official notice instead of repeatedly submitting new applications.
            </p>
          </div>
          <div className="fg-mistake-list fg-reveal">
            <details>
              <summary>Name or address does not match</summary>
              <p>
                Check your application against the information in your accepted identity and
                address records.
              </p>
            </details>
            <details>
              <summary>Blurry or incomplete documents</summary>
              <p>
                Follow the official document instructions, submit readable copies, and make sure
                required details are visible.
              </p>
            </details>
            <details>
              <summary>Program or income cannot be verified</summary>
              <p>
                Review the request for supporting information and submit only the documents that
                are required.
              </p>
            </details>
            <details>
              <summary>Another Lifeline benefit in the household</summary>
              <p>
                Lifeline generally limits benefits to one per household; a Household Worksheet may
                be relevant in qualifying circumstances.
              </p>
            </details>
            <details>
              <summary>Missing information or certifications</summary>
              <p>Check every required question and certification before submission.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Returning Section */}
      <section className="fg-section fg-soft">
        <div className="fg-wrap">
          <div className="fg-returning fg-reveal">
            <div>
              <div className="fg-eyebrow" style={{ color: '#80d7ff' }}>
                08 / Existing subscriber?
              </div>
              <h2 style={{ color: '#fff' }}>Already have Lifeline?</h2>
              <p>
                You may need annual recertification when required, or a provider transfer rather
                than another initial application. Follow official transfer and recertification rules.
              </p>
            </div>
            <a
              className="fg-btn fg-secondary"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.lifelinesupport.org/"
            >
              View Lifeline account guidance ↗
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="fg-section" id="faq">
        <div className="fg-wrap fg-faq-layout">
          <div className="fg-reveal">
            <div className="fg-eyebrow">09 / Helpful answers</div>
            <h2>
              Questions before <span style={{ color: 'var(--fg-blue)' }}>you apply?</span>
            </h2>
            <p>
              Find answers to common questions about Lifeline applications, approvals, devices, and
              provider enrollment.
            </p>
          </div>
          <div className="fg-reveal">
            <details className="fg-faq">
              <summary>
                Can I apply for a free government phone online?<span>+</span>
              </summary>
              <p>
                Yes. In most states you may apply through the official Lifeline consumer
                application, then enroll with a participating provider after approval. Oregon and
                Texas have state-specific processes.
              </p>
            </details>
            <details className="fg-faq">
              <summary>
                Do I have to apply through a government website?<span>+</span>
              </summary>
              <p>
                Applications can be submitted online, by mail, or with assistance from an approved
                Lifeline provider, depending on your state.
              </p>
            </details>
            <details className="fg-faq">
              <summary>
                Can I choose which phone I receive?<span>+</span>
              </summary>
              <p>
                Device selection depends on the provider and inventory. A free smartphone or
                specific model is not guaranteed by Lifeline.
              </p>
            </details>
            <details className="fg-faq">
              <summary>
                How long does Lifeline approval take?<span>+</span>
              </summary>
              <p>
                There is no guaranteed approval time. Some applications are automatically verified
                and others need manual review or supporting documents.
              </p>
            </details>
            <details className="fg-faq">
              <summary>
                Can I apply if I receive SNAP or Medicaid?<span>+</span>
              </summary>
              <p>
                Yes, SNAP and Medicaid are qualifying participation routes, subject to official
                verification and household rules.
              </p>
            </details>
            <details className="fg-faq">
              <summary>
                Can two people in one household receive Lifeline?<span>+</span>
              </summary>
              <p>
                Generally, one Lifeline benefit is allowed per household. Special household
                circumstances may require additional verification.
              </p>
            </details>
            <details className="fg-faq">
              <summary>What if my application is denied?<span>+</span></summary>
              <p>
                Review your notice carefully, identify what information was missing or not
                verified, and follow the correction or appeal instructions provided.
              </p>
            </details>
            <details className="fg-faq">
              <summary>
                Can I get a free iPhone after approval?<span>+</span>
              </summary>
              <p>
                Not necessarily. Lifeline discounts service, and phone offers vary by provider and
                availability.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* End CTA */}
      <section className="fg-section fg-endcta">
        <div className="fg-wrap" style={{ maxWidth: '780px', position: 'relative', zIndex: 1 }}>
          <div className="fg-eyebrow" style={{ color: '#a8e6ff' }}>
            Your next step starts here
          </div>
          <h2>Ready to begin your Lifeline application journey?</h2>
          <p>
            Start by confirming that you meet the requirements, then prepare your documents and
            visit an official application channel.
          </p>
          <a href="/check-eligibility/" className="fg-btn">
            Check My Eligibility ↗
          </a>
          <p style={{ fontSize: '12px', margin: '22px 0 0' }}>
            Independent information only. No guaranteed approval or free device.
          </p>
        </div>
      </section>
    </main>
  );
}