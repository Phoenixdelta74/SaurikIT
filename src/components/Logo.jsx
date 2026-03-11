// ================================================================
// Logo.jsx — Versioned Inline SVG Logo
// Version: 1.0
// ================================================================
//
// DESIGN:
//   - Diamond outer frame (4 corner node dots)
//   - Stylized "S" path inside using SVG quadratic bezier curves
//   - Cyan (#64FFDA) → Indigo (#7C3AED) gradient via linearGradient
//   - Brand text: "SAURIK IT" (Outfit, 800) + "Pvt Ltd" (Inter, 400)
//
// WHY INLINE SVG (not an image file)?
//   - Versioned directly in Git with the rest of the codebase
//   - No extra network request
//   - Easily modified by future agents without an image editor
//
// TO UPDATE THE LOGO:
//   1. Bump the version comment at the top (Version: 1.x)
//   2. Modify the SVG <path> d="..." for the S-shape
//   3. Or change gradient stop colors in <defs>
//
// PROPS:
//   size      — number (default: 40) — controls icon + text scale
//   showText  — boolean (default: true) — hides text for icon-only use
// ================================================================

const Logo = ({ size = 40, showText = true }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>

      {/* ── SVG Icon ─────────────────────────────────────────── */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Saurik IT Logo Icon"
      >
        <defs>
          {/* Brand gradient: cyan → indigo */}
          <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#64FFDA" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>

        {/* Outer diamond frame */}
        <polygon
          points="20,2 38,20 20,38 2,20"
          fill="none"
          stroke="url(#logo-grad)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Stylized "S" using quadratic bezier curves (Q = quadratic bezier) */}
        <path
          d="M14 15 Q14 11 20 11 Q26 11 26 15 Q26 19 20 20 Q14 21 14 25 Q14 29 20 29 Q26 29 26 25"
          stroke="url(#logo-grad)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Corner node dots — reinforce the "circuit" / tech motif */}
        <circle cx="20" cy="2"  r="1.5" fill="#64FFDA" />
        <circle cx="38" cy="20" r="1.5" fill="#7C3AED" />
        <circle cx="20" cy="38" r="1.5" fill="#64FFDA" />
        <circle cx="2"  cy="20" r="1.5" fill="#7C3AED" />
      </svg>

      {/* ── Brand Text ───────────────────────────────────────── */}
      {showText && (
        <div style={{ lineHeight: 1 }}>
          {/* Primary wordmark — scaled proportional to size prop */}
          <div style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 800,
            fontSize: size * 0.42,   // e.g. size=38 → ~16px
            color: '#F8FAFC',
            letterSpacing: '0.05em',
          }}>
            SAURIK IT
          </div>
          {/* Subtitle */}
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: size * 0.22,   // e.g. size=38 → ~8px
            color: '#94A3B8',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>
            Pvt Ltd
          </div>
        </div>
      )}
    </div>
  );
};

export default Logo;
