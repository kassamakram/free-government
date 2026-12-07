'use client';

import { useEffect, useRef, useState } from 'react';
import './who-offers-free.css';

const CARRIERS = [
  {
    id: 'verizon',
    name: 'Verizon',
    type: 'Postpaid',
    deal: 'Free iPhone 16 with trade-in + new unlimited line',
    points: [
      'Requires eligible trade-in (iPhone 12 or newer)',
      'New line on premium unlimited plan',
      '36-month installment credit, not instant',
    ],
  },
  {
    id: 'att',
    name: 'AT&T',
    type: 'Postpaid',
    deal: 'Up to $1,000 off iPhone with trade-in',
    points: [
      'Trade-in required, value tiered by model',
      'Eligible unlimited plan required',
      'Credit spread over 36 months',
    ],
  },
  {
    id: 'tmobile',
    name: 'T-Mobile',
    type: 'Postpaid',
    deal: 'Free iPhone 16 via trade-in on Go5G Next',
    points: [
      'Trade-in required on premium plan tier',
      'Additional line activation may be required',
      'Credit paid over 24 monthly bill credits',
    ],
  },
  {
    id: 'spectrum',
    name: 'Spectrum Mobile',
    type: 'Postpaid (cable)',
    deal: 'Free phone with new line + Spectrum Internet',
    points: [
      'Active Spectrum Internet subscription required',
      'New mobile line required',
      'Model availability varies by region',
    ],
  },
  {
    id: 'xfinity',
    name: 'Xfinity Mobile',
    type: 'Postpaid (cable)',
    deal: 'Free iPhone SE with new Unlimited line',
    points: [
      'Xfinity Internet subscription required',
      'New line on Unlimited or By the Gig',
      'Credit applied over 24 months',
    ],
  },
  {
    id: 'cricket',
    name: 'Cricket Wireless',
    type: 'Prepaid',
    deal: 'Free 5G phone with number port + qualifying plan',
    points: [
      'Port-in from another carrier required',
      'Plan tier minimum applies',
      'Rebate card or instant discount varies',
    ],
  },
];

const COMPARISON_ROWS = [
  ['Verizon', 'Postpaid', 'Yes', 'Up to $1,000', '36 mo. credit', 'Requires trade-in'],
  ['AT&T', 'Postpaid', 'Yes', 'Up to $1,000', '36 mo. credit', 'Requires trade-in'],
  ['T-Mobile', 'Postpaid', 'Yes', 'Up to $1,000', '24 mo. credit', 'Requires trade-in'],
  ['Spectrum Mobile', 'Postpaid (cable)', 'Yes', 'Free phone', '24 mo. credit', 'Requires internet'],
  ['Xfinity Mobile', 'Postpaid (cable)', 'Yes', 'Free phone', '24 mo. credit', 'Requires internet'],
  ['Cricket Wireless', 'Prepaid', 'Yes', 'Free phone', 'Instant or rebate', 'Requires port-in'],
  ['Metro by T-Mobile', 'Prepaid', 'Yes', 'Free phone', 'Instant', 'Requires port-in'],
  ['Visible', 'Prepaid', 'No', '—', '—', 'N/A'],
  ['Mint Mobile', 'Prepaid', 'No', '—', '—', 'N/A'],
  ['US Mobile', 'Prepaid (MVNO)', 'No', '—', '—', 'N/A'],
];

const REQUIREMENTS = [
  { icon: '📱', title: 'Eligible trade-in device', desc: 'Most postpaid deals require a recent iPhone, Samsung, or Pixel in good working condition.' },
  { icon: '📝', title: 'New line of service', desc: 'Deals are usually tied to activating a new line—not an upgrade on an existing line.' },
  { icon: '💳', title: 'Qualifying plan tier', desc: 'The free-phone promise often depends on a premium unlimited plan rather than a budget tier.' },
  { icon: '🔒', title: '24–36 month commitment', desc: 'The phone is only "free" if you stay for the full installment period. Early payoff can forfeit credits.' },
  { icon: '🏠', title: 'Bundled service (cable deals)', desc: 'Spectrum and Xfinity require an active internet subscription with their mobile service.' },
  { icon: '🔢', title: 'Number port-in (prepaid deals)', desc: 'Cricket, Metro, and similar prepaid brands often require porting your number from another carrier.' },
];

