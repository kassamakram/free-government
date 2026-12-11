'use client';

import { useState } from 'react';

const programsList = [
  { title: 'Veterans Pension and Survivors Benefits.', category: 'income' },
  { title: 'Supplemental Security Income.', category: 'income' },
  { title: 'Medicaid', category: 'health' },
  { title: 'SNAP', category: 'health' },
  { title: 'SSDI or SSI', category: 'income' },
  { title: 'Tribal Assistance like TTANF, Head Start, and FDPIR', category: 'income' },
  { title: 'Federal Pell Grant', category: 'education' },
  { title: 'Federal Public Housing Assistance', category: 'income' },
  { title: 'LIHEAP', category: 'income' },
  { title: 'WIC', category: 'health' },
  { title: 'GAIN (Greater Avenues for Independence)', category: 'income' },
  { title: 'Welfare-to-work (WTW)', category: 'income' },
  { title: 'StanWORKs (Stanislaus County Work Opportunity and Responsibility to Kids)', category: 'income' },
  { title: 'California Work Opportunity and Responsibility to Kids (CalWORKs)', category: 'income' },
  { title: 'Free School and Breakfast Program.', category: 'education' },
];

export default function EligibilitySection() {
  const [selectedRoute, setSelectedRoute] = useState('programs'); // 'programs' | 'income'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPrograms = programsList.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <section
      className="section eligibility-reimagined"
      id="eligibility"
      aria-labelledby="eligibility-heading"
    >
      <div className="wrap">
        <div className="eligibility-top reveal">
          <div className="eligibility-heading">
            <span className="eyebrow">Eligibility</span>
            <h2 id="eligibility-heading">Are you eligible for free government phones?</h2>
          </div>
          <p className="eligibility-intro">
            You will be considered eligible if the annual gross income of your house matches or below 135% as per the{' '}
            <a
              className="link"
              // href="https://aspe.hhs.gov/"
              target="_blank"
              rel="noopener noreferrer"
            >
              federal poverty guidelines
            </a>
            . (Source:{' '}
            <a
              className="link"
              // href="https://www.lifelinesupport.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lifeline Program
            </a>
            ).
          </p>
        </div>

        <div className="eligibility-layout">
          {/* Left Navigation Explainer */}
          <div className="eligibility-explainer reveal">
            <div className="eligibility-explainer-head">
              <span className="eligibility-small-label">Two ways to explore</span>
              <span className="eligibility-orbit" aria-hidden="true">
                ✦
              </span>
            </div>

            <h3>Understand the eligibility routes.</h3>
            <p>Choose the program-based route to explore a qualifying program, or read the income guideline information.</p>

            <div className="eligibility-route-list">
              <button
                type="button"
                className={`eligibility-route ${selectedRoute === 'programs' ? 'selected' : ''}`}
                onClick={() => setSelectedRoute('programs')}
              >
                <span className="eligibility-route-number">01</span>
                <span>
                  <strong>Program-based eligibility</strong>
                  <small>Browse assistance programs mentioned below</small>
                </span>
                <span className="eligibility-route-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>

              <button
                type="button"
                className={`eligibility-route ${selectedRoute === 'income' ? 'selected' : ''}`}
                onClick={() => setSelectedRoute('income')}
              >
                <span className="eligibility-route-number">02</span>
                <span>
                  <strong>Income-based eligibility</strong>
                  <small>Review the 135% income guideline</small>
                </span>
                <span className="eligibility-route-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            </div>

            <div className="eligibility-side-note">
              <span aria-hidden="true">ⓘ</span>
              <p>Eligibility and available phones depend on the actual program and provider requirements.</p>
            </div>
          </div>

          {/* Right Interactive Browser Panel */}
          <div className="eligibility-browser reveal">
            {selectedRoute === 'programs' ? (
              <div className="eligibility-program-panel">
                <div className="eligibility-browser-top">
                  <div>
                    <span className="eligibility-small-label">Explore qualifying programs</span>
                    <h3>Program-based Eligibility Criteria:</h3>
                    <p>
                      If you or any person of your household is a member of any of the below government assistance programs then you are considered eligible.
                    </p>
                  </div>
                  <span className="eligibility-count">
                    {filteredPrograms.length} programs
                  </span>
                </div>

                <div className="eligibility-search-row">
                  <label className="eligibility-search">
                    <span aria-hidden="true">⌕</span>
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search programs, e.g. Medicaid or SNAP"
                      aria-label="Search eligibility programs"
                    />
                  </label>
                </div>

                <div className="eligibility-filters" aria-label="Program categories">
                  <button
                    className={`eligibility-filter ${selectedCategory === 'all' ? 'active' : ''}`}
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                  >
                    All programs
                  </button>
                  <button
                    className={`eligibility-filter ${selectedCategory === 'health' ? 'active' : ''}`}
                    type="button"
                    onClick={() => setSelectedCategory('health')}
                  >
                    Health &amp; food
                  </button>
                  <button
                    className={`eligibility-filter ${selectedCategory === 'income' ? 'active' : ''}`}
                    type="button"
                    onClick={() => setSelectedCategory('income')}
                  >
                    Income &amp; housing
                  </button>
                  <button
                    className={`eligibility-filter ${selectedCategory === 'education' ? 'active' : ''}`}
                    type="button"
                    onClick={() => setSelectedCategory('education')}
                  >
                    Education &amp; other
                  </button>
                </div>

                {filteredPrograms.length > 0 ? (
                  <div className="eligibility-results" aria-live="polite">
                    {filteredPrograms.map((program, index) => (
                      <div className="eligibility-program" key={index}>
                        <span className="eligibility-program-icon">✓</span>
                        <span className="eligibility-program-name">{program.title}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="eligibility-empty">
                    No programs match your search.{' '}
                    <button type="button" onClick={clearFilters}>
                      Clear filters
                    </button>
                  </p>
                )}
              </div>
            ) : (
              <div className="eligibility-income-panel">
                <span className="eligibility-small-label">Income qualification</span>
                <h3>Income-based Eligibility Criteria:</h3>
                <p>
                  You will be considered eligible if the annual gross income of your house matches or below 135% as per the{' '}
                  <a
                    className="link"
                    href="https://aspe.hhs.gov/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    federal poverty guidelines
                  </a>
                  . (Source:{' '}
                  <a
                    className="link"
                    href="https://www.lifelinesupport.org/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Lifeline Program
                  </a>
                  ).
                </p>

                <div className="eligibility-income-figure">
                  <span>Income guideline</span>
                  <strong>135%</strong>
                  <small>of the federal poverty guidelines</small>
                </div>

                <div className="eligibility-income-note">
                  Household size and location matter. Check the applicable official figures before applying.
                </div>

                <button
                  type="button"
                  className="eligibility-back"
                  onClick={() => setSelectedRoute('programs')}
                >
                  ← Browse qualifying programs
                </button>
              </div>
            )}

            <div className="eligibility-footer-note">
              <span className="eligibility-info-icon" aria-hidden="true">
                i
              </span>
              <p>
                Note: Only 1 Lifeline discount service and product is allowed per household. (Source: Lifeline Support, USAC)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
