import { LegalPage, legalMetadata } from "@/components/layout/legal-page";

export const generateMetadata = legalMetadata("terms");

export default function TermsPage() {
  return <LegalPage which="terms" />;
}
