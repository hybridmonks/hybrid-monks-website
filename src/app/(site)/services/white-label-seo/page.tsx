import { SeoRhythm } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";

export const generateMetadata = serviceMetadata("service-seo");

export default function Page() {
  return <ServicePage page="service-seo" option="SEO"><SeoRhythm /></ServicePage>;
}
