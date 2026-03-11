---
name: saurik-it-design-system
description: >
  UX & Visual Design specification for the Saurik IT Pvt Ltd website.
  Read this BEFORE making any visual changes — colors, fonts, spacing, motion.
  When redesigning, create a new version file (DESIGN_SYSTEM_v2.md) and keep this
  file intact as a historical reference.
---

# Saurik IT — Design System Specification
**Version: 1.0** | Created: March 2026 | Status: Active

> 💡 **For future agents**: If you are asked to redesign the website or change the visual language, 
> do NOT overwrite this file. Create `.agent/skills/DESIGN_SYSTEM_v2.md` and reference the delta.

---

## 1. Design Philosophy

| Principle | Description |
|-----------|-------------|
| **Frontier Lab** | The site should feel like cutting-edge tech — precise, intelligent, not flashy |
| **Dual Identity** | Two business lines must be visually distinct but harmoniously co-branded |
| **Deliberate** | Matching the tagline — every element earns its place. No clutter. |
| **Premium but Approachable** | Dark and tech-forward, yet warm enough for non-technical buyers |

---

## 2. Color System

### 2.1 Core Palette

| Token | Hex | Usage | Emotion |
|-------|-----|-------|---------|
| `--color-navy` | `#0A192F` | Page background | Depth, trust |
| `--color-navy-mid` | `#112240` | Surface / card bg | Layering |
| `--color-navy-light` | `#1D3461` | Scrollbar, borders | Subtle depth |
| `--color-cyan` | `#64FFDA` | **AI/Software accent** | Intelligence, electricity |
| `--color-cyan-dim` | `rgba(100,255,218,0.12)` | Tag bg, card hover tint | Soft glow |
| `--color-indigo` | `#5B21B6` | Gradient base | Depth, premium |
| `--color-indigo-mid` | `#7C3AED` | Gradient end / animated blobs | Energy |

### 2.2 Text Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-white` | `#F8FAFC` | Primary text, headings |
| `--color-slate-100` | `#CBD5E1` | Hero subtitle, navbar links |
| `--color-slate-200` | `#94A3B8` | Body text, card descriptions |
| `--color-slate-300` | `#64748B` | Placeholder text, muted labels |

### 2.3 Hardware Division Accent (Blue)

> ⚠️ **Design Decision**: The Hardware pages intentionally use a different accent color
> to create a visual division between the two business lines. Never use cyan on Hardware pages.

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-utility-blue` | `#1E40AF` | Hardware CTA buttons, divider |
| `--color-blue-light` | `#3B82F6` | Hover states, check marks, text |
| `--color-blue-bg` | `rgba(30,64,175,0.08)` | Hardware hero tint |

### 2.4 Gradients

| Token | Value | Used On |
|-------|-------|---------|
| `--gradient-brand` | Cyan → Indigo (135deg) | Logo gradient, section numbers, `.text-gradient` |
| `--gradient-hero` | Navy → Navy-Mid → Deep Purple (160deg) | AI/Software pages hero |
| `--gradient-hw` | Dark Navy → Navy → Deep Blue (160deg) | Hardware page hero |

### 2.5 Glassmorphism Surface

```
Background:  rgba(17, 34, 64, 0.6)       — semi-transparent navy
Border:      rgba(100, 255, 218, 0.15)    — faint cyan border
Blur:        backdrop-filter: blur(16px)  — frosted glass effect
```
> **Rule**: Glass cards work because the page background is dark and opaque.
> If you ever use a light background section, glass cards will not work correctly.

---

## 3. Typography

### 3.1 Font Families

| Role | Font | Weights Used | Loaded Via |
|------|------|-------------|------------|
| **Display** (headings, buttons, labels) | `Outfit` | 300, 400, 500, 600, 700, 800 | Google Fonts |
| **Body** (paragraphs, inputs, nav) | `Inter` | 300, 400, 500, 600 | Google Fonts |

> **Why Outfit?** It has high x-height, sharp geometry, and an 800-weight that feels
> decisive — matching the "Technology, Deliberately" brand voice.
>
> **Why Inter?** Industry standard for UI text — exceptional legibility at small sizes.

### 3.2 Type Scale (Heading Classes)

| Class | Size (clamp) | Weight | Tracking | Use |
|-------|-------------|--------|---------|-----|
| `.heading-xl` | `2.5rem → 4.5rem` | 800 | `-0.03em` | Page H1 — hero titles only |
| `.heading-lg` | `1.8rem → 3rem` | 700 | `-0.02em` | Section titles (H2) |
| `.heading-md` | `1.2rem → 1.6rem` | 600 | none | Card titles, subsection names (H3/H4) |

> All sizes use `clamp()` — they scale fluidly between mobile and desktop.
> Never set `font-size` on heading elements directly — use these classes.

### 3.3 Body Text Sizes

| Context | Size | Color Token |
|---------|------|-------------|
| Hero subtitle | `1.1rem` | `--color-slate-100` |
| Card description | `0.88rem–0.9rem` | `--color-slate-200` (via `.text-muted`) |
| Tag / badge | `0.75rem` | `--color-cyan` |
| Button text | `0.9rem` | varies by button |
| Footer text | `0.82–0.88rem` | `--color-slate-200` |
| Form labels | `0.82rem` | `--color-slate-100` |

### 3.4 Gradient Text

```css
/* Applied via .text-gradient utility class */
background: linear-gradient(135deg, #64FFDA 0%, #7C3AED 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```
> Used sparingly inside headings for emphasis — e.g. one word per heading.
> Never apply to body text or multi-line content.

