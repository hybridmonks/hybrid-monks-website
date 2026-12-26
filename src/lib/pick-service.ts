import type { ServiceOption } from "./enquiry";

const EVENT = "enquiry:service";
export type ServicePick = { service: ServiceOption; topic?: string };

/**
 * Tells the enquiry form which service (and, from the menu, which specific item) was chosen.
 * If the form is not on this page, or the visitor is leaving for another one, the choice is
 * kept for when the next form loads.
 */
export function pickService(pick: ServicePick, leaving = false) {
  const unheard = leaving || window.dispatchEvent(new CustomEvent<ServicePick>(EVENT, { detail: pick, cancelable: true }));
  if (!unheard) return;
  try {
    sessionStorage.setItem(EVENT, JSON.stringify(pick));
  } catch {
    // Storage is blocked: the form still opens, just without the service filled in.
  }
}

export function onServicePicked(callback: (pick: ServicePick) => void) {
  try {
    const saved = sessionStorage.getItem(EVENT);
    sessionStorage.removeItem(EVENT);
    if (saved) callback(JSON.parse(saved) as ServicePick);
  } catch {
    // Nothing usable was saved.
  }
  const listener = (e: Event) => {
    e.preventDefault();
    callback((e as CustomEvent<ServicePick>).detail);
  };
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
