'use client';

import { useState } from 'react';

const phoneModels = [
  {
    index: '01',
    name: 'iPhone',
    numLabel: 'MODEL EXAMPLES / 01',
    heading: 'iPhone 7 plus, 8 plus, X, XR, 11, 12, and 13.',
    description:
      'Although, we DO NOT promise any specific model as there are some providers that offer free iPhone for students and free iPhone for seniors.',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=85&fit=crop',
    alt: 'Illustrative smartphone photography for iPhone category',
    caption: 'iPhone',
  },
  {
    index: '02',
    name: 'Samsung Galaxy',
    numLabel: 'MODEL EXAMPLES / 02',
    heading: 'Samsung Galaxy A01, A10, A32, S10, S22, NOTE 8 & 10.',
    description:
      'These are some of the popular free Samsung Galaxy phones that are offered by the providers (The models will vary as per state and the availability of the models).',
    image:
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&q=85&fit=crop',
    alt: 'Illustrative smartphone photography for Samsung Galaxy category',
    caption: 'Samsung Galaxy',
  },
  {
    index: '03',
    name: 'Google Pixel',
    numLabel: 'MODEL EXAMPLES / 03',
    heading: 'Google Pixel 3A XL, 4A and 4.',
    description:
      'Some google pixel models could be also available in the stocks. But you should keep in mind that none of these models are promised by the providers.',
    image:
      'https://images.unsplash.com/photo-1603891128711-11b4b03bb138?w=900&q=85&fit=crop',
    alt: 'Illustrative smartphone photography for Google Pixel category',
    caption: 'Google Pixel',
  },
  {
    index: '04',
    name: 'Motorola & BLU',
    numLabel: 'MODEL EXAMPLES / 04',
    heading: 'Motorola, BLU and other brands.',
    description:
      'Apart from Samsung, IPhone, and Google Pixel there might be multiple good phone brands and models available for you to select like Motorola, and BLU.',
    image:
      'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=900&q=85&fit=crop',
    alt: 'Illustrative smartphone photography for Motorola & BLU category',
    caption: 'Motorola & BLU',
  },
];

export default function DeviceOptionsSection() {
  const [activeTab, setActiveTab] = useState(0);

  const activeModel = phoneModels[activeTab];

  return (
    <section className="section soft models-premium" id="models">
      <div className="wrap">
        <div className="models-premium-header reveal">
          <div>
            <span className="eyebrow">Device options</span>
            <h2>Possible Options you might get for free government phones by state (If Eligible) in 2026</h2>
          </div>
          <p>
            It depends on the provider you select, your state, and the available options in the stock. Some providers offer both 4g and free 5g government phone s as well. With a wide range of android phones there might be some iphones available too. Some of the possible options in 2026 are:
          </p>
        </div>

        <div className="models-premium-shell reveal">
          {/* Left Brand Tabs */}
          <nav className="models-premium-nav" role="tablist" aria-label="Explore phone brands">
            {phoneModels.map((item, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`model-tab model-tab-new ${isActive ? 'active' : ''}`}
                  role="tab"
                  id={`model-new-tab-${idx}`}
                  aria-controls={`model-new-panel-${idx}`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(idx)}
                >
                  <span className="models-tab-index">{item.index}</span>
                  <span className="models-tab-text">{item.name}</span>
                  <span className="models-tab-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}

            <div className="models-nav-footnote">
              <span className="models-note-icon">i</span>
              Phone models are examples only; availability varies by provider, location and stock.
            </div>
          </nav>

          {/* Right Showcase Panel */}
          <div className="models-premium-panels">
            <article
              className="model-panel model-panel-new active"
              id={`model-new-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`model-new-tab-${activeTab}`}
              key={activeTab}
            >
              <div className="models-panel-copy">
                <div className="model-num">{activeModel.numLabel}</div>
                <h3>{activeModel.heading}</h3>
                <p>{activeModel.description}</p>
                <div className="models-condition">
                  <span className="models-condition-dot" />
                  Illustrative photo · not a confirmed model or available offer
                </div>
              </div>

              <div className="models-panel-image">
                <img
                  src={activeModel.image}
                  alt={activeModel.alt}
                  loading="lazy"
                />
                <div className="models-image-caption">
                  {activeModel.caption}
                  <span>Example category</span>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Providers Note Bar */}
        <div className="models-premium-bottom">
          <div>
            <span className="models-bottom-icon">✓</span>
            <p>
              The phone you receive may be different from these examples. Ask the provider for the device and terms before you apply.
            </p>
          </div>
          <a href="#providers" className="models-bottom-link">
            Explore providers <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
