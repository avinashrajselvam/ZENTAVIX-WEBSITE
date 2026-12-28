import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { PUBLIC_ROUTES_META } from '../seo/routesMeta';

export default function Terms() {
  return (
    <div className="page-wrapper">
      <SeoHead {...PUBLIC_ROUTES_META['/terms']} />

      <section className="hero" aria-label="Terms and Conditions Hero">
        <div className="container">
          <div className="hero-text" style={{ maxWidth: '720px' }}>
            <div className="hero-eyebrow">
              <span style={{ width: 6, height: 6, background: '#168BFF', borderRadius: '50%', display: 'inline-block' }} />
              LEGAL
            </div>
            <h1 className="hero-title">
              Terms &amp; <span className="accent">Conditions</span>
            </h1>
            <p className="hero-subtitle">
              Terms governing the use of the Zentavix Private Limited website and service enquiries.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Terms and Conditions Content">
        <div className="container" style={{ maxWidth: '860px' }}>
          <p className="body-md" style={{ marginBottom: '28px', color: 'var(--text-muted)' }}>
            Last Updated: December 28, 2026
          </p>

          <div className="card" style={{ padding: '36px', display: 'grid', gap: '28px' }}>
            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>1. Acceptance of Terms</h2>
              <p className="body-md">
                By accessing <strong>https://www.zentavixpvtltd.com/</strong>, operated by{' '}
                <strong>Zentavix Private Limited</strong>, you agree to these Terms and Conditions and our{' '}
                <Link to="/privacy">Privacy Policy</Link>.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>2. Website Purpose &amp; Enquiries</h2>
              <p className="body-md">
                This website provides general information about our software development, web and mobile,
                AI, automation, UI/UX, digital marketing, and IT services. Submitting an enquiry via the
                Contact form, WhatsApp widget, or Zenta AI assistant does not create a binding client contract;
                project scope, timelines, and pricing are governed by separate written agreements.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>3. Intellectual Property</h2>
              <p className="body-md">
                All branding, text, graphics, logos, and code on this website are the property of Zentavix
                Private Limited unless otherwise stated and may not be reproduced without prior written permission.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>4. Limitation of Liability</h2>
              <p className="body-md">
                While we strive to keep website information accurate and available, Zentavix Private Limited
                provides this website on an &ldquo;as is&rdquo; basis and is not liable for indirect or
                consequential damages arising from website use or temporary unavailability.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>5. Governing Law &amp; Contact</h2>
              <p className="body-md">
                These terms are governed by the laws of India, with proposed jurisdiction of the competent
                courts serving Arakkonam, Tamil Nadu, India. For questions, contact{' '}
                <a href="mailto:hr@zentavixpvtltd.com">hr@zentavixpvtltd.com</a> or visit our registered office
                at No. 34, Sathyamoorthy Street (2nd Floor), Stuartpet, Arakkonam – 631001, Tamil Nadu.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
