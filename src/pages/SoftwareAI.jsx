// ================================================================
// SoftwareAI.jsx — Software & AI Services Page
// ================================================================
//
// SECTIONS:
//   1. Hero — large title with animated blobs
//   2. Services Grid — dynamic card rendering from SERVICES array
//   3. Process Timeline — 4-step horizontal grid
//   4. CTA — call to action linking to /contact
//
// TO ADD A NEW SERVICE:
//   Add an object to the SERVICES array below:
//   { id, icon, title, desc, tags[] }
//   The grid renders automatically — no JSX changes needed.
//   Note: The first item (index 0) renders as a featured wide card.
//
// TO ADD A PROCESS STEP:
//   Add an entry to PROCESS array: { num, title, desc }
//
// STYLING: src/pages/SoftwareAI.css
// ================================================================

import { Link } from 'react-router-dom';
import './SoftwareAI.css';

// ── Service cards — add/edit here ─────────────────────────────
// The item at index 0 is rendered as a "featured" full-width card
const SERVICES = [
  {
    id: 'chatbots',
    icon: '🤖',
    title: 'AI Chatbots & Automation',
    desc: 'Deploy intelligent conversational AI that handles customer queries, sales support, and internal workflows — 24/7, at scale.',
    tags: ['LLM Integration', 'WhatsApp Bot', 'Process Automation'],
  },
  {
    id: 'software',
    icon: '⚙️',
    title: 'Custom Software Development',
    desc: 'From web apps to enterprise platforms — we architect, design, and build scalable software tailored precisely to your business.',
    tags: ['Web Apps', 'API Development', 'Cloud Ready'],
  },
  {
    id: 'erp',
    icon: '🏢',
    title: 'ERP / CRM Solutions',
    desc: 'Streamline your operations with integrated ERP and CRM systems — managing inventory, sales, billing, and customer relationships in one place.',
    tags: ['ERP', 'CRM', 'Workflow Automation'],
  },
  {
    id: 'web',
    icon: '🌐',
    title: 'Website Design',
    desc: 'Stunning, performant websites that convert visitors and represent your brand with precision — from landing pages to full portals.',
    tags: ['UI/UX Design', 'React', 'SEO Ready'],
  },
  {
    id: 'analytics',
    icon: '📊',
    title: 'Analytics & Dashboarding',
    desc: 'Transform raw data into strategic intelligence — interactive dashboards, KPI tracking, and predictive analytics for smarter decisions.',
    tags: ['BI Dashboards', 'Predictive Analytics', 'Data Pipelines'],
  },
];

// ── Process steps — add/edit here ─────────────────────────────
const PROCESS = [
  { num: '01', title: 'Discovery',        desc: 'We understand your business goals, existing systems, and user needs.' },
  { num: '02', title: 'Design',           desc: 'Architecture, UX wireframes, and technical specification.' },
  { num: '03', title: 'Build',            desc: 'Clean, modular code delivered in iterative sprints with full transparency.' },
  { num: '04', title: 'Deploy & Support', desc: 'Launch, monitor, and continuously support your solution.' },
];

const SoftwareAI = () => (
  <main className="software-page">

    {/* ── Hero ──────────────────────────────────────────────── */}
    <section className="software-hero">
      {/* Decorative animated blobs — purely visual */}
      <div className="software-hero__blob software-hero__blob--1" aria-hidden="true" />
      <div className="software-hero__blob software-hero__blob--2" aria-hidden="true" />
      <div className="container software-hero__content">
        <span className="tag animate-fade-up">Software & AI</span>
        <h1 className="heading-xl software-hero__title animate-fade-up">
          Intelligence at the <span className="text-gradient">Core</span>
        </h1>
        <p className="software-hero__sub animate-fade-up">
          We build software systems that are smart, scalable, and designed with purpose. Not just tools — competitive advantages.
        </p>
      </div>
    </section>

    {/* ── Services Grid ─────────────────────────────────────── */}
    <section className="section-pad">
      <div className="container">
        <h2 className="heading-lg">What We Build</h2>
        <div className="divider" style={{ marginBottom: '3rem' }} />

        <div className="software-services__grid">
          {SERVICES.map((s, i) => (
            // The first card gets "featured" class for the full-width layout
            <div
              key={s.id}
              className={`glass-card software-card ${i === 0 ? 'software-card--featured' : ''}`}
            >
              <div className="software-card__icon">{s.icon}</div>
              <h3 className="heading-md software-card__title">{s.title}</h3>
              <p className="text-muted software-card__desc">{s.desc}</p>
              {/* Tags rendered as pill badges */}
              <div className="software-card__tags">
                {s.tags.map((t) => (
                  <span key={t} className="tag" style={{ fontSize: '0.7rem' }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Process Steps ─────────────────────────────────────── */}
    <section className="section-pad software-process">
      <div className="container">
        <span className="tag">How We Work</span>
        <h2 className="heading-lg" style={{ marginTop: '1rem', marginBottom: '3rem' }}>
          Our <span className="text-gradient">Process</span>
        </h2>
        <div className="software-process__steps">
          {PROCESS.map((p) => (
            <div key={p.num} className="software-process__step">
              {/* Large gradient step number */}
              <div className="software-process__num">{p.num}</div>
              <h4 className="heading-md" style={{ marginBottom: '0.5rem' }}>{p.title}</h4>
              <p className="text-muted">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA ───────────────────────────────────────────────── */}
    <section className="section-pad-sm">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="heading-lg">Let's Build Something Remarkable</h2>
        <p className="text-muted" style={{ margin: '1rem auto 2rem', maxWidth: '480px' }}>
          Share your vision. We'll turn it into a product.
        </p>
        <Link to="/contact" className="btn-primary">Get a Free Consultation →</Link>
      </div>
    </section>
  </main>
);

export default SoftwareAI;
