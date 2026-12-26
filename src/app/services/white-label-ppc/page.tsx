import { PpcControl } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";
import { ppc } from "@/data/services/ppc";

export const metadata = serviceMetadata(ppc);

export default function Page() {
  return <ServicePage data={ppc}><PpcControl /></ServicePage>;
}
