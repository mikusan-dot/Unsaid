import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./useMotion";

// Lets every dialog fade out. React removes it at once, so an inert copy plays the exit.
export function useDialogExit() {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root || prefersReducedMotion()) return;
    const mo = new MutationObserver((records) => records.forEach((r) => r.removedNodes.forEach((node) => {
      if (node.nodeType !== 1 || !node.matches(".backdrop")) return;
      const ghost = node.cloneNode(true);
      const from = node.querySelectorAll("input, textarea, select");
      ghost.querySelectorAll("input, textarea, select").forEach((f, i) => { f.value = from[i].value; });
      ghost.querySelectorAll("[id]").forEach((f) => f.removeAttribute("id"));
      ghost.classList.add("leaving");
      ghost.inert = true;
      ghost.setAttribute("aria-hidden", "true");
      document.body.appendChild(ghost);
      window.setTimeout(() => ghost.remove(), 240);
    })));
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);
}

// Keyboard support for the mobile drawer: focus moves in, Escape closes, focus returns.
export function useDrawerKeys(open, close) {
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 56rem)").matches) return;
    const nav = document.getElementById("side-nav");
    const toggle = document.querySelector(".mobile-menu");
    const frame = requestAnimationFrame(() => nav?.querySelector("button")?.focus());
    const onKey = (e) => { if (e.key === "Escape") { closeRef.current(); toggle?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(frame); document.removeEventListener("keydown", onKey); };
  }, [open]);
}
