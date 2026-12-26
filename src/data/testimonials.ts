export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Placeholder only. Demo entries are left out of production builds. */
  demo?: boolean;
};

/* Replace with real quotes from clients who have agreed to be named. */
const all: Testimonial[] = [
  { quote: "Sample quote. A client could describe the project they sent, and how the handover went.", name: "Client name", role: "Job title, Agency One", demo: true },
  { quote: "Sample quote. A client could explain what changed for their team once they had extra help.", name: "Client name", role: "Job title, Agency Two", demo: true },
  { quote: "Sample quote. A client could say what communication was like while the website was being built.", name: "Client name", role: "Job title, Agency Three", demo: true },
];

export const testimonials = all.filter((t) => !t.demo || process.env.NODE_ENV !== "production");