const HIDDEN_COSTS = [
  { icon: '💰', title: 'Activation fees', desc: '$35+ per line is common for postpaid. Prepaid brands occasionally waive this.' },
  { icon: '📈', title: 'Plan price difference', desc: 'The "free phone" tier can cost $20–$40 more per month than a basic unlimited plan.' },
  { icon: '🔁', title: 'Early payoff penalty', desc: 'Pay off the phone early and you may forfeit all remaining promotional credits.' },
  { icon: '🧾', title: 'Taxes and surcharges', desc: 'Sales tax on the full retail price is usually charged upfront, plus monthly surcharges.' },
];

const POSTPAID = [
  'Device is subsidized via monthly bill credits',
  'Typically requires a premium unlimited plan',
  'Often includes trade-in of an older device',
  'Longer commitment (24–36 months) for full discount',
  'Free phone usually applies to a specific base model',
];

const PREPAID = [
  'Discount is often instant or as a rebate card',
  'Plan cost is typically lower month-to-month',
  'No credit check in most cases',
  'Port-in from another carrier usually required',
  'Free-phone offers rotate and expire quickly',
];

const FAQS = [
  {
    q: 'Are phone-switching deals really free?',
    a: 'No. The "free" phone is subsidized through monthly bill credits, plan costs, trade-in value, or bundled services. If you leave early or miss a payment, you may lose the remaining credits and owe the balance.',
  },
  {
    q: 'What is the easiest way to get a free phone when switching?',
    a: 'Prepaid carriers like Cricket and Metro tend to offer the simplest process: port your number, activate a qualifying plan, and receive the free phone immediately or via a rebate. Postpaid carriers require more steps but can offer higher-end devices.',
  },
  {
    q: 'Do I need a trade-in to get a free phone?',
    a: 'Usually, yes — for flagship devices like iPhone 16 or Galaxy S24. Some prepaid and cable-company mobile brands offer free entry-level phones without a trade-in but require a bundled service or a port-in.',
  },
  {
    q: 'Do these deals affect my credit score?',
    a: 'Postpaid carriers run a credit check for new lines and installment plans. Prepaid brands generally do not run a hard credit check.',
  },
  {
    q: 'Can I keep my current phone and still get a deal?',
    a: 'Yes — many carriers offer BYOD (bring your own device) discounts or reduced-plan pricing instead of a free-phone promo. Compare both options before switching.',
  },
  {
    q: 'Are hidden fees common with switching deals?',
    a: 'Yes. Watch for activation fees, plan change fees, taxes and surcharges, early-termination fees on your old plan, and the cost difference between the qualifying tier and your current plan.',
  },
  {
    q: 'What happens if I cancel before the installment period ends?',
    a: 'You typically owe the remaining full retail balance on the phone, and any remaining promotional credits are forfeited. Some carriers may also charge reactivation fees if you return.',
  },
  {
    q: 'Do MVNOs like Mint Mobile or US Mobile offer free phones?',
    a: 'Occasionally — usually as limited-time promos with specific plan and port-in requirements. Their core value is low monthly pricing, not free hardware.',
  },
];

