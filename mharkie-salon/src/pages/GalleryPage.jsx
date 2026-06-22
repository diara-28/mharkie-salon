// ============================================================
// GALLERY PAGE — Masonry grid with lightbox preview
// ============================================================
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { galleryImages } from "../data/salonData";

const categories = ["All", "Hair", "Braids", "Makeup", "Nails", "Treatment"];

export default function GalleryPage() {
  useScrollReveal();
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null); // index

  const filtered = filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter);
  const current = lightbox !== null ? filtered[lightbox] : null;

  const openLightbox = (i) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((lightbox - 1 + filtered.length) % filtered.length);
  const next = () => setLightbox((lightbox + 1) % filtered.length);

  return (
    <div style={{ background: "#0A0A0F", paddingTop: 80 }}>

      {/* Hero */}
      <section style={{
        padding: "80px 24px 60px",
        textAlign: "center",
        background: "linear-gradient(180deg, #1A0D1B 0%, #0A0A0F 100%)",
      }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: 16 }}>
          Portfolio
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FAF7F2", marginBottom: 16 }}>
          Our Gallery
        </h1>
        <div className="ink-stroke" />
        <p style={{ fontSize: "1rem", color: "rgba(250,247,242,0.5)", maxWidth: 500, margin: "20px auto 0", lineHeight: 1.8 }}>
          A living archive of transformations — proof of what passion and skill can create.
        </p>
      </section>

      {/* Filters */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, padding: "32px 24px", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button key={cat} onClick={() => setFilter(cat)} style={{
            padding: "8px 22px",
            borderRadius: 2,
            border: "1px solid",
            borderColor: filter === cat ? "#C9A84C" : "rgba(201,168,76,0.2)",
            background: filter === cat ? "rgba(201,168,76,0.12)" : "transparent",
            color: filter === cat ? "#C9A84C" : "rgba(250,247,242,0.5)",
            fontSize: "0.72rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontFamily: "'DM Sans', sans-serif",
          }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <section style={{ padding: "0 24px 100px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="masonry-grid">
            {filtered.map((img, i) => (
              <div
                key={img.id}
                className="masonry-item reveal"
                onClick={() => openLightbox(i)}
                style={{
                  cursor: "pointer",
                  transitionDelay: `${i * 40}ms`,
                  position: "relative",
                  borderRadius: 8,
                  overflow: "hidden",
                  marginBottom: 16,
                }}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  style={{ width: "100%", display: "block", transition: "transform 0.5s ease" }}
                  onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                />
                {/* Hover overlay */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "rgba(10,10,15,0.7)",
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 8,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
                >
                  <ZoomIn size={28} color="#C9A84C" />
                  <p style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1rem", color: "#FAF7F2" }}>{img.title}</p>
                  <p style={{ fontSize: "0.65rem", color: "#C9A84C", letterSpacing: "0.15em", textTransform: "uppercase" }}>{img.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button onClick={(e) => { e.stopPropagation(); closeLightbox(); }} style={{
            position: "absolute", top: 24, right: 24,
            background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "50%", width: 44, height: 44,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#FAF7F2", cursor: "pointer",
          }}>
            <X size={20} />
          </button>

          <button onClick={(e) => { e.stopPropagation(); prev(); }} style={{
            position: "absolute", left: 24, top: "50%", transform: "translateY(-50%)",
            background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "50%", width: 48, height: 48,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#FAF7F2", cursor: "pointer",
          }}>
            <ChevronLeft size={22} />
          </button>

          <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: "85vw", maxHeight: "85vh", position: "relative" }}>
            <img
              src={current.src}
              alt={current.title}
              style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: 8, display: "block" }}
            />
            <div style={{
              position: "absolute", bottom: -44, left: 0, right: 0, textAlign: "center",
            }}>
              <span style={{ fontFamily: "'Cormorant Garant', serif", fontSize: "1rem", color: "#FAF7F2" }}>{current.title}</span>
              <span style={{ color: "rgba(250,247,242,0.4)", margin: "0 10px" }}>·</span>
              <span style={{ fontSize: "0.72rem", color: "#C9A84C", letterSpacing: "0.15em", textTransform: "uppercase" }}>{current.category}</span>
            </div>
          </div>

          <button onClick={(e) => { e.stopPropagation(); next(); }} style={{
            position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)",
            background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "50%", width: 48, height: 48,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#FAF7F2", cursor: "pointer",
          }}>
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
