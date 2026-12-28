import { useEffect } from "react";
import { prefersReducedMotion } from "./useMotion";

// Cards already on screen glide to their new place instead of jumping when the list changes.
// Also marks a reaction for a moment when it has just been chosen.
export function useFeedMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let tops = new WeakMap();
    const measure = () => root.querySelectorAll(".post").forEach((el) => tops.set(el, el.offsetTop));
    measure();
    const mo = new MutationObserver((records) => {
      let moved = false;
      for (const r of records) {
        if (r.type === "childList") moved = true;
        else if (r.oldValue === "false" && r.target.getAttribute("aria-pressed") === "true" && r.target.matches(".react")) {
          const el = r.target;
          el.dataset.burst = "";
          window.setTimeout(() => delete el.dataset.burst, 900);
        }
      }
      if (!moved) return;
      root.querySelectorAll(".post").forEach((el) => {
        const before = tops.get(el), delta = before === undefined ? 0 : before - el.offsetTop;
        if (delta && Math.abs(delta) < window.innerHeight) el.animate?.([{ translate: `0 ${delta}px` }, { translate: "0 0" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" });
      });
      measure();
    });
    mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-pressed"], attributeOldValue: true });
    window.addEventListener("resize", measure);
    return () => { mo.disconnect(); window.removeEventListener("resize", measure); };
  }, [rootRef]);
}
