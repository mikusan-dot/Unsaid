import { useEffect, useLayoutEffect, useRef } from "react";

// Motion that needs JavaScript. Everything animates the DOM directly, so it causes no React re-renders.
const REVEAL = ".post, .tile, .past-list li, .question, .write-prompt, .feed-head, .footer, .comment, .feed-end";
const EASE = "cubic-bezier(.2,.7,.2,1)";

export const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
export const scrollToTop = () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });

// Fades the new view in when the route changes. Uses the Web Animations API, so pages are never remounted.
export function usePageTransition(routeKey) {
  const ref = useRef(null);
  const previous = useRef(routeKey);
  useLayoutEffect(() => {
    if (previous.current === routeKey) return;
    const deep = (k) => /^post\/|^(feature|account)\/[^/]+\/(?!null)/.test(k);
    const x = deep(routeKey) ? 18 : deep(previous.current) ? -18 : 0;
    previous.current = routeKey;
    if (prefersReducedMotion()) return;
    ref.current?.animate?.(
      [{ opacity: 0, transform: x ? `translateX(${x}px)` : "translateY(10px)" }, { opacity: 1, transform: "none" }],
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
        if (r.type === "characterData") {
          const count = r.target.parentElement;
          if (count?.matches(".count")) count.animate?.([{ opacity: 0, transform: "translateY(60%)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: EASE });
        } else if (r.type === "childList") r.addedNodes.forEach(scan);
        else if (r.oldValue === "false" && r.target.getAttribute("aria-pressed") === "true" && r.target.matches(".react, .act, .chip")) {
          (r.target.querySelector("svg") || r.target).animate?.([{ scale: "1" }, { scale: "1.25" }, { scale: "1" }], { duration: 320, easing: EASE });
        }
      }
    });
    mo.observe(root, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["aria-pressed"], attributeOldValue: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.querySelectorAll("[data-reveal]").forEach((el) => delete el.dataset.reveal);
    };
  }, [rootRef]);
}
