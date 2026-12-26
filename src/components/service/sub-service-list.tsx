import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getSubPages } from "@/cms/content";
import type { ServiceOption } from "@/lib/enquiry";

/** Links from a main service page to every more specific page under it. */
export async function SubServiceList({ option, title, lead }: { option: ServiceOption; title: string; lead: string }) {
  const pages = (await getSubPages()).filter((p) => p.option === option);
  const groups = [...new Set(pages.map((p) => p.group))];
  if (pages.length === 0 || !title) return null;
  return (
    <section id="specialisms" className="py-16 lg:py-20">
      <div className="shell">
        <div data-reveal="" className="max-w-3xl">
          <h2 className="title">{title}</h2>
          <p className="lead mt-5">{lead}</p>
        </div>
        <div className="mt-10 border-t border-line">
          {groups.map((g) => {
            const own = pages.find((p) => p.group === g && p.path === g.href);
            const items = pages.filter((p) => p.group === g && p !== own);
            return (
              <div key={g.title + g.href} className="grid gap-4 border-b border-line py-7 lg:grid-cols-[19rem_1fr] lg:gap-10">
                <h3 className="text-xl font-bold tracking-[-0.02em]">
                  {own ? (
                    <Link href={own.path} className="group inline-flex min-h-11 items-center gap-2 hover:text-electric">
                      {g.title}
                      <ArrowUpRight aria-hidden className="size-5 shrink-0 text-electric transition-transform group-hover:rotate-45" />
                    </Link>
                  ) : <span className="inline-flex min-h-11 items-center">{g.title}</span>}
                </h3>
                {items.length > 0 ? (
                  <ul className="flex flex-wrap gap-2">
                    {items.map((p) => (
                      <li key={p.slug}>
                        <Link href={p.path} className="inline-flex min-h-11 items-center rounded-md bg-surface px-4 font-semibold transition-colors hover:bg-electric hover:text-white">{p.label}</Link>
                      </li>
                    ))}
                  </ul>
                ) : <p className="leading-relaxed text-slate lg:pt-2.5">{own?.hero.short}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
