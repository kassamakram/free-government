'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Which household qualify for free government phones?',
    a: 'The income should be equal or below 135% as per the federal poverty guidelines or enrolled in a program like SNAP, Medicaid, or SSI.',
  },
  {
    q: 'Can I reapply if denied before?',
    a: 'Yes, You can definitely reapply after you become eligible for the program or you ensure to meet the criteria that became the reason for rejection before.',
  },
  {
    q: 'How long does it take to get the application approved?',
    a: 'The application approval only takes some minutes for approval, but sometimes it takes 1 to 3 business days.',
  },
  {
    q: 'Why do I need to recertify each year?',
    a: 'You have to recertify because the providers need to know that you are still eligible to use the service, and if you fail to recertify then you will lose the benefits.',
  },
  {
    q: 'What are the documents that I need to apply for?',
    a: 'Driver’s License, State ID, award letter/ benefit card from programs like SNAP, income proof, Birthdate, and address.',
  },
];

export default function FaqSection() {
  const [openIndexes, setOpenIndexes] = useState({ 0: true });

  const toggle = (idx) => {
    setOpenIndexes((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <section className="section" id="faq">
      <div className="wrap faq-layout">
        <div className="reveal">
          <span className="eyebrow">Answers</span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-items reveal">
          {faqs.map((faq, idx) => {
            const isOpen = !!openIndexes[idx];
            return (
              <div className="faq-item" key={idx}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-answer">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
