// ============================================================
// SERVICES PAGE — Full service listings with details
// ============================================================
import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, CheckCircle } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { services } from "../data/salonData";

const categories = ["All", "Hair", "Treatment", "Beauty"];

export default function ServicesPage() {
  useScrollReveal();
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <div style={{ background: "#0A0A0F", paddingTop: 80 }}>

      {/* Hero */}
      <section style={{
        padding: "80px 24px 100px",
        background: "linear-gradient(180deg, #1A0D1B 0%, #0A0A0F 100%)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)",
        }} />
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
          Expertise & Artistry
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FAF7F2", marginBottom: 16 }}>
          Our Services
        </h1>
        <div className="ink-stroke" />
        <p style={{ fontSize: "1rem", color: "rgba(250,247,242,0.5)", maxWidth: 550, margin: "20px auto 0", lineHeight: 1.8 }}>
          Six categories of transformative beauty services, each delivered by specialists dedicated to their craft.
        </p>
      </section>

      {/* Filter tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, padding: "48px 24px 0", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            style={{
              padding: "10px 28px",
              borderRadius: 2,
              border: "1px solid",
              borderColor: active === cat ? "#C9A84C" : "rgba(201,168,76,0.2)",
              background: active === cat ? "rgba(201,168,76,0.12)" : "transparent",
              color: active === cat ? "#C9A84C" : "rgba(250,247,242,0.5)",
              fontSize: "0.72rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.3s ease",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Service cards */}
      <section style={{ padding: "48px 24px 100px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {filtered.map((service, i) => (
              <div
                key={service.id}
                className="reveal glass-card service-card"
                style={{ overflow: "hidden" }}
              >
                {/* Image */}
                <div className="service-card-image" style={{
                  position: "relative",
                  minHeight: 260,
                  overflow: "hidden",
                }}>
                  <img
                    src={service.image}
                    alt={service.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease", display: "block" }}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                  />
                  <div style={{
                    position: "absolute", top: 16, left: 16,
                    background: "rgba(10,10,15,0.8)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: 4,
                    padding: "5px 12px",
                    fontSize: "0.62rem",
                    color: "#C9A84C",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}>
                    {service.category}
                  </div>
                </div>

                {/* Content */}
                <div className="service-card-content" style={{ padding: "clamp(24px, 4vw, 40px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#FAF7F2", marginBottom: 6 }}>
                    {service.title}
                  </h2>
                  <p style={{ fontSize: "0.8rem", color: "#C9A84C", letterSpacing: "0.1em", marginBottom: 16 }}>
                    {service.subtitle}
                  </p>
                  <p style={{ fontSize: "0.88rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8, marginBottom: 20 }}>
                    {service.description}
                  </p>

                  {/* Features */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                    {service.features.map((f) => (
                      <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <CheckCircle size={14} color="#C9A84C" style={{ flexShrink: 0 }} />
                        <span style={{ fontSize: "0.82rem", color: "rgba(250,247,242,0.6)" }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & duration */}
                  <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.6rem", color: "#C9A84C", fontWeight: 600 }}>
                      {service.price}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(250,247,242,0.4)", fontSize: "0.8rem" }}>
                      <Clock size={13} />
                      {service.duration}
                    </div>
                  </div>

                  <Link to="/booking" style={{ display: "inline-block" }}>
                    <button className="btn-gold">Book This Service</button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Responsive styles ─────────────────── */}
      <style>{`
        .service-card {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
        }
        .service-card:nth-child(even) {
          grid-template-columns: 1.6fr 1fr;
        }
        .service-card:nth-child(even) .service-card-image {
          order: 1;
        }
        @media (max-width: 680px) {
          .service-card,
          .service-card:nth-child(even) {
            grid-template-columns: 1fr !important;
          }
          .service-card:nth-child(even) .service-card-image {
            order: 0 !important;
          }
          .service-card-image {
            min-height: 220px !important;
          }
        }
      `}</style>
    </div>
  );
}