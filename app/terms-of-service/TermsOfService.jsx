'use client';

import React, { useState } from 'react';
import './terms-of-service.css';

const SECTIONS_DATA = [
  {
    id: 1,
    num: '01',
    category: 'basics',
    tag: 'SECTION 01 / ACCEPTANCE',
    title: 'Acceptance of Terms',
    content: (
      <>
        <p>
          By accessing or using FreePhoneWirelessZone.com, you agree to comply with and be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, please do not use this website.
        </p>
        <p>
          These terms apply to all visitors, users, and others who access or use the service. We reserve the right to modify these terms at any time without prior notice.
        </p>
        <p>
          The website is intended for general audiences. Visitors under 18 should use it with the involvement of a parent or legal guardian.
        </p>
      </>
    ),
  },
  {
    id: 2,
    num: '02',
    category: 'basics',
    tag: 'SECTION 02 / SERVICE SCOPE',
    title: 'Nature of Our Service',
    content: (
      <>
        <p>
          FreePhoneWirelessZone.com is an independent informational website. We publish research, educational articles, provider comparisons, eligibility walkthroughs, and guides about federal connectivity programs (including Lifeline), participating wireless providers, and application procedures.
        </p>
        <p>
          <strong>We are not a government agency, telecommunications carrier, application processing center, or benefit approval authority.</strong> We do not distribute free phones, issue SIM cards, or make eligibility determinations. All enrollment, device distribution, and service plans are managed exclusively by authorized third-party wireless carriers.
        </p>
        <div className="tos-inner-callout">
          <strong>Key Takeaway:</strong> We provide research and guidance to help you navigate your options. You apply directly with official wireless providers.
        </div>
      </>
    ),
  },
  {
    id: 3,
    num: '03',
    category: 'basics',
    tag: 'SECTION 03 / RELIABILITY',
    title: 'Accuracy of Information',
    content: (
      <>
        <p>
          We make every reasonable effort to research, review, and keep our content accurate and up to date. However, federal regulations, state-specific rules, participating provider plans, device availability, coverage maps, and application requirements change frequently.
        </p>
        <p>
          Information on this site is provided for general educational purposes only and should not be construed as legal, financial, or formal administrative advice. Always verify eligibility rules and specific terms directly on the official provider’s website or the USAC/FCC Lifeline portal.
        </p>
      </>
    ),
  },
  {
    id: 4,
    num: '04',
    category: 'basics',
    tag: 'SECTION 04 / EXTERNAL LINKS',
    title: 'Third-Party Links & Providers',
    content: (
      <>
        <p>
          Our guides contain links to third-party wireless carriers (such as AirTalk Wireless, SafeLink, Assurance Wireless, TruConnect, etc.) and official government portals.
        </p>
        <p>
          When you click an outbound link and leave our website, the third party’s respective terms of service and privacy practices govern your visit. We do not control, endorse, or assume responsibility for the content, privacy policies, application outcomes, customer support, or business practices of any third-party websites.
        </p>
      </>
    ),
  },
  {
    id: 5,
    num: '05',
    category: 'usage',
    tag: 'SECTION 05 / INTELLECTUAL PROPERTY',
    title: 'Intellectual Property Rights',
    content: (
      <>
        <p>
          Unless otherwise explicitly noted, all original written articles, guides, research compilations, layout designs, graphics, and branding on FreePhoneWirelessZone.com are the intellectual property of this website and protected by copyright and intellectual property laws.
        </p>
        <ul className="tos-bullet-list">
          <li>You may view, print, and reference our content for personal, non-commercial informational use.</li>
          <li>You may not republish, scrape, sell, redistribute, or create derivative works without prior written consent.</li>
          <li>Third-party trademarks and brand names are the property of their respective owners and used strictly for factual identification.</li>
        </ul>
      </>
    ),
  },
  {
    id: 6,
    num: '06',
    category: 'usage',
    tag: 'SECTION 06 / CODE OF CONDUCT',
    title: 'Acceptable Use & User Conduct',
    content: (
      <>
        <p>
          By using FreePhoneWirelessZone.com, you agree to browse responsibly and abide by all applicable local, state, and federal laws.
        </p>
        <ul className="tos-bullet-list">
          <li>Do not attempt to disrupt, hack, overload, or compromise website security or server infrastructure.</li>
          <li>Do not use automated bots, scrapers, or data mining software without written authorization.</li>
          <li>Do not submit spam, malicious scripts, abusive communications, or false inquiries through our contact forms.</li>
        </ul>
      </>
    ),
  },
  {
    id: 7,
    num: '07',
    category: 'usage',
    tag: 'SECTION 07 / DATA & COOKIES',
    title: 'Privacy & Personal Information',
    content: (
      <>
        <p>
          Your privacy is paramount to us. We do not ask for or collect sensitive government identifiers, social security numbers, or proof-of-income documents on this website.
        </p>
        <p>
          Non-personally identifiable usage data, analytics, and cookie preferences are handled in accordance with our comprehensive Privacy Policy. For full details on cookie usage, opt-out tools, and data retention, please review our <a href="/privacy-policy" className="tos-inline-link">Privacy Policy</a>.
        </p>
      </>
    ),
  },
  {
    id: 8,
    num: '08',
    category: 'usage',
    tag: 'SECTION 08 / MONETIZATION',
    title: 'Affiliate Links & Advertising',
    content: (
      <>
        <p>
          To keep our educational guides free for everyone, FreePhoneWirelessZone.com may display advertising banners and include affiliate referral links. If you click a link and sign up or purchase a service, we may receive compensation at zero extra cost to you.
        </p>
        <p>
          Affiliate relationships do not compromise our editorial independence or factual assessments. Read our full <a href="/disclaimer" className="tos-inline-link">Disclaimer</a> for detailed disclosures.
        </p>
      </>
    ),
  },
  {
    id: 9,
    num: '09',
    category: 'legal',
    tag: 'SECTION 09 / AS-IS BASIS',
    title: 'Disclaimer of Warranties',
    content: (
      <>
        <p>
          FreePhoneWirelessZone.com and all published content, materials, and guides are provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, either express or implied.
        </p>
        <p>
          We disclaim all warranties, including but not limited to merchantability, fitness for a particular purpose, non-infringement, continuous website uptime, absence of errors, or guaranteed approval for any assistance program.
        </p>
      </>
    ),
  },
  {
    id: 10,
    num: '10',
    category: 'legal',
    tag: 'SECTION 10 / LEGAL LIMITS',
    title: 'Limitation of Liability',
    content: (
      <>
        <p>
          To the maximum extent permitted by applicable law, FreePhoneWirelessZone.com, its owners, contributors, and team members shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising out of your access to or inability to use this site.
        </p>
        <p>
          This limitation applies to any decisions made or actions taken based on our guides, carrier service outages, application rejections by third-party providers, or changes in government regulations.
        </p>
      </>
    ),
  },
  {
    id: 11,
    num: '11',
    category: 'legal',
    tag: 'SECTION 11 / PROTECTION',
    title: 'Indemnification',
    content: (
      <>
        <p>
          You agree to defend, indemnify, and hold harmless FreePhoneWirelessZone.com, its operators, officers, and contributors from and against any claims, damages, liabilities, costs, or expenses (including reasonable attorney fees) resulting from your violation of these Terms of Service or misuse of the website.
        </p>
      </>
    ),
  },
  {
    id: 12,
    num: '12',
    category: 'legal',
    tag: 'SECTION 12 / REVISIONS',
    title: 'Changes to These Terms',
    content: (
      <>
        <p>
          We reserve the right to revise or replace these Terms of Service at our sole discretion. Any changes will become effective immediately upon posting to this page, with the updated date clearly indicated at the top.
        </p>
        <p>
          Your continued use of FreePhoneWirelessZone.com following the posting of modifications indicates your acknowledgement and acceptance of the revised terms.
        </p>
      </>
    ),
  },
  {
    id: 13,
    num: '13',
    category: 'updates',
    tag: 'SECTION 13 / JURISDICTION',
    title: 'Governing Law & Severability',
    content: (
      <>
        <p>
          These Terms of Service are governed by and construed in accordance with the laws of the United States. If any provision of these terms is deemed unlawful, invalid, or unenforceable by a court of competent jurisdiction, that provision shall be severed without affecting the validity and enforceability of the remaining provisions.
        </p>
      </>
    ),
  },
  {
    id: 14,
    num: '14',
    category: 'updates',
    tag: 'SECTION 14 / GET IN TOUCH',
    title: 'Contact Us',
    content: (
      <>
        <p>
          If you have questions, feedback, or need clarification regarding these Terms of Service, please reach out to our team:
        </p>
        <p>
          <strong>Email:</strong> <a href="mailto:info@freephonewirelesszone.com" className="tos-inline-link">info@freephonewirelesszone.com</a><br />
          <strong>Address:</strong> 97 Holt Street Miramar, FL 33025, United States
        </p>
      </>
    ),
  },
];