---

## 4. Spacing System

| Token | Value | Common Use |
|-------|-------|----------|
| `--space-xs` | `0.5rem` | Tight gaps between elements |
| `--space-sm` | `1rem` | Gap between label and title |
| `--space-md` | `2rem` | Grid gaps, card padding |
| `--space-lg` | `4rem` | Section-level spacing |
| `--space-xl` | `8rem` | Full section vertical padding |

> **`section-pad`** uses `--space-xl` (8rem top and bottom).
> **`section-pad-sm`** uses `--space-lg` (4rem top and bottom).

---

## 5. Component Visual Language

### 5.1 Buttons

| Class | Background | Text | Use Case |
|-------|-----------|------|---------|
| `.btn-primary` | Cyan `#64FFDA` | Navy `#0A192F` | Primary AI/Software CTAs |
| `.btn-outline` | Transparent | Cyan `#64FFDA` | Secondary actions, "learn more" |
| `.btn-blue` | Blue `#1E40AF` | White | Hardware CTAs only |

> All buttons: `border-radius: 12px`, `font-family: Outfit`, `font-weight: 700`
> Hover: `translateY(-2px)` + glow shadow — subtle lift effect.

### 5.2 Cards (Glass)

```
Border radius:  20px (--radius-lg)
Padding:        2rem (standard), 2.5rem (featured/hero cards)
Hover:          translateY(-4px) + cyan border glow
```

### 5.3 Tags / Badges (Section Labels)

```
Font:   Outfit, 0.75rem, 600 weight
Case:   UPPERCASE
Color:  Cyan on navy-dim background (default)
        Blue variant: .tag--blue (Hardware pages)
Border: 1px solid with 20% opacity
Radius: 100px (pill shape)
```
> Tags are used as **eyebrow labels** above section headings to orient the user.
> Example: the `Software & AI` tag above "What We Build".

### 5.4 Animated Blobs (Background)

> Decorative only — `pointer-events: none`, `aria-hidden="true"` always.
> Hero sections use large (400–600px) radial gradient blobs with `filter: blur(80–100px)`.
> They use `@keyframes float` — infinite, gentle vertical movement.
> Cyan blobs on AI pages, Blue blobs on Hardware pages.

---

## 6. Motion & Animation

| Animation | Duration | Easing | Used For |
|-----------|---------|--------|----------|
| `fadeInUp` | 700ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero text entrance |
| `float` | 4–11s | `ease-in-out` | Background blobs |
| `pulse-glow` | 2s | `ease-in-out` | Scroll hint line |
| Card hover lift | 400ms | `cubic-bezier(0.16, 1, 0.3, 1)` | All `.glass-card` |
| Button hover | 400ms | `cubic-bezier(0.16, 1, 0.3, 1)` | All buttons |

> **Philosophy**: Animations should feel physical and spring-like (high cubic-bezier values),
> never linear or mechanical. Reserve long durations (8–11s) for ambient background effects only.

---

## 7. Responsive Breakpoints

| Breakpoint | Width | Behavior |
|-----------|-------|---------|
| Desktop | > 1024px | 3–4 column grids, full navbar |
| Tablet | ≤ 1024px | 2-column grids |
| Mobile | ≤ 640px | 1-column grids, compact container padding |
| Mobile Nav | ≤ 768px | Hamburger menu replaces desktop nav |
| WhatsApp CTA | ≤ 480px | Collapses to icon-only circle |

---

## 8. Logo Specification

**Type**: Inline SVG (versioned in `src/components/Logo.jsx`)
**Version**: 1.0

| Element | Description |
|---------|-------------|
| Frame | Diamond polygon — 4 node dots at corners |
| Icon | Stylized "S" using SVG quadratic bezier curves |
| Gradient | Cyan `#64FFDA` → Indigo `#7C3AED` (top-left → bottom-right) |
| Wordmark | "SAURIK IT" — Outfit 800, `#F8FAFC`, tracking 0.05em |
| Subtitle | "Pvt Ltd" — Inter 400, `#94A3B8`, tracking 0.1em, uppercase |

---

## 9. Page-Level Visual Identity

| Page | Hero Gradient | Accent | Blob Color |
|------|--------------|--------|----------|
| Home | `--gradient-hero` | Cyan | Cyan + Indigo |
| Software & AI | `--gradient-hero` | Cyan | Cyan + Indigo |
| Hardware | `--gradient-hw` | Blue | Blue only |
| About | `--gradient-hero` (centered radial) | Cyan | Cyan + Indigo (mixed) |
| Contact | `--gradient-hero` (centered) | Cyan | Cyan + Indigo (mixed) |

---

## 10. What NOT to Do

- ❌ Don't use plain red, green, or unsaturated colors — they break the palette
- ❌ Don't use white backgrounds — this is a dark-theme site
- ❌ Don't use `.text-gradient` on more than one word per heading
- ❌ Don't use `.btn-primary` (cyan) on Hardware pages — use `.btn-blue`
- ❌ Don't hardcode hex colors in JSX/CSS — always use CSS variables
- ❌ Don't use linear easing for UI transitions — always use the `cubic-bezier` values
- ❌ Don't add blobs without `aria-hidden="true"` — they are decorative only

---

## Version History

| Version | Date | Summary |
|---------|------|---------|
| **v1.0** | March 2026 | Initial design — Frontier Lab aesthetic, dual-division color system |
