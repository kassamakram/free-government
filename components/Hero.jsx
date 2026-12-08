'use client';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        {/* Left Column: Text & Actions */}
        <div className="hero-text-col reveal">
          <h1 className="hero-main-heading">
            Free Government Phone<br />
            2026 — From Checking<br />
            Eligibility to <span className="hero-blue-highlight">Applying Online</span>
          </h1>

          <div className="hero-subline">
            <span className="hero-subline-bar" />
            <span>Comprehensive information about everything.</span>
          </div>

          <p className="hero-description">
            If you are a student, veteran, disabled person, or senior citizen, you may be eligible for a free government phone, and this page helps explain eligibility, how to apply, and possible free phone options.
          </p>

          <div className="hero-cta-group">
            <a className="btn btn-hero-primary" href="/check-eligibility">
              Check Eligibility Right Away →
            </a>
            <a className="btn btn-hero-secondary" href="/document">
              Explore Trusted Providers
            </a>
          </div>

          <div className="hero-disclaimer-pill">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <span>Independent information website • Device availability varies by provider</span>
          </div>
        </div>

        {/* Right Column: Seamless Floating Phone Visual */}
        <div className="hero-phones-col reveal">
          {/* <img
            src="/assets/phone-wireless.png"
            alt="Free Government Phone 2026 Lifeline Options - Smartphone Showcase"
            className="hero-phones-img"
            loading="eager"
          /> */}
        </div>
      </div>
    </section>
  );
}
