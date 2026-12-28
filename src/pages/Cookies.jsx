import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { openCookiePreferences } from '../lib/analytics';
import { PUBLIC_ROUTES_META } from '../seo/routesMeta';

export default function Cookies() {
  return (
    <div className="page-wrapper">
      <SeoHead {...PUBLIC_ROUTES_META['/cookies']} />

      <section className="hero" aria-label="Cookie Policy Hero">
        <div className="container">
          <div className="hero-text" style={{ maxWidth: '720px' }}>
            <div className="hero-eyebrow">
              <span style={{ width: 6, height: 6, background: '#168BFF', borderRadius: '50%', display: 'inline-block' }} />
              LEGAL
            </div>
            <h1 className="hero-title">
              Cookie <span className="accent">Policy</span>
            </h1>
            <p className="hero-subtitle">
              Details on cookies and browser storage used on the Zentavix Private Limited website.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Cookie Policy Content">
        <div className="container" style={{ maxWidth: '860px' }}>
          <p className="body-md" style={{ marginBottom: '28px', color: 'var(--text-muted)' }}>
            Last Updated: December 28, 2026
          </p>

          <div className="card" style={{ padding: '36px', display: 'grid', gap: '28px' }}>
            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>1. How We Use Cookies &amp; Browser Storage</h2>
              <p className="body-md">
                <strong>Zentavix Private Limited</strong> does not use third-party advertising, retargeting, or
                ad-personalization cookies on <strong>https://www.zentavixpvtltd.com/</strong>. Using Google
                Consent Mode v2, analytics and advertising storage remain <strong>denied by default</strong>, and
                optional Google Analytics 4 is loaded only after you explicitly click Accept.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>2. Essential, Analytics &amp; Third-Party Storage</h2>
              <ul style={{ paddingLeft: '20px', display: 'grid', gap: '6px' }} className="body-md">
                <li>
                  <strong>Essential Preference &amp; Auth Storage:</strong> Stores your cookie consent choice
                  locally in your browser, and Supabase stores essential session tokens only when an authorized
                  administrator signs in to the private admin portal.
                </li>
                <li>
                  <strong>Analytics (Google Analytics 4 — Consent Required):</strong> Activated only after your
                  explicit consent to measure aggregated, non-personal page views and feature interactions.
                  Advertising storage and ad personalization remain permanently denied.
                </li>
                <li>
                  <strong>Embedded Map:</strong> The interactive office location map on our{' '}
                  <Link to="/contact">Contact page</Link> is served by Google Maps, which may set standard
                  technical cookies in accordance with Google&apos;s privacy policy.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>3. Managing or Withdrawing Consent</h2>
              <p className="body-md" style={{ marginBottom: '12px' }}>
                You can accept, reject, or withdraw your analytics consent at any time using our Cookie
                Preferences control or through your browser settings. For more information, see our{' '}
                <Link to="/privacy">Privacy Policy</Link> or contact{' '}
                <a href="mailto:hr@zentavixpvtltd.com">hr@zentavixpvtltd.com</a>.
              </p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={openCookiePreferences}>
                Manage Cookie Preferences
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
