import { ArrowUpRight, BellRing, CalendarCheck, Check, Rocket, Layers, LockKeyhole, Wrench, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Footer } from "@/components/layout/footer";
import { DartField } from "@/components/motion/dart-field";
import { MotionController } from "@/components/motion/motion-controller";
import { Header } from "@/components/navigation/header";
import { PickLink } from "@/components/navigation/pick-link";
import { EnquirySection } from "@/components/sections/enquiry";
import { Faqs } from "@/components/sections/faqs";
import { TrackRecord } from "@/components/sections/track-record";
import { BuildPreview } from "@/components/service/build-preview";
import { Pricing } from "@/components/service/pricing";
import { SubServiceList } from "@/components/service/sub-service-list";
import { Testimonials } from "@/components/service/testimonials";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { getPage, infoOf } from "@/cms/content";
import { pageMetadata } from "@/components/layout/page";
import { Heading } from "@/components/ui/white-label";
import { site } from "@/lib/site";

export const generateMetadata = async () => pageMetadata(infoOf("service-web", await getPage("service-web")));

const name = "White-label web development";
const jsonLdOf = ({ path, description }: ReturnType<typeof infoOf>, url = `${site.url}${path}`) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name,
      serviceType: "White-label web development",
      description,
      url,
      audience: { "@type": "BusinessAudience", audienceType: "Agencies" },
      provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services/` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ],
});

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const band = "py-16 lg:py-20";
const supportIcons: Record<string, LucideIcon> = {
  start: Rocket,
  tools: Wrench,
  updates: BellRing,
  dates: CalendarCheck,
  privacy: LockKeyhole,
  more: Layers,
};

export default async function WebDevelopmentPage() {
  const c = await getPage("service-web");
  const jsonLd = jsonLdOf(infoOf("service-web", c));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="on-dark relative isolate overflow-hidden bg-abyss text-white">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_36rem_at_82%_55%,#075bff_0%,#0636a8_42%,transparent_75%)] opacity-70" />
          <DartField strength={0.7} className="-z-10 [mask-image:linear-gradient(90deg,transparent_35%,#000)]" />
          <div className="shell grid items-center gap-12 pt-6 pb-14 lg:grid-cols-[1fr_1.12fr] lg:gap-10 lg:pb-20">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="flex gap-2 text-sm text-mist">
                  <li><Link href="/" className="inline-block py-2 hover:text-white">Home</Link></li>
                  <li aria-hidden className="py-2">/</li>
                  <li><Link href="/services/" className="inline-block py-2 hover:text-white">Services</Link></li>
                  <li aria-hidden className="py-2">/</li>
                  <li aria-current="page" className="py-2">Web development</li>
                </ol>
              </nav>
              <h1 className="rise mt-6 text-[2.625rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl">
                <Heading>{c.hero.title}</Heading> <span className="font-light"><Heading>{c.hero.titleLight}</Heading></span>
              </h1>
              <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-white/85 [--i:1]">
                {c.hero.intro}
              </p>
              <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
                <PickLink href="#enquiry" service="Web development" className={buttonClass()}>Discuss Your Project</PickLink>
                <ButtonLink href="#builds" variant="secondary">See What We Build</ButtonLink>
              </div>
            </div>
            <div className="rise [--i:2]"><BuildPreview /></div>
          </div>
        </section>

        <TrackRecord />

        <section id="builds" className={band}>
          <div className="shell">
            <div data-reveal="" className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
              <h2 className="title">{c.builds.title}</h2>
              <p className="lead">{c.builds.lead}</p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {c.builds.items.map((b, i) => {
                const lead = i === 0;
                const wide = lead;
                return (
                  <li key={b.title} data-reveal="" style={order(i % 3)} className={wide ? "md:col-span-2" : ""}>
                    <div className={`group relative isolate flex h-full flex-col overflow-hidden rounded-lg p-6 transition-colors duration-300 sm:p-8 ${lead ? "on-dark bg-linear-120 from-royal to-electric text-white" : "bg-surface hover:bg-[#e6eeff]"}`}>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className={`font-bold tracking-[-0.025em] ${wide ? "text-2xl sm:text-3xl" : "text-2xl"}`}>
                          <PickLink
                            href="#enquiry"
                            service="Web development"
                            topic={b.topic}
                            className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-6"
                          >
                            {b.title}<span className="sr-only">: ask about this</span>
                          </PickLink>
                        </h3>
                        <ArrowUpRight aria-hidden className={`mt-1 size-6 shrink-0 transition-transform duration-300 group-hover:rotate-45 ${lead ? "" : "text-electric"}`} />
                      </div>
                      <p className={`mt-3 max-w-xl leading-relaxed ${lead ? "text-white/90" : "text-slate"}`}>{b.body}</p>
                      <ul className="mt-auto flex flex-wrap gap-2 pt-7 text-sm font-semibold">
                        {b.items.map((t) => (
                          <li key={t} className={`rounded px-3 py-1.5 ${lead ? "bg-white/15" : "bg-white"}`}>{t}</li>
                        ))}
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
              <h2 className="title">{c.situations.title}</h2>
              <p className="lead mt-5 max-w-sm">{c.situations.lead}</p>
              <PickLink href="#enquiry" service="Web development" className={`${buttonClass()} mt-7`}>Discuss Your Project</PickLink>
            </div>
            <ul>
              {c.situations.items.map((s) => (
                <li key={s.title} data-reveal="" className="border-t border-navy/15 py-8 first:border-0 first:pt-0 last:pb-0 lg:first:pt-2">
                  <h3 className="text-2xl leading-snug font-bold tracking-[-0.025em] sm:text-[1.75rem]">{s.title}</h3>
                  <p className="lead mt-3 max-w-xl">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="platforms" className={band}>
          <div className="shell">
            <div data-reveal="" className="mx-auto max-w-3xl text-center">
              <h2 className="title">{c.platforms.title}</h2>
              <p className="lead mt-5 text-balance">
                Send us the platform your client already uses. Still deciding? Our{" "}
                <Link href="/blog/wordpress-shopify-or-webflow/" className="font-semibold text-electric underline underline-offset-4 hover:text-royal">platform guide</Link>{" "}
                compares the main three.
              </p>
            </div>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {c.platforms.items.map((p) => (
                <li key={p.name} className="group bg-white p-6 transition-colors duration-300 hover:bg-surface">
                  <div className="flex items-center gap-3">
                    {p.icon ? (
                      <span
                        aria-hidden
                        className="size-8 shrink-0 bg-navy transition-colors duration-300 [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] group-hover:bg-electric"
                        style={{ maskImage: `url(/brand/platforms/${p.icon}.svg)` }}
                      />
                    ) : (
                      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded bg-navy text-lg font-extrabold text-white transition-colors duration-300 group-hover:bg-electric">{p.name[0]}</span>
                    )}
                    <h3 className="text-xl font-bold tracking-[-0.02em]">{p.name}</h3>
                  </div>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SubServiceList option="Web development" title={c.specialisms.title} lead={c.specialisms.lead} />

        <section id="support" className={`on-dark ${band} bg-abyss text-white`}>
          <div className="shell">
            <h2 data-reveal="" className="title max-w-3xl">{c.support.title}</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {c.support.items.map((x, i) => {
                const Icon = supportIcons[x.icon] ?? Layers;
                return (
                  <li key={x.title} data-reveal="" style={order(i % 3)} className="flex gap-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-royal"><Icon aria-hidden strokeWidth={1.6} className="draw size-6" /></span>
                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.02em]">{x.title}</h3>
                      <p className="mt-2 leading-relaxed text-mist">{x.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="standard" className={band}>
          <div className="shell grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div data-reveal="">
              <h2 className="title">{c.handover.title}</h2>
              <p className="lead mt-5 max-w-xl">{c.handover.lead}</p>
              <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {c.handover.items.map((h) => (
                  <div key={h.title} className="border-t-2 border-electric pt-5">
                    <dt className="text-xl font-bold tracking-[-0.02em]">{h.title}</dt>
                    <dd className="mt-2 leading-relaxed text-slate">{h.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal="" style={order(1)} className="on-dark rounded-lg bg-navy p-7 text-white sm:p-10">
              <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">{c.checks.title}</h2>
              <ul className="mt-6 space-y-3.5">
                {c.checks.items.map((check) => (
                  <li key={check} className="flex gap-3"><Check aria-hidden className="draw mt-0.5 size-5 shrink-0 text-sky" />{check}</li>
                ))}
              </ul>
              <Link href="/blog/website-launch-checklist-for-agencies/" className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-sky hover:text-white">
                See our full launch checklist
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />
              </Link>
            </div>
          </div>
        </section>

        <section id="process" className={`on-dark ${band} bg-abyss text-white`}>
          <div className="shell">
            <div data-reveal="" className="max-w-3xl">
              <h2 className="title">{c.process.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-mist">
                {c.process.lead} A{" "}
                <Link href="/blog/how-to-write-a-brief-for-a-delivery-partner/" className="font-semibold text-white underline decoration-sky underline-offset-4 hover:text-sky">clear brief</Link>{" "}
                makes every later step quicker.
              </p>
            </div>
            <div aria-hidden className="mt-12 grid items-end grid-cols-[13rem_1fr_1.15fr] text-lg font-bold max-md:hidden">
              <span />
              <span className="px-7 pb-4">Your agency</span>
              <span className="rounded-t-lg bg-royal px-7 pt-5 pb-4">Hybrid Monks</span>
            </div>
            <ol className="max-md:mt-10 max-md:space-y-4">
              {c.process.steps.map((s, i) => (
                <li key={s.title} className="grid max-md:overflow-hidden max-md:rounded-lg max-md:bg-navy md:grid-cols-[13rem_1fr_1.15fr]">
                  <h3 className="flex items-baseline gap-4 border-white/15 text-2xl font-bold tracking-[-0.02em] max-md:px-5 max-md:pt-5 md:border-t md:py-6">
                    <span aria-hidden className="w-6 font-light text-sky">{i + 1}</span>
                    {s.title}
                  </h3>
                  <p className="border-white/15 leading-relaxed text-white/85 max-md:px-5 max-md:py-4 md:border-t md:px-7 md:py-6">
                    <span className="block text-sm font-bold text-sky md:sr-only">Your agency: </span>{s.you}
                  </p>
                  <p className={`border-white/20 bg-royal leading-relaxed max-md:px-5 max-md:py-4 md:border-t md:px-7 md:py-6 ${i === c.process.steps.length - 1 ? "md:rounded-b-lg" : ""}`}>
                    <span className="block text-sm font-bold text-sky md:sr-only">Hybrid Monks: </span>{s.us}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="reasons" className={`${band} bg-surface`}>
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div data-reveal="">
              <h2 className="title">{c.reasons.title}</h2>
              <PickLink href="#enquiry" service="Web development" className={`${buttonClass()} mt-8`}>Discuss Your Project</PickLink>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {c.reasons.items.map((r) => (
                <li key={r} className="flex gap-4 border-t border-navy/15 py-5 text-lg leading-snug font-semibold">
                  <svg aria-hidden viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 fill-electric"><path d="M20 0 13 20 10 10 0 7Z" /></svg>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Pricing pricing={c.pricing} service="Web development" />

        <Testimonials />

        <Faqs groups={c.faqs.groups} title={c.faqs.title} intro={c.faqs.intro} />
        <EnquirySection />
      </main>
      <Footer />
      <MotionController />
    </>
  );
}
