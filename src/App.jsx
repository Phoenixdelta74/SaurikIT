// ================================================================
// App.jsx — Root Application
// ================================================================
//
// RESPONSIBILITIES:
//   - Sets up BrowserRouter for client-side multi-page routing
//   - Defines all 5 page routes
//   - Renders shared layout: Navbar, Footer, WhatsApp CTA
//   - Resets scroll position to top on every route change
//
// TO ADD A NEW PAGE:
//   1. Create src/pages/MyPage.jsx
//   2. Import it here
//   3. Add <Route path="/my-page" element={<MyPage />} />
//   4. Add it to NAV_LINKS in src/components/Navbar.jsx
//
// ARCHITECTURE NOTE:
//   AppLayout is a separate component (not inline in App) so that
//   useLocation() can be called inside the BrowserRouter context.
// ================================================================

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import WhatsAppCTA from './components/WhatsAppCTA';

import Home       from './pages/Home';
import SoftwareAI from './pages/SoftwareAI';
import Hardware   from './pages/Hardware';
import About      from './pages/About';
import Contact    from './pages/Contact';

// ── ScrollToTop ───────────────────────────────────────────────────
// Resets the window scroll to the top whenever the route changes.
// Must be placed INSIDE BrowserRouter (hence inside AppLayout).
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null; // renders nothing to the DOM
};

// ── AppLayout ─────────────────────────────────────────────────────
// Shared layout wrapper — Navbar + page content + Footer + WhatsApp.
// All new pages are inserted via the <Routes> block here.
const AppLayout = () => (
  <>
    <ScrollToTop />
    <Navbar />
    <Routes>
      <Route path="/"         element={<Home />} />
      <Route path="/software" element={<SoftwareAI />} />
      <Route path="/hardware" element={<Hardware />} />
      <Route path="/about"    element={<About />} />
      <Route path="/contact"  element={<Contact />} />
    </Routes>
    <Footer />
    <WhatsAppCTA />
  </>
);

// ── App ───────────────────────────────────────────────────────────
// Root component — wraps everything in BrowserRouter.
const App = () => (
  <BrowserRouter>
    <AppLayout />
  </BrowserRouter>
);

export default App;
