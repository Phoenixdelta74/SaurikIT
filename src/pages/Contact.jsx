// ================================================================
// Contact.jsx — Contact Page
// ================================================================
//
// LAYOUT: Two-column grid
//   Left  — Info cards (Email, Phone, WhatsApp, Office address)
//   Right — Contact form
//
// HOW THE FORM WORKS (v1 — mailto):
//   On submit, the form builds a mailto: URI using the form values
//   and redirects window.location to it. This opens the user's
//   default email client with a pre-filled message.
//   No backend or API key required for v1.
//
//   To upgrade to a real form handler (e.g. EmailJS, Formspree):
//   Replace the handleSubmit function body.
//
// TOPIC DROPDOWN:
//   TOPICS array — add new service categories here if needed.
//   It covers both AI/Software and Hardware services.
//
// ── UPDATE THESE BEFORE GOING LIVE ────────────────────────────
//   Line 55 — mailto: email address
//   Line 114 — Office address placeholder
//   WhatsApp number in WhatsAppCTA.jsx
//
// STYLING: src/pages/Contact.css
// ================================================================

import { useState } from 'react';
import './Contact.css';

// ── Contact info cards data ────────────────────────────────────
// Add/remove cards here. href supports mailto:, tel:, https:
const CONTACT_INFO = [
  { icon: '✉', label: 'Email',     value: 'info@saurikit.com',  href: 'mailto:info@saurikit.com' },
  { icon: '☎', label: 'Phone',     value: '+91 99999 99999',    href: 'tel:+919999999999' },
  { icon: '💬', label: 'WhatsApp', value: 'Chat with us',       href: 'https://wa.me/919999999999' },
];

// ── Service topic options ──────────────────────────────────────
// Mirrors all services from both Software & AI and Hardware pages
const TOPICS = [
  'AI Chatbot / Automation',
  'Custom Software Development',
  'ERP / CRM Solution',
  'Website Design',
  'Analytics & Dashboarding',
  'CCTV / Surveillance',
  'Desktop / Laptop',
  'Printers & Peripherals',
  'IT Support / AMC',
  'Other',
];

const Contact = () => {
  // Form field state — stored as a single object for simplicity
  const [form, setForm] = useState({
    name: '', email: '', phone: '', topic: '', message: ''
  });

  // Controls success state display after form submit
  const [submitted, setSubmitted] = useState(false);

  // Generic change handler for all input/select/textarea fields
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ── Form submit → mailto redirect ─────────────────────────
  // Builds a pre-filled email and opens the user's default mail client.
  // Replace this function body to integrate with a backend mailer.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Saurik IT] ${form.topic || 'Enquiry'} from ${form.name}`);
    const body    = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nTopic: ${form.topic}\n\n${form.message}`
    );
    window.location.href = `mailto:info@saurikit.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="contact-page">

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="contact-hero">
        <div className="contact-hero__blob" aria-hidden="true" />
        <div className="container contact-hero__content">
          <span className="tag animate-fade-up">Contact</span>
          <h1 className="heading-xl contact-hero__title animate-fade-up">
            Let's Start a <span className="text-gradient">Conversation</span>
          </h1>
          <p className="contact-hero__sub animate-fade-up">
            Whether you have a project in mind or just a question — we're here, and we respond fast.
          </p>
        </div>
      </section>

      {/* ── Two-column layout ───────────────────────────────── */}
      <section className="section-pad">
        <div className="container contact-grid">

          {/* ── Left: Contact info cards ──────────────────── */}
          <div className="contact-info">
            <h2 className="heading-md" style={{ marginBottom: '2rem' }}>Reach Us Directly</h2>

            {CONTACT_INFO.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass-card contact-info__card"
              >
                <div className="contact-info__icon">{c.icon}</div>
                <div>
                  <div className="contact-info__label">{c.label}</div>
                  <div className="contact-info__value">{c.value}</div>
                </div>
              </a>
            ))}

            {/* ── Office address card ────────────────────── */}
            {/* cursor: default because it's not a clickable link */}
            <div
              className="glass-card contact-info__card contact-info__office"
              style={{ marginTop: '1.5rem', cursor: 'default' }}
            >
              <div className="contact-info__icon">📍</div>
              <div>
                <div className="contact-info__label">Office</div>
                {/* ← UPDATE: Replace with real address */}
                <div className="contact-info__value" style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Saurik IT Pvt Ltd,<br />
                  [Your City], India
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Contact form or success state ──────── */}
          <div className="contact-form-wrap">
            {submitted ? (
              // Success state — shown after mailto redirect
              <div className="glass-card contact-form-wrap__success">
                <div style={{ fontSize: '3rem' }}>✅</div>
                <h3 className="heading-md">Message Sent!</h3>
                <p className="text-muted">Your email client should open shortly. We'll get back to you within 24 hours.</p>
                <button className="btn-primary" onClick={() => setSubmitted(false)}>
                  Send Another
                </button>
              </div>
            ) : (
              // Contact form
              <form className="glass-card contact-form" onSubmit={handleSubmit} noValidate>
                <h2 className="heading-md contact-form__title">Send Us a Message</h2>

                {/* Name */}
                <div className="contact-form__row">
                  <label className="contact-form__label" htmlFor="name">Full Name *</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="Your name"
                    className="contact-form__input"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="contact-form__row">
                  <label className="contact-form__label" htmlFor="email">Email Address *</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="you@company.com"
                    className="contact-form__input"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Phone (optional) */}
                <div className="contact-form__row">
                  <label className="contact-form__label" htmlFor="phone">Phone / WhatsApp</label>
                  <input
                    id="phone" name="phone" type="tel"
                    placeholder="+91 00000 00000"
                    className="contact-form__input"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                {/* Topic dropdown — covers all service categories */}
                <div className="contact-form__row">
                  <label className="contact-form__label" htmlFor="topic">I'm Interested In</label>
                  <select
                    id="topic" name="topic"
                    className="contact-form__input contact-form__select"
                    value={form.topic}
                    onChange={handleChange}
                  >
                    <option value="">Select a topic…</option>
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="contact-form__row">
                  <label className="contact-form__label" htmlFor="message">Message *</label>
                  <textarea
                    id="message" name="message"
                    placeholder="Tell us about your project or question…"
                    className="contact-form__input contact-form__textarea"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary contact-form__submit">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
