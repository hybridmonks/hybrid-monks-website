import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { Heading } from "@/components/ui/white-label";
import { Icon } from "@/components/ui/icon";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Footer } from "@/components/layout/footer";
import { DartField } from "@/components/motion/dart-field";
import { MotionController } from "@/components/motion/motion-controller";
import { Header } from "@/components/navigation/header";
import { PickLink } from "@/components/navigation/pick-link";
import { Pricing } from "@/components/service/pricing";
import { EnquirySection } from "@/components/sections/enquiry";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { getPage, getSubPages, relatedPages, trail, publishedSlugs, type SubPage } from "@/cms/content";
import { missing } from "@/lib/missing";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => publishedSlugs("service-pages");
const getSubPage = async (slug: string) => (await getSubPages()).find((p) => p.slug === slug);

const titleCase = (s: string) => s.replace(/(^|[\s-])([a-z])(?!o\b|nd\b|ith\b)/g, (_, gap: string, c: string) => gap + c.toUpperCase());
/** "for Agencies" is dropped where it would push the title past what search results show. */
const titleOf = (p: SubPage) => {
  if (p.title) return p.title;
  const full = `${titleCase(p.hero.h1)} for Agencies`;
  return full.length > 46 ? titleCase(p.hero.h1) : full;
};
/** The service as it reads mid-sentence, such as "WordPress development". */
const nounOf = (p: SubPage) => p.hero.h1.replace(/^White-label /, "");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getSubPage((await params).slug);
  if (!p) return {};
  const title = titleOf(p);
  const { description, path } = p;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title, description, url: path, images: ["/og/hybrid-monks.png"] },
  };
}

const order = (i: number) => ({ "--i": i }) as CSSProperties;
const band = "py-16 lg:py-20";

async function Mark({ page }: { page: SubPage }) {
  const icon = (await getPage("service-web")).platforms.items.find((x) => x.name === page.label)?.icon;
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-electric text-white">
      {icon ? (
        <span
          aria-hidden
          className="size-7 bg-white [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
          style={{ maskImage: `url(/brand/platforms/${icon}.svg)` }}
        />
      ) : <Icon name={page.group.icon} strokeWidth={1.75} className="size-6" />}
    </span>
  );
}

