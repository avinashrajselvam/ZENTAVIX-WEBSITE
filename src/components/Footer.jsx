import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, MessageCircle,
  ArrowRight
} from 'lucide-react';

import './Footer.css';

const company = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Contact', to: '/contact' },
];

const services = [
  { label: 'Software Solutions', to: '/services' },
  { label: 'Web & Mobile', to: '/services' },
  { label: 'AI Solutions', to: '/services' },
  { label: 'Automation', to: '/services' },
  { label: 'Digital Marketing', to: '/services' },
  { label: 'UI/UX Design', to: '/services' },
  { label: 'IT Services', to: '/services' },
  { label: 'Custom Solutions', to: '/services' },
];

const industries = [
  { label: 'Retail', to: '/industries' },
  { label: 'Education', to: '/industries' },
  { label: 'Healthcare', to: '/industries' },
  { label: 'Manufacturing', to: '/industries' },
  { label: 'Finance', to: '/industries' },
  { label: 'Real Estate', to: '/industries' },
  { label: 'Logistics', to: '/industries' },
  { label: 'Hospitality', to: '/industries' },
];

const legal = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Cookie Policy', to: '/cookies' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      {/* Top CTA Bar */}
      <div className="footer__cta-bar">
        <div className="container footer__cta-inner">
          <div>
            <p className="footer__cta-label">Ready to Start?</p>
            <h3 className="footer__cta-title">Let's Build Something Smarter Together.</h3>
          </div>
          <Link to="/contact" className="btn btn-white btn-lg footer__cta-btn">
            Get a Free Consultation
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand Column */}
            <div className="footer__brand">
              <Link to="/" className="footer__logo">
                <img src="/logo.png" alt="Zentavix Private Limited Logo" width="44" height="44" className="footer__logo-img" />
                <div className="footer__logo-text">
                  <span className="footer__logo-name">ZENTAVIX</span>
                  <span className="footer__logo-sub">PRIVATE LIMITED</span>
                </div>
              </Link>
              <p className="footer__tagline">
                Smart Technology. Digital Solutions. Business Growth.
              </p>
              <div className="footer__contact-list">
                <a href="mailto:hr@zentavixpvtltd.com" className="footer__contact-item">
                  <Mail size={15} />
                  <span>hr@zentavixpvtltd.com</span>
                </a>
                <a href="tel:+919445370088" className="footer__contact-item">
                  <Phone size={15} />
                  <span>+91 94453 70088</span>
                </a>
                <a
                  href="https://wa.me/919445370088"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__contact-item"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="https://maps.google.com/?q=No.+34,+Sathyamoorthy+Street,+Stuartpet,+Arakkonam+-+631001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__contact-item footer__contact-item--address"
                  title="Open in Google Maps"
                >
                  <MapPin size={16} className="footer__address-icon" />
                  <span>No. 34, Sathyamoorthy Street (2nd Floor), Stuartpet, Arakkonam - 631001</span>
                </a>
              </div>
            </div>

            {/* Company Column */}
            <div className="footer__col">
              <h4 className="footer__col-title">Company</h4>
              <ul className="footer__links">
                {company.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div className="footer__col">
              <h4 className="footer__col-title">Services</h4>
              <ul className="footer__links">
                {services.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries Column */}
            <div className="footer__col">
              <h4 className="footer__col-title">Industries</h4>
              <ul className="footer__links">
                {industries.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Column */}
            <div className="footer__col">
              <h4 className="footer__col-title">Legal</h4>
              <ul className="footer__links">
                {legal.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {year} Zentavix Private Limited. All Rights Reserved.
          </p>
          <p className="footer__made">
            Smart Technology · Digital Solutions · Business Growth
          </p>
        </div>
      </div>
    </footer>
  );
}
