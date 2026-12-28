import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./useMotion";

const SEEN = "unsaid-intro-seen";
// Decided once at load: home page, first visit this session, motion allowed.
const playIntro = (() => {
  try {
    if (window.location.pathname !== "/" || prefersReducedMotion() || sessionStorage.getItem(SEEN)) return false;
    sessionStorage.setItem(SEEN, "1");
  } catch { return false; }
  document.documentElement.classList.add("intro");
  return true;
})();

// Intro screen plus a quiet background with depth. Both are decorative and never block clicks.
export default function Ambience() {
  const [intro, setIntro] = useState(playIntro);
  const sky = useRef(null);
  useEffect(() => {
    if (!intro) return;
    const t = window.setTimeout(() => setIntro(false), 1600);
    return () => window.clearTimeout(t);
  }, [intro]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0, x = 0, y = 0;
    const paint = () => {
      frame = 0;
      sky.current?.style.setProperty("--px", x.toFixed(3));
      sky.current?.style.setProperty("--py", y.toFixed(3));
      sky.current?.style.setProperty("--sy", `${Math.min(window.scrollY, 1200)}px`);
    };
    const queue = () => { frame ||= window.requestAnimationFrame(paint); };
    // Cards marked .tile or .question lean very slightly toward a mouse pointer.
    let tilted = null;
    const level = () => { if (tilted) tilted.style.rotate = ""; tilted = null; };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX / window.innerWidth - 0.5; y = e.clientY / window.innerHeight - 0.5; queue();
      const el = e.target.closest?.(".tile, .question");
      if (el !== tilted) level();
      if (!el) return;
      tilted = el;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
      const max = el.classList.contains("tile") ? 5 : 1.5;
      el.style.rotate = `${(-dy).toFixed(3)} ${dx.toFixed(3)} 0 ${(Math.hypot(dx, dy) * max).toFixed(2)}deg`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    return () => { window.cancelAnimationFrame(frame); level(); window.removeEventListener("pointermove", move); window.removeEventListener("scroll", queue); };
  }, []);

  return <>
    <div className="sky" ref={sky} aria-hidden="true">
      <div className="layer far" /><div className="layer near">{Array.from({ length: 7 }, (_, i) => <i key={i} style={{ "--n": i }} />)}</div>
    </div>
    {intro && <div className="intro-screen" aria-hidden="true">
      <div className="intro-word">{[..."unsaid."].map((c, i) => <span key={i} style={{ "--i": i }}>{c}</span>)}</div>
      <p>Your thoughts deserve a voice.</p>
    </div>}
  </>;
}
