// ================================================================
// Footer.jsx — Site Footer
// ================================================================
//
// LAYOUT: 4-column grid
//   Col 1: Brand (Logo + tagline + description + social links)
//   Col 2: Quick site navigation links
//   Col 3: Software & AI service list
//   Col 4: Hardware service list
//
// TO ADD A SERVICE:
//   Add a string to SOFTWARE_SERVICES or HARDWARE_SERVICES arrays below.
//   The footer renders them dynamically — no JSX changes needed.
//
// TO ADD A SOCIAL LINK:
//   Add an <a> tag inside the footer__social div.
//
// STYLING: src/components/Footer.css
// ================================================================

import { Link } from 'react-router-dom';
import Logo from './Logo';
import './Footer.css';

// ── Site navigation links (mirrors Navbar NAV_LINKS) ─────────
const QUICK_LINKS = [
  { label: 'Home',          to: '/' },
  { label: 'Software & AI', to: '/software' },
  { label: 'Hardware',      to: '/hardware' },
  { label: 'About',         to: '/about' },
  { label: 'Contact',       to: '/contact' },
];

// ── Service lists — add new services here ─────────────────────
const SOFTWARE_SERVICES = [
  'AI Chatbots & Automation',
  'Custom Software Development',
  'ERP / CRM Solutions',
  'Website Design',
  'Analytics & Dashboarding',
];

const HARDWARE_SERVICES = [
  'CCTV Surveillance',
  'Desktop & Workstations',
  'Laptops',
  'Printers & Peripherals',
  'IT Sales & Support',
];

const Footer = () => {
  // Auto-updating copyright year — no manual updates needed
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">

          {/* ── Col 1: Brand ─────────────────────────────────── */}
          <div className="footer__brand">
            <Logo size={38} showText={true} />
            <p className="footer__tagline">Technology, Deliberately.</p>
            <p className="footer__desc">
              Bridging the gap between cutting-edge software intelligence and reliable IT infrastructure — helping businesses across India grow smarter.
            </p>
            {/* Social / contact quick-links */}
            <div className="footer__social">
              {/* Update href="mailto:..." with real email */}
              <a href="mailto:info@saurikit.com" className="footer__social-link" aria-label="Email us">
                ✉
              </a>
              {/* Update href="tel:..." with real phone */}
              <a href="tel:+919999999999" className="footer__social-link" aria-label="Call us">
                ☎
              </a>
            </div>
          </div>

          {/* ── Col 2: Quick links ───────────────────────────── */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul>
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer__link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Software services ─────────────────────── */}
          <div className="footer__col">
            <h4 className="footer__col-title">Software & AI</h4>
            <ul>
              {SOFTWARE_SERVICES.map((s) => (
                <li key={s}><span className="footer__link">{s}</span></li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Hardware services ─────────────────────── */}
          <div className="footer__col">
            <h4 className="footer__col-title">Hardware</h4>
            <ul>
              {HARDWARE_SERVICES.map((s) => (
                <li key={s}><span className="footer__link">{s}</span></li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ───────────────────────────────────────── */}
        <div className="footer__bottom">
          <p>© {year} Saurik IT Pvt Ltd. All rights reserved.</p>
          <p>Made with precision in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
