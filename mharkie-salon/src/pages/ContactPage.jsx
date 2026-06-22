// ============================================================
// CONTACT PAGE — Complete contact page
// ============================================================
import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock, CheckCircle } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { SALON_PHONE, SALON_EMAIL, SALON_ADDRESS, SALON_WHATSAPP } from "../data/salonData";

export default function ContactPage() {
  useScrollReveal();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (key, val) => { setForm({ ...form, [key]: val }); setErrors({ ...errors, [key]: "" }); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject required";
    if (!form.message.trim()) e.message = "Message required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setSent(true);
  };

  return (
    <div style={{ background: "#0A0A0F", paddingTop: 80 }}>

      {/* Hero */}
      <section style={{
        padding: "80px 24px 100px",
        textAlign: "center",
        background: "linear-gradient(180deg, #1A0D1B 0%, #0A0A0F 100%)",
      }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
          Get In Touch
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FAF7F2", marginBottom: 16 }}>
          Contact Us
        </h1>
        <div className="ink-stroke" />
        <p style={{ fontSize: "1rem", color: "rgba(250,247,242,0.5)", maxWidth: 500, margin: "20px auto 0", lineHeight: 1.8 }}>
          We'd love to hear from you. Reach out via your preferred channel.
        </p>
      </section>

      <section style={{ padding: "60px 24px 100px" }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: "clamp(32px, 5vw, 56px)",
          alignItems: "start",
        }}>

          {/* Left: contact info */}
          <div>
            <div className="reveal">
              <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.6rem, 3vw, 2rem)", color: "#FAF7F2", marginBottom: 8 }}>
                Visit, Call, or Message
              </h2>
              <p style={{ fontSize: "0.88rem", color: "rgba(250,247,242,0.5)", lineHeight: 1.7, marginBottom: 36 }}>
                Our team responds to all enquiries within 2 hours during business hours.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                {
                  Icon: MapPin,
                  label: "Our Location",
                  value: SALON_ADDRESS,
                  sub: "Mon–Sat: 8:00 AM – 8:00 PM",
                  href: "#",
                },
                {
                  Icon: Phone,
                  label: "Phone",
                  value: SALON_PHONE,
                  sub: "Available during business hours",
                  href: `tel:${SALON_PHONE}`,
                },
                {
                  Icon: Mail,
                  label: "Email",
                  value: SALON_EMAIL,
                  sub: "Typically replies within 2 hours",
                  href: `mailto:${SALON_EMAIL}`,
                },
              ].map(({ Icon, label, value, sub, href }, i) => (
                <a key={label} href={href} className="reveal glass-card" style={{
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  padding: 20,
                  textDecoration: "none",
                  transitionDelay: `${i * 80}ms`,
                  transition: "border-color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")}
                >
                  <div style={{
                    width: 44, height: 44,
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon size={18} color="#C9A84C" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: "0.65rem", color: "#C9A84C", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>
                      {label}
                    </p>
                    <p style={{ fontSize: "0.9rem", color: "#FAF7F2", marginBottom: 2, wordBreak: "break-word" }}>{value}</p>
                    <p style={{ fontSize: "0.75rem", color: "rgba(250,247,242,0.4)" }}>{sub}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp button */}
            <div className="reveal" style={{ marginTop: 24 }}>
              <a href={SALON_WHATSAPP} target="_blank" rel="noopener noreferrer">
                <button style={{
                  width: "100%",
                  padding: "14px",
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 2,
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  transition: "all 0.3s ease",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <MessageCircle size={17} />
                  Chat on WhatsApp
                </button>
              </a>
            </div>

            {/* Hours */}
            <div className="reveal glass-card" style={{ marginTop: 24, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <Clock size={16} color="#C9A84C" />
                <span style={{ fontSize: "0.72rem", color: "#C9A84C", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  Business Hours
                </span>
              </div>
              {[
                ["Monday – Friday", "8:00 AM – 8:00 PM"],
                ["Saturday", "9:00 AM – 7:00 PM"],
                ["Sunday", "Closed"],
              ].map(([day, hours]) => (
                <div key={day} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  padding: "8px 0",
                  borderBottom: day !== "Sunday" ? "1px solid rgba(201,168,76,0.08)" : "none",
                }}>
                  <span style={{ fontSize: "0.83rem", color: "rgba(250,247,242,0.6)" }}>{day}</span>
                  <span style={{ fontSize: "0.83rem", color: hours === "Closed" ? "rgba(250,247,242,0.3)" : "#C9A84C", flexShrink: 0 }}>{hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="reveal glass-card" style={{ padding: "clamp(20px, 4vw, 36px)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <CheckCircle size={52} color="#C9A84C" style={{ marginBottom: 16 }} />
                <h3 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.8rem", color: "#FAF7F2", marginBottom: 12 }}>
                  Message Sent!
                </h3>
                <p style={{ fontSize: "0.88rem", color: "rgba(250,247,242,0.5)", lineHeight: 1.7 }}>
                  Thank you, {form.name}. We've received your message and will reply to{" "}
                  <span style={{ color: "#C9A84C" }}>{form.email}</span> within 2 hours.
                </p>
              </div>
            ) : (
              <>
                <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.4rem, 3vw, 1.6rem)", color: "#FAF7F2", marginBottom: 24 }}>
                  Send a Message
                </h2>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {/* Name + Email row — stacks on mobile */}
                  <div className="form-name-email-grid">
                    <div>
                      <label style={{ fontSize: "0.7rem", color: "rgba(250,247,242,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>Name</label>
                      <input type="text" className="form-field" placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} style={{ borderColor: errors.name ? "#e57373" : undefined }} />
                      {errors.name && <p style={{ fontSize: "0.7rem", color: "#e57373", marginTop: 3 }}>{errors.name}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: "0.7rem", color: "rgba(250,247,242,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>Email</label>
                      <input type="email" className="form-field" placeholder="you@email.com" value={form.email} onChange={(e) => update("email", e.target.value)} style={{ borderColor: errors.email ? "#e57373" : undefined }} />
                      {errors.email && <p style={{ fontSize: "0.7rem", color: "#e57373", marginTop: 3 }}>{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: "0.7rem", color: "rgba(250,247,242,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>Subject</label>
                    <input type="text" className="form-field" placeholder="How can we help?" value={form.subject} onChange={(e) => update("subject", e.target.value)} style={{ borderColor: errors.subject ? "#e57373" : undefined }} />
                    {errors.subject && <p style={{ fontSize: "0.7rem", color: "#e57373", marginTop: 3 }}>{errors.subject}</p>}
                  </div>
                  <div>
                    <label style={{ fontSize: "0.7rem", color: "rgba(250,247,242,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>Message</label>
                    <textarea className="form-field" rows={5} placeholder="Tell us about your enquiry..." value={form.message} onChange={(e) => update("message", e.target.value)} style={{ resize: "vertical", borderColor: errors.message ? "#e57373" : undefined }} />
                    {errors.message && <p style={{ fontSize: "0.7rem", color: "#e57373", marginTop: 3 }}>{errors.message}</p>}
                  </div>
                  <button type="submit" className="btn-gold" style={{ padding: "15px", marginTop: 4 }}>
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Responsive styles ─────────────────── */}
      <style>{`
        .form-name-email-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        @media (max-width: 480px) {
          .form-name-email-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}