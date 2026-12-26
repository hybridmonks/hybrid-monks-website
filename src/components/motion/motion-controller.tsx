"use client";

import { useEffect } from "react";
import { isMotionOff } from "./motion-state";

/**
 * Reveals [data-reveal] elements as they scroll into view, and pauses looping [data-live]
 * scenes while they are off screen. Content is visible by default, so nothing is lost
 * without JavaScript or with reduced motion.
 */
export function MotionController() {
  useEffect(() => {
    const live = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).dataset.live = e.isIntersecting ? "on" : "off";
    });
    document.querySelectorAll("[data-live]").forEach((el) => live.observe(el));

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.reveal = "in";
          reveal.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    if (!isMotionOff()) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.dataset.reveal = "wait";
        reveal.observe(el);
      });
    }
    return () => {
      live.disconnect();
      reveal.disconnect();
    };
  }, []);
  return null;
}
