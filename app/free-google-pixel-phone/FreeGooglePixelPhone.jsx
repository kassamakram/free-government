'use client';

import { useEffect, useRef, useState } from 'react';
import './free-google-pixel-phone.css';

const SHARE_URL =
  'https://freephonewirelesszone.com/google-pixel-phone-government-programs-eligibility-providers-how-to-apply/';

const HERO_IMG_PRIMARY =
  'https://cdn.vox-cdn.com/uploads/chorus_asset/file/24971367/236823_Pixel_8_8Pro_Watch2_VPavic_0012.jpg';
const HERO_IMG_FALLBACK =
  'https://buy.gazelle.com/cdn/shop/files/Pixel_8_-_Obsedian_-_Overlap-cropped.jpg?v=1757018572';
const STEP_IMG = HERO_IMG_FALLBACK;

const TOC_ITEMS = [
  { id: 'reality', num: '01', label: 'Can You Really Get a Pixel?' },
  { id: 'eligibility', num: '02', label: 'Who Qualifies?' },
  { id: 'providers', num: '03', label: 'Lifeline Providers' },
  { id: 'carriers', num: '04', label: 'Carrier Promotions' },
  { id: 'related', num: '05', label: 'Pixel Questions' },
  { id: 'steps', num: '06', label: 'How to Apply' },
  { id: 'conclusion', num: '07', label: 'Conclusion' },
  { id: 'faqs', num: '08', label: 'FAQs' },
];

const PROVIDERS = [
  {
    id: 'airtalk',
    mark: 'A',
    name: 'AirTalk Wireless',
    summary:
      'AirTalk Wireless is one of the most established Lifeline providers and is known for stocking premium devices alongside budget models. Their catalog has included Pixel models such as the Pixel 3 XL and Pixel 6.',
    more: 'You can explore their free available phones after entering your ZIP code. AirTalk’s live free lineup leaned heavily toward Apple, Samsung, TCL and Nokia models rather than Pixel. So treat a free Pixel here as a possibility not guaranteed standing offer.',
  },
  {
    id: 'cintex',
    mark: 'C',
    name: 'Cintex Wireless',
    summary:
      'Cintex Wireless is another approved Lifeline provider that has marketed Pixel 6. However, they are currently merging into AirTalk Wireless so some applications may redirect during the transition.',
    more: 'Check the current provider status, available phones and ZIP-code coverage before applying.',
  },
  {
    id: 'tag',
    mark: 'T',
    name: 'TAG Mobile',
    summary:
      'TAG Mobile sometimes also list Pixel 6 or other models as free under the Lifeline program. However, their availability depends on where you live and stock. You can explore the available free mobile phones of Tag Mobile here.',
    more: 'Phone inventory and regional offers can change, so review the live listing.',
  },
];

const CARRIER_ROWS = [
  {
    name: 'Verizon',
    cost:
      '$0/month via 36 monthly bill credits + requires a new line on an Unlimited plan (Welcome, Plus, or Ultimate) + no trade-in needed',
    pixel:
      'Higher models (Pixel 10 Pro, Pro XL, Fold) are discounted not fully free.',
  },
  {
    name: 'T-Mobile',
    cost:
      'Free via 24 monthly bill credits + requires adding a line on most plans + no trade-in required',
    pixel:
      'Pixel 10 Pro XL is discounted (up to $1,000 off) with port-in or trade-in (+ free Pixel Buds 2a)',
  },
  {
    name: 'AT&T',
    cost:
      '$0/month via 36 monthly bill credits but requires an eligible trade-in and a new line or upgrade on a qualifying plan',
    pixel: 'Pixel 10a is low-cost (~$8.99/month) not fully free',
  },
];

const QUESTIONS = [
  {
    q: 'Is Google Fi free Pixel worth switching from T-Mobile?',
    a: 'Often yes if your bill drops or you want Pixel perks. Coverage is similar since Fi runs on T-Mobile’s network but savings depend on your current plan.',
  },
  {
    q: 'What if my free Pixel breaks during the contract?',
    a: 'You still owe the agreement. So credits continue if your line stays active but repairs/replacements are your responsibility unless you have insurance.',
  },
  {
    q: 'Can I install GrapheneOS or a custom ROM on a carrier Pixel?',
    a: 'Usually not because Carrier Pixels are bootloader locked so you can’t install custom ROMs. You need an unlocked Pixel (usually bought directly from Google).',
  },
];

