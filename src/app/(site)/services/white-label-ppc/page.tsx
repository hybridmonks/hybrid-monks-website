import { PpcControl } from "@/components/service/features";
import { ServicePage, serviceMetadata } from "@/components/service/service-page";

export const generateMetadata = serviceMetadata("service-ppc");

export default function Page() {
  return <ServicePage page="service-ppc" option="Paid advertising"><PpcControl /></ServicePage>;
}
