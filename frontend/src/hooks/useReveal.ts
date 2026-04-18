import { useEffect, useRef } from "react";

/**
 * Adds .in-view to any .reveal element when scrolled into view.
 * Uses IntersectionObserver, no animation libs.
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const rootRef = useRef<T | null>(null);

  useEffect(() => {
    const root = rootRef.current ?? document;
    const els = (root as HTMLElement | Document).querySelectorAll<HTMLElement>(".reveal");
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return rootRef;
}
