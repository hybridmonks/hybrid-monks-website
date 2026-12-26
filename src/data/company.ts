/**
 * Company facts used on the Contact, Privacy and Terms pages. Fill these in once confirmed.
 * Empty values are left out of the Contact page, and keep the legal pages out of production.
 */
export const company = {
  /** Public contact details. */
  email: "",
  phone: "",
  whatsapp: "",
  hours: "",
  /** Used by the legal pages. */
  legalName: "",
  address: "",
  governingLaw: "",
  hostingProvider: "",
  enquiryTool: "",
  enquiryRetention: "",
  legalUpdated: "",
};

export type CompanyField = keyof typeof company;

export const fieldLabels: Record<CompanyField, string> = {
  email: "contact email",
  phone: "phone number",
  whatsapp: "WhatsApp number",
  hours: "business hours",
  legalName: "registered business name",
  address: "registered address",
  governingLaw: "country or state whose law applies",
  hostingProvider: "website hosting provider",
  enquiryTool: "tool that receives enquiries",
  enquiryRetention: "how long enquiries are kept",
  legalUpdated: "date of last update",
};

/** Set to true only after a qualified person has reviewed both legal pages. */
const legalApproved = false;

const legalFields: CompanyField[] = [
  "email", "legalName", "address", "governingLaw", "hostingProvider", "enquiryTool", "enquiryRetention", "legalUpdated",
];
const legalReady = legalApproved && legalFields.every((f) => company[f]);

/** Drafts can be read in development. Production returns "not found" until they are approved and complete. */
export const showLegal = legalReady || process.env.NODE_ENV !== "production";
export const legalIsDraft = !legalReady;
