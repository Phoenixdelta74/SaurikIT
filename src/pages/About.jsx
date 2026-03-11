// ================================
// About.jsx — About Page
// ================================

import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import './About.css';

const VALUES = [
  { icon: '🎯', title: 'Precision', desc: 'We build exactly what is needed — nothing more, nothing less.' },
  { icon: '🔍', title: 'Clarity', desc: 'Clear communication at every stage. No jargon, no surprises.' },
  { icon: '🔗', title: 'Reliability', desc: 'Dependable systems and dependable partners. Always.' },
  { icon: '🚀', title: 'Growth-first', desc: 'Every solution we deliver is designed to scale with your business.' },
];

const TEAM_INTRO = [
  { role: 'Software & AI Division', desc: 'Our software team brings deep expertise in full-stack development, AI integration, and enterprise systems — delivering products that are clean, scalable, and maintainable.' },
  { role: 'Hardware & IT Services', desc: 'Our hardware specialists have years of experience in procurement, deployment, and maintenance — ensuring your business runs without interruption.' },
];

const About = () => (
  <main className="about-page">
    {/* Hero */}
    <section className="about-hero">
      <div className="about-hero__blob" aria-hidden="true" />
      <div className="container about-hero__content">
        <div className="animate-fade-up" style={{ marginBottom: '2rem' }}>
          <Logo size={56} showText={false} />
        </div>
        <span className="tag animate-fade-up">About Us</span>
        <h1 className="heading-xl about-hero__title animate-fade-up">
          Technology, <span className="text-gradient">Deliberately.</span>
        </h1>
        <p className="about-hero__sub animate-fade-up">
          Saurik IT Pvt Ltd is an end-to-end technology partner — combining software intelligence with reliable IT infrastructure to help businesses move faster and think smarter.
        </p>
      </div>
    </section>

    {/* Who we are */}
    <section className="section-pad">
      <div className="container about-story">
        <div className="about-story__text">
          <span className="tag">Our Story</span>
          <h2 className="heading-lg" style={{ margin: '1rem 0' }}>
            Built on a Simple Belief
          </h2>
          <p className="text-muted" style={{ lineHeight: 1.85, marginBottom: '1rem' }}>
            Great technology should be <strong style={{ color: 'var(--color-white)' }}>deliberate</strong> — crafted with purpose, built to last, and delivered with complete clarity.
          </p>
          <p className="text-muted" style={{ lineHeight: 1.85, marginBottom: '1rem' }}>
            Saurik IT was founded with a clear mission: to bridge the gap between cutting-edge digital solutions and the physical IT backbone that keeps businesses running. We operate two focused divisions — a Software & AI arm that builds intelligent digital products, and a Hardware & Services wing that ensures your IT environment is always reliable.
          </p>
          <p className="text-muted" style={{ lineHeight: 1.85 }}>
            Whether you're a startup building your first product, or an enterprise modernising your infrastructure — we have the expertise to deliver.
          </p>
        </div>
        <div className="about-story__visual">
          <div className="about-dual-card glass-card">
            <div className="about-dual-card__item">
              <span style={{ fontSize: '2rem' }}>✦</span>
              <div>
                <h4 className="heading-md">Software & AI</h4>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>Intelligent systems, built deliberately</p>
              </div>
            </div>
            <div className="about-dual-card__divider" />
            <div className="about-dual-card__item">
              <span style={{ fontSize: '2rem', color: '#60a5fa' }}>⬡</span>
              <div>
                <h4 className="heading-md">IT Hardware</h4>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>Reliable infrastructure, every time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-pad about-values">
      <div className="container">
        <span className="tag">Our Values</span>
        <h2 className="heading-lg" style={{ margin: '1rem 0 3rem' }}>
          What We Stand For
        </h2>
        <div className="grid-4">
          {VALUES.map((v) => (
            <div key={v.title} className="glass-card about-value-card">
              <div className="about-value-card__icon">{v.icon}</div>
              <h4 className="heading-md">{v.title}</h4>
              <p className="text-muted" style={{ fontSize: '0.88rem' }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Teams */}
    <section className="section-pad">
      <div className="container">
        <span className="tag">Our Teams</span>
        <h2 className="heading-lg" style={{ margin: '1rem 0 3rem' }}>
          Two Divisions, One Goal
        </h2>
        <div className="grid-2">
          {TEAM_INTRO.map((t) => (
            <div key={t.role} className="glass-card about-team-card">
              <h4 className="heading-md" style={{ marginBottom: '0.75rem' }}>{t.role}</h4>
              <p className="text-muted">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-pad-sm" style={{ textAlign: 'center' }}>
      <div className="container">
        <h2 className="heading-lg">Ready to Work Together?</h2>
        <p className="text-muted" style={{ margin: '1rem auto 2rem', maxWidth: '440px' }}>
          Let's discuss your next project — no commitment required.
        </p>
        <Link to="/contact" className="btn-primary">Contact Us →</Link>
      </div>
    </section>
  </main>
);

export default About;
