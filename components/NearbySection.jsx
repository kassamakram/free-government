'use client';

export default function NearbySection() {
  return (
    <section className="section">
      <div className="wrap two">
        <div className="article reveal">
          <span className="eyebrow">Find companies nearby</span>
          <h2>How to find a provider of free government phones in my state?</h2>
          <p className="sub">
            You can easily find companies and the best provider near you from the USAC tool of finding companies near me. Where you just have to enter your city/ state, Zip code, and select the program and then search it. You will see the available companies that are offering services and free government phones near you. Then you can choose any one of them to apply for the free phone or services.
          </p>

          <a
            href="https://cnm.universalservice.org/"
            className="btn btn-blue"
            style={{ marginTop: '26px' }}
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            Find companies near me ↗
          </a>
        </div>

        <div className="reveal">
          <div className="info-panel">
            <h3>Users &amp; visitors</h3>
            <div className="metrics">
              <div className="metric">
                <b>50K+</b>
                <span>Users</span>
              </div>
              <div className="metric">
                <b>50+</b>
                <span>States</span>
              </div>
              <div className="metric">
                <b>10K+</b>
                <span>Reviews</span>
              </div>
              <div className="metric">
                <b>100K+</b>
                <span>Visitors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
