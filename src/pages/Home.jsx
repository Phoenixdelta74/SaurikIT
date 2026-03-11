// ============================
// Home.jsx — Landing Page
// ============================

import { Link } from 'react-router-dom';
import './Home.css';

// ── Hero Section ─────────────────────────────────────────
const Hero = () => (
  <section className="hero" id="hero">
    {/* Background blobs */}
    <div className="hero__blob hero__blob--cyan" aria-hidden="true" />
    <div className="hero__blob hero__blob--indigo" aria-hidden="true" />

    <div className="container hero__content">
      <div className="hero__eyebrow">
        <span className="tag">Saurik IT Pvt Ltd</span>
      </div>
      <h1 className="heading-xl hero__title animate-fade-up">
        Technology,{' '}
        <span className="text-gradient">Deliberately.</span>
      </h1>
      <p className="hero__sub animate-fade-up">
        We engineer intelligent software systems and deliver reliable IT infrastructure — powering the businesses that build tomorrow.
      </p>
      <div className="hero__ctas animate-fade-up">
        <Link to="/software" className="btn-primary">Explore Software & AI</Link>
        <Link to="/hardware" className="btn-outline">IT Hardware</Link>
      </div>

      {/* Dual business cards */}
      <div className="hero__biz-cards">
        <Link to="/software" className="glass-card hero__biz-card hero__biz-card--ai">
          <div className="hero__biz-icon" aria-hidden="true">✦</div>
          <h3>Software & AI</h3>
          <p>Custom solutions, AI chatbots, ERP/CRM, analytics & more.</p>
          <span className="hero__biz-arrow">→</span>
        </Link>
        <Link to="/hardware" className="glass-card hero__biz-card hero__biz-card--hw">
          <div className="hero__biz-icon hero__biz-icon--blue" aria-hidden="true">⬡</div>
          <h3>IT Hardware</h3>
          <p>CCTV, Desktops, Laptops, Printers & complete IT services.</p>
          <span className="hero__biz-arrow">→</span>
        </Link>
      </div>
    </div>

    {/* Scroll hint */}
    <div className="hero__scroll-hint" aria-label="Scroll down">
      <span />
    </div>
  </section>
);

// ── Stats Strip ───────────────────────────────────────────
const STATS = [
  { value: '50+', label: 'Happy Clients' },
  { value: '5+',  label: 'Years Experience' },
  { value: '2',   label: 'Business Divisions' },
  { value: '100%', label: 'Committed Support' },
];

const StatsStrip = () => (
  <section className="stats-strip">
    <div className="container stats-strip__inner">
      {STATS.map((s) => (
        <div key={s.label} className="stats-strip__item">
          <span className="stats-strip__value text-gradient">{s.value}</span>
          <span className="stats-strip__label">{s.label}</span>
        </div>
      ))}
    </div>
  </section>
);

// ── Services Preview ──────────────────────────────────────
const AI_PREVIEWS = [
  { icon: '🤖', title: 'AI Chatbots', desc: 'Intelligent automation for customer support and business workflows.' },
  { icon: '💻', title: 'Custom Software', desc: 'Scalable, bespoke applications tailored to your operations.' },
  { icon: '📊', title: 'Analytics & BI', desc: 'Dashboards and predictive insights that drive decisions.' },
];

const HW_PREVIEWS = [
  { icon: '📷', title: 'CCTV & Security', desc: 'Professional surveillance systems for any scale.' },
  { icon: '🖥️', title: 'Desktops & Laptops', desc: 'Business-grade hardware supply and setup.' },
  { icon: '🖨️', title: 'Printers & Peripherals', desc: 'Complete device procurement and AMC support.' },
];

const ServicesPreview = () => (
  <section className="section-pad services-preview">
    <div className="container">
      {/* AI Side */}
      <div className="services-preview__header">
        <span className="tag">Software & AI</span>
        <h2 className="heading-lg" style={{ marginTop: '1rem' }}>
          Intelligence at the <span className="text-gradient">Core</span>
        </h2>
        <p className="text-muted" style={{ maxWidth: '520px', marginTop: '0.75rem' }}>
          From AI chatbots to enterprise systems, we build software that thinks ahead.
        </p>
      </div>
      <div className="grid-3 services-preview__grid">
        {AI_PREVIEWS.map((s) => (
          <div key={s.title} className="glass-card services-preview__card">
            <div className="services-preview__icon">{s.icon}</div>
            <h3 className="heading-md">{s.title}</h3>
            <p className="text-muted">{s.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '2rem' }}>
        <Link to="/software" className="btn-outline">See All Software Services →</Link>
      </div>

      {/* Divider */}
      <div className="services-preview__divider" />

      {/* Hardware Side */}
      <div className="services-preview__header">
        <span className="tag" style={{ background: 'rgba(30,64,175,0.15)', color: '#60a5fa', borderColor: 'rgba(59,130,246,0.3)' }}>
          IT Hardware
        </span>
        <h2 className="heading-lg" style={{ marginTop: '1rem' }}>
          Infrastructure You Can <span style={{ color: '#60a5fa' }}>Trust</span>
        </h2>
        <p className="text-muted" style={{ maxWidth: '520px', marginTop: '0.75rem' }}>
          Reliable hardware, expert setup, and ongoing support — the backbone of every business.
        </p>
      </div>
      <div className="grid-3 services-preview__grid">
        {HW_PREVIEWS.map((s) => (
          <div key={s.title} className="glass-card services-preview__card services-preview__card--hw">
            <div className="services-preview__icon services-preview__icon--blue">{s.icon}</div>
            <h3 className="heading-md">{s.title}</h3>
            <p className="text-muted">{s.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '2rem' }}>
        <Link to="/hardware" className="btn-blue">See All Hardware Services →</Link>
      </div>
    </div>
  </section>
);

// ── CTA Banner ────────────────────────────────────────────
const CtaBanner = () => (
  <section className="cta-banner">
    <div className="container cta-banner__inner">
      <div>
        <h2 className="heading-lg">Ready to build something great?</h2>
        <p className="text-muted" style={{ marginTop: '0.5rem' }}>Let's discuss your requirements — no obligations.</p>
      </div>
      <Link to="/contact" className="btn-primary" style={{ flexShrink: 0 }}>
        Start a Conversation →
      </Link>
    </div>
  </section>
);

// ── Page Export ───────────────────────────────────────────
const Home = () => (
  <main>
    <Hero />
    <StatsStrip />
    <ServicesPreview />
    <CtaBanner />
  </main>
);

export default Home;
