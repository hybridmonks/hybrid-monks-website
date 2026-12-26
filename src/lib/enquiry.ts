import { z } from "zod";

export const serviceOptions = [
  "Web development",
  "Design",
  "SEO",
  "Paid advertising",
  "Social media",
  "AI solutions",
] as const;

export type ServiceOption = (typeof serviceOptions)[number];

export const supportOptions = [
  "A single project",
  "Ongoing support",
  "Dedicated capacity",
  "Not sure yet",
] as const;

export const timingOptions = ["As soon as possible", "Within a month", "In one to three months", "Just planning"] as const;

/** Which form was used. Sent with the enquiry so it can be routed. */
export const purposes = ["project", "quote", "partnership", "contact"] as const;
export type Purpose = (typeof purposes)[number];

const required = (message: string, max: number) =>
  z.string().trim().min(1, message).max(max, `Please keep this under ${max} characters.`);

const projectSchema = z.object({
  name: required("Enter your name.", 100),
  email: z
    .string()
    .trim()
    .max(200, "Please keep this under 200 characters.")
    .pipe(z.email("Enter a valid email, such as name@agency.com.")),
  company: required("Enter your agency or company name.", 150),
  website: z
    .string()
    .trim()
    .max(200, "Please keep this under 200 characters.")
    .refine(
      (v) => v === "" || /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v),
      "Enter a web address, such as agency.com.",
    ),
  country: required("Enter your country.", 80),
  services: z
    .array(z.enum(serviceOptions))
    .min(1, "Choose at least one service.")
    .max(serviceOptions.length),
  /** The specific menu item chosen, such as "Elementor". */
  topic: z.string().trim().max(100),
  support: z.enum(["", ...supportOptions]),
  timing: z.enum(["", ...timingOptions]),
  purpose: z.enum(purposes),
  details: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters).")
    .max(4000, "Please keep this under 4,000 characters."),
  /** Honeypot: people never see this field, so any value means a bot. */
  fax: z.string().max(200),
});

/** A general message does not need a service, company or country. */
const contactSchema = projectSchema.extend({
  company: z.string().trim().max(150, "Please keep this under 150 characters."),
  country: z.string().trim().max(80),
  services: z.array(z.enum(serviceOptions)).max(serviceOptions.length),
});

/** Shared by the form (client) and the API route (server). */
export const enquirySchema = (purpose: unknown) => (purpose === "contact" ? contactSchema : projectSchema);

export type Enquiry = z.infer<typeof projectSchema>;
