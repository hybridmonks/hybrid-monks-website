import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/components/layout/page";
import { terms } from "@/data/legal";

export const metadata = pageMetadata(terms.info);

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
