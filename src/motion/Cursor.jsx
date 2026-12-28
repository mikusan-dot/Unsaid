import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./useMotion";

const CLICKABLE = "a, button:not(:disabled), select, summary, label, [role=button], input[type=checkbox], input[type=radio]";
const TYPING = "textarea, input:not([type=checkbox]):not([type=radio])";
const MAGNETIC = ".topbar .btn.primary, .question .btn, .dialog-foot .btn.primary:not(:disabled), .page-actions .btn.primary";

// A soft glow and ring that accompany the normal cursor (which stays visible), magnetic
// buttons and a light that follows the pointer across a thought. Mouse only.
export default function Cursor() {
  const [on] = useState(() => !prefersReducedMotion() && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches);
  const ref = useRef(null);
  useEffect(() => {
    if (!on) return;
    const el = ref.current;
    let frame = 0, x = 0, y = 0, gx = 0, gy = 0, target = null, magnet = null;
    const release = () => { if (magnet) magnet.style.translate = ""; magnet = null; };
    const tick = () => {
      gx += (x - gx) * 0.18; gy += (y - gy) * 0.18;
      el.style.setProperty("--x", `${gx}px`); el.style.setProperty("--y", `${gy}px`);
      // the loop stops as soon as the glow has caught up, so an idle page does no work
      frame = Math.abs(x - gx) + Math.abs(y - gy) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY; target = e.target;
      el.dataset.state = target.closest?.(TYPING) ? "text" : target.closest?.(CLICKABLE) ? "link" : "idle";
      const m = target.closest?.(MAGNETIC);
      if (m !== magnet) release();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        m.style.translate = `${((x - r.left - r.width / 2) * 0.12).toFixed(1)}px ${((y - r.top - r.height / 2) * 0.2).toFixed(1)}px`;
      }
      const post = target.closest?.(".post");
      if (post) {
        const r = post.getBoundingClientRect();
        post.style.setProperty("--mx", `${x - r.left}px`); post.style.setProperty("--my", `${y - r.top}px`);
      }
      frame ||= requestAnimationFrame(tick);
    };
    const hide = () => { el.dataset.state = "off"; release(); };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => { cancelAnimationFrame(frame); release(); window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", hide); };
  }, [on]);
  return on ? <div className="cursor" ref={ref} data-state="off" aria-hidden="true"><i /><b /></div> : null;
}
