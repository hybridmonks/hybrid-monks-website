"use client";

import { pickService, type ServicePick } from "@/lib/pick-service";
import { ENQUIRY } from "@/lib/site";

/** Opens the enquiry form with a service filled in, from any page. Pass href="#enquiry" on pages that have their own form. */
export function PickLink({ service, topic, href = ENQUIRY, ...props }: ServicePick & { href?: string; className?: string; children: React.ReactNode }) {
  return <a href={href} onClick={() => pickService({ service, topic })} {...props} />;
}
