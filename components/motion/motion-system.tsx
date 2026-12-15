"use client";

import { useEffect } from "react";

export function MotionSystem() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let context: { revert: () => void } | undefined;
    let cancelled = false;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 22 }, {
            autoAlpha: 1, y: 0, duration: 0.62, ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
          gsap.fromTo(group.children, { autoAlpha: 0, y: 16 }, {
            autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.075, ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((image) => {
          gsap.fromTo(image, { clipPath: "inset(8% 8% 8% 8%)", scale: 1.04 }, {
            clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.9, ease: "power2.inOut",
            scrollTrigger: { trigger: image, start: "top 86%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-process-line]").forEach((line) => {
          gsap.fromTo(line, { scaleX: 0, transformOrigin: "left center" }, {
            scaleX: 1, duration: 1.1, ease: "power2.inOut",
            scrollTrigger: { trigger: line, start: "top 80%", once: true },
          });
        });
      });
      ScrollTrigger.refresh();
    })().catch(() => undefined);
    return () => { cancelled = true; context?.revert(); };
  }, []);
  return null;
}
