// ============================================================
// ABOUT PAGE — History, mission, team, why choose us
// ============================================================
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { team } from "../data/salonData";
import { Award, Heart, Star, Shield } from "lucide-react";

const values = [
  { Icon: Award, title: "Excellence in Craft", desc: "Every technique is refined through years of training and continuous education. We settle for nothing less than extraordinary." },
  { Icon: Heart, title: "Client-First Culture", desc: "Your comfort, vision, and satisfaction are the compass for everything we do. We listen deeply before we touch a strand." },
  { Icon: Star, title: "Premium Products Only", desc: "Every product on our shelves is curated for quality, safety, and performance. Your hair deserves the very best ingredients." },
  { Icon: Shield, title: "Scalp & Hair Health", desc: "We treat beauty as wellness. Every service considers long-term hair and scalp health — not just the look of today." },
];

export default function AboutPage() {
  useScrollReveal();

  return (
    <div style={{ background: "#0A0A0F", paddingTop: 80 }}>

      {/* Page Hero */}
      <section style={{
        position: "relative",
        padding: "80px 24px 100px",
        background: "linear-gradient(135deg, #2D1B2E 0%, #0A0A0F 100%)",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -100, right: -100,
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
            Our Story
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FAF7F2", fontWeight: 600, marginBottom: 20 }}>
            About Mharkie
          </h1>
          <div className="ink-stroke" />
          <p style={{ fontSize: "1rem", color: "rgba(250,247,242,0.55)", maxWidth: 600, margin: "20px auto 0", lineHeight: 1.8 }}>
            A salon born from love for craft, grown by trust, sustained by results.
          </p>
        </div>
      </section>

      {/* History */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
          gap: "clamp(40px, 6vw, 72px)",
          alignItems: "center",
        }}>
          <div className="reveal-left">
            <div style={{ position: "relative" }}>
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80"
                alt="Salon"
                style={{ width: "100%", borderRadius: 16, display: "block" }}
              />
              <div style={{
                position: "absolute", top: -16, left: -16,
                width: 80, height: 80,
                border: "2px solid rgba(201,168,76,0.4)",
                borderRight: "none", borderBottom: "none",
                borderRadius: "4px 0 0 0",
              }} />
              <div style={{
                position: "absolute", bottom: -16, right: -16,
                width: 80, height: 80,
                border: "2px solid rgba(201,168,76,0.4)",
                borderLeft: "none", borderTop: "none",
                borderRadius: "0 0 4px 0",
              }} />
            </div>
          </div>
          <div className="reveal-right">
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
              Our History
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#FAF7F2", marginBottom: 20, lineHeight: 1.3 }}>
              From a Single Studio to<br />
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Delta's Finest</em>
            </h2>
            <div style={{ width: 50, height: 1, background: "#C9A84C", marginBottom: 20 }} />
            <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8, marginBottom: 16 }}>
              Mharkie was founded in 2019 by Chiamaka Peace — a master stylist who had trained in London and worked in Paris — with a radical idea: that world-class luxury beauty shouldn't require a flight to Lagos.
            </p>
            <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8, marginBottom: 16 }}>
              Starting with two chairs in a rented studio in GRA Phase 2, Mharkie's philosophy was simple: treat every client like royalty, use only the finest products, and never stop learning. Word spread quickly.
            </p>
            <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8 }}>
              Today, Mharkie employs twelve specialist artisans, has served over 8,000 clients, and has been named Delta's Best Luxury Salon three years running.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: "0 24px 100px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: 24,
          }}>
            {[
              {
                label: "Mission",
                title: "To make every client feel extraordinary",
                text: "We deliver precision beauty services in an environment of warmth and luxury. Every appointment is a bespoke ritual — from consultation to goodbye — designed to leave you transformed inside and out.",
                icon: "✦",
              },
              {
                label: "Vision",
                title: "To redefine African luxury beauty",
                text: "We envision a future where Port Harcourt, and Nigeria at large, is a destination for world-class beauty innovation. Lumière will be the standard that others aspire to — in technique, in service, and in spirit.",
                icon: "◈",
              },
            ].map((item) => (
              <div key={item.label} className="reveal glass-card" style={{ padding: "clamp(24px, 5vw, 40px)" }}>
                <div style={{ fontSize: "1.5rem", color: "#C9A84C", marginBottom: 12 }}>{item.icon}</div>
                <p style={{ fontSize: "0.6rem", letterSpacing: "0.25em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 12 }}>
                  {item.label}
                </p>
                <h3 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.2rem, 3vw, 1.5rem)", color: "#FAF7F2", marginBottom: 16 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.87rem", color: "rgba(250,247,242,0.55)", lineHeight: 1.7 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ background: "linear-gradient(180deg, #0A0A0F, #1A0D1B 50%, #0A0A0F)", padding: "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 12 }}>
              The Artisans
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FAF7F2", marginBottom: 16 }}>
              Meet Our Team
            </h2>
            <div className="ink-stroke" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 28 }}>
            {team.map((member, i) => (
              <div key={member.name} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div style={{
                  position: "relative",
                  borderRadius: 16,
                  overflow: "hidden",
                  marginBottom: 20,
                  paddingBottom: "120%",
                }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", transition: "transform 0.5s ease" }}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                  />
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    background: "linear-gradient(0deg, rgba(10,10,15,0.9) 0%, transparent 100%)",
                    padding: "20px 16px 16px",
                  }}>
                    <div style={{ fontSize: "0.6rem", color: "#C9A84C", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                      {member.speciality}
                    </div>
                  </div>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.25rem", color: "#FAF7F2", marginBottom: 4 }}>
                  {member.name}
                </h3>
                <p style={{ fontSize: "0.75rem", color: "#C9A84C", marginBottom: 10, letterSpacing: "0.05em" }}>
                  {member.role}
                </p>
                <p style={{ fontSize: "0.82rem", color: "rgba(250,247,242,0.5)", lineHeight: 1.6 }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 12 }}>
              The Mharkie Difference
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FAF7F2" }}>
              Why Choose Us
            </h2>
            <div className="ink-stroke" style={{ marginTop: 16 }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 28 }}>
            {values.map(({ Icon, title, desc }, i) => (
              <div key={title} className="reveal glass-card" style={{ padding: "clamp(20px, 4vw, 32px)", transitionDelay: `${i * 80}ms` }}>
                <div style={{
                  width: 52, height: 52,
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 20,
                }}>
                  <Icon size={20} color="#C9A84C" />
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.25rem", color: "#FAF7F2", marginBottom: 12 }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "rgba(250,247,242,0.5)", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "64px 24px", textAlign: "center", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
        <div className="reveal">
          <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.6rem, 4vw, 2rem)", color: "#FAF7F2", marginBottom: 20 }}>
            Ready to experience Mharkie?
          </h2>
          <Link to="/booking"><button className="btn-gold">Book Your Appointment</button></Link>
        </div>
      </section>
    </div>
  );
}