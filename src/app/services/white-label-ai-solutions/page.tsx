import { AiFlows } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";
import { ai } from "@/data/services/ai";

export const metadata = serviceMetadata(ai);

export default function Page() {
  return <ServicePage data={ai}><AiFlows /></ServicePage>;
}
