import { SeoRhythm } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";
import { seo } from "@/data/services/seo";

export const metadata = serviceMetadata(seo);

export default function Page() {
  return <ServicePage data={seo}><SeoRhythm /></ServicePage>;
}
