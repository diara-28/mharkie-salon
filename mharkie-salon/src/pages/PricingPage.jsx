                                                                                                                        // ============================================================
// PRICING PAGE — Elegant pricing cards
// ============================================================
import { Link } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { pricingPlans } from "../data/salonData";

export default function PricingPage() {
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
          Transparent Pricing
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FAF7F2", marginBottom: 16 }}>
          Investment in You
        </h1>
        <div className="ink-stroke" />
        <p style={{ fontSize: "1rem", color: "rgba(250,247,242,0.5)", maxWidth: 550, margin: "20px auto 0", lineHeight: 1.8 }}>
          Three curated packages to suit every occasion. Each one a complete luxury experience.
        </p>
      </section>

      {/* Pricing Cards */}
      <section style={{ padding: "40px 24px 100px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, alignItems: "start" }}>
            {pricingPlans.map((plan, i) => (
              <div
                key={plan.name}
                className="reveal"
                style={{
                  position: "relative",
                  border: plan.highlight ? "1px solid #C9A84C" : "1px solid rgba(201,168,76,0.2)",
                  borderRadius: 20,
                  padding: 36,
                  background: plan.highlight
                    ? "linear-gradient(160deg, rgba(201,168,76,0.1) 0%, rgba(45,27,46,0.4) 100%)"
                    : "rgba(250,247,242,0.03)",
                  backdropFilter: "blur(20px)",
                  transitionDelay: `${i * 100}ms`,
                  transform: plan.highlight ? "scale(1.03)" : "scale(1)",
                }}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div style={{
                    position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                    background: "linear-gradient(135deg, #C9A84C, #9C7A2E)",
                    color: "#0A0A0F",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "5px 16px",
                    borderRadius: 100,
                    display: "flex", alignItems: "center", gap: 5,
                    whiteSpace: "nowrap",
                  }}>
                    <Sparkles size={10} />
                    {plan.badge}
                  </div>
                )}

                {/* Plan name */}
                <div style={{ marginBottom: 8 }}>
                  <p style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 4 }}>
                    {plan.tagline}
                  </p>
                  <h3 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "2rem", color: "#FAF7F2", fontWeight: 600 }}>
                    {plan.name}
                  </h3>
                </div>

                {/* Divider */}
                <div style={{ height: 1, background: "rgba(201,168,76,0.2)", margin: "20px 0" }} />

                {/* Price */}
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "2.5rem", color: "#C9A84C", fontWeight: 600 }}>
                    {plan.price}
                  </span>
                  <span style={{ fontSize: "0.8rem", color: "rgba(250,247,242,0.4)", marginLeft: 8 }}>
                    {plan.period}
                  </span>
                </div>

                {/* Services list */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
                  {plan.services.map((s) => (
                    <div key={s} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <Check size={15} color="#C9A84C" style={{ marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: "0.85rem", color: "rgba(250,247,242,0.65)", lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>

                <Link to="/booking">
                  <button
                    className={plan.highlight ? "btn-gold" : "btn-outline"}
                    style={{ width: "100%" }}
                  >
                    Book {plan.name}
                  </button>
                </Link>
              </div>
            ))}
          </div>

          {/* Note */}
          <p className="reveal" style={{
            textAlign: "center",
            fontSize: "0.82rem",
            color: "rgba(250,247,242,0.35)",
            marginTop: 40,
            lineHeight: 1.7,
          }}>
            * All packages include complimentary consultation, refreshment service, and a personalised hair care recommendation.
            <br />Individual service pricing is available — please contact us for a tailored quote.
          </p>
        </div>
      </section>

      {/* Individual service pricing reference */}
      <section style={{
        padding: "0 24px 100px",
        maxWidth: 900,
        margin: "0 auto",
      }}>
        <div className="reveal glass-card" style={{ padding: 40 }}>
          <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.8rem", color: "#FAF7F2", textAlign: "center", marginBottom: 8 }}>
            À La Carte Pricing
          </h2>
          <p style={{ fontSize: "0.85rem", color: "rgba(250,247,242,0.4)", textAlign: "center", marginBottom: 32 }}>
            Individual services for clients who know exactly what they want.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
            {[
              ["Wash & Blowout", "₦8,000–₦14,000"],
              ["Box Braids", "₦15,000–₦35,000"],
              ["Hair Treatment", "₦12,000–₦20,000"],
              ["Wig Installation", "₦20,000–₦40,000"],
              ["Full Glam Makeup", "₦18,000–₦30,000"],
              ["Manicure", "₦6,000–₦12,000"],
              ["Pedicure", "₦7,000–₦14,000"],
              ["Nail Art", "₦3,000–₦8,000"],
            ].map(([service, price], i) => (
              <div key={service} style={{
                padding: "14px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: i < 6 ? "1px solid rgba(201,168,76,0.08)" : "none",
                borderRight: i % 2 === 0 ? "1px solid rgba(201,168,76,0.08)" : "none",
              }}>
                <span style={{ fontSize: "0.87rem", color: "rgba(250,247,242,0.65)" }}>{service}</span>
                <span style={{ fontSize: "0.87rem", color: "#C9A84C", fontFamily: "'Cormorant Garant', serif" }}>{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
