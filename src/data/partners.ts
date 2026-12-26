export type Partner = {
  name: string;
  /** File in public/brand/partners/. SVG, or a transparent PNG/WebP, works best. */
  logo: string;
  /** Placeholder only. Demo entries are left out of production builds. */
  demo?: boolean;
};

/* Replace these with real agencies that have agreed to be named publicly. */
const all: Partner[] = [
  { name: "Agency One", logo: "demo-one.svg", demo: true },
  { name: "Agency Two", logo: "demo-two.svg", demo: true },
  { name: "Agency Three", logo: "demo-three.svg", demo: true },
  { name: "Agency Four", logo: "demo-four.svg", demo: true },
  { name: "Agency Five", logo: "demo-five.svg", demo: true },
  { name: "Agency Six", logo: "demo-six.svg", demo: true },
  { name: "Agency Seven", logo: "demo-seven.svg", demo: true },
  { name: "Agency Eight", logo: "demo-eight.svg", demo: true },
];

export const partners = all.filter((p) => !p.demo || process.env.NODE_ENV !== "production");