const STEPS = [
  {
    title: 'Confirm your Eligibility',
    desc: 'Check whether you qualify by income or by a program like Medicaid, SNAP or SSI. Most applications give near instant results.',
  },
  {
    title: 'Gather your Documents',
    desc: 'Have proof of program participation or proof of income ready. Accurate documents help you avoid delays or rejections.',
  },
  {
    title: 'Choose a Provider and Enter your ZIP code',
    desc: 'Go to a provider’s website (like AirTalk Wireless) and enter your ZIP code to see the phones and prices available in your specific area. Your ZIP code determines whether a Pixel shows as free, discounted or unavailable.',
  },
  {
    title: 'Select a Lifeline plan',
    desc: 'Pick a plan linked to your eligibility. Plans typically include free monthly talk, text and data.',
  },
  {
    title: 'Choose your Phone',
    desc: 'Browse the available devices and select a Google Pixel if it’s in stock. If no Pixel is available then you can choose another quality device from brands like Apple, Samsung or Motorola.',
  },
  {
    title: 'Submit and Wait for Approval',
    desc: 'Approval is often same-day and if documents need review then it may take 1–2 business days. Lifeline applications do not require a credit check.',
  },
];

const FAQS = [
  {
    q: 'Does the government give out Google Pixel phones directly?',
    a: 'No. The government funds the Lifeline service discount. Approved providers supply the actual phones, and Pixel is offered as a promotional device when available.',
  },
  {
    q: 'Do Google employees get free Pixel phones?',
    a: 'Google employees don’t universally receive free Pixel phones to keep for personal use. Many employees are issued current-generation Pixel or iPhone devices with paid cellular plans for work purposes.',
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

export default function FreeGooglePixelPhone() {
  const progressRef = useRef(null);
  const pageRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [activeSection, setActiveSection] = useState('reality');
  const [openProviders, setOpenProviders] = useState({});
  const [toast, setToast] = useState('');

  // Progress bar + TOC scroll spy
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handle = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${pct}%`;
      }

      let active = '';
      const sections = document.querySelectorAll('.px-section');
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top < 210) {
          active = s.id;
        }
      });
      if (active) setActiveSection(active);
    };
    window.addEventListener('scroll', handle, { passive: true });
    handle();
    return () => window.removeEventListener('scroll', handle);
  }, []);

  // Smooth scroll while mounted
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'smooth';
    return () => {
      root.style.scrollBehavior = prev;
    };
  }, []);

  // Cleanup toast on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 3000);
  };

  const toggleProvider = (id) => {
    setOpenProviders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = (platform) => {
    let url = '';
    if (platform === 'fb') {
      url =
        'https://www.facebook.com/sharer/sharer.php?u=' +
        encodeURIComponent(SHARE_URL);
    } else if (platform === 'x') {
      url = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(SHARE_URL);
    } else if (platform === 'li') {
      url =
        'https://www.linkedin.com/sharing/share-offsite/?url=' +
        encodeURIComponent(SHARE_URL);
    }
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      showToast('Article link copied');
    } catch {
      showToast('Copy link: ' + SHARE_URL);
    }
  };

  const submitComment = (e) => {
    e.preventDefault();
    showToast(
      'Design preview only: connect the comment form to WordPress to publish comments.'
    );
  };

  return (
    <div className="px-page" ref={pageRef}>
      {/* Progress bar */}
      

      <main className="px-container">
        {/* Breadcrumbs */}
        <div className="px-breadcrumbs">
          <a href="https://freephonewirelesszone.com/">Home</a>
          <span>›</span>
          <span>Blog</span>
          <span>›</span>
          <strong>Free Google Pixel Phone</strong>
        </div>

        {/* HERO */}
        <section className="px-hero" aria-labelledby="px-main-heading">
          <div className="px-hero-visual">
            <img
              src={HERO_IMG_PRIMARY}
              alt="Real photograph of Google Pixel phones showing front screen and back camera bar"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = HERO_IMG_FALLBACK;
              }}
            />
            <div className="px-photo-label">
              <b>THE PIXEL PHONE GUIDE</b>Understand your options before you choose
              a provider.
            </div>
            <div className="px-photo-source">
              Product photograph for visual illustration; availability varies by
              provider.
            </div>
          </div>
          <div className="px-hero-copy">
            <span className="px-eyebrow">2026 • Complete phone guide</span>
            <h1 id="px-main-heading">
              Free Google Pixel Phone:{' '}
              <span>
                Government Programs, Eligibility, Providers &amp; How to Apply
              </span>
            </h1>
            <p>
              There is no government program that gives away free Google Pixel
              phones directly. Explore Lifeline-supported service, possible
              provider offers, and carrier promotions.
            </p>
            <div className="px-hero-meta">
              <span>◷ 5-minute read</span>
              <span>◈ Government phone guide</span>
            </div>
            <div className="px-hero-cta">
              <a className="px-btn" href="#eligibility">
                Explore eligibility ↗
              </a>
              <a className="px-btn px-btn-outline" href="#providers">
                Compare providers →
              </a>
            </div>
            <div className="px-hero-index">
              <b>01 / 08</b>
              <i />
              Eligibility • Provider options • Steps
            </div>
          </div>
        </section>

        {/* Mobile TOC */}
        <details className="px-mobile-toc">
          <summary>Jump to a section ↓</summary>
          <a href="#reality">Can You Really Get a Free Google Pixel?</a>
          <a href="#eligibility">Who Qualifies?</a>
          <a href="#providers">Lifeline Providers</a>
          <a href="#carriers">Carrier Promotions</a>
          <a href="#related">Pixel-related Questions</a>
          <a href="#steps">How to Apply</a>
          <a href="#conclusion">Conclusion</a>
          <a href="#faqs">FAQs</a>
        </details>

        {/* ARTICLE GRID */}
        <div className="px-article-grid">
          {/* Sidebar */}
          <aside className="px-side">
            <nav className="px-toc" aria-label="On this page">
              <strong>IN THIS ARTICLE</strong>
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={
                    activeSection === item.id ? 'px-toc-active' : undefined
                  }
                >
                  <span>{item.num}</span> {item.label}
                </a>
              ))}
            </nav>
            <div className="px-side-note">
              <small>QUICK NAVIGATION</small>
<h3 style={{ color: '#ffffff' }}>
  Know your options before applying.
</h3>              <p>Compare possible Lifeline devices with carrier promotions.</p>
              <a href="#carriers">View comparison ↗</a>
            </div>
          </aside>

          {/* Article */}
          <article className="px-article">
            {/* Intro */}
            <div className="px-intro">
              <p>
                There is no government program that gives away free Google Pixel
                phones. The US government does not hand out Pixel devices
                directly. The only active federal assistance program is Lifeline
                which helps eligible low income households with phone or internet
                service.
              </p>
              <p>
                So if you see a “free Google Pixel” offer then it usually comes
                from a Lifeline approved wireless provider not from the
                government. However, now there are two types of providers in the
                market. The free lifeline ones (supported by the government) and
                low cost carrier deals (promotions).
              </p>
              <p>
                But the availability depends on where you live and whether the
                provider has Pixel phones in stock. In many cases Google Pixel
                models are not completely free because they are premium devices.
                Instead they are more commonly offered at a discount or as an
                upgrade.
              </p>
              <p>
                We will list all the providers who offer Google Pixel for free
                and low cost in this guide. We will cover exactly how to get one,
                who qualifies and what to do if a free Pixel isn’t available in
                your area.
              </p>
            </div>

            {/* 01 Reality */}
            <section className="px-section" id="reality">
              <div className="px-section-top">
                <span className="px-section-num">01</span>
                <h2>
                  Can You Really Get a <em>Free Google Pixel?</em>
                </h2>
              </div>
              <p>
                Yes, eligible low-income individuals and families can get free or
                heavily discounted Google Pixels via Lifeline. But it depends on
                two things including your ZIP code and the provider’s current
                stock. Pixels are premium devices. If a free Pixel isn’t
                available where you live then you still have a solid backup
                option of carrier “free phone” deals.
              </p>
              <div className="px-split-path">
                <div className="px-path">
                  <span className="px-symbol">◈</span>
                  <h3>Via Lifeline</h3>
                  <p>
                    A provider may offer a device to eligible customers,
                    depending on stock and region.
                  </p>
                  <span className="px-shape" />
                </div>
                <div className="px-path">
                  <span className="px-symbol">◇</span>
                  <h3>Via carrier promotion</h3>
                  <p>
                    “Free” deals may require an eligible plan, a new line, or
                    monthly bill credits.
                  </p>
                  <span className="px-shape" />
                </div>
              </div>
            </section>

            {/* 02 Eligibility */}
            <section className="px-section" id="eligibility">
              <div className="px-section-top">
                <span className="px-section-num">02</span>
                <h2>
                  Who Qualifies for a <em>Free Government Phone?</em>
                </h2>
              </div>
              <p>You can qualify for Lifeline in three ways:</p>
              <div className="px-eligibility-layout">
                <div className="px-income-feature">
                  <span className="px-chip" >INCOME-BASED ELIGIBILITY</span>
                  <h3 style={{ color: '#ffffff' }}>Income-Based Eligibility</h3>
                  <p>
                    Your household income must be at or below 135% of the Federal
                    Poverty Guidelines. The exact figure depends on your
                    household size and state.
                  </p>
                </div>
                <div className="px-eligibility-right">
                  <div className="px-eligibility-card">
                    <h3>◈ Program Based Eligibility</h3>
                    <p>
                      You automatically qualify if you or someone in your
                      household participates in any of these programs:
                    </p>
                    <ul className="px-checklist">
                      <li>Medicaid</li>
                      <li>
                        Supplemental Nutrition Assistance Program (SNAP / Food
                        Stamps)
                      </li>
                      <li>Supplemental Security Income (SSI)</li>
                      <li>Federal Public Housing Assistance</li>
                      <li>Veterans Pension and Survivors Benefit</li>
                    </ul>
                  </div>
                  <div className="px-eligibility-card">
                    <h3>◇ Tribal Programs</h3>
                    <p>
                      If you live on Tribal lands then you may also qualify
                      through other programs. These include Bureau of Indian
                      Affairs General Assistance, Tribal TANF, the Food
                      Distribution Program on Indian Reservations (FDPIR) or Head
                      Start.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 03 Providers */}
            <section className="px-section" id="providers">
              <div className="px-section-top">
                <span className="px-section-num">03</span>
                <h2>
                  Which Providers Actually Offer <em>Google Pixel Phones?</em>
                </h2>
              </div>
              <p>
                Below are the providers that genuinely market Pixel devices
                through Lifeline. However, availability changes constantly by ZIP
                code and stock. So always check the live listing before promising
                yourself a specific model.
              </p>
              <div className="px-provider-grid">
                {PROVIDERS.map((p) => {
                  const isOpen = !!openProviders[p.id];
                  return (
                    <div
                      key={p.id}
                      className={
                        'px-provider' + (isOpen ? ' px-provider-open' : '')
                      }
                    >
                      <div className="px-provider-mark">{p.mark}</div>
                      <h3>{p.name}</h3>
                      <p>{p.summary}</p>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleProvider(p.id)}
                      >
                        {isOpen ? 'Show less −' : 'Read full details +'}
                      </button>
                      <div className="px-provider-more">
                        <p>{p.more}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 04 Carriers */}
            <section className="px-section" id="carriers">
              <div className="px-section-top">
                <span className="px-section-num">04</span>
                <h2>
                  Carriers Offering <em>Google Pixel Promotions</em>
                </h2>
              </div>
              <p>
                Carrier deals are not free phones but they are advertised as
                free. However, they have hidden fees and requirements that you
                have to comply with to get free Google Pixel.
              </p>
              <p>
                Below are the three providers offering Pixel models in 2026 with
                their agreements/ hidden costs:
              </p>
              <div
                className="px-comparison"
                role="region"
                aria-label="Carrier comparison table"
                tabIndex={0}
              >
                <table>
                  <thead>
                    <tr>
                      <th>Carrier</th>
                      <th>How Much It Cost You</th>
                      <th>Google Pixel They Offer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CARRIER_ROWS.map((row) => (
                      <tr key={row.name}>
                        <td>{row.name}</td>
                        <td>{row.cost}</td>
                        <td>{row.pixel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 05 Related questions */}
            <section className="px-section" id="related">
              <div className="px-section-top">
                <span className="px-section-num">05</span>
                <h2>
                  More Questions About <em>Pixel Deals</em>
                </h2>
              </div>
              <div className="px-question-grid">
                {QUESTIONS.map((q) => (
                  <div key={q.q} className="px-question">
                    <h3>{q.q}</h3>
                    <p>{q.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 06 Steps */}
            <section className="px-section" id="steps">
              <div className="px-section-top">
                <span className="px-section-num">06</span>
                <h2>
                  Step-by-Step Process to Apply for <em>Free Google Pixels</em>
                </h2>
              </div>
              <p>The process is simple if you follow it in order:</p>
              <div className="px-step-layout">
                <div className="px-step-art">
                  <img
                    loading="lazy"
                    src={STEP_IMG}
                    alt="Photographic product image of a Google Pixel 8 handset"
                  />
                </div>
                <ol className="px-steps">
                  {STEPS.map((s) => (
                    <li key={s.title}>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* 07 Conclusion */}
            <section className="px-section" id="conclusion">
              <div className="px-conclusion">
                <div className="px-section-top">
                  <span className="px-section-num">07</span>
                  <h2>Conclusion</h2>
                </div>
                <p>
                  Lifeline is the program that actually helps you get a free
                  Google Pixel via providers. However, inventory varies in every
                  region and for every provider so always check availability by
                  ZIP code. You can generally select the model if available
                  otherwise the company sends you any of them.
                </p>
                <p>
                  Make sure to understand the carrier deal before making any rash
                  decisions. Choosing Google Pixel without thinking can cost you
                  a lot in Carrier deals. Plus, apply on time to secure your phone
                  before it goes out of stock.
                </p>
                <a className="px-backtop" href="#top">
                  ↑ Back to top
                </a>
              </div>
            </section>

            {/* 08 FAQ */}
            <section className="px-section" id="faqs">
              <div className="px-section-top">
                <span className="px-section-num">08</span>
                <h2>
                  Frequently Asked <em>Questions</em>
                </h2>
              </div>
              <div className="px-faq">
                {FAQS.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* Social share */}
            <div className="px-social-area">
              <div>
                <h3>Share Now</h3>
                <p>Found this guide helpful? Share it with someone who needs it.</p>
              </div>
              <div className="px-social-actions">
                <button
                  type="button"
                  aria-label="Share on Facebook"
                  onClick={() => handleShare('fb')}
                >
                  f
                </button>
                <button
                  type="button"
                  aria-label="Share on X"
                  onClick={() => handleShare('x')}
                >
                  𝕏
                </button>
                <button
                  type="button"
                  aria-label="Share on LinkedIn"
                  onClick={() => handleShare('li')}
                >
                  in
                </button>
                <button
                  type="button"
                  aria-label="Copy article link"
                  onClick={copyLink}
                >
                  🔗
                </button>
              </div>
            </div>

            {/* Comment */}
            <div className="px-comment">
              <h3>Leave a Comment</h3>
              <form onSubmit={submitComment}>
                <label htmlFor="px-comment-text">Comment *</label>
                <textarea
                  id="px-comment-text"
                  required
                  placeholder="Write your comment..."
                />
                <div className="px-form-grid">
                  <div>
                    <label htmlFor="px-name">Name *</label>
                    <input id="px-name" required placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="px-email">Email *</label>
                    <input
                      id="px-email"
                      type="email"
                      required
                      placeholder="Email address"
                    />
                  </div>
                  <div>
                    <label htmlFor="px-website">Website</label>
                    <input id="px-website" type="url" placeholder="https://" />
                  </div>
                </div>
                <label className="px-save">
                  <input type="checkbox" id="px-remember" /> Save my name, email,
                  and website in this browser for the next time I comment.
                </label>
                <button className="px-btn" type="submit">
                  Submit Comment ↗
                </button>
                <p className="px-note">
                  Frontend preview: submitting a comment does not publish it.
                  Connect this form to your CMS before going live.
                </p>
              </form>
            </div>
          </article>
        </div>
      </main>

      {/* Toast */}
      <div
        className={'px-toast' + (toast ? ' px-toast-show' : '')}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </div>
  );
}