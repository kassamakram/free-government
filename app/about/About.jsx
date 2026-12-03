'use client';

import { useEffect, useRef, useState } from 'react';
import './about.css';

/* ---------- Data ---------- */
const HERO_TOPICS = {
  lifeline: ['◈', 'Understand the program', 'Learn how Lifeline works and where official eligibility decisions happen.'],
  phones: ['▣', 'Compare real options', 'Explore affordable wireless services and provider-specific phone offers.'],
  apply: ['✓', 'Follow the next steps', 'Find application guidance and verify details with the responsible provider.'],
};

const WHO_STORIES = [
  { label: 'OUR PURPOSE', icon: '◎', title: 'Making assistance easier to understand.', text: 'Our goal is simple: collect, evaluate, research, and explain important information in the easiest way possible, so people can better understand the benefits and services they may be eligible to receive.', bottom: 'Clear explanations' },
  { label: 'WHAT WE RESEARCH', icon: '⌕', title: 'Research beyond the headlines.', text: 'We understand that information about government assistance programs and wireless benefits can sometimes be confusing or difficult to navigate. That is why our team researches program rules, provider requirements, eligibility criteria, application procedures, and updates before publishing our guides.', bottom: 'Program research' },
  { label: 'VERIFYING DETAILS', icon: '✓', title: 'Looking closer at the details.', text: 'Whenever possible, we communicate with relevant program representatives, service providers, authorities, and officials to clarify information and help verify important details. We also compare information from official sources and available program documentation so our readers can access information that is as accurate, current, and useful as possible.', bottom: 'Sources and documents' },
  { label: 'OUR AUDIENCE', icon: '♧', title: 'Built for people looking for answers.', text: 'FreePhoneWirelessZone aims to educate, inform, and help people in the USA access the benefits they may be eligible for without unnecessary confusion or hassle.', bottom: 'Readers first' },
  { label: 'OUR STANDARD', icon: '✧', title: 'Useful information you can explore confidently.', text: 'As a reputable information resource, we strive to publish information that is authentic, valuable, transparent, and supported by reliable sources.', bottom: 'Independent information' },
];

const COMMIT_ITEMS = [
  { num: '01', glyph: '◎', title: 'Understand eligibility requirements', text: 'Know what an organization may ask before you apply.' },
  { num: '02', glyph: '⌕', title: 'Find legitimate programs and providers', text: 'Explore relevant organizations and resources.' },
  { num: '03', glyph: '▤', title: 'Learn how applications work', text: 'Understand common steps and requirements.' },
  { num: '04', glyph: '⇄', title: 'Compare available options', text: 'See important differences between offers.' },
  { num: '05', glyph: '◷', title: 'Understand changes and avoid misleading information', text: 'Watch for changed rules, outdated listings and unclear claims.' },
];

const PROMISE_CARDS = [
  { no: '01', symbol: '✧', title: '100% authentic and in-depth researched content.' },
  { no: '02', symbol: '◈', title: 'Fair, credible, up-to-date information on many programs.' },
  { no: '03', symbol: '♡', title: 'Real, human-first content, no fluff, no plagiarism.' },
  { no: '04', symbol: '➜', title: 'The easiest possible solutions with practical steps.' },
];

const REASONS = [
  'We research, evaluate, gather, and present authentic information.',
  'Our team keeps an eye on changes, amendments, and new updates that need to be published.',
  'We provide step-by-step guidance about different aspects of programs.',
  'We do not promise, sell, or promote products; this website is for informational purposes.',
  'Our digital media experience helps us present information in a way that is easier to follow and use.',
];

const REVIEW_STAGES = [
  { no: 'STEP 01 / PROVIDER RESEARCH', title: 'Provider research and verification', description: 'We research the specific provider, its services, its associations and authenticity, including claims of connections with relevant federal or government-backed programs and how long it has operated.', icon: '⌕' },
  { no: 'STEP 02 / USER EXPERIENCE', title: 'User experience research', description: 'We read and collect available information about the user experience and the areas in which customers report receiving benefits or encountering difficulties.', icon: '☷' },
  { no: 'STEP 03 / REQUIREMENTS', title: 'Requirements and authenticity checks', description: 'Our team reviews published eligibility and documentation requirements and looks for suspicious requests or claims. The official program or provider remains responsible for its requirements.', icon: '✓' },
];

