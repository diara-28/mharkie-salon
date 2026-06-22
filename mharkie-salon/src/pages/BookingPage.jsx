// ============================================================
// BOOKING PAGE — Online appointment form
// ============================================================
import { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, CheckCircle } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { services } from "../data/salonData";

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM",
];

export default function BookingPage() {
  useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    service: "", date: "", time: "", notes: "",
  });

  const update = (key, val) => {
    setForm({ ...form, [key]: val });
    setErrors({ ...errors, [key]: "" });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone number required";
    if (!form.service) e.service = "Please select a service";
    if (!form.date) e.date = "Please pick a date";
    if (!form.time) e.time = "Please select a time";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setSubmitted(true);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div style={{ background: "#0A0A0F", paddingTop: 80 }}>

      {/* Hero */}
      <section style={{
        padding: "80px 24px 60px",
        textAlign: "center",
        background: "linear-gradient(180deg, #1A0D1B 0%, #0A0A0F 100%)",
      }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
          Reserve Your Experience
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FAF7F2", marginBottom: 16 }}>
          Book an Appointment
        </h1>
        <div className="ink-stroke" />
        <p style={{ fontSize: "1rem", color: "rgba(250,247,242,0.5)", maxWidth: 500, margin: "20px auto 0", lineHeight: 1.8 }}>
          Reserve your appointment online in minutes. We'll confirm within 2 hours.
        </p>
      </section>

      <section style={{ padding: "60px 24px 100px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>

          {submitted ? (
            /* Success state */
            <div className="glass-card reveal" style={{ padding: 56, textAlign: "center" }}>
              <div style={{
                width: 80, height: 80,
                background: "rgba(201,168,76,0.12)",
                border: "1px solid rgba(201,168,76,0.4)",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 24px",
              }}>
                <CheckCircle size={36} color="#C9A84C" />
              </div>
              <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "2rem", color: "#FAF7F2", marginBottom: 12 }}>
                Appointment Confirmed!
              </h2>
              <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.55)", lineHeight: 1.7, marginBottom: 8 }}>
                Thank you, <strong style={{ color: "#FAF7F2" }}>{form.name}</strong>. We've received your booking request for{" "}
                <strong style={{ color: "#C9A84C" }}>{form.service}</strong> on{" "}
                <strong style={{ color: "#FAF7F2" }}>{form.date}</strong> at{" "}
                <strong style={{ color: "#FAF7F2" }}>{form.time}</strong>.
              </p>
              <p style={{ fontSize: "0.85rem", color: "rgba(250,247,242,0.4)", marginBottom: 32 }}>
                A confirmation will be sent to <strong style={{ color: "#C9A84C" }}>{form.email}</strong> shortly.
              </p>
              <button className="btn-outline" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", service: "", date: "", time: "", notes: "" }); }}>
                Book Another Appointment
              </button>
            </div>
          ) : (
            /* Form */
            <div className="glass-card reveal" style={{ padding: "40px 36px" }}>
              <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.6rem", color: "#FAF7F2", marginBottom: 28, textAlign: "center" }}>
                Your Details
              </h2>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {/* Name & Email */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>
                      Full Name
                    </label>
                    <input type="text" className="form-field" placeholder="Ngozi Alabi" value={form.name} onChange={(e) => update("name", e.target.value)} style={{ borderColor: errors.name ? "#e57373" : undefined }} />
                    {errors.name && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>
                      Email
                    </label>
                    <input type="email" className="form-field" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} style={{ borderColor: errors.email ? "#e57373" : undefined }} />
                    {errors.email && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.email}</p>}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>
                    Phone Number
                  </label>
                  <input type="tel" className="form-field" placeholder="+234 800 000 0000" value={form.phone} onChange={(e) => update("phone", e.target.value)} style={{ borderColor: errors.phone ? "#e57373" : undefined }} />
                  {errors.phone && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.phone}</p>}
                </div>

                {/* Service */}
                <div>
                  <label style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>
                    Service
                  </label>
                  <select className="form-field" value={form.service} onChange={(e) => update("service", e.target.value)} style={{ borderColor: errors.service ? "#e57373" : undefined }}>
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>{s.title} — {s.price}</option>
                    ))}
                  </select>
                  {errors.service && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.service}</p>}
                </div>

                {/* Date & Time */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>
                      Date
                    </label>
                    <input
                      type="date"
                      className="form-field"
                      min={today}
                      value={form.date}
                      onChange={(e) => update("date", e.target.value)}
                      style={{
                        colorScheme: "dark",
                        borderColor: errors.date ? "#e57373" : undefined,
                      }}
                    />
                    {errors.date && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.date}</p>}
                  </div>
                  <div>
                    <label style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>
                      Preferred Time
                    </label>
                    <select className="form-field" value={form.time} onChange={(e) => update("time", e.target.value)} style={{ borderColor: errors.time ? "#e57373" : undefined }}>
                      <option value="">Select time...</option>
                      {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.time && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.time}</p>}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label style={{ fontSize: "0.72rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, display: "block" }}>
                    Additional Notes (optional)
                  </label>
                  <textarea
                    className="form-field"
                    rows={3}
                    placeholder="Any special requests, allergies, or style references..."
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    style={{ resize: "vertical" }}
                  />
                </div>

                <button type="submit" className="btn-gold" style={{ marginTop: 8, width: "100%", padding: "15px" }}>
                  Confirm Appointment
                </button>

                <p style={{ fontSize: "0.75rem", color: "rgba(250,247,242,0.3)", textAlign: "center" }}>
                  We'll confirm your booking within 2 hours via email and phone.
                </p>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
