"use client";

import { useSyncExternalStore } from "react";

/* Motion is off when the visitor's system asks for reduced motion or they press the pause control. */
const EVENT = "motion:change";
const query = "(prefers-reduced-motion: reduce)";

export const isMotionOff = () =>
  document.documentElement.dataset.motion === "off" || window.matchMedia(query).matches;

export function setMotionPaused(paused: boolean) {
  document.documentElement.dataset.motion = paused ? "off" : "on";
  window.dispatchEvent(new Event(EVENT));
}

export function onMotionChange(callback: () => void) {
  const media = window.matchMedia(query);
  window.addEventListener(EVENT, callback);
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    media.removeEventListener("change", callback);
  };
}

export const useMotionOff = () => useSyncExternalStore(onMotionChange, isMotionOff, () => false);
