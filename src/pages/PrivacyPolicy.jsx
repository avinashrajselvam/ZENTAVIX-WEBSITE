import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { PUBLIC_ROUTES_META } from '../seo/routesMeta';

export default function PrivacyPolicy() {
  return (
    <div className="page-wrapper">
      <SeoHead {...PUBLIC_ROUTES_META['/privacy']} />

      <section className="hero" aria-label="Privacy Policy Hero">
        <div className="container">
          <div className="hero-text" style={{ maxWidth: '720px' }}>
            <div className="hero-eyebrow">
              <span style={{ width: 6, height: 6, background: '#168BFF', borderRadius: '50%', display: 'inline-block' }} />
              LEGAL &amp; PRIVACY
            </div>
            <h1 className="hero-title">
              Privacy <span className="accent">Policy</span>
            </h1>
            <p className="hero-subtitle">
              How Zentavix Private Limited collects, uses, and protects the information you share on our website.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Privacy Policy Content">
        <div className="container" style={{ maxWidth: '860px' }}>
          <p className="body-md" style={{ marginBottom: '28px', color: 'var(--text-muted)' }}>
            Last Updated: December 28, 2026
          </p>

          <div className="card" style={{ padding: '36px', display: 'grid', gap: '28px' }}>
            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>1. Who We Are</h2>
              <p className="body-md">
                This website (<strong>https://www.zentavixpvtltd.com/</strong>) is operated by{' '}
                <strong>Zentavix Private Limited</strong> (CIN: U62011TN2026PTC197506), located at
                No. 34, Sathyamoorthy Street (2nd Floor), Stuartpet, Arakkonam – 631001, Tamil Nadu, India.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>2. Information We Collect</h2>
              <p className="body-md" style={{ marginBottom: '10px' }}>
                When you submit an enquiry through our <Link to="/contact" className="link-arrow">Contact page</Link>,
                we collect only the details you voluntarily provide:
              </p>
              <ul style={{ paddingLeft: '20px', display: 'grid', gap: '6px' }} className="body-md">
                <li>Full name and optional company name</li>
                <li>Email address and phone number</li>
                <li>Selected service, project details, optional budget range, and preferred contact method</li>
              </ul>
              <p className="body-md" style={{ marginTop: '10px' }}>
                If you interact with the Zenta AI assistant or click to chat via WhatsApp, your message content
                is used solely to respond to your question or initiate your WhatsApp conversation.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>3. How We Use &amp; Store Your Information</h2>
              <p className="body-md">
                Enquiry submissions are stored securely in our Supabase database and forwarded via email
                notification so our team can respond to your business request. We do not sell, rent, or trade
                your personal contact details to third parties.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>4. Third-Party Services</h2>
              <p className="body-md">
                Our website uses trusted infrastructure and service providers strictly to operate site features
                and, where you grant analytics consent, to measure aggregate site usage. These providers include
                Vercel (hosting), Google Analytics 4 (loaded only after explicit analytics consent with advertising
                signals denied), Supabase (enquiry storage and admin authentication), EmailJS / Web3Forms (enquiry
                email delivery), Google Fonts, Google Maps (office location embed on the Contact page), and
                WhatsApp (when you choose to message us directly). We do not send your name, email address, phone
                number, or message contents to Google Analytics.
              </p>
            </div>

            <div>
              <h2 className="heading-md" style={{ marginBottom: '10px' }}>5. Data Retention &amp; Contact</h2>
              <p className="body-md" style={{ marginBottom: '10px' }}>
                We retain submitted enquiry records only for as long as reasonably necessary to respond to your
                request and manage potential business communications.
              </p>
              <p className="body-md">
                You may request access to, correction of, or deletion of your submitted enquiry data at any time
                by emailing <a href="mailto:hr@zentavixpvtltd.com">hr@zentavixpvtltd.com</a> or calling{' '}
                <a href="tel:+919445370088">+91 94453 70088</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
