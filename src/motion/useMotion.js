import { useEffect, useLayoutEffect, useRef } from "react";

// Motion that needs JavaScript. Everything animates the DOM directly, so it causes no React re-renders.
const REVEAL = ".post, .tile, .past-list li, .question, .comment, .feed-end";
const EASE = "cubic-bezier(.2,.7,.2,1)";

export const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
export const scrollToTop = () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });

// Fades the new view in when the route changes. Uses the Web Animations API, so pages are never remounted.
export function usePageTransition(routeKey) {
  const ref = useRef(null);
  const previous = useRef(routeKey);
  useLayoutEffect(() => {
    if (previous.current === routeKey) return;
    previous.current = routeKey;
    if (prefersReducedMotion()) return;
    ref.current?.animate?.(
      [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
      { duration: 320, easing: EASE },
    );
  }, [routeKey]);
  return ref;
}

// Reveals cards as they scroll into view (including ones loaded later), and
// gives a small pulse to a toggle button at the moment it becomes pressed.
export function useAmbientMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.IntersectionObserver || !window.MutationObserver || prefersReducedMotion()) return;

    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 60}ms`);
        e.target.dataset.reveal = "in";
        io.unobserve(e.target);
      });
    });
    const watch = (el) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.dataset.reveal = "pending";
      io.observe(el);
    };
    const scan = (node) => {
      if (node.nodeType !== 1) return;
      if (node.matches(REVEAL)) watch(node);
      node.querySelectorAll(REVEAL).forEach(watch);
    };
    scan(root);

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === "childList") r.addedNodes.forEach(scan);
        else if (r.oldValue === "false" && r.target.getAttribute("aria-pressed") === "true" && r.target.matches(".react, .act, .chip")) {
          r.target.animate?.([{ transform: "scale(1)" }, { transform: "scale(1.07)" }, { transform: "scale(1)" }], { duration: 260, easing: EASE });
        }
      }
    });
    mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-pressed"], attributeOldValue: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.querySelectorAll("[data-reveal]").forEach((el) => delete el.dataset.reveal);
    };
  }, [rootRef]);
}
