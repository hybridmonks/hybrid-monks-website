import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { DartField } from "@/components/motion/dart-field";
import { MotionController } from "@/components/motion/motion-controller";
import { Header } from "@/components/navigation/header";
import { PickLink } from "@/components/navigation/pick-link";
import { EnquirySection } from "@/components/sections/enquiry";
import { Faqs } from "@/components/sections/faqs";
import { ServiceScene } from "@/components/sections/service-scenes";
import { TrackRecord } from "@/components/sections/track-record";
import { Pricing } from "@/components/service/pricing";
import { SubServiceList } from "@/components/service/sub-service-list";
import { Testimonials } from "@/components/service/testimonials";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { getPage } from "@/cms/content";
import { pages } from "@/cms/pages";
import type { ServiceContent } from "@/cms/pages/services";
import { pageMetadata } from "@/components/layout/page";
import { Heading } from "@/components/ui/white-label";
import type { ServiceOption } from "@/lib/enquiry";
import { SERVICES_PATH, servicePaths } from "@/lib/service-paths";
import { site } from "@/lib/site";

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const band = "py-16 lg:py-20";

export const serviceMetadata = (page: ServiceKey) => async (): Promise<Metadata> => {
  const { seo } = await getPage(page);
  return pageMetadata({ path: pages[page].path, crumb: pages[page].label, ...seo });
};

