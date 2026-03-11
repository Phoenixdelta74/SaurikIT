// ================================================================
// Navbar.jsx — Responsive Sticky Navigation
// ================================================================
//
// FEATURES:
//   - Transparent on load → glassmorphic when scrolled past 40px
//   - Active link highlighting via React Router NavLink
//   - Mobile hamburger menu (hidden on desktop via CSS)
//   - Desktop "Get in Touch" CTA button
//
// TO ADD A NEW NAV LINK:
//   Add an entry to NAV_LINKS below — the map() loop renders both
//   the desktop menu and the mobile dropdown automatically.
//
// STYLING: src/components/Navbar.css
//   - .navbar          — base (transparent)
//   - .navbar.scrolled — glass background (triggered via JS state)
//   - .navbar__mobile.open — visible when hamburger is toggled
// ================================================================

import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import './Navbar.css';

// ── Navigation links config ────────────────────────────────────
// Add/remove/reorder entries here — both desktop + mobile menus update automatically
const NAV_LINKS = [
  { label: 'Home',          to: '/' },
  { label: 'Software & AI', to: '/software' },
  { label: 'Hardware',      to: '/hardware' },
  { label: 'About',         to: '/about' },
  { label: 'Contact',       to: '/contact' },
];

const Navbar = () => {
  // Controls the glass background (applied after user scrolls 40px)
  const [scrolled, setScrolled] = useState(false);

  // Controls mobile menu open/close state
  const [mobileOpen, setMobileOpen] = useState(false);

  // ── Scroll listener ──────────────────────────────────────────
  // Using { passive: true } for performance — we never call preventDefault
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll); // cleanup on unmount
  }, []);

  // Helper: close mobile menu (used on link click)
  const closeMobile = () => setMobileOpen(false);

  return (
    <nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container">
        <div className="navbar__inner">

          {/* ── Logo (links to home) ─────────────────────────── */}
          <NavLink to="/" onClick={closeMobile} aria-label="Saurik IT Home">
            <Logo size={38} showText={true} />
          </NavLink>

          {/* ── Desktop nav links ────────────────────────────── */}
          {/* Hidden on mobile via CSS (display: none at < 768px) */}
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}   // "end" prevents "/" from matching all routes
                  className={({ isActive }) =>
                    `navbar__link${isActive ? ' active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA button ───────────────────────────── */}
          <NavLink to="/contact" className="btn-primary navbar__cta">
            Get in Touch
          </NavLink>

          {/* ── Mobile hamburger button ──────────────────────── */}
          {/* Visible only on mobile via CSS */}
          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* ── Mobile dropdown menu ─────────────────────────────── */}
        {/* Rendered in DOM always; toggled visible via .open class */}
        <ul className={`navbar__mobile ${mobileOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `navbar__link${isActive ? ' active' : ''}`
                }
                onClick={closeMobile}   // close menu after navigation
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/contact"
              className="btn-primary"
              style={{ marginTop: '0.5rem' }}
              onClick={closeMobile}
            >
              Get in Touch
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
