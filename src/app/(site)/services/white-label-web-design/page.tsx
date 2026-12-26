import { DesignStages } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";

export const generateMetadata = serviceMetadata("service-design");

export default function Page() {
  return <ServicePage page="service-design" option="Design"><DesignStages /></ServicePage>;
}
