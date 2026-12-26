import { CalendarRange } from "lucide-react";
import Link from "next/link";
import { getPage } from "@/cms/content";
import { SectionHeading } from "./section-heading";

export async function Engagement() {
  const engagement = (await getPage("page-home")).engagement;
  return (
    <section id="engagement" className="section bg-surface">
      <div className="shell">
        <SectionHeading icon={CalendarRange} title={<>{engagement.title} <span className="sm:block">{engagement.titleSecondLine}</span></>} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {engagement.items.map((e, i) => (
            <div key={e.title} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
              <div className="group relative isolate h-full overflow-hidden rounded-lg bg-white p-8 shadow-lift transition-[color,transform] duration-300 hover:-translate-y-2 hover:text-white lg:p-10">
                <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-linear-120 from-royal to-electric transition-transform duration-500 group-hover:scale-y-100" />
                <h3 className="text-3xl font-bold tracking-[-0.03em]">{e.title}</h3>
                <p className="mt-3 font-semibold text-electric transition-colors group-hover:text-white">{e.fit}</p>
                <p className="mt-8 leading-relaxed text-slate transition-colors group-hover:text-white">{e.body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link href="/solutions/" className="inline-flex min-h-11 items-center font-semibold text-electric underline underline-offset-4 hover:text-royal">
            Compare the ways to work
          </Link>
        </p>
      </div>
    </section>
  );
}
