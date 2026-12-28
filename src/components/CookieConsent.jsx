import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  applyConsentChoice,
  getStoredConsent,
  isAdminPath,
  OPEN_CONSENT_EVENT,
} from '../lib/analytics';
import './CookieConsent.css';

export default function CookieConsent() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [showManage, setShowManage] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    if (isAdminPath(pathname)) return;
    const stored = getStoredConsent();
    if (!stored) {
      queueMicrotask(() => {
        setVisible(true);
        setAnalyticsEnabled(false);
      });
    } else {
      queueMicrotask(() => {
        setAnalyticsEnabled(Boolean(stored.analytics));
      });
    }
  }, [pathname]);

  useEffect(() => {
    const handleOpen = () => {
      const stored = getStoredConsent();
      setAnalyticsEnabled(Boolean(stored?.analytics));
      setShowManage(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleOpen);
  }, []);

  if (isAdminPath(pathname) || !visible) {
    return null;
  }

  const handleAcceptAll = () => {
    setAnalyticsEnabled(true);
    applyConsentChoice(true);
    setShowManage(false);
    setVisible(false);
  };

  const handleRejectAll = () => {
    setAnalyticsEnabled(false);
    applyConsentChoice(false);
    setShowManage(false);
    setVisible(false);
  };

  const handleSavePreferences = () => {
    applyConsentChoice(analyticsEnabled);
    setShowManage(false);
    setVisible(false);
  };

  return (
    <aside
      className="cookie-consent"
      role="dialog"
      aria-label="Cookie and Analytics Consent"
      aria-live="polite"
    >
      <div className="cookie-consent__header">
        <div className="cookie-consent__title-wrap">
          <ShieldCheck size={18} className="cookie-consent__icon" aria-hidden="true" />
          <h2 className="cookie-consent__title">Privacy &amp; Cookie Preferences</h2>
        </div>
        {getStoredConsent() && (
          <button
            type="button"
            className="cookie-consent__close"
            onClick={() => setVisible(false)}
            aria-label="Close cookie preferences"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <p className="cookie-consent__desc">
        We use essential storage for site security and optional Google Analytics cookies to understand
        aggregate site traffic. Advertising cookies remain disabled. See our{' '}
        <Link to="/cookies" className="cookie-consent__link">Cookie Policy</Link>.
      </p>

      {showManage && (
        <div className="cookie-consent__prefs">
          <div className="cookie-consent__pref-row">
            <div>
              <p className="cookie-consent__pref-name">Essential Storage</p>
              <p className="cookie-consent__pref-sub">Required for core navigation &amp; security</p>
            </div>
            <span className="cookie-consent__badge cookie-consent__badge--on">Always On</span>
          </div>

          <label className="cookie-consent__pref-row cookie-consent__pref-row--toggle">
            <div>
              <p className="cookie-consent__pref-name">Analytics (Google Analytics 4)</p>
              <p className="cookie-consent__pref-sub">Anonymous usage &amp; page performance metrics</p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="cookie-consent__checkbox"
            />
          </label>

          <div className="cookie-consent__pref-row">
            <div>
              <p className="cookie-consent__pref-name">Advertising &amp; Personalization</p>
              <p className="cookie-consent__pref-sub">Not used on this website</p>
            </div>
            <span className="cookie-consent__badge">Denied</span>
          </div>
        </div>
      )}

      <div className="cookie-consent__actions">
        {showManage ? (
          <>
            <button type="button" className="cookie-consent__btn cookie-consent__btn--secondary" onClick={handleRejectAll}>
              Reject All
            </button>
            <button type="button" className="cookie-consent__btn cookie-consent__btn--primary" onClick={handleSavePreferences}>
              Save Preferences
            </button>
          </>
        ) : (
          <>
            <button type="button" className="cookie-consent__btn cookie-consent__btn--ghost" onClick={() => setShowManage(true)}>
              <SlidersHorizontal size={14} aria-hidden="true" />
              Manage
            </button>
            <button type="button" className="cookie-consent__btn cookie-consent__btn--secondary" onClick={handleRejectAll}>
              Reject
            </button>
            <button type="button" className="cookie-consent__btn cookie-consent__btn--primary" onClick={handleAcceptAll}>
              Accept
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