export default async function SubServicePage({ params }: Props) {
  const { slug } = await params;
  const pages = await getSubPages();
  const p = pages.find((x) => x.slug === slug);
  if (!p) return missing(`/services/${slug}/`);

  const service = p.option;
  const crumbs = trail(p, pages);
  const related = relatedPages(p, pages);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: p.hero.h1,
        serviceType: p.label,
        description: p.description,
        url: `${site.url}${p.path}`,
        audience: { "@type": "BusinessAudience", audienceType: "Agencies" },
        provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path}` })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="on-dark relative isolate overflow-hidden bg-abyss text-white">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_36rem_at_82%_55%,#075bff_0%,#0636a8_42%,transparent_75%)] opacity-70" />
          <DartField strength={0.7} className="-z-10 [mask-image:linear-gradient(90deg,transparent_35%,#000)]" />
          <div className="shell pt-6 pb-14 lg:pb-20">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap gap-x-2 text-sm text-mist">
                {crumbs.map((c, i) => i < crumbs.length - 1 ? (
                  <li key={c.path} className="flex gap-2">
                    <Link href={c.path} className="inline-block py-2 hover:text-white">{c.name}</Link>
                    <span aria-hidden className="py-2">/</span>
                  </li>
                ) : <li key={c.path} aria-current="page" className="py-2">{c.name}</li>)}
              </ol>
            </nav>
            <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
              <div>
                <h1 className="rise text-[2.375rem] leading-[1.06] font-extrabold tracking-[-0.045em] sm:text-[3.375rem]">
                  <Heading>{p.hero.h1}</Heading> <span className="font-light">for agencies</span>
                </h1>
                <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-white/85 [--i:1]">{p.hero.intro}</p>
                <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
                  <PickLink href="#enquiry" service={service} topic={p.label} className={buttonClass()}>Discuss Your Project</PickLink>
                  <ButtonLink href="#work" variant="secondary">See What Is Included</ButtonLink>
                </div>
              </div>
              <div className="rise rounded-xl bg-white p-6 text-navy shadow-lift [--i:2] sm:p-8">
                <div className="flex items-center gap-4">
                  <Mark page={p} />
                  <p className="font-bold">Example request<span className="block font-medium text-slate">Written to show how we work</span></p>
                </div>
                <p className="mt-6 text-xl leading-snug font-bold tracking-[-0.02em]">{p.brief.ask}</p>
                <p className="mt-6 border-t border-line pt-5 font-bold text-electric">How we would start</p>
                <ol className="mt-3 space-y-2.5">
                  {p.brief.plan.map((s, i) => (
                    <li key={s} className="flex gap-3 leading-snug">
                      <span aria-hidden className="w-4 shrink-0 font-bold text-electric">{i + 1}</span>{s}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className={band}>
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <div data-reveal="">
              <h2 className="title">What is included in our <Heading>{p.hero.h1.replace(/^White/, "white")}</Heading></h2>
              <PickLink href="#enquiry" service={service} topic={p.label} className={`${buttonClass()} mt-7`}>Discuss Your Project</PickLink>
            </div>
            <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {p.work.map(({ title, body }, i) => (
                <div key={title} data-reveal="" style={order(i % 2)} className="border-t-2 border-electric pt-5">
                  <dt className="text-2xl leading-snug font-bold tracking-[-0.025em]">{title}</dt>
                  <dd className="mt-2 leading-relaxed text-slate">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`on-dark ${band} bg-linear-120 from-royal to-electric text-white`}>
          <div data-reveal="" className="shell grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <h2 className="title">{p.point.title}</h2>
            <p className="text-xl leading-relaxed lg:pt-1.5">{p.point.body}</p>
          </div>
        </section>

        <section id="fit" className={band}>
          <div className="shell">
            <h2 data-reveal="" className="title max-w-3xl">Is it right for your client?</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div data-reveal="" className="rounded-lg bg-surface p-7 sm:p-9">
                <h3 className="text-2xl font-bold tracking-[-0.025em]">A good choice when</h3>
                <ul className="mt-5 space-y-3.5">
                  {p.yes.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-electric" />{x}</li>)}
                </ul>
              </div>
              <div data-reveal="" style={order(1)} className="rounded-lg border border-line p-7 sm:p-9">
                <h3 className="text-2xl font-bold tracking-[-0.025em]">Think again when</h3>
                <ul className="mt-5 space-y-3.5">
                  {p.no.map((x) => <li key={x} className="flex gap-3"><Minus aria-hidden className="mt-0.5 size-5 shrink-0 text-slate" />{x}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <Pricing pricing={p.pricing} service={service} label={p.label} className="border-t border-line" />

        <section id="handover" className={`on-dark ${band} bg-abyss text-white`}>
          <div className="shell grid gap-12 md:grid-cols-2 lg:gap-20">
            <div data-reveal="">
              <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">What we need from you</h2>
              <ul className="mt-6">
                {p.need.map((x) => <li key={x} className="border-t border-white/20 py-4 text-lg leading-snug">{x}</li>)}
              </ul>
              <p className="mt-3 leading-relaxed text-mist">
                Not everything is ready? Send what you have. Our{" "}
                <Link href="/blog/how-to-write-a-brief-for-a-delivery-partner/" className="font-semibold text-white underline decoration-sky underline-offset-4 hover:text-sky">guide to briefing a delivery partner</Link>{" "}
                can help with the rest.
              </p>
            </div>
            <div data-reveal="" style={order(1)}>
              <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">What we check before handover</h2>
              <ul className="mt-6">
                {p.checks.map((x) => (
                  <li key={x} className="flex gap-3 border-t border-white/20 py-4 text-lg leading-snug"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="faqs" className={`${band} bg-surface`}>
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <h2 data-reveal="" className="title">Questions about {p.hero.h1.endsWith("program") && "our "}{nounOf(p)}</h2>
            <div data-reveal="" className="space-y-3">
              {p.faqs.map(({ q, a }, i) => (
                <details key={q} open={i === 0} name="faq" className="group rounded-lg border border-line bg-white transition-[border-color,box-shadow] open:border-electric open:shadow-lift hover:border-electric">
                  <summary className="flex list-none items-center justify-between gap-5 rounded-lg p-5 text-lg font-bold sm:px-7 sm:py-6">
                    <h3>{q}</h3>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-electric/10 text-electric transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-electric group-open:text-white">
                      <Plus aria-hidden className="size-5" />
                    </span>
                  </summary>
                  <p className="max-w-2xl px-5 pb-6 leading-relaxed text-slate sm:px-7">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section id="related" className={band}>
            <div className="shell">
              <h2 data-reveal="" className="title max-w-3xl">Related white-label services</h2>
              <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug} className="group relative flex items-start justify-between gap-5 border-t border-line py-6">
                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.02em]">
                        <Link href={r.path} className="transition-colors after:absolute after:inset-0 group-hover:text-electric">{r.label}</Link>
                      </h3>
                      <p className="mt-1 leading-relaxed text-slate">{r.hero.short}</p>
                    </div>
                    <ArrowUpRight aria-hidden className="mt-1 size-6 shrink-0 text-electric transition-transform duration-300 group-hover:rotate-45" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <EnquirySection />
      </main>
      <Footer />
      <MotionController />
    </>
  );
}