const jsonLd = (d: ServicePageData) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: d.name,
      serviceType: d.name,
      description: d.description,
      url: `${site.url}${d.path}`,
      audience: { "@type": "BusinessAudience", audienceType: "Agencies" },
      provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}${SERVICES_PATH}` },
        { "@type": "ListItem", position: 3, name: d.name, item: `${site.url}${d.path}` },
      ],
    },
  ],
});

export type ServiceKey = "service-design" | "service-seo" | "service-ppc" | "service-social" | "service-ai";
type ServicePageData = ServiceContent & { path: string; name: string; description: string };

/** Layout shared by the core service pages. `children` is the section that only this service has. */
export async function ServicePage({ page, option, children }: { page: ServiceKey; option: ServiceOption; children: ReactNode }) {
  const [content, { services: { items: services } }] = await Promise.all([getPage(page), getPage("page-home")]);
  const d = { ...content, path: pages[page].path, name: content.names.name, description: content.seo.description };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(d)).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="on-dark relative isolate overflow-hidden bg-abyss text-white">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_36rem_at_82%_55%,#075bff_0%,#0636a8_42%,transparent_75%)] opacity-70" />
          <DartField strength={0.7} className="-z-10 [mask-image:linear-gradient(90deg,transparent_35%,#000)]" />
          <div className="shell grid items-center gap-12 pt-6 pb-14 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-20">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap gap-x-2 text-sm text-mist">
                  <li><Link href="/" className="inline-block py-2 hover:text-white">Home</Link></li>
                  <li aria-hidden className="py-2">/</li>
                  <li><Link href={SERVICES_PATH} className="inline-block py-2 hover:text-white">Services</Link></li>
                  <li aria-hidden className="py-2">/</li>
                  <li aria-current="page" className="py-2">{d.names.crumb}</li>
                </ol>
              </nav>
              <h1 className="rise mt-6 text-[2.625rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl">
                <Heading>{d.hero.title}</Heading> <span className="font-light"><Heading>{d.hero.titleLight}</Heading></span>
              </h1>
              <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-white/85 [--i:1]">{d.hero.intro}</p>
              <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
                <PickLink href="#enquiry" service={option} className={buttonClass()}>Discuss Your Project</PickLink>
                <ButtonLink href="#scope" variant="secondary">See What Is Included</ButtonLink>
              </div>
            </div>
            <div className="rise overflow-hidden rounded-xl shadow-lift ring-1 ring-white/15 [--i:2]"><ServiceScene service={option} cropped /></div>
          </div>
        </section>

        <TrackRecord />

        <section id="scope" className={band}>
          <div className="shell">
            <div data-reveal="" className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
              <h2 className="title">{d.scope.title}</h2>
              <p className="lead">{d.scope.lead}</p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {d.scope.items.map((b, i) => {
                const lead = i === 0;
                return (
                  <li key={b.title} data-reveal="" style={order(i % 3)} className={lead ? "md:col-span-2" : ""}>
                    <div className={`group relative isolate flex h-full flex-col overflow-hidden rounded-lg p-6 transition-colors duration-300 sm:p-8 ${lead ? "on-dark bg-linear-120 from-royal to-electric text-white" : "bg-surface hover:bg-[#e6eeff]"}`}>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className={`font-bold tracking-[-0.025em] ${lead ? "text-2xl sm:text-3xl" : "text-2xl"}`}>
                          <PickLink
                            href="#enquiry"
                            service={option}
                            topic={b.title}
                            className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-6"
                          >
                            {b.title}<span className="sr-only">: ask about this</span>
                          </PickLink>
                        </h3>
                        <ArrowUpRight aria-hidden className={`mt-1 size-6 shrink-0 transition-transform duration-300 group-hover:rotate-45 ${lead ? "" : "text-electric"}`} />
                      </div>
                      <p className={`mt-3 max-w-xl leading-relaxed ${lead ? "text-white/90" : "text-slate"}`}>{b.body}</p>
                      <ul className="mt-auto flex flex-wrap gap-2 pt-7 text-sm font-semibold">
                        {b.tags.map((t) => <li key={t} className={`rounded px-3 py-1.5 ${lead ? "bg-white/15" : "bg-white"}`}>{t}</li>)}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className={`${band} bg-surface`}>
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div data-reveal="" className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="title">{d.situations.title}</h2>
              <PickLink href="#enquiry" service={option} className={`${buttonClass()} mt-7`}>Discuss Your Project</PickLink>
            </div>
            <ul>
              {d.situations.items.map((s) => (
                <li key={s.title} data-reveal="" className="border-t border-navy/15 py-8 first:border-0 first:pt-0 last:pb-0 lg:first:pt-2">
                  <h3 className="text-2xl leading-snug font-bold tracking-[-0.025em] sm:text-[1.75rem]">{s.title}</h3>
                  <p className="lead mt-3 max-w-xl">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {children}
        {d.specialisms.title && <SubServiceList option={option} title={d.specialisms.title} lead={d.specialisms.lead} />}

        <section id="tools" className={`${band} bg-surface`}>
          <div className="shell">
            <div data-reveal="" className="mx-auto max-w-3xl text-center">
              <h2 className="title">{d.tools.title}</h2>
              <p className="lead mt-5 text-balance">{d.tools.lead}</p>
            </div>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {d.tools.items.map((p) => (
                <li key={p.name} className="bg-white p-6 sm:p-7">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{p.name}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="process" className={`on-dark ${band} bg-abyss text-white`}>
          <div className="shell">
            <div data-reveal="" className="max-w-3xl">
              <h2 className="title">{d.process.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-mist">
                {d.process.lead} Read{" "}
                <Link href="/blog/how-to-write-a-brief-for-a-delivery-partner/" className="font-semibold text-white underline decoration-sky underline-offset-4 hover:text-sky">how to write a useful brief</Link>.
              </p>
            </div>
            <div aria-hidden className="mt-12 grid grid-cols-[13rem_1fr_1.15fr] items-end text-lg font-bold max-md:hidden">
              <span />
              <span className="px-7 pb-4">Your agency</span>
              <span className="rounded-t-lg bg-royal px-7 pt-5 pb-4">Hybrid Monks</span>
            </div>
            <ol className="max-md:mt-10 max-md:space-y-4">
              {d.process.steps.map((s, i) => (
                <li key={s.title} className="grid max-md:overflow-hidden max-md:rounded-lg max-md:bg-navy md:grid-cols-[13rem_1fr_1.15fr]">
                  <h3 className="flex items-baseline gap-4 border-white/15 text-2xl font-bold tracking-[-0.02em] max-md:px-5 max-md:pt-5 md:border-t md:py-6">
                    <span aria-hidden className="w-6 font-light text-sky">{i + 1}</span>
                    {s.title}
                  </h3>
                  <p className="border-white/15 leading-relaxed text-white/85 max-md:px-5 max-md:py-4 md:border-t md:px-7 md:py-6">
                    <span className="block text-sm font-bold text-sky md:sr-only">Your agency: </span>{s.you}
                  </p>
                  <p className={`border-white/20 bg-royal leading-relaxed max-md:px-5 max-md:py-4 md:border-t md:px-7 md:py-6 ${i === d.process.steps.length - 1 ? "md:rounded-b-lg" : ""}`}>
                    <span className="block text-sm font-bold text-sky md:sr-only">Hybrid Monks: </span>{s.us}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="handover" className={band}>
          <div className="shell grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div data-reveal="">
              <h2 className="title">{d.handover.title}</h2>
              <p className="lead mt-5 max-w-xl">{d.handover.lead}</p>
              <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {d.handover.items.map((h) => (
                  <div key={h.title} className="border-t-2 border-electric pt-5">
                    <dt className="text-xl font-bold tracking-[-0.02em]">{h.title}</dt>
                    <dd className="mt-2 leading-relaxed text-slate">{h.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal="" style={order(1)} className="on-dark rounded-lg bg-navy p-7 text-white sm:p-10 lg:self-start">
              <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">{d.checks.title}</h2>
              <ul className="mt-6 space-y-3.5">
                {d.checks.items.map((c) => (
                  <li key={c} className="flex gap-3"><Check aria-hidden className="draw mt-0.5 size-5 shrink-0 text-sky" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Pricing pricing={d.pricing} service={option} name={d.names.crumb} className="border-t border-line" />

        <section id="related" className={`${band} bg-surface`}>
          <div className="shell">
            <h2 data-reveal="" className="title max-w-3xl">Works well alongside</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {d.related.map((r, i) => (
                <li key={r.option} data-reveal="" style={order(i)}>
                  <div className="group relative flex h-full flex-col rounded-lg border border-line bg-white p-7 transition-colors duration-300 hover:border-electric">
                    <h3 className="flex items-start justify-between gap-4 text-2xl font-bold tracking-[-0.025em]">
                      <Link href={servicePaths[r.option]} className="after:absolute after:inset-0 after:rounded-lg">
                        {services.find((s) => s.option === r.option)?.title}
                      </Link>
                      <ArrowUpRight aria-hidden className="mt-1 size-6 shrink-0 text-electric transition-transform duration-300 group-hover:rotate-45" />
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate">{r.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Testimonials />
        <Faqs groups={d.faqs.groups} title={d.faqs.title} intro={d.faqs.intro} />
        <EnquirySection />
      </main>
      <Footer />
      <MotionController />
    </>
  );
}
