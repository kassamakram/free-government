'use client';

export default function EditorialSection() {
  return (
    <section className="section soft" id="editorial">
      <div className="wrap">
        <div className="reason-container reveal">
          {/* Left Column: Big Feature Card */}
          <div className="reason-left-card">
            <div className="reason-eyebrow">
              <span className="reason-eyebrow-line" />
              <span>EDITORIAL APPROACH</span>
            </div>

            <h2 className="reason-main-title">
              A Trusted Name<br />For A Reason
            </h2>

            <p className="reason-main-desc">
              We are proud to serve you and help you, we collect and present you the most helpful information with the simplest way to make it super-easy for you.
            </p>

            <div className="reason-pill-cards">
              {/* Pill Card 1 */}
              <div className="reason-pill-item">
                <div className="reason-pill-icon reason-icon-sparkle">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                  </svg>
                </div>
                <div className="reason-pill-text">
                  <strong>Clear explanations</strong>
                  <span>Helpful guidance presented in a simpler way.</span>
                </div>
              </div>

              {/* Pill Card 2 */}
              <div className="reason-pill-item">
                <div className="reason-pill-icon reason-icon-check">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="reason-pill-text">
                  <strong>Trusted guidance</strong>
                  <span>Information arranged to be easier to understand.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Top Dark Card + Bottom Split Cards */}
          <div className="reason-right-col">
            {/* Top Navy Promise Card */}
            <div className="reason-dark-card">
              <div className="reason-dark-head">
                <span className="reason-dark-badge">RESEARCH PROMISE</span>
                <span className="reason-status-dot">
                  <span className="reason-status-dot-inner" />
                </span>
              </div>

              <h3 className="reason-dark-title">
                Promises to deliver the finest information
              </h3>

              <p className="reason-dark-desc">
                Our research team analyzes and evaluates the data to present you with the best possible information.
              </p>

              <div className="reason-dark-tags">
                <span className="reason-tag">Analyze</span>
                <span className="reason-tag">Evaluate</span>
                <span className="reason-tag">Present clearly</span>
              </div>
            </div>

            {/* Bottom Row: 2 Split Cards */}
            <div className="reason-split-row">
              {/* Card 1: Trusted Source */}
              <div className="reason-source-card">
                <span className="reason-source-badge">TRUSTED SOURCE</span>
                <p className="reason-source-text">
                  Providing complete and legit information with proper guidance and assistance.
                </p>
              </div>

              {/* Card 2: Simple & Helpful */}
              <div className="reason-dual-card">
                <div className="reason-mini-card">
                  <h4>Simple</h4>
                  <p>Easy-to-follow layout</p>
                </div>
                <div className="reason-mini-card">
                  <h4>Helpful</h4>
                  <p>Guidance-first presentation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
