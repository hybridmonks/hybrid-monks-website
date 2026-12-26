import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/components/layout/page";
import { privacy } from "@/data/legal";

export const metadata = pageMetadata(privacy.info);

export default function PrivacyPage() {
  return <LegalPage doc={privacy} />;
}
