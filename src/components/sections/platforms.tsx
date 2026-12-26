import Link from "next/link";
import { platforms } from "@/data/home";
import { subPages } from "@/data/sub-services";

/** "WordPress" in the list matches the page for "WordPress Development". */
const pathFor = (name: string) => subPages.find((p) => p.label === name || p.label === `${name} Development`)?.path;

export function Platforms() {
  return (
    <section id="platforms" className="section">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div data-reveal="" className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="title">White-label development on the platforms your clients use</h2>
          <p className="lead mt-5">
            Already have a platform in mind? Include it in your brief. If not, we can help you compare
            options against the client&apos;s budget, content and team.
          </p>
        </div>
        <ul className="border-t border-line">
          {platforms.map((p, i) => (
            <li
              key={p.name}
              data-reveal=""
              style={{ "--i": i % 3 } as React.CSSProperties}
              className="border-b border-line"
            >
              <div className="group relative isolate grid gap-1 overflow-hidden py-5 transition-[padding,color] duration-300 hover:px-6 hover:text-white sm:grid-cols-[12rem_1fr] sm:items-baseline">
                <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 bg-electric transition-transform duration-300 group-hover:scale-x-100" />
                <h3 className="text-2xl font-bold tracking-[-0.02em] lg:text-3xl">
                  {pathFor(p.name) ? <Link href={pathFor(p.name)!} className="after:absolute after:inset-0">{p.name}</Link> : p.name}
                </h3>
                <p className="text-slate transition-colors group-hover:text-white">{p.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
