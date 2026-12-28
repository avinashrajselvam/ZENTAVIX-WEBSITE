import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, MessageCircle,
  ArrowRight
} from 'lucide-react';
import { openCookiePreferences, trackEvent } from '../lib/analytics';

import './Footer.css';

const LinkedinIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const GithubIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const GoogleMapsIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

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

const socials = [
  {
    Icon: LinkedinIcon,
    label: 'Zentavix Private Limited on LinkedIn',
    href: 'https://www.linkedin.com/company/143723936/',
  },
  {
    Icon: InstagramIcon,
    label: 'Zentavix Private Limited on Instagram',
    href: 'https://www.instagram.com/zentavix_official/',
  },
  {
    Icon: GithubIcon,
    label: 'Zentavix Private Limited on GitHub',
    href: 'https://github.com/Zentavix',
  },
  {
    Icon: GoogleMapsIcon,
    label: 'Zentavix Private Limited on Google Maps',
    href: 'https://share.google/yLlOQ13ulEakU3O2K',
  },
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
          <Link
            to="/contact"
            className="btn btn-white btn-lg footer__cta-btn"
            onClick={() => trackEvent('get_quote_click', { location: 'footer_cta', cta_name: 'get_free_consultation' })}
          >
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
                <a
                  href="mailto:hr@zentavixpvtltd.com"
                  className="footer__contact-item"
                  onClick={() => trackEvent('email_click', { location: 'footer' })}
                >
                  <Mail size={15} />
                  <span>hr@zentavixpvtltd.com</span>
                </a>
                <a
                  href="tel:+919445370088"
                  className="footer__contact-item"
                  onClick={() => trackEvent('phone_click', { location: 'footer' })}
                >
                  <Phone size={15} />
                  <span>+91 94453 70088</span>
                </a>
                <a
                  href="https://wa.me/919445370088"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__contact-item"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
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
                  onClick={() => trackEvent('map_click', { location: 'footer' })}
                >
                  <MapPin size={16} className="footer__address-icon" />
                  <span>No. 34, Sathyamoorthy Street (2nd Floor), Stuartpet, Arakkonam - 631001</span>
                </a>
              </div>

              {/* Verified Official Social & Business Profiles */}
              <div className="footer__socials">
                {socials.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="footer__social-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('social_click', { platform: label, location: 'footer' })}
                  >
                    <Icon size={17} />
                  </a>
                ))}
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
                <li>
                  <button
                    type="button"
                    className="footer__link"
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}
                    onClick={openCookiePreferences}
                  >
                    Cookie Preferences
                  </button>
                </li>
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