export default function TermOfService() {
  const [activeTab, setActiveTab] = useState('all');
  const [openSections, setOpenSections] = useState({ 1: true });

  const toggleSection = (id) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allOpen = {};
    SECTIONS_DATA.forEach((s) => {
      allOpen[s.id] = true;
    });
    setOpenSections(allOpen);
  };

  const collapseAll = () => {
    setOpenSections({});
  };

  const filteredSections =
    activeTab === 'all'
      ? SECTIONS_DATA
      : SECTIONS_DATA.filter((s) => s.category === activeTab);

  const handleJumpToSection = (sectionId) => {
    setActiveTab('all');
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: true,
    }));
    setTimeout(() => {
      const el = document.getElementById(`section-card-${sectionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <div className="tos-root">
      {/* 0. Top Announcement Banner */}
   

      {/* 2. Hero Section */}
      <section className="tos-hero">
        <div className="tos-hero-rings" aria-hidden="true" />
        <div className="tos-container tos-hero-inner">
          <div className="tos-hero-left">
            <div className="tos-breadcrumbs">
              <a href="/">Home</a>
              <span className="tos-bc-sep">›</span>
              <span>Legal</span>
              <span className="tos-bc-sep">›</span>
              <span className="tos-bc-current">Terms of Service</span>
            </div>

            <div className="tos-hero-eyebrow">
              ONLINE TERMS &amp; ACCEPTABLE USE POLICY
            </div>

            <h1 className="tos-hero-title"style={{ color: '#ffffff' }}>
              The rules.
              <br />
              <span className="tos-hero-accent">Made clear.</span>
            </h1>

            <p className="tos-hero-desc">
              Our Terms of Service explain what FreePhoneWirelessZone provides, how to use our guides responsibly, and what to know before relying on our wireless assistance and program information.
            </p>

            <div className="tos-hero-cta-row">
              <a href="#terms-accordion" className="tos-btn-white">
                Read complete terms ↓
              </a>
              <a href="#what-we-do" className="tos-btn-ghost">
                Explore what we do ↗
              </a>
            </div>

            <div className="tos-hero-meta">
              Last updated: February 2026 · Plain-language overview
            </div>
          </div>

          <div className="tos-hero-right">
            <div className="tos-hero-card-tilt">
              <div className="tos-tilted-card">
                <div className="tos-tilted-num">14</div>
                <div className="tos-tilted-title">Key sections</div>
                <div className="tos-tilted-sub">Clear rules, written simply</div>
              </div>

              {/* Floating Pill Badges */}
              <div className="tos-floating-pill tos-pill-top-left">
                <span className="tos-pill-check">✓</span> 100% independent guide
              </div>
              <div className="tos-floating-pill tos-pill-top-right">
                <span className="tos-pill-check">✓</span> Direct to provider links
              </div>
              <div className="tos-floating-pill tos-pill-bottom">
                <span className="tos-pill-check">✓</span> Free to access &amp; browse
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Strip */}
        <div className="tos-hero-bottom-strip">
          <div className="tos-container tos-strip-grid">
            <div className="tos-strip-item">
              <span className="tos-strip-check">✓</span>
              <span>Independent resource</span>
            </div>
            <div className="tos-strip-item">
              <span className="tos-strip-check">✓</span>
              <span>Plain-language guidance</span>
            </div>
            <div className="tos-strip-item">
              <span className="tos-strip-check">✓</span>
              <span>Verified reference updates</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section 2: What our website does. And what it doesn't. */}
      <section className="tos-section tos-section-white" id="what-we-do">
        <div className="tos-container">
          <div className="tos-section-eyebrow">CLEAR BOUNDARIES &amp; TRANSPARENT ROLE</div>
          <h2 className="tos-section-title">
            What our website does.
            <br />
            And what it doesn&apos;t.
          </h2>
          <p className="tos-section-subtitle">
            We provide informational guides, eligibility requirements, and direct links to official assistance providers. We do not distribute phones, enroll users, or act as an agent of any government or federal program.
          </p>

          <div className="tos-boundary-grid">
            {/* Left Card: We help you understand your options */}
            <div className="tos-boundary-card-left">
              <div className="tos-burst-watermark" aria-hidden="true">
                <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="#93c5fd" strokeWidth="1.2">
                  <line x1="50" y1="0" x2="50" y2="100" />
                  <line x1="0" y1="50" x2="100" y2="50" />
                  <line x1="14.6" y1="14.6" x2="85.4" y2="85.4" />
                  <line x1="14.6" y1="85.4" x2="85.4" y2="14.6" />
                </svg>
              </div>

              <h3 className="tos-help-title">
                We help you
                <br />
                <span className="tos-text-blue">understand your</span>
                <br />
                <span className="tos-text-blue">options.</span>
              </h3>

              <p className="tos-help-desc">
                From eligibility guides to step-by-step applications, our guides give you a clear, honest starting point before you apply through official provider channels.
              </p>

              <a href="#terms-accordion" className="tos-help-link">
                Learn about our website →
              </a>
            </div>

            {/* Right Card: What we do not do */}
            <div className="tos-boundary-card-right">
              <div className="tos-card-tag-cyan">WHAT WE DO NOT DO</div>
              <h3 className="tos-card-tag-heading">What we do not do</h3>

              <ul className="tos-not-do-list">
                <li>
                  <span className="tos-dot-blue" />
                  <span>Approve Lifeline applications</span>
                </li>
                <li>
                  <span className="tos-dot-blue" />
                  <span>Distribute phones or devices</span>
                </li>
                <li>
                  <span className="tos-dot-blue" />
                  <span>Operate government programs</span>
                </li>
                <li>
                  <span className="tos-dot-blue" />
                  <span>Act as a wireless carrier or agent</span>
                </li>
                <li>
                  <span className="tos-dot-blue" />
                  <span>Collect personal government program application credentials</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 3: Go straight to what matters. */}
      <section className="tos-section tos-section-light" id="key-matters">
        <div className="tos-container">
          <div className="tos-section-eyebrow">KEY SECTIONS AT A GLANCE</div>
          <h2 className="tos-section-title">Go straight to what matters.</h2>
          <p className="tos-section-subtitle">
            Skip the legal jargon. If you are looking for specific terms, jump directly to the section you need below.
          </p>

          <div className="tos-quick-grid">
            {/* Card 1: Our independent role */}
            <button
              type="button"
              className="tos-quick-card"
              onClick={() => handleJumpToSection(2)}
            >
              <div className="tos-quick-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <div className="tos-quick-card-title">Our independent role</div>
              <div className="tos-quick-card-link">We provide information, not phones ↗</div>
            </button>

            {/* Card 2: Third-party providers */}
            <button
              type="button"
              className="tos-quick-card"
              onClick={() => handleJumpToSection(4)}
            >
              <div className="tos-quick-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>
              <div className="tos-quick-card-title">Third-party providers</div>
              <div className="tos-quick-card-link">Direct applications happen on carrier sites ↗</div>
            </button>

            {/* Card 3: Acceptable website use */}
            <button
              type="button"
              className="tos-quick-card"
              onClick={() => handleJumpToSection(6)}
            >
              <div className="tos-quick-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <div className="tos-quick-card-title">Acceptable website use</div>
              <div className="tos-quick-card-link">How to browse our guides responsibly ↗</div>
            </button>

            {/* Card 4: Liability & disclaimers */}
            <button
              type="button"
              className="tos-quick-card"
              onClick={() => handleJumpToSection(10)}
            >
              <div className="tos-quick-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div className="tos-quick-card-title">Liability &amp; disclaimers</div>
              <div className="tos-quick-card-link">Important limitations you should know ↗</div>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Section 4: Your terms, organized. (Accordion + Tabs) */}
      <section className="tos-section tos-section-white" id="terms-accordion">
        <div className="tos-container">
          <div className="tos-section-eyebrow">COMPLETE TERMS OF SERVICE</div>
          <h2 className="tos-section-title">Your terms, organized.</h2>
          <p className="tos-section-subtitle">
            Browse by topic or click any section to view full legal details. Jump to the exact terms you need.
          </p>

          {/* Filter Tabs */}
          <div className="tos-filter-tabs">
            <button
              type="button"
              className={`tos-tab-pill ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All terms (14)
            </button>
            <button
              type="button"
              className={`tos-tab-pill ${activeTab === 'basics' ? 'active' : ''}`}
              onClick={() => setActiveTab('basics')}
            >
              The basics (Sections 1-4)
            </button>
            <button
              type="button"
              className={`tos-tab-pill ${activeTab === 'usage' ? 'active' : ''}`}
              onClick={() => setActiveTab('usage')}
            >
              Usage &amp; content (5-8)
            </button>
            <button
              type="button"
              className={`tos-tab-pill ${activeTab === 'legal' ? 'active' : ''}`}
              onClick={() => setActiveTab('legal')}
            >
              Legal &amp; liability (9-12)
            </button>
            <button
              type="button"
              className={`tos-tab-pill ${activeTab === 'updates' ? 'active' : ''}`}
              onClick={() => setActiveTab('updates')}
            >
              Updates &amp; contact (13-14)
            </button>
          </div>

          {/* 2-Column Accordion Layout */}
          <div className="tos-layout-grid">
            {/* Left Sticky Sidebar Card */}
            <aside className="tos-sidebar-col">
              <div className="tos-sticky-card">
                <div className="tos-sidebar-watermark" aria-hidden="true">14</div>
                <div className="tos-sidebar-tag">INDEXED &amp; ORGANIZED</div>
                <h3 className="tos-sidebar-heading"style={{ color: '#ffffff' }}>
                  A clearer way
                  <br />
                  to read the fine
                  <br />
                  print.
                </h3>
                <p className="tos-sidebar-desc">
                  Click any title on the right to read the complete text. Jump to what you need or read section by section.
                </p>

                <div className="tos-sidebar-actions">
                  <button type="button" className="tos-btn-sm-ghost" onClick={expandAll}>
                    Expand all
                  </button>
                  <button type="button" className="tos-btn-sm-ghost" onClick={collapseAll}>
                    Collapse all
                  </button>
                </div>
              </div>
            </aside>

            {/* Right Accordion List */}
            <div className="tos-accordion-col">
              {filteredSections.map((sec) => {
                const isOpen = !!openSections[sec.id];
                return (
                  <div
                    key={sec.id}
                    id={`section-card-${sec.id}`}
                    className={`tos-accordion-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="tos-accordion-header"
                      onClick={() => toggleSection(sec.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="tos-acc-num">{sec.num}</div>

                      <div className="tos-acc-info">
                        <div className="tos-acc-tag">{sec.tag}</div>
                        <div className="tos-acc-title">{sec.title}</div>
                      </div>

                      <div className={`tos-acc-circle-btn ${isOpen ? 'open' : ''}`}>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {isOpen ? (
                            <polyline points="18 15 12 9 6 15" />
                          ) : (
                            <polyline points="6 9 12 15 18 9" />
                          )}
                        </svg>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="tos-accordion-body">
                        {sec.content}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Bottom Callout Banner */}
              <div className="tos-double-check-banner">
                <div className="tos-banner-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <div className="tos-banner-text">
                  <strong>Before relying on our guides: Always double check.</strong>
                  <p>
                    Program rules and carrier device availability change frequently. Confirm all terms directly on official provider and federal program websites.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Section 5: Other policies, simply explained. */}
      <section className="tos-section tos-section-white" id="other-policies">
        <div className="tos-container">
          <div className="tos-section-eyebrow">ALL LEGAL DOCUMENTATION</div>
          <h2 className="tos-section-title">Other policies, simply explained.</h2>

          <div className="tos-policies-grid">
            {/* Card 1: Privacy Policy */}
            <div className="tos-policy-card">
              <div className="tos-policy-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div className="tos-policy-tag">PRIVACY POLICY</div>
              <p className="tos-policy-desc">
                Learn how we handle analytics data, cookies, and protect visitor privacy across our site.
              </p>
              <a href="/privacy-policy" className="tos-policy-link">
                Read Privacy Policy ↗
              </a>
            </div>

            {/* Card 2: Disclaimer */}
            <div className="tos-policy-card">
              <div className="tos-policy-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </div>
              <div className="tos-policy-tag">DISCLAIMER</div>
              <p className="tos-policy-desc">
                Understand our independent status, non-affiliation with government agencies, and research-only model.
              </p>
              <a href="/disclaimer" className="tos-policy-link">
                Read Disclaimer ↗
              </a>
            </div>

            {/* Card 3: Contact Our Team */}
            <div className="tos-policy-card">
              <div className="tos-policy-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="tos-policy-tag">CONTACT OUR TEAM</div>
              <p className="tos-policy-desc">
                Have questions about our terms, content, or need a correction? Reach out directly to our team.
              </p>
              <a href="mailto:info@freephonewirelesszone.com" className="tos-policy-link">
                Get in touch ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Section 6: Still have a question? (CTA) */}
      <section className="tos-cta-section">
        <div className="tos-container tos-cta-inner">
          <div className="tos-cta-eyebrow">NEED CLARIFICATION?</div>
          <h2 className="tos-cta-title"style={{ color: '#ffffff' }}>Still have a question?</h2>
          <p className="tos-cta-desc">
            We&apos;re happy to answer questions about our terms or review suggestions to make our guides clearer.
          </p>
          <a href="mailto:info@freephonewirelesszone.com" className="tos-btn-white-pill">
            Contact Us
          </a>
        </div>
      </section>


    </div>
  );
}