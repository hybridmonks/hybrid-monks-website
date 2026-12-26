import { DesignStages } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";
import { design } from "@/data/services/design";

export const metadata = serviceMetadata(design);

export default function Page() {
  return <ServicePage data={design}><DesignStages /></ServicePage>;
}
