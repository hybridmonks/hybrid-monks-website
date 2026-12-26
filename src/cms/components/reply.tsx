"use client";

import { useDocumentInfo } from "@payloadcms/ui";

/** Opens your own email app, addressed to the person who wrote in. */
export function Reply() {
  const { savedDocumentData: d } = useDocumentInfo();
  if (!d?.email) return null;
  return <a className="btn btn--style-primary btn--size-medium hm-reply" href={`mailto:${encodeURIComponent(String(d.email))}?subject=${encodeURIComponent("Your enquiry to Hybrid Monks")}`}>Reply by email</a>;
}
