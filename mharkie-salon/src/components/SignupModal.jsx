// ============================================================
// SIGNUP MODAL — Glassmorphism with smooth animations
// Auto-appears after 30 seconds
// ============================================================
import { useState, useEffect } from "react";
import { X, Eye, EyeOff, Sparkles } from "lucide-react";

export default function SignupModal({ open, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) setTimeout(() => setVisible(true), 10);
    else setVisible(false);
  }, [open]);

  if (!open) return null;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (form.password.length < 8) e.password = "At least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSuccess(true);
    setTimeout(onClose, 2200);
  };

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed", inset: 0, zIndex: 900,
        background: "rgba(10,10,15,0.85)",
        backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20,
        opacity: visible ? 1 : 0,
        transition: "opacity 0.4s ease",
      }}
    >
      <div style={{
        width: "100%", maxWidth: 460,
        background: "rgba(26,26,36,0.8)",
        backdropFilter: "blur(40px)",
        border: "1px solid rgba(201,168,76,0.25)",
        borderRadius: 20,
        padding: 40,
        position: "relative",
        transform: visible ? "scale(1) translateY(0)" : "scale(0.95) translateY(20px)",
        transition: "all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.1) inset",
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16,
          background: "rgba(250,247,242,0.06)", border: "none",
          borderRadius: "50%", width: 32, height: 32,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "rgba(250,247,242,0.5)", cursor: "pointer",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,168,76,0.15)"; e.currentTarget.style.color = "#C9A84C"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(250,247,242,0.06)"; e.currentTarget.style.color = "rgba(250,247,242,0.5)"; }}
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
            <Sparkles size={18} color="#C9A84C" />
            <span style={{ fontSize: "0.65rem", color: "#C9A84C", letterSpacing: "0.25em", textTransform: "uppercase" }}>
              Exclusive Offer
            </span>
            <Sparkles size={18} color="#C9A84C" />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "2rem", color: "#FAF7F2", fontWeight: 600, marginBottom: 8 }}>
            Join Mharkie Salon Today
          </h2>
          <p style={{ fontSize: "0.85rem", color: "rgba(250,247,242,0.5)", lineHeight: 1.6 }}>
            Create your account and enjoy{" "}
            <span style={{ color: "#C9A84C", fontWeight: 600 }}>20% off</span> your first appointment.
          </p>
        </div>

        {success ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{
              width: 64, height: 64,
              background: "rgba(201,168,76,0.15)",
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
              fontSize: "1.8rem",
            }}>✨</div>
            <h3 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.5rem", color: "#C9A84C", marginBottom: 8 }}>
              Welcome to Lumière!
            </h3>
            <p style={{ fontSize: "0.85rem", color: "rgba(250,247,242,0.5)" }}>
              Your 20% discount code: <strong style={{ color: "#C9A84C" }}>LUMIERE20</strong>
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Google button */}
            <button style={{
              width: "100%", padding: "12px",
              background: "rgba(250,247,242,0.06)",
              border: "1px solid rgba(250,247,242,0.12)",
              borderRadius: 8,
              color: "#FAF7F2",
              fontSize: "0.85rem",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              transition: "all 0.3s",
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(250,247,242,0.1)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(250,247,242,0.06)"}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: "rgba(250,247,242,0.1)" }} />
              <span style={{ fontSize: "0.75rem", color: "rgba(250,247,242,0.3)" }}>or</span>
              <div style={{ flex: 1, height: 1, background: "rgba(250,247,242,0.1)" }} />
            </div>

            {/* Fields */}
            {[
              { key: "name", placeholder: "Full Name", type: "text" },
              { key: "email", placeholder: "Email Address", type: "email" },
            ].map(({ key, placeholder, type }) => (
              <div key={key}>
                <input
                  type={type}
                  placeholder={placeholder}
                  className="form-field"
                  value={form[key]}
                  onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: "" }); }}
                  style={{ borderColor: errors[key] ? "#e57373" : undefined }}
                />
                {errors[key] && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors[key]}</p>}
              </div>
            ))}

            {/* Password */}
            <div style={{ position: "relative" }}>
              <input
                type={showPwd ? "text" : "password"}
                placeholder="Password (min. 8 chars)"
                className="form-field"
                value={form.password}
                onChange={(e) => { setForm({ ...form, password: e.target.value }); setErrors({ ...errors, password: "" }); }}
                style={{ borderColor: errors.password ? "#e57373" : undefined }}
              />
              <button onClick={() => setShowPwd(!showPwd)} style={{
                position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", color: "rgba(250,247,242,0.4)", cursor: "pointer",
              }}>
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              {errors.password && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.password}</p>}
            </div>

            <div>
              <input
                type="password"
                placeholder="Confirm Password"
                className="form-field"
                value={form.confirm}
                onChange={(e) => { setForm({ ...form, confirm: e.target.value }); setErrors({ ...errors, confirm: "" }); }}
                style={{ borderColor: errors.confirm ? "#e57373" : undefined }}
              />
              {errors.confirm && <p style={{ fontSize: "0.72rem", color: "#e57373", marginTop: 4 }}>{errors.confirm}</p>}
            </div>

            <button className="btn-gold" style={{ width: "100%", marginTop: 4 }} onClick={handleSubmit}>
              Create My Account
            </button>

            <p style={{ fontSize: "0.75rem", color: "rgba(250,247,242,0.3)", textAlign: "center" }}>
              Already have an account?{" "}
              <span style={{ color: "#C9A84C", cursor: "pointer" }}>Sign in</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
