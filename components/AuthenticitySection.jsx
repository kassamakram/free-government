'use client';

export default function AuthenticitySection() {
  return (
    <section className="section soft" id="authenticity">
      <div className="wrap">
        <div className="authentic-card-wrap reveal">
          <div className="authentic-grid">
            {/* Left Photo */}
            <div className="authentic-photo-box">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&auto=format&fit=crop&q=85"
                alt="Two professionals shaking hands in agreement"
                className="authentic-photo"
                loading="lazy"
              />
            </div>

            {/* Right Information Column */}
            <div className="authentic-content-box">
              {/* Top Pill Badge */}
              <div className="authentic-pill">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <span>Lifeline Information</span>
              </div>

              {/* Title with wavy underline on Authentic? */}
              <h2 className="authentic-title">
                Is the Lifeline Program
                <span className="authentic-highlight-word">
                  Authentic?
                  <svg
                    className="authentic-curve"
                    viewBox="0 0 180 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 10C55 2 125 2 178 10"
                      stroke="#2563eb"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              {/* 3 Rows of Info Cards */}
              <div className="authentic-rows">
                {/* Row 1 */}
                <div className="authentic-row">
                  <div className="authentic-row-icon-col">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#1d4ed8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <div className="authentic-row-text">
                    <strong>The Lifeline program is authentic and government-backed.</strong>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="authentic-row">
                  <div className="authentic-row-icon-col">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#1d4ed8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                      <path d="M8 14h.01" />
                      <path d="M12 14h.01" />
                      <path d="M16 14h.01" />
                      <path d="M8 18h.01" />
                      <path d="M12 18h.01" />
                      <path d="M16 18h.01" />
                    </svg>
                  </div>
                  <div className="authentic-row-text">
                    <strong>It began in 1985 to support low-income households.</strong>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="authentic-row">
                  <div className="authentic-row-icon-col">
                    <div className="authentic-dual-icon">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1d4ed8"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                        <path d="M12 18h.01" />
                      </svg>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1d4ed8"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ marginLeft: '-4px' }}
                      >
                        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                        <line x1="12" y1="20" x2="12.01" y2="20" />
                      </svg>
                    </div>
                  </div>
                  <div className="authentic-row-text">
                    <strong>It can include discounted or free phone and internet benefits,</strong>{' '}
                    <span>depending on your provider and location.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Full-Width Banner */}
          <div className="authentic-bottom-banner">
            <div className="authentic-banner-icon-col">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#173457"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div className="authentic-banner-text">
              <strong>A trusted program</strong> – helping low-income families stay connected with essential phone and internet services.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
