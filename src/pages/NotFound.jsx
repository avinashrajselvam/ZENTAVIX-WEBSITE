import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFound() {
  return (
    <div className="page-wrapper">
      <SeoHead
        title="Page Not Found | Zentavix Private Limited"
        description="The requested page could not be found on Zentavix Private Limited."
        noindex
      />
      <section className="hero" aria-label="Page Not Found">
        <div className="container text-center">
          <div className="hero-text" style={{ maxWidth: '640px', margin: '0 auto' }}>
            <div className="hero-eyebrow" style={{ justifyContent: 'center' }}>
              <span style={{ width: 6, height: 6, background: '#168BFF', borderRadius: '50%', display: 'inline-block' }} />
              404 — PAGE NOT FOUND
            </div>
            <h1 className="hero-title">
              We Couldn&apos;t Find That <span className="accent">Page</span>
            </h1>
            <p className="hero-subtitle" style={{ margin: '0 auto 36px' }}>
              The URL you requested does not exist or may have been moved.
              Return to the Zentavix Private Limited homepage or reach out to our team.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <Link to="/" className="btn btn-white btn-lg">
                <Home size={18} />
                Back to Homepage
              </Link>
              <Link to="/contact" className="btn btn-outline-white btn-lg">
                Contact Zentavix
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