const TEAM = [
  { initials: 'MS', name: 'Michael Smith', role: 'Founder & CEO', bio: 'The supplied biography describes a Duke University graduate (2014) with experience across media, research, consultancy and leadership. Confirm biography and qualifications before publishing.' },
  { initials: 'WF', name: 'Willie Frank', role: 'Quality Assurance & Policy Verification Expert', bio: 'Works on reviewing information quality and checking that published content is authentic and useful to readers. Confirm the supplied experience claims before publishing.' },
  { initials: 'SJ', name: 'Scott John', role: 'Technical Research Writer', bio: 'Focuses on researching, gathering and writing clear information that helps visitors understand program resources. Confirm the supplied tenure and biography before publishing.' },
];

/* ---------- Component ---------- */
export default function About() {
  const [heroTopic, setHeroTopic] = useState('lifeline');
  const [reviewStage, setReviewStage] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const revealObserver = useRef(null);
  const storyCardRefs = useRef([]);

  /* Reveal animation */
  useEffect(() => {
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('fpa-visible');
            revealObserver.current.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fpa-reveal').forEach((el) => revealObserver.current.observe(el));
    return () => revealObserver.current?.disconnect();
  }, []);

  /* Scroll progress + back-to-top + who-scroll tracking */
  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 || 0;
      setScrollProgress(pct);
      setShowBackTop(window.scrollY > 600);

      // Track active story card
      if (storyCardRefs.current.length) {
        const marker = window.innerHeight * 0.42;
        let best = 0;
        let dist = Infinity;
        storyCardRefs.current.forEach((el, i) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height * 0.32 - marker);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        setActiveStory(best);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const currentTopic = HERO_TOPICS[heroTopic];
  const currentStage = REVIEW_STAGES[reviewStage];

  const goReviewStage = (n) => {
    setReviewStage((prev) => {
      const next = (n + REVIEW_STAGES.length) % REVIEW_STAGES.length;
      return next;
    });
  };

  const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  /* Render */
  return (
    <div className="fpa-body">
      {/* Scroll progress bar */}
      <div className="fpa-progress" style={{ width: `${scrollProgress}%` }} />

      <main>
        {/* ===== HERO ===== */}
        <section className="fpa-hero-v2" id="hero" aria-label="About FreePhoneWirelessZone">
          <div className="fpa-hero-v2-grid fpa-container">
            <div className="fpa-hero-v2-copy">
              <div className="fpa-hero-v2-topline">
                <span className="fpa-signal-icon">✦</span> OUR STORY / FREEPHONEWIRELESSZONE{' '}
                <span className="fpa-hero-v2-line" /> 01—ABOUT
              </div>
              <div className="fpa-hero-v2-heading">
                <span className="fpa-hero-v2-pre">Better information.</span>
                <h1>Better <em>connections.</em></h1>
              </div>
              <p className="fpa-hero-v2-intro">
                We help people make sense of Lifeline benefits, free and low-cost phone programs, and affordable
                wireless options—so the next step feels clearer.
              </p>
              <div className="fpa-hero-v2-actions">
                <a className="fpa-hero-v2-mainbtn" href="#who">Explore our story <span aria-hidden="true">↗</span></a>
                <a className="fpa-hero-v2-textbtn" href="#research">How we research <span aria-hidden="true">↗</span></a>
              </div>
              <div className="fpa-hero-v2-caveat">
                <span className="fpa-hero-v2-check">✓</span>
                <span>
                  Independent informational website. We don&apos;t approve applications or distribute phones.
                </span>
              </div>
            </div>

            <div className="fpa-hero-v2-stage">
              <div className="fpa-hero-v2-orbit fpa-orbit-one" />
              <div className="fpa-hero-v2-orbit fpa-orbit-two" />

              <div className="fpa-hero-v2-device" aria-label="Interactive preview of our resource guidance">
                <div className="fpa-hero-v2-device-head">
                  <span className="fpa-mini-logo">F</span>
                  <span>INSIDE THE GUIDE</span>
                  <span className="fpa-status-pip" />
                </div>
                <div className="fpa-hero-v2-photo">
                  <img
                    alt="People discussing information together while using a laptop"
                    loading="eager"
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85"
                  />
                  <div className="fpa-photo-label">
                    <span className="fpa-photo-light" /> Helping readers find their next step
                  </div>
                </div>
                <div className="fpa-hero-v2-pane">
                  <p className="fpa-pane-kicker">EXPLORE WHAT WE EXPLAIN</p>
                  <div className="fpa-hero-v2-tablist" role="tablist" aria-label="About our resource topics">
                    {Object.keys(HERO_TOPICS).map((key) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={heroTopic === key}
                        className={`fpa-hero-v2-tab${heroTopic === key ? ' fpa-is-selected' : ''}`}
                        onClick={() => setHeroTopic(key)}
                      >
                        {key === 'lifeline' ? 'Lifeline' : key === 'phones' ? 'Phone options' : 'Applying'}
                      </button>
                    ))}
                  </div>
                  <div className="fpa-hero-v2-topic" role="tabpanel" aria-live="polite">
                    <span className="fpa-topic-symbol">{currentTopic[0]}</span>
                    <div>
                      <strong>{currentTopic[1]}</strong>
                      <small>{currentTopic[2]}</small>
                    </div>
                  </div>
                  <div className="fpa-hero-v2-bottom">
                    <span>Research-led explanations</span>
                    <span className="fpa-small-arrow">↗</span>
                  </div>
                </div>
              </div>

              <div className="fpa-hero-v2-sticker fpa-sticker-a">
                <span>01</span>
                <div>
                  <strong>Explore</strong>
                  <small>Resources</small>
                </div>
              </div>
              <div className="fpa-hero-v2-sticker fpa-sticker-b">
                <span>✓</span>
                <div>
                  <strong>Understand</strong>
                  <small>Requirements</small>
                </div>
              </div>
              <div className="fpa-hero-v2-floattype" aria-hidden="true">
                CONNECT<br />
                <span>WITH CLARITY</span>
              </div>
            </div>
          </div>

          <div className="fpa-hero-v2-bottomline fpa-container">
            <span>INFORMATION <i>•</i> GUIDANCE <i>•</i> TRANSPARENCY</span>
            <span>SCROLL TO DISCOVER <span aria-hidden="true">↓</span></span>
          </div>
        </section>

        {/* ===== TRUST STRIP ===== */}
        <div className="fpa-trust-strip">
          <div className="fpa-container fpa-trust-inner">
            <div className="fpa-trust-item"><span className="fpa-trust-icon">⌕</span> Researching programs</div>
            <div className="fpa-trust-item"><span className="fpa-trust-icon">✓</span> Explaining eligibility</div>
            <div className="fpa-trust-item"><span className="fpa-trust-icon">↗</span> Connecting to providers</div>
            <div className="fpa-trust-item"><span className="fpa-trust-icon">◎</span> Helping readers compare</div>
          </div>
        </div>

        {/* ===== WHO WE ARE ===== */}
        <section className="fpa-section fpa-who-scroll" id="who">
          <div className="fpa-container fpa-who-scroll-grid">
            <aside className="fpa-who-sticky">
              <div className="fpa-eyebrow">01 / WHO WE ARE</div>
              <h2>Helpful information,<br /><span className="fpa-blue">without the confusion.</span></h2>
              <p className="fpa-who-intro">
                We make phone assistance, Lifeline information and wireless resources easier to understand—one clear
                explanation at a time.
              </p>
              <div className="fpa-who-scroll-meter">
                <span style={{ width: `${((activeStory + 1) / WHO_STORIES.length) * 100}%` }} />
              </div>
              <div className="fpa-who-progress-label">
                <span>{String(activeStory + 1).padStart(2, '0')} / {WHO_STORIES[activeStory].label}</span>
                <span>{String(activeStory + 1).padStart(2, '0')} / {String(WHO_STORIES.length).padStart(2, '0')}</span>
              </div>
              <a className="fpa-who-outline" href="#commitment">
                Explore our commitment <span>↗</span>
              </a>
            </aside>

            <div className="fpa-who-scroll-list">
              {WHO_STORIES.map((story, i) => (
                <article
                  key={story.label}
                  ref={(el) => { storyCardRefs.current[i] = el; }}
                  className={`fpa-who-story-card${activeStory === i ? ' fpa-is-current' : ''}`}
                  data-label={story.label}
                >
                  <span className="fpa-who-index">{String(i + 1).padStart(2, '0')} / {story.label}</span>
                  <div className="fpa-who-card-icon">{story.icon}</div>
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                  <div className="fpa-who-card-bottom">
                    <span>{story.bottom}</span>
                    <span>↗</span>
                  </div>
                </article>
              ))}
              <div className="fpa-who-notice">
                <span>ⓘ</span>
                <p>
                  Independent information website. We do not approve applications, issue government benefits, or
                  guarantee eligibility. Always confirm current details with the official provider.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== COMMITMENT ===== */}
        <section className="fpa-section fpa-commit" id="commitment">
          <div className="fpa-container">
            <div className="fpa-commit-head fpa-reveal">
              <div className="fpa-eyebrow">02 / Our commitment</div>
              <h2>Better information for <span className="fpa-blue">better decisions.</span></h2>
              <p className="fpa-lede">
                We believe people deserve clear information before making decisions about government benefits,
                wireless services, or financial assistance programs.
              </p>
            </div>
            <div className="fpa-commit-grid">
              {COMMIT_ITEMS.map((c) => (
                <article className="fpa-commit-item fpa-reveal" key={c.num}>
                  <div className="fpa-num">{c.num}</div>
                  <div className="fpa-glyph">{c.glyph}</div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
            <div className="fpa-independence fpa-reveal">
              <span style={{ fontSize: 19 }}>ⓘ</span>
              <div>
                <strong>Independent website notice.</strong> FreePhoneWirelessZone is an independent informational
                resource and is not a government agency. We do not approve applications, issue government benefits, or
                guarantee eligibility. Program rules, provider offerings, and eligibility requirements can change, so
                readers should always verify important details with the applicable official agency or provider.
              </div>
            </div>
          </div>
        </section>

        {/* ===== MISSION ===== */}
        <section className="fpa-section fpa-mission" id="mission">
          <div className="fpa-container fpa-mission-grid">
            <div className="fpa-reveal">
              <div className="fpa-eyebrow">03 / Our mission</div>
              <h2>What is <span className="fpa-blue">our mission?</span></h2>
              <p className="fpa-large-text">Our mission is to make reliable benefits information easier to understand and easier to use.</p>
              <p>
                Yes, the internet is flooded with information about the programs. But what is our mission, and why are
                we helping people? There is no doubt that a huge number of websites provide information about helpful
                programs, but all of them lack numerous aspects. Like many of them don&apos;t provide complete
                information from start to end. Some lack in providing the latest updates, while some promise products
                they wouldn’t be able to deliver. And that is the reason why we are here to help people.
              </p>
            </div>
            <div className="fpa-mission-photo fpa-reveal">
              <span className="fpa-stripe" />
              <img
                alt="Family and friends spending time together"
                loading="lazy"
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1100&q=85"
              />
            </div>
          </div>
        </section>

        {/* ===== STORY ===== */}
        <section className="fpa-section fpa-story" id="story">
          <div className="fpa-container fpa-story-grid">
            <div className="fpa-story-visual fpa-reveal">
              <img
                alt="People working together to share useful information"
                loading="lazy"
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1100&q=85"
              />
              <span className="fpa-story-chip">✦   Helping people understand their options</span>
            </div>
            <div className="fpa-reveal">
              <div className="fpa-eyebrow">04 / Our story</div>
              <h2>What <span style={{ color: '#91c8ff' }}>motivated us?</span></h2>
              <p style={{ fontSize: 17 }}>
                Our aim is simple: to empower and make accessible the benefits to the families who deserve them. And
                to achieve this, we started this website.
              </p>
              <p>
                Our source of constant motivation is low-income families or remote areas where people aren&apos;t
                aware of the benefits they can avail. We proudly serve the people of the country.
              </p>
            </div>
          </div>
        </section>

        {/* ===== PROMISE ===== */}
        <section className="fpa-section" id="promise">
          <div className="fpa-container">
            <div className="fpa-promise-header fpa-reveal">
              <div className="fpa-eyebrow">05 / What we stand for</div>
              <h2>Our promise to <span className="fpa-blue">every reader.</span></h2>
            </div>
            <div className="fpa-promise-track">
              {PROMISE_CARDS.map((c) => (
                <article className="fpa-promise-card fpa-reveal" key={c.no}>
                  <span className="fpa-no">{c.no}</span>
                  <div className="fpa-symbol">{c.symbol}</div>
                  <h3>{c.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== REASONS ===== */}
        <section className="fpa-section fpa-reasons" id="trust">
          <div className="fpa-container fpa-reasons-grid">
            <div className="fpa-reasons-visual fpa-reveal">
              <img
                alt="Researcher reviewing written information"
                loading="lazy"
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&q=85"
              />
              <div className="fpa-stamp">✓   Verify important details with official sources</div>
            </div>
            <div className="fpa-reveal">
              <div className="fpa-eyebrow">06 / Why trust us</div>
              <h2>Trust starts with <span className="fpa-blue">a clear process.</span></h2>
              <div className="fpa-reason-list">
                {REASONS.map((r, i) => (
                  <div className="fpa-reason" key={i}>
                    <span className="fpa-circle">✓</span>
                    <p>{r}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== REVIEW ===== */}
        <section className="fpa-section" id="review">
          <div className="fpa-container">
            <div className="fpa-review-head fpa-reveal">
              <div className="fpa-eyebrow">07 / Our reviewing process</div>
              <h2>How we <span className="fpa-blue">review providers.</span></h2>
              <p className="fpa-lede" style={{ margin: 'auto' }}>
                Our criteria consider several factors. Select a stage to see how we research an organization and its
                offers.
              </p>
            </div>
            <div className="fpa-review-controls">
              <div className="fpa-review-tabs" role="tablist" aria-label="Provider review stages">
                {REVIEW_STAGES.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={reviewStage === i}
                    className="fpa-review-tab"
                    onClick={() => goReviewStage(i)}
                  >
                    {s.no.split(' / ')[0].replace('STEP ', '')}   {s.title.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
            <div className="fpa-review-stage fpa-reveal" aria-live="polite">
              <div className="fpa-review-copy">
                <span className="fpa-step">{currentStage.no}</span>
                <h3>{currentStage.title}</h3>
                <p>{currentStage.description}</p>
                <div className="fpa-review-arrow">
                  <span style={{ color: '#6982a2', fontSize: 12, fontWeight: 800 }}>
                    {String(reviewStage + 1).padStart(2, '0')} / {String(REVIEW_STAGES.length).padStart(2, '0')}
                  </span>
                  <div>
                    <button
                      type="button"
                      className="fpa-arrow-btn"
                      aria-label="Previous stage"
                      onClick={() => goReviewStage(reviewStage - 1)}
                    >
                      ←
                    </button>{' '}
                    <button
                      type="button"
                      className="fpa-arrow-btn"
                      aria-label="Next stage"
                      onClick={() => goReviewStage(reviewStage + 1)}
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
              <div className="fpa-review-graphic">
                <div className="fpa-review-icon">{currentStage.icon}</div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== TEAM ===== */}
        <section className="fpa-section fpa-team" id="team">
          <div className="fpa-container">
            <div className="fpa-team-head fpa-reveal">
              <div>
                <div className="fpa-eyebrow">08 / The people behind our work</div>
                <h2>Meet <span className="fpa-blue">our team.</span></h2>
              </div>
              <p>
                Our team&apos;s research, quality-assurance and writing responsibilities help us communicate information
                clearly.
              </p>
            </div>
            <div className="fpa-team-grid">
              {TEAM.map((t) => (
                <article className="fpa-team-person fpa-reveal" key={t.initials}>
                  <div className="fpa-team-photo">
                    <span className="fpa-initials">{t.initials}</span>
                    <span className="fpa-photo-note">Replace with verified team photo</span>
                  </div>
                  <div className="fpa-person-body">
                    <h3>{t.name}</h3>
                    <span className="fpa-person-role">{t.role}</span>
                    <p>{t.bio}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="fpa-team-note">
              Design preview: real portraits are intentionally not fabricated. Replace these placeholders with the
              genuine photos used on your current About Us page and verify staff details before publishing.
            </p>
          </div>
        </section>

        {/* ===== END CTA ===== */}
        <section className="fpa-end-cta" id="next">
          <div className="fpa-container fpa-end-inner">
            <div>
              <div className="fpa-eyebrow" style={{ color: '#c6e0ff' }}>09 / Your next step</div>
              <h2>
                Reliable benefits information,{' '}
                <span style={{ color: '#91caff' }}>easier to understand and use.</span>
              </h2>
              <p>Explore guides or get in touch with the FreePhoneWirelessZone team.</p>
            </div>
            <div className="fpa-end-actions">
              <a className="fpa-btn fpa-primary" href="https://freephonewirelesszone.com/">Check Eligibility ↗</a>
              <a className="fpa-btn fpa-ghost" href="https://freephonewirelesszone.com/contact-us/">Contact Us ↗</a>
            </div>
          </div>
        </section>
      </main>

   
    </div>
  );
}