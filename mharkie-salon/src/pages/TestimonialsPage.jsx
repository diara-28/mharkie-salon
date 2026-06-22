// ============================================================
// TESTIMONIALS PAGE — Reviews, ratings, before/after
// ============================================================
import { useScrollReveal } from "../hooks/useScrollReveal";
import { testimonials } from "../data/salonData";
import { Star } from "lucide-react";

import silk from "../assets/images/silk.jpeg";
import unsilk from "../assets/images/unsilk.jpeg";
import wig from "../assets/images/wig4.jpeg";
import haircut from "../assets/images/haircut.jpeg";
import braids5 from "../assets/images/braids5.jpeg";
import hair3 from "../assets/images/hair3.jpeg";
function StarRating({ rating }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={14} fill={s <= rating ? "#C9A84C" : "transparent"} color={s <= rating ? "#C9A84C" : "#3a3a3a"} />
      ))}
    </div>
  );
}

const beforeAfter = [
  {
    before: unsilk,
    after: silk,
    service: "Silk Press & Trim",
    client: "Amaka O.",
  },
  {
    before: haircut,
    after: wig,
    service: "Wig Installation",
    client: "Toluwalola B.",
  },
  {
    before: hair3,
    after: braids5,
    service: "Braids",
    client: "Chisom E.",
  },
];

export default function TestimonialsPage() {
  useScrollReveal();

  return (
    <div style={{ background: "#0A0A0F", paddingTop: 80 }}>

      {/* Hero */}
      <section style={{
        padding: "80px 24px 100px",
        textAlign: "center",
        background: "linear-gradient(180deg, #1A0D1B 0%, #0A0A0F 100%)",
      }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
          Client Stories
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FAF7F2", marginBottom: 16 }}>
          Testimonials
        </h1>
        <div className="ink-stroke" />
        <p style={{ fontSize: "1rem", color: "rgba(250,247,242,0.5)", maxWidth: 500, margin: "20px auto 0", lineHeight: 1.8 }}>
          8,000+ clients. Countless transformations. Infinite stories of confidence gained.
        </p>
      </section>

      {/* Summary stats */}
      <section style={{ padding: "0 24px 80px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="reveal glass-card" style={{ padding: "36px 40px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 24 }}>
            {[
              { value: "5.0", label: "Average Rating", sub: "Based on 2,400+ reviews" },
              { value: "99%", label: "Would Recommend", sub: "To friends and family" },
              { value: "8K+", label: "Happy Clients", sub: "Since 2019" },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "3rem", color: "#C9A84C", fontWeight: 600 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "0.85rem", color: "#FAF7F2", fontWeight: 500, marginBottom: 4 }}>{stat.label}</div>
                <div style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.4)" }}>{stat.sub}</div>
                <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
                  <StarRating rating={5} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial cards */}
      <section style={{ padding: "0 24px 100px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {testimonials.map((t, i) => (
              <div key={t.name} className="reveal glass-card" style={{ padding: 28, transitionDelay: `${i * 60}ms` }}>
                {/* Quote mark */}
                <div style={{ fontSize: "3rem", color: "rgba(201,168,76,0.2)", fontFamily: "Georgia, serif", lineHeight: 1, marginBottom: 8 }}>
                  "
                </div>

                <StarRating rating={t.rating} />

                <p style={{
                  fontFamily: "'Cormorant Garant', serif",
                  fontSize: "1.05rem",
                  color: "rgba(250,247,242,0.8)",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                  margin: "16px 0 20px",
                }}>
                  {t.text}
                </p>

                <div style={{ height: 1, background: "rgba(201,168,76,0.12)", marginBottom: 16 }} />

                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img
                    src={t.image}
                    alt={t.name}
                    style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(201,168,76,0.3)" }}
                  />
                  <div>
                    <div style={{ fontSize: "0.88rem", color: "#FAF7F2", fontWeight: 500 }}>{t.name}</div>
                    <div style={{ fontSize: "0.72rem", color: "#C9A84C" }}>{t.role} · {t.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section style={{ padding: "0 24px 100px", background: "linear-gradient(180deg, #0A0A0F 0%, #1A0D1B 50%, #0A0A0F 100%)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 12 }}>
              Proof in the Work
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FAF7F2" }}>
              Before & After
            </h2>
            <div className="ink-stroke" style={{ marginTop: 16 }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
            {beforeAfter.map((item, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
                  {[
                    { src: item.before, label: "Before" },
                    { src: item.after, label: "After" },
                  ].map(({ src, label }) => (
                    <div key={label} style={{ position: "relative", borderRadius: 8, overflow: "hidden" }}>
                      <img src={src} alt={label} style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }} />
                      <div style={{
                        position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
                        background: label === "After" ? "rgba(201,168,76,0.9)" : "rgba(10,10,15,0.8)",
                        color: label === "After" ? "#0A0A0F" : "#FAF7F2",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        padding: "4px 12px",
                        borderRadius: 100,
                        whiteSpace: "nowrap",
                      }}>
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.1rem", color: "#FAF7F2", marginBottom: 4 }}>
                    {item.service}
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "#C9A84C" }}>{item.client}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
