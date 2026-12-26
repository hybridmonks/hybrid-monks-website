"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { pickService, type ServicePick } from "@/lib/pick-service";
import { menuPath } from "@/lib/service-paths";

/** Opens the page for a menu entry, with that entry already filled in on its enquiry form. */
export function ServiceNavLink({ service, topic, onClick, ...props }: ServicePick & Omit<ComponentProps<typeof Link>, "href">) {
  const href = menuPath(service, topic);
  const here = usePathname() === href;
  return (
    <Link
      href={href}
      onClick={(e) => {
        // A link opened in a new tab must not change the form on this page.
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey) pickService({ service, topic }, !here);
        onClick?.(e);
      }}
      {...props}
    />
  );
}
