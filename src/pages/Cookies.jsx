import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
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
                <strong>Zentavix Private Limited</strong> does not currently use third-party advertising,
                retargeting, or behavioral tracking cookies on public pages of{' '}
                <strong>https://www.zentavixpvtltd.com/</strong>.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>2. Essential &amp; Third-Party Technical Storage</h2>
              <ul style={{ paddingLeft: '20px', display: 'grid', gap: '6px' }} className="body-md">
                <li>
                  <strong>Admin Authentication:</strong> Essential session tokens are stored by Supabase
                  only when an authorized administrator signs in to the private admin portal.
                </li>
                <li>
                  <strong>Embedded Map:</strong> The interactive office location map on our{' '}
                  <Link to="/contact">Contact page</Link> is served by Google Maps, which may set standard
                  technical cookies in accordance with Google&apos;s privacy policy.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>3. Managing Cookies</h2>
              <p className="body-md">
                You can control or clear cookies and browser storage at any time through your browser settings.
                For more information about how we handle data, see our{' '}
                <Link to="/privacy">Privacy Policy</Link> or contact{' '}
                <a href="mailto:hr@zentavixpvtltd.com">hr@zentavixpvtltd.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
