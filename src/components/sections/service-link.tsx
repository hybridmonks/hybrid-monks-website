import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/** Covers its card and opens the service page. */
export function ServiceLink({ title, href }: { title: string; href: string }) {
  return (
    <Link
      href={href}
      aria-label={title}
      className="grid size-12 shrink-0 place-items-center rounded-full bg-electric text-white after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-6 focus-visible:after:outline-electric"
    >
      <ArrowUpRight
        aria-hidden
        className="size-6 transition-transform duration-300 group-focus-within:rotate-45 group-hover:rotate-45"
      />
    </Link>
  );
}
