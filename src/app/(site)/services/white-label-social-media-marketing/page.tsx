import { SocialMonth } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";

export const generateMetadata = serviceMetadata("service-social");

export default function Page() {
  return <ServicePage page="service-social" option="Social media"><SocialMonth /></ServicePage>;
}
