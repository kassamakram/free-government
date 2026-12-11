'use client';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="footer-brand" href="/">
              <img
                className="footer-logo-img"
                src="/assets/logo.webp"
                alt="FreePhoneWirelessZone"
              />
            </a>
            <p style={{ marginTop: '14px', color: '#b9cde3' }}>
              FreePhoneWirelessZone is your premier 2026 resource for government-backed connectivity programs. We bridge the gap between low-income households and trusted service providers.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="/about">About Us</a>
                        <a href="/document">Document</a>

          
            <a href="/how-to-apply">How To Apply</a>
                        <a href="/check-eligibility">Check Eligibility</a>
                        <a href="/blog">Blog</a>

          
                        <a href="/contact">Contact Us</a>

          </div>

          <div>
            <h4>Helpful Links</h4>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="/terms-of-service">Term of Services</a>
                  <a href="/cookie-policy">Cookie Policy</a>
          </div>

          <div>
            <h4>Support</h4>
            <a href="mailto:info@freephonewirelesszone.com">info@freephonewirelesszone.com</a>
            <p style={{ marginTop: '12px', color: '#b9cde3' }}>
              97 Holt Street Miramar, FL 33025, Miramar, FL, United States, 33025
            </p>
          </div>
        </div>

        <div className="footer-disclaimer">
          Disclaimer: FreePhoneWirelessZone is an independent information-providing website and is NOT Supported NOR backed by any government or any federal organization. Our team does in-depth research and tries to deliver helpful information with the aim of helping people in the easiest manner possible. The brand DOES NOT promise any device, as it depends on many different aspects, like location and service provider.
        </div>

        <div className="footer-bottom">
          <span>© 2026 Free Phone Wireless Zone. All Rights Reserved</span>
          <div>
            <a href="/privacy-policy">Privacy Policy</a> &nbsp;·&nbsp;{' '}
            <a href="/disclaimer">Disclaimer</a> &nbsp;·&nbsp;{' '}
            <a href="/terms-of-service">Terms of Service</a>&nbsp;·&nbsp;{' '}
            <a href="/cookie-policy">Cookie Policy</a>

         
          </div>
        </div>
      </div>
    </footer>
  );
}
