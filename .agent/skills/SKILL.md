---
name: saurik-it-website
description: >
  Skill for maintaining, updating, and extending the Saurik IT Pvt Ltd
  multi-page website. Use this when asked to change content, add pages,
  update services, change colors, fix bugs, or add features to this website.
---

# Saurik IT Website — Maintenance Skill

> 🎨 **Before making any visual changes**, read the Design System spec first:
> `.agent/skills/DESIGN_SYSTEM_v1.md`
> It documents every color, font, spacing decision and the *why* behind them.

## Quick Reference

| What | File |
|------|------|
| Routes / page map | `src/App.jsx` |
| Design tokens (colors, spacing) | `src/index.css` `:root {}` |
| Logo (versioned SVG) | `src/components/Logo.jsx` |
| Navbar + nav links | `src/components/Navbar.jsx` |
| Footer + service lists | `src/components/Footer.jsx` |
| WhatsApp CTA config | `src/components/WhatsAppCTA.jsx` |
| Home page | `src/pages/Home.jsx` + `Home.css` |
| Software & AI page | `src/pages/SoftwareAI.jsx` + `SoftwareAI.css` |
| Hardware page | `src/pages/Hardware.jsx` + `Hardware.css` |
| About page | `src/pages/About.jsx` + `About.css` |
| Contact page | `src/pages/Contact.jsx` + `Contact.css` |

---

## Tech Stack (read this first)

- **Vite 7 + React 19 + React Router DOM 7**
- **Vanilla CSS** (no Tailwind, no CSS-in-JS)
- **No backend** — contact form uses `mailto:` redirect
- Dev server: `npm run dev` → `http://localhost:5173`

> ⚠️ **Critical gotcha**: The project was initialized with Vite's vanilla TypeScript template.
> `react`, `react-dom`, and `@vitejs/plugin-react` must be manually installed.
> `vite.config.js` must include `plugins: [react()]`.
> **Do NOT use `create-vite` to reinitialize** — it will overwrite `src/` files.

---

## Common Tasks

### 1. Update Contact Info / Phone / WhatsApp

**WhatsApp number** — edit `src/components/WhatsAppCTA.jsx`:
```js
const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // country code + number, no +
```

**Email / Phone** — update in two places:
- `src/components/Footer.jsx` (look for `mailto:` and `tel:` hrefs)
- `src/pages/Contact.jsx` (look for `CONTACT_INFO` array and the `handleSubmit` mailto)

**Office address** — `src/pages/Contact.jsx`, inside the office card section.

---

### 2. Add a New Software Service

Open `src/pages/SoftwareAI.jsx` and add to the `SERVICES` array:
```js
{
  id: 'my-service',          // unique string (used as React key)
  icon: '🔧',               // emoji icon
  title: 'Service Name',
  desc: 'Short description of the service.',
  tags: ['Tag 1', 'Tag 2'],  // small pill badges
},
```
The grid renders automatically. No JSX edits needed.

> Note: The item at **index 0** renders as a wide "featured" card.
> All other items render as regular 3-column cards.

Also update `SOFTWARE_SERVICES` in `src/components/Footer.jsx` to keep Footer in sync.

---

### 3. Add a New Hardware Category

Open `src/pages/Hardware.jsx` and add to the `PRODUCTS` array:
```js
{
  id: 'my-product',
  icon: '🖥️',
  title: 'Product Name',
  desc: 'What this product/service covers.',
  features: ['Feature 1', 'Feature 2', 'Feature 3'],
},
```
Also update `HARDWARE_SERVICES` in `src/components/Footer.jsx`.

---

### 4. Add a New Page

**Step 1** — Create the page file:
```
src/pages/MyPage.jsx
src/pages/MyPage.css
```

**Step 2** — Register the route in `src/App.jsx`:
```jsx
import MyPage from './pages/MyPage';
// ...
<Route path="/my-page" element={<MyPage />} />
```

**Step 3** — Add to the Navbar in `src/components/Navbar.jsx`:
```js
const NAV_LINKS = [
  // ... existing links ...
  { label: 'My Page', to: '/my-page' },
];
```

**Step 4** — Add to `QUICK_LINKS` in `src/components/Footer.jsx`.

---

### 5. Change Brand Colors

All color tokens live in `src/index.css` under `:root {}`. Example:
```css
--color-cyan: #64FFDA;       /* AI/Software accent */
--color-utility-blue: #1E40AF; /* Hardware accent */
--color-navy: #0A192F;       /* Page background */
```
Editing these cascades to every component automatically.

---

### 6. Update the Logo

The logo is an inline SVG in `src/components/Logo.jsx`.

1. **Version it**: bump the `Version: 1.x` comment at the top of the file
2. Modify the `<path d="...">` for the S-shape, or the `<polygon>` for the diamond frame
3. Gradient colors are set via `<stop stopColor="..." />` in the `<defs>` section

For a complete redesign, also update the `<linearGradient>` colors.

---

### 7. Upgrade Contact Form to Real Email (v2)

Currently uses `mailto:` (opens email client). To upgrade:
1. Install an email service: `npm install emailjs-com` or use Formspree
2. Replace the `handleSubmit` function in `src/pages/Contact.jsx`
3. Remove `setSubmitted(true)` or adapt to the new response flow

---

## Design System Rules (follow these when adding UI)

1. **Always use CSS variables** — never hardcode color hex values in components
2. **Use `.glass-card`** for all card surfaces
3. **Use `.btn-primary`** (cyan) for Software/AI CTAs, **`.btn-blue`** for Hardware CTAs
4. **Use `.heading-xl / .heading-lg / .heading-md`** for headings — never raw font sizes
5. **Use `.tag`** for section eyebrow labels (e.g. "Software & AI")
6. **Use `.container`** for all max-width layout wrappers
7. **Use `.section-pad`** for standard vertical section spacing
8. **Use `.grid-2 / .grid-3 / .grid-4`** for responsive grid layouts
9. **Use `.text-gradient`** for gradient accent text inside headings

---

## File Conventions

- **One JSX + one CSS per page** — `PageName.jsx` + `PageName.css`
- **Data arrays at the top** of each file, before the component function
- **No inline styles** for layout — use CSS classes from `index.css`
- **Inline styles are OK** for one-off overrides like `marginTop`

---

## Running Locally

```bash
npm install       # first time only
npm run dev       # starts dev server on http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```
