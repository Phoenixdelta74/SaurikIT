// ================================================================
// Hardware.jsx — IT Hardware Services Page
// ================================================================
//
// SECTIONS:
//   1. Hero — blue-accented, distinct from AI page
//   2. Products Grid — 6 hardware categories with feature lists
//   3. Why Saurik IT — 4 differentiator cards
//   4. CTA — Quote request + WhatsApp direct link
//
// DESIGN NOTE:
//   This page uses a blue accent (#1E40AF / #3B82F6) instead of
//   the cyan used on the Software/AI page. This visual split helps
//   users quickly understand which business division they're in.
//   CSS variables: --color-utility-blue, --color-blue-light
//
// TO ADD A PRODUCT CATEGORY:
//   Add an object to PRODUCTS array: { id, icon, title, desc, features[] }
//
// TO ADD A DIFFERENTIATOR:
//   Add an object to WHY array: { icon, title, desc }
//
// Partner brands (HP, Dell, etc.) — planned for future versions.
// Add a Brands section below the products grid when ready.
//
// STYLING: src/pages/Hardware.css
// ================================================================

import { Link } from 'react-router-dom';
import './Hardware.css';

// ── Product / Service categories ──────────────────────────────
const PRODUCTS = [
  {
    id: 'cctv',
    icon: '📷',
    title: 'CCTV & Surveillance',
    desc: 'Complete IP and analog camera systems for offices, warehouses, and retail. Supply, installation, and AMC.',
    features: ['IP / HD CCTV', 'NVR / DVR Setup', 'Remote Monitoring', 'Night Vision'],
  },
  {
    id: 'desktop',
    icon: '🖥️',
    title: 'Desktops & Workstations',
    desc: 'Business-grade desktops — from budget office setups to high-performance workstations for demanding workloads.',
    features: ['Office Desktops', 'Gaming / CAD Workstations', 'All-in-One PCs', 'Custom Builds'],
  },
  {
    id: 'laptop',
    icon: '💼',
    title: 'Laptops',
    desc: 'Business and ultrabook laptops from top manufacturers — configured and deployed for your team.',
    features: ['Business Laptops', 'Ultrabooks', 'Bulk Procurement', 'Asset Management'],
  },
  {
    id: 'printer',
    icon: '🖨️',
    title: 'Printers & MFPs',
    desc: 'Laser and inkjet printers — from individual units to enterprise MFDs. Supply, cartridges, and AMC.',
    features: ['Laser Printers', 'Inkjet / MFPs', 'Bulk Printing', 'Toner Supply'],
  },
  {
    id: 'networking',
    icon: '🔗',
    title: 'Networking',
    desc: 'Structured cabling, routers, switches, and Wi-Fi systems — reliable connectivity for any office size.',
    features: ['LAN / Wi-Fi Setup', 'Managed Switches', 'Firewall', 'Cabling'],
  },
  {
    id: 'amc',
    icon: '🛠️',
    title: 'IT Support & AMC',
    desc: 'Annual Maintenance Contracts and on-site IT support — so your business never skips a beat.',
    features: ['On-Site Support', 'Remote Troubleshooting', 'Preventive Maintenance', 'SLA Based'],
  },
];

// ── Why choose Saurik IT — differentiators ────────────────────
const WHY = [
  { icon: '✅', title: 'Quality Assured',      desc: 'We source from verified distributors and authorized channels only.' },
  { icon: '⚡', title: 'Fast Turnaround',      desc: 'Quick delivery, setup, and deployment without unnecessary delays.' },
  { icon: '🤝', title: 'After-Sales Support', desc: 'Our team stays with you post-installation — AMC, repairs, and replacements.' },
  { icon: '💰', title: 'Competitive Pricing', desc: 'Get the best price backed by genuine warranties.' },
];

const Hardware = () => (
  <main className="hardware-page">

    {/* ── Hero ──────────────────────────────────────────────── */}
    <section className="hardware-hero">
      {/* Blue radial glow blob — distinct from AI page's cyan blob */}
      <div className="hardware-hero__blob" aria-hidden="true" />
      <div className="container hardware-hero__content">
        {/* Blue tag instead of the default cyan */}
        <span className="tag tag--blue animate-fade-up">IT Hardware & Services</span>
        <h1 className="heading-xl hardware-hero__title animate-fade-up">
          Infrastructure You Can <span className="text-blue">Trust</span>
        </h1>
        <p className="hardware-hero__sub animate-fade-up">
          Complete IT hardware supply, installation, and support — the reliable backbone for every modern business.
        </p>
      </div>
    </section>

    {/* ── Products Grid ─────────────────────────────────────── */}
    <section className="section-pad">
      <div className="container">
        <h2 className="heading-lg">Our Hardware Range</h2>
        {/* Blue variant of the divider */}
        <div className="divider divider--blue" style={{ marginBottom: '3rem' }} />

        <div className="hardware-grid">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="glass-card hardware-card">
              <div className="hardware-card__icon">{p.icon}</div>
              <h3 className="heading-md hardware-card__title">{p.title}</h3>
              <p className="text-muted hardware-card__desc">{p.desc}</p>
              {/* Feature bullets */}
              <ul className="hardware-card__features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="hw-check" aria-hidden="true">✓</span>{f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Why Saurik IT ─────────────────────────────────────── */}
    <section className="section-pad hardware-why">
      <div className="container">
        <span className="tag tag--blue">Why Choose Us</span>
        <h2 className="heading-lg" style={{ margin: '1rem 0 3rem' }}>
          The Saurik IT <span className="text-blue">Difference</span>
        </h2>
        {/* 4-column grid using the global .grid-4 utility */}
        <div className="grid-4">
          {WHY.map((w) => (
            <div key={w.title} className="glass-card hardware-why__card">
              <div className="hardware-why__icon">{w.icon}</div>
              <h4 className="heading-md">{w.title}</h4>
              <p className="text-muted" style={{ fontSize: '0.88rem' }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ───────────────────────────────────────────────── */}
    <section className="section-pad-sm hardware-cta">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="heading-lg">Need a Hardware Quote?</h2>
        <p className="text-muted" style={{ margin: '1rem auto 2rem', maxWidth: '440px' }}>
          Tell us what you need — we'll get you the best deal, fast.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn-blue">Request a Quote →</Link>
          {/* Direct WhatsApp link — update number to match WhatsAppCTA.jsx */}
          <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="btn-outline">
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  </main>
);

export default Hardware;
