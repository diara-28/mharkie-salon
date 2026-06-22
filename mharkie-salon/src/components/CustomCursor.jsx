// ============================================================
// CUSTOM CURSOR — Gold dot + ring that follow mouse
// ============================================================
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;

    const onMove = (e) => { mx = e.clientX; my = e.clientY; };

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.left = mx - 6 + "px";
        dotRef.current.style.top = my - 6 + "px";
      }
      // Ring follows with smooth lag
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = rx - 18 + "px";
        ringRef.current.style.top = ry - 18 + "px";
      }
      requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMove);
    animate();
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  // Hide on mobile
  if (typeof window !== "undefined" && window.innerWidth < 768) return null;

  return (
    <>
      <div ref={dotRef} className="custom-cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
