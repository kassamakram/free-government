'use client';

import { useState } from 'react';

const remindersData = [
  {
    index: '01',
    tabTitle: 'Phone models & household limits',
    tabSubtitle: 'What is available, and what is not guaranteed',
    headerLabel: 'REMINDER 01 / 02',
    title: 'Phone availability & household limits',
    paragraphs: [
      'Firstly, there is no guarantee of a specific phone model. Mostly the program provides the devices with basic facilities. As some people search for free iPhone government phones. But getting modern phones totally depends on where you are, the service provider you choose and the available options.',
      'Only one device or discounted service will be provided per household even if there are multiple SNAP or EBT cards available in the households.',
    ],
    linkText: 'Check iPhone Availability Now ↗',
    linkHref: '#models',
  },
  {
    index: '02',
    tabTitle: 'Applications & staying eligible',
    tabSubtitle: 'Where to apply and how service eligibility works',
    headerLabel: 'REMINDER 02 / 02',
    title: 'Applications & staying eligible',
    paragraphs: [
      'Secondly, It is important to note that Medicaid, SNAP, SSI, or EBT are just the programs if in you are enrolled in then it makes you eligible for this programs. They are proof that your household meets the guidelines. And these programs do not offer free smartphones separately.',
      'You have to complete the application process through the online service provider like AirTalk Wireless, and not by food stamp offices.',
      'You have to prove your eligibility every year to use the services, otherwise you will lose your services.',
    ],
    linkText: 'Explore Trusted Providers ↗',
    linkHref: '#providers',
  },
];

export default function RemindersSection() {
  const [activeTab, setActiveTab] = useState(0);

  const current = remindersData[activeTab];

  return (
    <section className="section reminder-revamp" id="important-reminders">
      <div className="wrap">
        <div className="reminder-revamp-top reveal">
          <div>
            <span className="eyebrow">Before you apply</span>
            <h2>Important Things to Remember Related Free Smartphones in 2026</h2>
          </div>
          <p className="reminder-revamp-intro">
            Two important topics to understand before you apply. Select a topic to view its full details.
          </p>
        </div>

        <div className="reminder-revamp-layout">
          {/* Left Navigation Tabs */}
          <div className="reminder-revamp-nav reveal" role="tablist" aria-label="Important reminders">
            {remindersData.map((item, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`reminder-nav-item ${isSelected ? 'selected' : ''}`}
                  role="tab"
                  id={`reminder-tab-${idx}`}
                  aria-controls={`reminder-pane-${idx}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(idx)}
                >
                  <span className="reminder-nav-index">{item.index}</span>
                  <span>
                    <strong>{item.tabTitle}</strong>
                    <small>{item.tabSubtitle}</small>
                  </span>
                  <span className="reminder-nav-arrow">↗</span>
                </button>
              );
            })}

            <div className="reminder-helper">
              <span className="reminder-helper-symbol">i</span>
              <span>Select either reminder to read the original guidance in full.</span>
            </div>
          </div>

          {/* Right Content Card */}
          <div className="reminder-revamp-content reveal">
            <div className="reminder-content-head">
              <div>
                <span className="reminder-content-label">{current.headerLabel}</span>
                <h3>{current.title}</h3>
              </div>
              <div className="reminder-content-illustration" aria-hidden="true">
                <svg viewBox="0 0 130 135" width="96" height="100" fill="none">
                  <rect
                    x="28"
                    y="7"
                    width="78"
                    height="122"
                    rx="16"
                    fill="#132b4c"
                    transform="rotate(9 28 7)"
                  />
                  <rect
                    x="34"
                    y="16"
                    width="64"
                    height="100"
                    rx="10"
                    fill="url(#reminder-phone-grad)"
                    transform="rotate(9 34 16)"
                  />
                  <path
                    d="M49 33H78"
                    stroke="#fff"
                    strokeOpacity=".6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="80" cy="101" r="4" fill="#fff" fillOpacity=".85" />
                  <circle cx="23" cy="93" r="14" fill="#DCEBFF" />
                  <path
                    d="M16 93h14M23 86v14"
                    stroke="#2563eb"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="reminder-phone-grad" x1="38" y1="20" x2="112" y2="112">
                      <stop stopColor="#93c5fd" />
                      <stop offset="1" stopColor="#326ce0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <div className="reminder-pane" role="tabpanel" key={activeTab}>
              {current.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <a className="reminder-main-link" href={current.linkHref}>
                {current.linkText}
              </a>
            </div>

            <div className="reminder-content-footer">
              <span aria-live="polite">{activeTab + 1} of 2 reminders</span>
              <div className="reminder-progress-dots" aria-hidden="true">
                <i className={activeTab === 0 ? 'on' : ''} />
                <i className={activeTab === 1 ? 'on' : ''} />
              </div>
              <button
                className="reminder-next-btn"
                type="button"
                onClick={() => setActiveTab((prev) => 1 - prev)}
              >
                {activeTab === 0 ? 'Next reminder →' : 'Previous reminder ←'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
