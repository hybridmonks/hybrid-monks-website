import { AiFlows } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";

export const generateMetadata = serviceMetadata("service-ai");

export default function Page() {
  return <ServicePage page="service-ai" option="AI solutions"><AiFlows /></ServicePage>;
}
