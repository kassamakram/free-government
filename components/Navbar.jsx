'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap nav">
        <a className="brand" href="/">
          <span className="logo">◉</span>
          <span>FreePhoneWirelessZone</span>
        </a>

        <nav className="navlinks">
          <a href="/about">About Us</a>
          <a href="/document">Document</a>
          
          <a href="/how-to-apply">How To Apply</a>
                    <a href="/recommended-improved-article">Article</a>
                                        <a href="/free-google-pixel-phone">Free Google Pixel</a>
                                                                                <a href="/who-offers-free">Who Offers Free</a>

          <a href="/#footer">Contact Us</a>
        </nav>

        <div className="nav-right">
          <a className="btn btn-blue" href="/check-eligibility">
            Check Eligibility ↗
          </a>
          <button
            type="button"
            className="menu-btn"
            id="menu"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="/" onClick={closeMobile}>Home</a>
        <a href="/about" onClick={closeMobile}>About Us</a>
        <a href="/free-google-pixel-phone" onClick={closeMobile}>Phone</a>
        <a href="/recommended-improved-article" onClick={closeMobile}>Blog</a>
        <a href="/#footer" onClick={closeMobile}>Contact Us</a>
        <a
          href="/check-eligibility"
          onClick={closeMobile}
          style={{ color: '#2467e8', fontWeight: 800 }}
        >
          Check Eligibility ↗
        </a>
      </nav>
    </header>
  );
}