export default function WhoOffersFree() {
  const pageRef = useRef(null);
  const progressRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Scroll progress bar
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Enable smooth scrolling while mounted
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'smooth';
    return () => {
      root.style.scrollBehavior = prev;
    };
  }, []);

  // Reveal on scroll
  useEffect(() => {
    if (typeof window === 'undefined' || !pageRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('wf-seen');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    pageRef.current
      .querySelectorAll('.wf-reveal')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className="wf-page" ref={pageRef}>
      {/* Progress bar */}
      <div className="wf-progress" ref={progressRef} aria-hidden="true" />

      <div className="wf-shell">
        {/* ==================== BREADCRUMB ==================== */}
        <div className="wf-crumb">
          Home <span>/</span> Guides <span>/</span> <b>Switching Deals</b>
        </div>

        {/* ==================== HERO ==================== */}
        <section className="wf-hero" aria-labelledby="wf-heading">
          <div className="wf-hero-content">
            <span className="wf-eyebrow">Carrier comparison · 2026</span>
            <h1 id="wf-heading">
              Who offers <em>free phones</em> when you switch carriers?
            </h1>
            <p className="wf-hero-sub">
              Compare postpaid and prepaid switching deals, understand the
              trade-in requirements, and see what “free” actually costs.
            </p>
            <div className="wf-meta">
              <span>📅 Updated February 2026</span>
              <span>⏱ 9 min read</span>
              <span>✅ Independent analysis</span>
            </div>
            <div className="wf-actions">
              <a className="wf-primary" href="#wf-carriers">
                Jump to comparison <span>↓</span>
              </a>
              <a className="wf-secondary" href="#wf-hidden-costs">
                See hidden costs <span>↗</span>
              </a>
            </div>
          </div>
          <div
            className="wf-photo"
            role="img"
            aria-label="Smartphone switching deal illustration"
          />
        </section>
      </div>

      {/* ==================== QUICK ANSWER ==================== */}
      <section className="wf-section">
        <div className="wf-shell">
          <div className="wf-quick wf-reveal">
            <h3>The short answer</h3>
            <p>
              <strong>Verizon, AT&amp;T, and T-Mobile</strong> offer the largest
              free-phone promotions, but they usually require an eligible
              trade-in, a premium unlimited plan, and a 24–36 month commitment.
              Cable-based carriers like{' '}
              <strong>Spectrum Mobile and Xfinity Mobile</strong> offer free
              entry-level phones when you bundle internet. Prepaid brands like{' '}
              <strong>Cricket and Metro</strong> offer the fastest-to-claim
              deals, typically requiring a number port-in.
            </p>
            <p>
              <strong>Nothing is truly “free.”</strong> Every offer is
              subsidized by monthly bill credits, a higher plan cost, a trade-in
              device, or a bundled service. Read the fine print for the
              installment period and early-payoff penalties before you commit.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== CARRIER GRID ==================== */}
      <section className="wf-section" id="wf-carriers">
        <div className="wf-shell">
          <div className="wf-sec-head wf-reveal">
            <span className="wf-eyebrow">01 / Who offers free phones</span>
            <h2 className="wf-h2">Major carriers with active switching deals</h2>
            <p>
              Each carrier has its own trade-in rules, plan tiers, and
              installment periods. Confirm current availability on the carrier
              website before you switch.
            </p>
          </div>

          <div className="wf-carrier-grid">
            {CARRIERS.map((c) => (
              <article key={c.id} className="wf-carrier wf-reveal" data-c={c.id}>
                <div className="wf-carrier-logo">{c.name.charAt(0)}</div>
                <div className="wf-carrier-name">{c.name}</div>
                <div className="wf-carrier-type">{c.type}</div>
                <p className="wf-carrier-deal">{c.deal}</p>
                <ul>
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <a href="#">View deal details →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== COMPARISON TABLE ==================== */}
      <section className="wf-section wf-alt" id="wf-table">
        <div className="wf-shell">
          <div className="wf-sec-head wf-reveal">
            <span className="wf-eyebrow">02 / Side-by-side</span>
            <h2 className="wf-h2">Free-phone offers at a glance</h2>
            <p>
              A quick overview of the structure of each carrier&apos;s
              free-phone offer. Details change frequently — always verify with
              the carrier.
            </p>
          </div>

          <div className="wf-table-wrap wf-reveal">
            <table className="wf-table">
              <thead>
                <tr>
                  <th>Carrier</th>
                  <th>Type</th>
                  <th>Free phone?</th>
                  <th>Max value</th>
                  <th>Credit type</th>
                  <th>Key requirement</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td className={row[2] === 'Yes' ? 'wf-yes' : 'wf-no'}>
                      {row[2]}
                    </td>
                    <td>{row[3]}</td>
                    <td>{row[4]}</td>
                    <td>{row[5]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== REQUIREMENTS ==================== */}
      <section className="wf-section">
        <div className="wf-shell">
          <div className="wf-sec-head wf-reveal">
            <span className="wf-eyebrow">03 / What you need to qualify</span>
            <h2 className="wf-h2">Requirements most carriers share</h2>
            <p>
              Free-phone promos are almost never unconditional. These are the
              six most common requirements you&apos;ll see across carriers.
            </p>
          </div>
          <div className="wf-requirements">
            {REQUIREMENTS.map((r) => (
              <div key={r.title} className="wf-req wf-reveal">
                <div className="wf-req-icon">{r.icon}</div>
                <div>
                  <strong>{r.title}</strong>
                  <p>{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HIDDEN COSTS ==================== */}
      <section className="wf-section wf-alt" id="wf-hidden-costs">
        <div className="wf-shell">
          <div className="wf-sec-head wf-reveal">
            <span className="wf-eyebrow">04 / What “free” really costs</span>
            <h2 className="wf-h2">Hidden costs to watch for</h2>
          </div>
          <div className="wf-callout wf-reveal">
            <h4>⚠️ The “free” phone isn&apos;t free</h4>
            <p>
              Most “free phone” offers work by charging you the full retail
              price of the phone over 24–36 monthly installments, then crediting
              that same amount back to your bill each month. If you leave early,
              downgrade your plan, or miss a payment, you may lose the remaining
              credits and owe the balance.
            </p>
          </div>
          <div className="wf-requirements">
            {HIDDEN_COSTS.map((item) => (
              <div key={item.title} className="wf-req wf-reveal">
                <div className="wf-req-icon">{item.icon}</div>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== POSTPAID VS PREPAID ==================== */}
      <section className="wf-section">
        <div className="wf-shell">
          <div className="wf-sec-head wf-reveal">
            <span className="wf-eyebrow">05 / Postpaid vs. prepaid</span>
            <h2 className="wf-h2">
              Which switching model fits your situation?
            </h2>
            <p>
              Postpaid deals are usually better for flagship phones; prepaid
              deals are simpler and better for budget devices.
            </p>
          </div>
          <div className="wf-vs">
            <div className="wf-vs-col wf-postpaid wf-reveal">
              <h3>Postpaid free-phone deals</h3>
              <ul>
                {POSTPAID.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="wf-vs-badge">VS</div>
            <div className="wf-vs-col wf-prepaid wf-reveal">
              <h3>Prepaid free-phone deals</h3>
              <ul>
                {PREPAID.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FAQ ==================== */}
      <section className="wf-section wf-alt">
        <div className="wf-shell">
          <div className="wf-sec-head wf-reveal">
            <span className="wf-eyebrow">06 / Common questions</span>
            <h2 className="wf-h2">Switching-deal questions, answered</h2>
          </div>
          <div className="wf-faq">
            {FAQS.map((faq, i) => (
              <details
                key={faq.q}
                open={openFaq === i}
                onToggle={(e) => {
                  const isOpen = e.currentTarget.open;
                  if (isOpen && openFaq !== i) setOpenFaq(i);
                }}
                className="wf-reveal"
              >
                <summary>
                  <span>{faq.q}</span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="wf-section">
        <div className="wf-shell">
          <div className="wf-cta wf-reveal">
            <h2>Before you switch, verify the offer directly</h2>
            <p>
              Carrier deals change weekly. Use the carrier&apos;s official
              website or store to confirm eligibility, trade-in values, and
              current plan pricing before you commit.
            </p>
            <a className="wf-primary" href="#wf-carriers">
              Back to comparison <span>↑</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}