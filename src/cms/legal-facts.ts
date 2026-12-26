export const legalFactLabels = {
  email: "contact email",
  legalName: "registered business name",
  address: "registered address",
  governingLaw: "country or state whose law applies",
  hostingProvider: "website hosting provider",
  enquiryTool: "place where enquiries are kept",
  enquiryRetention: "how long enquiries are kept",
  legalUpdated: "date of last update",
};
export type LegalFact = keyof typeof legalFactLabels;
export const legalFactNames = Object.keys(legalFactLabels) as LegalFact[];
