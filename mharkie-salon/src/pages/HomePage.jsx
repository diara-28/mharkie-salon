// ============================================================
// HOME PAGE — The signature showpiece with particle canvas
// ============================================================
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Star, Play } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { services, testimonials, stats, galleryImages } from "../data/salonData";
import heroVideo from "../assets/videos/salon2.mp4";
import pinky1 from "../assets/images/pinky1-removebg-preview.png";
import curly from "../assets/images/curly.jpeg";

// ── Gold Particle Canvas ──────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = canvas.offsetWidth;
    let H = canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.4,
      dy: -(Math.random() * 0.5 + 0.2),
      alpha: Math.random() * 0.6 + 0.2,
    }));

    let raf;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.y < 0) { p.y = H; p.x = Math.random() * W; }
        if (p.x < 0 || p.x > W) p.dx *= -1;
      });
      raf = requestAnimationFrame(draw);
    }
    draw();

    const onResize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={canvasRef} id="particle-canvas" />;
}

// ── Section Header ────────────────────────────────────────
function SectionHeader({ eyebrow, title, subtitle, light }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A84C", marginBottom: 12 }}>
        {eyebrow}
      </p>
      <h2 style={{
        fontFamily: "'Cormorant Garant', serif",
        fontSize: "clamp(2rem, 4vw, 3rem)",
        fontWeight: 600,
        color: "#FAF7F2",
        lineHeight: 1.2,
        marginBottom: 16,
      }}>
        {title}
      </h2>
      <div className="ink-stroke" />
      {subtitle && (
        <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.5)", marginTop: 16, maxWidth: 540, margin: "16px auto 0" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  useScrollReveal();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ background: "#0A0A0F" }}>

      {/* ══════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════ */}
      <section style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}>
        {/* Video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(105deg, rgba(10,10,15,0.8) 50%, rgba(45,27,46,0.8) 100%)",
        }} />

        {/* Particles */}
        <ParticleCanvas />

        {/* Hero content — fully centered */}
        <div style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          padding: "120px 24px 80px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}>
          <div style={{
            maxWidth: 640,
            width: "100%",
            textAlign: "center",
          }}>
            <h1 style={{
              fontFamily: "'Cormorant Garant', serif",
              fontSize: "clamp(2.6rem, 8vw, 5.5rem)",
              fontWeight: 600,
              lineHeight: 1.08,
              color: "#FAF7F2",
              marginBottom: 8,
            }}>
              Where Beauty
              <br />
              <em style={{ fontStyle: "italic", color: "#C9A84C" }}>Meets</em>
              {" "}Artistry
            </h1>

            <div style={{
              width: 60,
              height: 2,
              background: "linear-gradient(90deg, #C9A84C, transparent)",
              margin: "20px auto",
            }} />

            <p style={{
              fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
              color: "rgba(250,247,242,0.65)",
              lineHeight: 1.7,
              marginBottom: 36,
              maxWidth: 480,
              marginLeft: "auto",
              marginRight: "auto",
            }}>
              A sanctuary of luxury beauty. Six expert services, twelve master artists, one unforgettable experience.
            </p>

            <div style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              justifyContent: "center",
            }}>
              <Link to="/booking">
                <button className="btn-gold" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  Book Appointment <ArrowRight size={14} />
                </button>
              </Link>
              <Link to="/services">
                <button className="btn-outline">
                  Explore Services
                </button>
              </Link>
            </div>

            {/* Mini stats */}
            <div style={{
              display: "flex",
              gap: "clamp(16px, 5vw, 32px)",
              marginTop: 48,
              flexWrap: "wrap",
              justifyContent: "center",
            }}>
              {stats.map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.4rem, 4vw, 1.8rem)", color: "#C9A84C", fontWeight: 600 }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "rgba(250,247,242,0.4)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          animation: "float 2.5s ease-in-out infinite",
        }}>
          <span style={{ fontSize: "0.6rem", color: "rgba(201,168,76,0.5)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
          <ChevronDown size={16} color="rgba(201,168,76,0.5)" />
        </div>
      </section>

      {/* ══════════════════════════════════════════
    SERVICES PREVIEW
══════════════════════════════════════════ */}
<section style={{ padding: "100px 24px", maxWidth: 1280, margin: "0 auto" }}>
  <div className="reveal">
    <SectionHeader
      eyebrow="What We Offer"
      title="Our Signature Services"
      subtitle="From hair to nails, We deliver every service with care and perfection."
    />
  </div>

  <div className="services-grid">
    {services.map((s, i) => (
      <div
        key={s.id}
        className="reveal glass-card"
        style={{
          overflow: "hidden",
          cursor: "pointer",
          transitionDelay: `${i * 80}ms`,
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.transition = "all 0.3s ease"; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; e.currentTarget.style.transform = "translateY(0)"; }}
      >
        <div style={{ height: 200, overflow: "hidden" }}>
          <img
            src={s.image}
            alt={s.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          />
        </div>
        <div style={{ padding: "20px 22px" }}>
          <p style={{ fontSize: "0.6rem", color: "#C9A84C", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>
            {s.category}
          </p>
          <h3 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.35rem", color: "#FAF7F2", marginBottom: 8 }}>
            {s.title}
          </h3>
          <p style={{ fontSize: "0.82rem", color: "rgba(250,247,242,0.5)", lineHeight: 1.6, marginBottom: 16 }}>
            {s.description.slice(0, 100)}…
          </p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#C9A84C", fontFamily: "'Cormorant Garant', serif", fontSize: "1.1rem", fontWeight: 600 }}>
              {s.price}
            </span>
            <Link to="/services">
              <span style={{ fontSize: "0.72rem", color: "#C9A84C", display: "flex", alignItems: "center", gap: 4, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                View <ArrowRight size={12} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    ))}
  </div>

  <style>{`
    .services-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
    @media (max-width: 900px) {
      .services-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 560px) {
      .services-grid {
        grid-template-columns: 1fr;
      }
    }
  `}</style>
</section>

      {/* ══════════════════════════════════════════
          ABOUT BAND
      ══════════════════════════════════════════ */}
      <section style={{
        background: "linear-gradient(135deg, #2D1B2E 0%, #1A1A24 100%)",
        padding: "100px 24px",
      }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
          gap: "clamp(40px, 8vw, 100px)",
          alignItems: "center",
        }}>
          <div className="reveal-left">
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
              Our Story
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "#FAF7F2", lineHeight: 1.2, marginBottom: 20 }}>
              Born from a Passion<br />
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>for Extraordinary Beauty</em>
            </h2>
            <div style={{ width: 50, height: 1, background: "#C9A84C", marginBottom: 20 }} />
            <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8, marginBottom: 20 }}>
              Founded in 2019, Mharkie was built on the belief that every client deserves a transformative, bespoke beauty experience. From a single studio in GRA, we've grown into Delta most celebrated luxury salon.
            </p>
            <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8, marginBottom: 32 }}>
              Our twelve artisans bring decades of combined training — from Lagos to London to Paris — to every appointment. We don't just style hair or paint nails. We craft confidence.
            </p>
            <Link to="/about">
              <button className="btn-outline">Discover Our Story</button>
            </Link>
          </div>
          <div className="reveal-right" style={{ position: "relative" }}>
            <div style={{
              width: "100%",
              paddingBottom: "100%",
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
            }}>
              <img
                src={pinky1}
                alt="Salon interior"
                style={{ position: "absolute", inset: 0, width: "70%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute", bottom: 20, left: 20,
                background: "rgba(10,10,15,0.85)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: 12,
                padding: "14px 20px",
              }}>
                <div style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1.4rem", color: "#C9A84C" }}>6 Years</div>
                <div style={{ fontSize: "0.7rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          GALLERY PREVIEW
      ══════════════════════════════════════════ */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="reveal">
            <SectionHeader
              eyebrow="Our Work"
              title="A Glimpse of Mharkie"
              subtitle="Each photograph is a story — of transformation, artistry, and the magic of a great salon day."
            />
          </div>

          {/* Desktop: bento grid. Mobile: simple 2-col grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "auto auto",
            gap: 12,
          }} className="gallery-grid">
            {galleryImages.slice(0, 6).map((img, i) => (
              <div
                key={img.id}
                className="reveal"
                style={{
                  gridColumn: i === 0 ? "1 / 3" : i === 3 ? "3 / 5" : "auto",
                  gridRow: i === 0 || i === 3 ? "span 2" : "span 1",
                  borderRadius: 12,
                  overflow: "hidden",
                  position: "relative",
                  transitionDelay: `${i * 60}ms`,
                  minHeight: 200,
                }}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease", display: "block" }}
                  onMouseEnter={(e) => { e.target.style.transform = "scale(1.06)"; }}
                  onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(0deg, rgba(10,10,15,0.8) 0%, transparent 60%)",
                  opacity: 0, transition: "opacity 0.3s",
                  display: "flex", alignItems: "flex-end", padding: 14,
                }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                >
                  <div>
                    <p style={{ fontSize: "0.6rem", color: "#C9A84C", letterSpacing: "0.15em", textTransform: "uppercase" }}>{img.category}</p>
                    <p style={{ fontSize: "0.85rem", color: "#FAF7F2", fontFamily: "'Cormorant Garant', serif" }}>{img.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link to="/gallery"><button className="btn-outline">View Full Gallery</button></Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section style={{
        background: "linear-gradient(180deg, #0A0A0F 0%, #1A0D1B 50%, #0A0A0F 100%)",
        padding: "100px 24px",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="reveal">
            <SectionHeader eyebrow="Client Love" title="Words From Our Guests" />
          </div>

          <div className="reveal" style={{ maxWidth: 700, margin: "0 auto 48px", textAlign: "center" }}>
            <div style={{ fontSize: "4rem", color: "rgba(201,168,76,0.2)", fontFamily: "Georgia, serif", lineHeight: 1, marginBottom: 16 }}>
              "
            </div>
            <p style={{
              fontFamily: "'Cormorant Garant', serif",
              fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
              color: "rgba(250,247,242,0.85)",
              lineHeight: 1.7,
              fontStyle: "italic",
              marginBottom: 24,
              transition: "all 0.4s ease",
            }}>
              {testimonials[activeTestimonial].text}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
              <img
                src={testimonials[activeTestimonial].image}
                alt={testimonials[activeTestimonial].name}
                style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(201,168,76,0.4)" }}
              />
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "0.85rem", color: "#FAF7F2", fontWeight: 500 }}>
                  {testimonials[activeTestimonial].name}
                </div>
                <div style={{ fontSize: "0.72rem", color: "#C9A84C" }}>
                  {testimonials[activeTestimonial].service}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                style={{
                  width: i === activeTestimonial ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === activeTestimonial ? "#C9A84C" : "rgba(201,168,76,0.2)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA SECTION
      ══════════════════════════════════════════ */}
      <section style={{
        padding: "80px 24px",
        background: "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 100%)",
        borderTop: "1px solid rgba(201,168,76,0.1)",
        borderBottom: "1px solid rgba(201,168,76,0.1)",
      }}>
        <div className="reveal" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
            Reserve Your Day
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FAF7F2", marginBottom: 20 }}>
            Your Transformation<br />Awaits
          </h2>
          <p style={{ fontSize: "0.9rem", color: "rgba(250,247,242,0.5)", marginBottom: 32, lineHeight: 1.7 }}>
            Book your appointment today and step into a world where beauty is elevated to art. Complimentary consultation included with every visit.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/booking"><button className="btn-gold">Book Your Appointment</button></Link>
            <Link to="/contact"><button className="btn-outline">Get in Touch</button></Link>
          </div>
        </div>
      </section>

      {/* ── Responsive styles ─────────────────── */}
      <style>{`
        @media (max-width: 600px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            grid-template-rows: auto !important;
          }
          .gallery-grid > div {
            grid-column: auto !important;
            grid-row: auto !important;
            min-height: 160px !important;
          }
        }
      `}</style>
    </div>
  );
}