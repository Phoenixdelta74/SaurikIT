# Saurik IT Pvt Ltd — Website

> **"Technology, Deliberately."**

Official website for Saurik IT Pvt Ltd — an end-to-end IT partner delivering Software, AI & Consulting alongside IT Hardware services.

---

## 🚀 Quick Start

## Install Node.js and npm (Windows)

`npm` is included with Node.js. Install Node.js first; you do not need to install npm separately.

1. Download the **LTS** version of Node.js from [nodejs.org](https://nodejs.org/).
2. Run the installer and keep the default options enabled, including **Add to PATH**.
3. Finish the installation, then close and reopen PowerShell or Command Prompt.
4. Verify that both Node.js and npm are available:

   ```powershell
   node --version
   npm --version
   ```

   Each command should print a version number.

5. Open PowerShell in this project folder and install the project dependencies:

   ```powershell
   npm install
   ```

If PowerShell still says that `npm` is not recognized, restart the terminal. On Windows, you can also run:

```powershell
npm.cmd install
```

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# → http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
SaurikIT/
├── public/
│   └── logo_v1.png              # Generated logo asset (v1)
├── src/
│   ├── components/              # Shared, reusable components
│   │   ├── Logo.jsx             # Versioned SVG logo (inline, no external file)
│   │   ├── Logo (no CSS)        # Styles are inline in the component
│   │   ├── Navbar.jsx           # Responsive sticky navbar
│   │   ├── Navbar.css
│   │   ├── Footer.jsx           # 4-column footer with links & services
│   │   ├── Footer.css
│   │   ├── WhatsAppCTA.jsx      # Floating WhatsApp button
│   │   └── WhatsAppCTA.css
│   ├── pages/                   # One file per page (JSX + CSS)
│   │   ├── Home.jsx / .css      # Landing page
│   │   ├── SoftwareAI.jsx / .css # Software & AI services page
│   │   ├── Hardware.jsx / .css  # IT Hardware services page
│   │   ├── About.jsx / .css     # Company about page
│   │   └── Contact.jsx / .css   # Contact form + info
│   ├── App.jsx                  # Root: BrowserRouter + all routes
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global design system (variables, utilities)
├── index.html                   # HTML shell with SEO meta tags
├── vite.config.js               # Vite config with React plugin
└── package.json
```

---

## 🧩 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [Vite](https://vitejs.dev/) | ^7.x | Build tool & dev server |
| [React](https://react.dev/) | ^19.x | UI library |
| [React Router DOM](https://reactrouter.com/) | ^7.x | Multi-page routing |
| Vanilla CSS | — | Styling (global design system) |

---

## 🎨 Design System

All design tokens are defined in **`src/index.css`** as CSS custom properties.

### Color Palette

| Variable | Value | Usage |
|----------|-------|-------|
| `--color-navy` | `#0A192F` | Page background |
| `--color-cyan` | `#64FFDA` | AI/Software accent |
| `--color-indigo-mid` | `#7C3AED` | Gradient secondary |
| `--color-utility-blue` | `#1E40AF` | Hardware accent |
| `--color-white` | `#F8FAFC` | Primary text |

### Typography
- **Display (headings)**: `Outfit` (Google Fonts)
- **Body**: `Inter` (Google Fonts)

### Key Utility Classes

| Class | Effect |
|-------|--------|
| `.glass-card` | Glassmorphic card with border + backdrop-blur |
| `.btn-primary` | Cyan filled button |
| `.btn-outline` | Cyan outlined button |
| `.btn-blue` | Solid blue button (hardware pages) |
| `.text-gradient` | Cyan→Indigo gradient text |
| `.tag` | Small uppercase pill badge |
| `.heading-xl / lg / md` | Responsive heading sizes |
| `.container` | Max-width centered layout wrapper |
| `.section-pad` | Standard vertical section padding |
| `.grid-2 / grid-3 / grid-4` | Responsive CSS grid helpers |

---

## 🗺️ Pages & Routes

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero + stats + service previews + CTA |
| Software & AI | `/software` | 5 AI/Consulting services + process steps |
| Hardware | `/hardware` | 6 hardware categories + Why Us |
| About | `/about` | Story + values + team divisions |
| Contact | `/contact` | Contact form (mailto) + info cards |

---

## ✏️ How to Customize

### Update Contact Details
All contact info lives in two places:

**`src/components/WhatsAppCTA.jsx`** (line 8):
```js
const WHATSAPP_NUMBER = '919999999999'; // ← Change this
```

**`src/components/Footer.jsx`** and **`src/pages/Contact.jsx`**:
```
info@saurikit.com → your real email
+91 99999 99999  → your real phone
[Your City], India → your real address
```

### Update the Logo
The logo is an **inline SVG** in `src/components/Logo.jsx`.
- To update: Version the file (bump the comment at the top: `Version: 1.x`)
- Modify the SVG `<path>` or `<polygon>` elements
- Colors reference the gradient `url(#logo-grad)` defined in `<defs>`

### Add a New Service
1. Open the relevant page file (e.g., `src/pages/SoftwareAI.jsx`)
2. Add an entry to the `SERVICES` array at the top of the file
3. No other changes needed — the grid renders dynamically

### Add a New Page
1. Create `src/pages/MyPage.jsx` and `src/pages/MyPage.css`
2. Import and add a `<Route>` in `src/App.jsx`
3. Add a link to `NAV_LINKS` in `src/components/Navbar.jsx`

### Change Brand Colors
Edit the CSS variables in `src/index.css` under `:root {}`.
The entire design system cascades from these tokens — one edit updates everything.

---

## 🐛 Known Issues & Gotchas

> ⚠️ **Vite Template Warning**: The project was initially scaffolded with the vanilla TypeScript Vite template (not the React template). If you reinitialize, make sure to run:
> ```bash
> npm install react react-dom @vitejs/plugin-react
> ```
> And ensure `vite.config.js` includes `plugins: [react()]`.

---

## 📞 Business Info

**Saurik IT Pvt Ltd**
- **Software & AI Division**: AI Chatbots, Custom Software, ERP/CRM, Website Design, Analytics & Dashboarding
- **Hardware Division**: CCTV, Desktops, Laptops, Printers, Networking, IT AMC Support

---

## 🇮🇳 Made with precision in India
