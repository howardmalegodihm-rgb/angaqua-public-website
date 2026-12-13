
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
} from "react-router-dom";

import {
  Menu,
  X,
  MapPin,
  Mail,
  Phone,
  MessageCircle
} from "lucide-react";

import "./public-site.css";
import "./public-site-custom.css";

import Home from "./pages/Home";
import About from "./pages/About";
import OurWater from "./pages/OurWater";
import Products from "./pages/Products";
import Sustainability from "./pages/Sustainability";
import WhereToBuy from "./pages/WhereToBuy";
import Contact from "./pages/Contact";

const nav = [
  ["/", "Home"],
  ["/our-water", "Our Water"],
  ["/about", "Our Story"],
  ["/products", "Products"],
  ["/sustainability", "Sustainability"],
  ["/where-to-buy", "Where to Buy"],
  ["/contact", "Contact Us"]
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <Link
        className="brand"
        to="/"
        aria-label="ANGAQUA home"
      >
        <img src="/angaqua-drop.svg" alt="" className="brand-drop" />

        <span className="brand-text">
          <span className="brand-name">ANGAQUA</span>
          <span className="brand-tag">
            PURE WATER FROM MSikaba
          </span>
        </span>
      </Link>

      <nav
        className={`desktop-nav ${open ? "mobile-open" : ""}`}
        aria-label="Main navigation"
      >
        {nav.map(([path, label]) => (
          <Link
            key={path}
            to={path}
            className={
              location.pathname === path ? "active" : ""
            }
          >
            {label}
          </Link>
        ))}
      </nav>

      <Link className="quote-btn" to="/contact">
        Get a Quote <span aria-hidden="true">→</span>
      </Link>

      <div className="sa-badge">
        <span>ZA Proudly</span>
        <span>South African</span>
      </div>

      <button
        className="menu-btn"
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="footer-brand" to="/" aria-label="ANGAQUA home"><img src="/angaqua-drop.svg" alt="" className="footer-brand-drop" /><span>ANGAQUA</span></Link>

          <div className="footer-tag">
            PURE WATER FROM MSikaba
          </div>

          <p>Pure. Reliable. Local.</p>
        </div>

        <div>
          <h3>Explore</h3>
          {nav.slice(1).map(([path, label]) => (
            <Link key={path} to={path}>
              {label}
            </Link>
          ))}
        </div>

        <div>
          <h3>Our Commitment</h3>
          <p>Water stewardship</p>
          <p>Recyclable packaging</p>
          <p>Local opportunity</p>
          <p>Community value</p>
        </div>

        <div>
          <h3>Contact</h3>
          <p><strong>Founder: Anga</strong></p>

          <p>
            <Phone size={15} />
            <a href="tel:+27625011892">
              +27 62 501 1892
            </a>
          </p>

          <p>
            <Mail size={15} />
            <a href="mailto:angaqua8@gmail.com">
              angaqua8@gmail.com
            </a>
          </p>

          <p>
            <MapPin size={15} />
            Msikaba, Eastern Cape
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} ANGAQUA (Pty) Ltd.
          All rights reserved.
        </span>

        <span>
          A cleaner South Africa. A brighter tomorrow.
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-water" element={<OurWater />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/sustainability"
          element={<Sustainability />}
        />
        <Route
          path="/where-to-buy"
          element={<WhereToBuy />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />

      <a
        className="angaqua-whatsapp-float"
        href="https://wa.me/27625011892?text=Hello%20ANGAQUA%2C%20I%20would%20like%20to%20make%20an%20enquiry."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ANGAQUA on WhatsApp"
      >
        <MessageCircle size={21} />
        <span>Chat on WhatsApp</span>
      </a>
    </BrowserRouter>
  );
}
