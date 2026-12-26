import { SocialMonth } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";
import { social } from "@/data/services/social";

export const metadata = serviceMetadata(social);

export default function Page() {
  return <ServicePage data={social}><SocialMonth /></ServicePage>;
}
