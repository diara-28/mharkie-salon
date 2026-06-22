// FOOTER — Sophisticated dark footer with gold accents

import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const InstagramIcon = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>);
const FacebookIcon = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>);
const TwitterIcon = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>);
import { SALON_NAME, SALON_PHONE, SALON_EMAIL, SALON_ADDRESS, SALON_WHATSAPP } from "../data/salonData";

export default function Footer() {
  return (
    <footer style={{ background: "#050508", borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 64 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 48, paddingBottom: 48 }}>
          
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "2rem", fontWeight: 600, color: "#C9A84C" }}>
                {SALON_NAME}
              </span>
              <div style={{ fontSize: "0.6rem", color: "rgba(250,247,242,0.4)", letterSpacing: "0.25em", textTransform: "uppercase" }}>
                Salon &amp; Beauty Studio
              </div>
            </div>
            <p style={{ fontSize: "0.85rem", color: "rgba(250,247,242,0.5)", lineHeight: 1.7, marginBottom: 24 }}>
              Mharkie beauty experiences crafted with precision, passion, and an unwavering commitment to excellence.
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: 16 }}>
              {[
                { Icon: InstagramIcon, href: "#" },
                { Icon: FacebookIcon, href: "#" },
                { Icon: TwitterIcon, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} style={{
                  width: 36, height: 36,
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#C9A84C",
                  transition: "all 0.3s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,168,76,0.15)"; e.currentTarget.style.borderColor = "#C9A84C"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)"; }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.1rem", color: "#C9A84C", marginBottom: 20, letterSpacing: "0.05em" }}>
              Quick Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Our Services", path: "/services" },
                { label: "Gallery", path: "/gallery" },
                { label: "Pricing", path: "/pricing" },
                { label: "About Us", path: "/about" },
                { label: "Book Appointment", path: "/booking" },
              ].map((link) => (
                <Link key={link.path} to={link.path} style={{
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  color: "rgba(250,247,242,0.5)",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#C9A84C")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(250,247,242,0.5)")}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.1rem", color: "#C9A84C", marginBottom: 20 }}>
              Services
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {["Hair Styling", "Braiding", "Hair Treatment", "Wig Installation", "Makeup", "Nail Care"].map((s) => (
                <Link key={s} to="/services" style={{
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  color: "rgba(250,247,242,0.5)",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#C9A84C")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(250,247,242,0.5)")}
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.1rem", color: "#C9A84C", marginBottom: 20 }}>
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { Icon: Phone, text: SALON_PHONE, href: `tel:${SALON_PHONE}` },
                { Icon: Mail, text: SALON_EMAIL, href: `mailto:${SALON_EMAIL}` },
                { Icon: MapPin, text: SALON_ADDRESS, href: "#" },
                { Icon: MessageCircle, text: "WhatsApp Us", href: SALON_WHATSAPP, gold: true },
              ].map(({ Icon, text, href, gold }, i) => (
                <a key={i} href={href} style={{
                  display: "flex", gap: 10, alignItems: "flex-start",
                  textDecoration: "none",
                  color: gold ? "#C9A84C" : "rgba(250,247,242,0.5)",
                  fontSize: "0.82rem",
                  lineHeight: 1.5,
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#C9A84C"; }}
                onMouseLeave={(e) => { if (!gold) e.currentTarget.style.color = "rgba(250,247,242,0.5)"; }}
                >
                  <Icon size={15} style={{ marginTop: 2, flexShrink: 0, color: "#C9A84C" }} />
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(201,168,76,0.1)",
          padding: "20px 0",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}>
          <p style={{ fontSize: "0.75rem", color: "rgba(250,247,242,0.3)" }}>
            © 2025 Mharkie Salon & Beauty Studio. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service"].map((t) => (
              <a key={t} href="#" style={{ fontSize: "0.75rem", color: "rgba(250,247,242,0.3)", textDecoration: "none", transition: "color 0.3s" }}
              onMouseEnter={(e) => (e.target.style.color = "#C9A84C")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(250,247,242,0.3)")}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
