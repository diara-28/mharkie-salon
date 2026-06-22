// ============================================================
// NAVBAR — Elegant sticky navigation with gold accent
// ============================================================
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Pricing", path: "/pricing" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar({ onOpenSignup }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [location]);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 500,
        transition: "all 0.4s ease",
        background: scrolled
          ? "rgba(10,10,15,0.96)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
        padding: scrolled ? "12px 0" : "20px 0",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none" }}>
          <div>
            <span style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.6rem", fontWeight: 600, color: "#C9A84C", letterSpacing: "0.05em" }}>
              Mharkie
            </span>
            <div style={{ fontSize: "0.55rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.25em", textTransform: "uppercase", marginTop: -4 }}>
              Salon &amp; Beauty Studio
            </div>
          </div>
        </Link>

        {/* Desktop links */}
         <div
  style={{ gap: 32, alignItems: "center" }}
  className="hidden md:flex"
>
        {/* <div style={{ display: "none" }}> */}
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                textDecoration: "none",
                fontSize: "0.75rem",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: location.pathname === link.path ? "#C9A84C" : "rgba(250,247,242,0.7)",
                transition: "color 0.3s ease",
                borderBottom: location.pathname === link.path ? "1px solid #C9A84C" : "1px solid transparent",
                paddingBottom: 2,
              }}
              onMouseEnter={(e) => (e.target.style.color = "#C9A84C")}
              onMouseLeave={(e) => { if (location.pathname !== link.path) e.target.style.color = "rgba(250,247,242,0.7)"; }}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/booking">
            <button className="btn-gold" style={{ padding: "10px 24px", fontSize: "0.7rem" }}>
              Book Now
            </button>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: "none", border: "none", color: "#C9A84C", cursor: "pointer" }}
          className="md:hidden"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: "rgba(10,10,15,0.98)",
          backdropFilter: "blur(20px)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          borderTop: "1px solid rgba(201,168,76,0.15)",
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                textDecoration: "none",
                fontSize: "0.85rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: location.pathname === link.path ? "#C9A84C" : "rgba(250,247,242,0.7)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/booking">
            <button className="btn-gold" style={{ width: "100%" }}>Book Now</button>
          </Link>
        </div>
      )}
    </nav>
  );
}
