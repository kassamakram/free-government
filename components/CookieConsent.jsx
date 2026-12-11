'use client';

import { useEffect, useState } from 'react';
import { Cookie, SlidersHorizontal, X, Check } from 'lucide-react';

const STORAGE_KEY = 'fwz_cookie_consent_v1';

export default function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefs, setPrefs] = useState({
    essential: true,
    analytics: true,
    functional: true,
    advertising: false,
  });

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setPrefs((prev) => ({ ...prev, ...parsed, essential: true }));
        }
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const saveConsent = (nextPrefs) => {
    const payload = { ...nextPrefs, essential: true, savedAt: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
    setPrefs(payload);
    setShowCustomize(false);
    setVisible(false);
  };

  const handleAcceptAll = () => {
    saveConsent({
      essential: true,
      analytics: true,
      functional: true,
      advertising: true,
    });
  };

  const handleRejectOptional = () => {
    saveConsent({
      essential: true,
      analytics: false,
      functional: false,
      advertising: false,
    });
  };

  const handleSaveCustom = () => {
    saveConsent(prefs);
  };

  if (!mounted || !visible) return null;

  return (
    <>
      <div
        className="fwz-cookie-banner"
        role="region"
        aria-label="Cookie preferences"
      >
        <div className="fwz-cookie-inner">
          <div className="fwz-cookie-copy">
            <div className="fwz-cookie-title">
              <span className="fwz-cookie-badge" aria-hidden="true">
                <Cookie size={18} strokeWidth={2.1} />
              </span>
              <strong>Your privacy, your choice</strong>
            </div>
            <p>
              Choose whether we may use optional analytics, functional and
              advertising cookies. Essential cookies remain enabled.{' '}
              <a href="/cookie-policy">Cookie Policy</a>
            </p>
          </div>

          <div className="fwz-cookie-actions">
            <button
              type="button"
              className="fwz-cookie-btn fwz-cookie-btn-outline"
              onClick={handleRejectOptional}
            >
              Reject Optional
            </button>
            <button
              type="button"
              className="fwz-cookie-btn fwz-cookie-btn-outline"
              onClick={() => setShowCustomize(true)}
            >
              Customize
            </button>
            <button
              type="button"
              className="fwz-cookie-btn fwz-cookie-btn-primary"
              onClick={handleAcceptAll}
            >
              Accept All
            </button>
          </div>
        </div>
      </div>

      {showCustomize && (
        <div
          className="fwz-cookie-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fwz-cookie-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCustomize(false);
          }}
        >
          <div className="fwz-cookie-modal">
            <div className="fwz-cookie-modal-head">
              <div className="fwz-cookie-modal-title-wrap">
                <span className="fwz-cookie-badge" aria-hidden="true">
                  <SlidersHorizontal size={17} strokeWidth={2.1} />
                </span>
                <h2 id="fwz-cookie-modal-title">Customize Cookie Preferences</h2>
              </div>
              <button
                type="button"
                className="fwz-cookie-close"
                aria-label="Close cookie preferences"
                onClick={() => setShowCustomize(false)}
              >
                <X size={18} />
              </button>
            </div>

            <p className="fwz-cookie-modal-desc">
              Manage your cookie preferences below. Essential cookies are
              always active to support core site functionality.
            </p>

            <div className="fwz-cookie-toggles">
              <div className="fwz-cookie-row">
                <div>
                  <strong>Essential Cookies</strong>
                  <small>Required for navigation, security, and core site features.</small>
                </div>
                <span className="fwz-cookie-always">
                  <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                  Always on
                </span>
              </div>

              <label className="fwz-cookie-row fwz-cookie-row-clickable">
                <div>
                  <strong>Analytics Cookies</strong>
                  <small>Help us understand page views and improve our guides.</small>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, analytics: e.target.checked }))
                  }
                />
              </label>

              <label className="fwz-cookie-row fwz-cookie-row-clickable">
                <div>
                  <strong>Functional Cookies</strong>
                  <small>Remember your preferences and interactive tool choices.</small>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.functional}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, functional: e.target.checked }))
                  }
                />
              </label>

              <label className="fwz-cookie-row fwz-cookie-row-clickable">
                <div>
                  <strong>Advertising Cookies</strong>
                  <small>Used by advertising partners to show relevant content.</small>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.advertising}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, advertising: e.target.checked }))
                  }
                />
              </label>
            </div>

            <div className="fwz-cookie-modal-foot">
              <button
                type="button"
                className="fwz-cookie-btn fwz-cookie-btn-outline"
                onClick={handleRejectOptional}
              >
                Reject Optional
              </button>
              <button
                type="button"
                className="fwz-cookie-btn fwz-cookie-btn-primary"
                onClick={handleSaveCustom}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
