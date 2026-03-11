// ================================================================
// WhatsAppCTA.jsx — Floating WhatsApp Contact Button
// ================================================================
//
// WHAT IT DOES:
//   Renders a fixed-position floating button (bottom-right) that
//   opens a WhatsApp chat with a pre-filled message when clicked.
//
// ── CONFIGURATION (update these constants) ─────────────────────
//   WHATSAPP_NUMBER  — Phone with country code, no + or spaces
//                      e.g. '919876543210' for +91 98765 43210
//   WHATSAPP_MESSAGE — Pre-filled text the user sees when chat opens
//
// RESPONSIVE BEHAVIOR:
//   - Desktop: shows icon + "Chat with us" label
//   - Mobile (< 480px): collapses to icon-only circle (see CSS)
//
// STYLING: src/components/WhatsAppCTA.css
// ================================================================

import './WhatsAppCTA.css';

// ── Update these two values before going live ──────────────────
const WHATSAPP_NUMBER  = '919999999999';
const WHATSAPP_MESSAGE = 'Hi, I found you on your website. I am interested in your services.';

const WhatsAppCTA = () => {
  // Build the wa.me deep-link URL with the pre-filled message
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"   // security: prevents opener access
      className="whatsapp-cta"
      aria-label="Chat with us on WhatsApp"
    >
      {/* WhatsApp brand SVG icon — inlined to avoid external dependency */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="#fff"
        aria-hidden="true"        // decorative; label is on the <a> tag
      >
        <path d="M16 0C7.164 0 0 7.163 0 16c0 2.824.736 5.477 2.025 7.784L0 32l8.463-2.001A15.93 15.93 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0Zm8.293 22.293c-.344.965-2.007 1.847-2.748 1.966-.741.12-1.617.17-2.608-.164a23.9 23.9 0 0 1-2.361-.872C13.03 21.888 9.9 18.476 9.526 17.97c-.374-.506-3.047-4.053-2.91-7.642.137-3.588 1.896-5.286 2.57-5.998.675-.712 1.471-.89 1.962-.89.49 0 .98.01 1.408.028.453.02 1.059-.172 1.657 1.265.613 1.47 2.08 5.074 2.26 5.44.182.365.303.79.06 1.274-.242.483-.364.789-.728 1.213-.364.424-.766.947-.109 1.86.658.912 2.925 4.126 6.285 3.564.388-.065 1.242-.508 1.414-1.02.172-.51-.088-1.032-.273-1.398-.186-.365-1.228-2.932-1.4-3.357Z" />
      </svg>

      {/* Label — hidden on mobile via CSS */}
      <span className="whatsapp-cta__label">Chat with us</span>
    </a>
  );
};

export default WhatsAppCTA;
